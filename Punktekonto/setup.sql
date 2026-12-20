-- Digitales Punktekonto – einmalig in Supabase ausführen:
-- SQL Editor > New query > alles einfügen > Run (darf mehrfach ausgeführt werden)

create table if not exists pk_schueler (
  id uuid primary key default gen_random_uuid(),
  klasse text not null,
  kuerzel text not null,              -- Vorname/Spitzname, KEIN Nachname
  code text not null unique,          -- persönlicher Zugangscode
  erstellt timestamptz default now()
);

create table if not exists pk_eintraege (
  id uuid primary key default gen_random_uuid(),
  schueler_id uuid not null references pk_schueler(id) on delete cascade,
  kategorie text not null check (kategorie in ('arbeitsblatt','spiel','situation','praesentation','fachgespraech','selbsttest','aufgabe','arbeitshaltung','klausur')),
  titel text not null,
  punkte numeric not null,
  max_punkte numeric,
  datum date not null default current_date,
  quelle text not null default 'lehrkraft',   -- 'lehrkraft' oder 'auto' (automatisch gebucht)
  erstellt timestamptz default now()
);
create index if not exists pk_eintraege_schueler on pk_eintraege(schueler_id);

create table if not exists pk_eigene (   -- freie Einträge der Schüler (zählen nicht zur Punktesumme)
  id uuid primary key default gen_random_uuid(),
  schueler_id uuid not null references pk_schueler(id) on delete cascade,
  titel text not null,
  notiz text default '',
  punkte numeric,
  erstellt timestamptz default now()
);
create index if not exists pk_eigene_schueler on pk_eigene(schueler_id);

-- Tabellen: nur die angemeldete Lehrkraft. Schüler (anon) haben KEINEN direkten Zugriff.
alter table pk_schueler enable row level security;
alter table pk_eintraege enable row level security;
alter table pk_eigene enable row level security;
revoke all on pk_schueler, pk_eintraege, pk_eigene from anon;
grant select, insert, update, delete on pk_schueler, pk_eintraege, pk_eigene to authenticated;
drop policy if exists "lehrkraft pk_schueler" on pk_schueler;
create policy "lehrkraft pk_schueler" on pk_schueler for all to authenticated using (true) with check (true);
drop policy if exists "lehrkraft pk_eintraege" on pk_eintraege;
create policy "lehrkraft pk_eintraege" on pk_eintraege for all to authenticated using (true) with check (true);
drop policy if exists "lehrkraft pk_eigene" on pk_eigene;
create policy "lehrkraft pk_eigene" on pk_eigene for all to authenticated using (true) with check (true);

-- Schüler-Zugriff nur über diese Funktionen: sie liefern ausschließlich das Konto zum eigenen Code.
create or replace function pk_konto(p_code text) returns json
language sql security definer set search_path = public as $$
  select json_build_object(
    'kuerzel', s.kuerzel,
    'klasse', s.klasse,
    'eintraege', coalesce((select json_agg(json_build_object('kategorie',e.kategorie,'titel',e.titel,'punkte',e.punkte,'max',e.max_punkte,'datum',e.datum) order by e.datum desc, e.erstellt desc)
                           from pk_eintraege e where e.schueler_id = s.id), '[]'::json),
    'eigene', coalesce((select json_agg(json_build_object('id',g.id,'titel',g.titel,'notiz',g.notiz,'punkte',g.punkte,'erstellt',g.erstellt) order by g.erstellt desc)
                        from pk_eigene g where g.schueler_id = s.id), '[]'::json)
  )
  from pk_schueler s where s.code = upper(trim(p_code));
$$;

create or replace function pk_eigen_neu(p_code text, p_titel text, p_notiz text, p_punkte numeric) returns boolean
language plpgsql security definer set search_path = public as $$
declare sid uuid;
begin
  select id into sid from pk_schueler where code = upper(trim(p_code));
  if sid is null then return false; end if;
  if length(trim(coalesce(p_titel,''))) = 0 then return false; end if;
  if (select count(*) from pk_eigene where schueler_id = sid) >= 100 then return false; end if;
  insert into pk_eigene(schueler_id, titel, notiz, punkte)
  values (sid, left(trim(p_titel),120), left(coalesce(p_notiz,''),500), case when p_punkte between 0 and 1000 then p_punkte end);
  return true;
end $$;

create or replace function pk_eigen_loeschen(p_code text, p_id uuid) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  delete from pk_eigene where id = p_id and schueler_id = (select id from pk_schueler where code = upper(trim(p_code)));
  return found;
end $$;

revoke all on function pk_konto(text), pk_eigen_neu(text,text,text,numeric), pk_eigen_loeschen(text,uuid) from public;
grant execute on function pk_konto(text), pk_eigen_neu(text,text,text,numeric), pk_eigen_loeschen(text,uuid) to anon, authenticated;

-- ===== Update 2 (für Installationen von vorher; harmlos bei Neuinstallation) =====
alter table pk_eintraege drop constraint if exists pk_eintraege_kategorie_check;
alter table pk_eintraege add constraint pk_eintraege_kategorie_check check (kategorie in ('arbeitsblatt','spiel','situation','praesentation','fachgespraech','selbsttest','aufgabe','arbeitshaltung'));
alter table pk_eintraege add column if not exists quelle text not null default 'lehrkraft';
-- bisherige LF3-Testeinträge in die neuen Bereiche verschieben
update pk_eintraege set kategorie='selbsttest' where kategorie='spiel' and titel like 'LF3 M% · Selbsttest';
update pk_eintraege set kategorie='aufgabe' where kategorie='situation' and titel like 'LF3 M%';

