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
  kategorie text not null check (kategorie in ('arbeitsblatt','spiel','situation','praesentation','fachgespraech')),
  titel text not null,
  punkte numeric not null,
  max_punkte numeric,
  datum date not null default current_date,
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