-- Schüler-Funktion liefert jetzt auch die Quelle (automatisch/Lehrkraft)
create or replace function pk_konto(p_code text) returns json
language sql security definer set search_path = public as $$
  select json_build_object(
    'kuerzel', s.kuerzel,
    'klasse', s.klasse,
    'eintraege', coalesce((select json_agg(json_build_object('kategorie',e.kategorie,'titel',e.titel,'punkte',e.punkte,'max',e.max_punkte,'datum',e.datum,'quelle',e.quelle) order by e.datum desc, e.erstellt desc)
                           from pk_eintraege e where e.schueler_id = s.id), '[]'::json),
    'eigene', coalesce((select json_agg(json_build_object('id',g.id,'titel',g.titel,'notiz',g.notiz,'punkte',g.punkte,'erstellt',g.erstellt) order by g.erstellt desc)
                        from pk_eigene g where g.schueler_id = s.id), '[]'::json)
  )
  from pk_schueler s where s.code = upper(trim(p_code));
$$;

-- Automatische Buchung aus Selbsttests: gibt 'ok', 'code' (Code unbekannt), 'vorhanden' (Lehrkraft hat schon eingetragen) oder 'ungueltig' zurück.
-- Pro Test bleibt das beste Ergebnis stehen.
create or replace function pk_auto_buchen(p_code text, p_titel text, p_kategorie text, p_punkte numeric, p_max numeric) returns text
language plpgsql security definer set search_path = public as $$
declare sid uuid; alt record;
begin
  if p_kategorie not in ('selbsttest','spiel','arbeitsblatt') then return 'ungueltig'; end if;
  if p_max is null or p_max <= 0 or p_max > 100 or p_punkte is null or p_punkte < 0 or p_punkte > p_max then return 'ungueltig'; end if;
  if length(trim(coalesce(p_titel,''))) = 0 then return 'ungueltig'; end if;
  select id into sid from pk_schueler where code = upper(trim(p_code));
  if sid is null then return 'code'; end if;
  select * into alt from pk_eintraege where schueler_id = sid and titel = left(trim(p_titel),120) limit 1;
  if found then
    if alt.quelle <> 'auto' then return 'vorhanden'; end if;
    if p_punkte > alt.punkte then update pk_eintraege set punkte = p_punkte, max_punkte = p_max, datum = current_date where id = alt.id; end if;
    return 'ok';
  end if;
  insert into pk_eintraege(schueler_id, kategorie, titel, punkte, max_punkte, quelle)
  values (sid, p_kategorie, left(trim(p_titel),120), p_punkte, p_max, 'auto');
  return 'ok';
end $$;
revoke all on function pk_auto_buchen(text,text,text,numeric,numeric) from public;
grant execute on function pk_auto_buchen(text,text,text,numeric,numeric) to anon, authenticated;

-- ===== Update 3: Klausuren und Zeugnisnote =====
alter table pk_eintraege drop constraint if exists pk_eintraege_kategorie_check;
alter table pk_eintraege add constraint pk_eintraege_kategorie_check check (kategorie in ('arbeitsblatt','spiel','situation','praesentation','fachgespraech','selbsttest','aufgabe','arbeitshaltung','klausur'));

create table if not exists pk_einstellungen (   -- Anzahl der Klausuren je Klasse und Lernfeld (1 oder 2)
  klasse text not null,
  lf text not null,
  klausuren int not null check (klausuren in (1,2)),
  primary key (klasse, lf)
);
alter table pk_einstellungen enable row level security;
revoke all on pk_einstellungen from anon;
grant select, insert, update, delete on pk_einstellungen to authenticated;
drop policy if exists "lehrkraft pk_einstellungen" on pk_einstellungen;
create policy "lehrkraft pk_einstellungen" on pk_einstellungen for all to authenticated using (true) with check (true);

-- ===== Update 4: Schüler sehen ihre Zeugnisnote (pk_konto liefert die Klausuranzahl der Klasse) =====
create or replace function pk_konto(p_code text) returns json
language sql security definer set search_path = public as $$
  select json_build_object(
    'kuerzel', s.kuerzel,
    'klasse', s.klasse,
    'klausuren', coalesce((select json_object_agg(x.lf, x.klausuren) from pk_einstellungen x where x.klasse = s.klasse), '{}'::json),
    'eintraege', coalesce((select json_agg(json_build_object('kategorie',e.kategorie,'titel',e.titel,'punkte',e.punkte,'max',e.max_punkte,'datum',e.datum,'quelle',e.quelle) order by e.datum desc, e.erstellt desc)
                           from pk_eintraege e where e.schueler_id = s.id), '[]'::json),
    'eigene', coalesce((select json_agg(json_build_object('id',g.id,'titel',g.titel,'notiz',g.notiz,'punkte',g.punkte,'erstellt',g.erstellt) order by g.erstellt desc)
                        from pk_eigene g where g.schueler_id = s.id), '[]'::json)
  )
  from pk_schueler s where s.code = upper(trim(p_code));
$$;
