-- Klausur-System (iPad): einmalig in Supabase ausführen:
-- SQL Editor > New query > alles einfügen > Run (darf mehrfach ausgeführt werden)
--
-- Prinzip: Fragen UND Lösungsschlüssel liegen nur hier in der Datenbank, nie im öffentlichen HTML.
--   * Schüler (anon) haben KEINEN direkten Tabellenzugriff, nur die vier Funktionen unten.
--   * Die Fragen bekommt man nur mit dem Freigabe-Code, den du an der Tafel nennst (und nur solange die Klausur "aktiv" ist).
--   * Die Auswertung rechnet der Server; die Lösungen verlassen die Datenbank nie Richtung Schüler.
--   * Du (angemeldet) siehst alles in Klausur/lehrer.html und kontrollierst, korrigierst und gibst Punkte für Freitext.
-- Die Aufgaben selbst (Seed) stehen NICHT in diesem Repo, weil sie IHK-Originale enthalten können.

create table if not exists klausuren (
  id text primary key,                          -- z. B. 'LF2-Probe-1'
  titel text not null,
  untertitel text not null default '',
  minuten int not null default 30,
  code text not null default '',                -- Freigabe-Code (an der Tafel nennen)
  aktiv boolean not null default false,         -- nur wenn true, können Schüler starten
  zeige_ergebnis boolean not null default false,-- true = Schüler sehen nach dem Abgeben ihre Punkte (Probeklausur)
  motiv text not null default '',               -- Geschafft-Motiv (Protokoll: motiv_seit)
  motiv_seit timestamptz,
  fragen jsonb not null default '[]',           -- [{id,nr,typ:'mc'|'text',text,optionen:[...],pt,quelle,modul}]
  schluessel jsonb not null default '{}',       -- {frageId:[richtige Optionsnummern]}
  erstellt timestamptz default now()
);

create table if not exists klausur_abgaben (
  id uuid primary key default gen_random_uuid(),
  klausur text not null references klausuren(id) on delete cascade,
  klasse text not null,
  name text not null,
  version text not null default 'A',
  beginn timestamptz not null default now(),
  abgegeben timestamptz,
  verspaetet boolean not null default false,
  antworten jsonb not null default '{}',        -- {frageId:[Optionsnummern] | 'Freitext'}
  koeder jsonb not null default '{}',           -- {frageId:Optionsnummer} = die falsche "Köder"-Option dieser Version (aus fragen[].koeder)
  ergebnis jsonb not null default '{}',         -- {frageId:true|false} (automatisch)
  punkte numeric,                               -- automatisch (ohne Bonus)
  max_punkte numeric,
  bonus_text text not null default '',
  bonus_punkte numeric,                         -- von dir vergeben
  korrektur jsonb not null default '{}',        -- {frageId:Punkte} wenn du die Auswertung überschreibst
  geprueft boolean not null default false,
  notiz text not null default ''
);
-- Aktualisierung einer früheren Fassung (mit Platznummer): Spalten ergänzen bzw. entfernen
alter table klausuren add column if not exists motiv text not null default '';
alter table klausuren add column if not exists motiv_seit timestamptz;
alter table klausur_abgaben drop column if exists platz cascade;
drop function if exists klausur_start(text,text,text,text,int);
create index if not exists klausur_abgaben_klausur on klausur_abgaben(klausur);
create unique index if not exists klausur_abgaben_name on klausur_abgaben(klausur, klasse, lower(trim(name)));

create table if not exists klausur_ereignisse (
  id bigserial primary key,
  abgabe uuid not null references klausur_abgaben(id) on delete cascade,
  art text not null,                            -- 'verlassen' | 'zurueck' | 'kopiert' | 'fenster' | ...
  info text not null default '',
  zeit timestamptz not null default now()
);
create index if not exists klausur_ereignisse_abgabe on klausur_ereignisse(abgabe);

-- Tabellen: nur die angemeldete Lehrkraft.
alter table klausuren enable row level security;
alter table klausur_abgaben enable row level security;
alter table klausur_ereignisse enable row level security;
revoke all on klausuren, klausur_abgaben, klausur_ereignisse from anon;
revoke all on sequence klausur_ereignisse_id_seq from anon;
grant select, insert, update, delete on klausuren, klausur_abgaben, klausur_ereignisse to authenticated;
grant usage, select on sequence klausur_ereignisse_id_seq to authenticated;
drop policy if exists "lehrkraft klausuren" on klausuren;
create policy "lehrkraft klausuren" on klausuren for all to authenticated using (true) with check (true);
drop policy if exists "lehrkraft klausur_abgaben" on klausur_abgaben;
create policy "lehrkraft klausur_abgaben" on klausur_abgaben for all to authenticated using (true) with check (true);
drop policy if exists "lehrkraft klausur_ereignisse" on klausur_ereignisse;
create policy "lehrkraft klausur_ereignisse" on klausur_ereignisse for all to authenticated using (true) with check (true);

-- 1) Klausur starten (oder nach Neuladen/Absturz wieder aufnehmen). Liefert die Fragen OHNE Lösungen.
create or replace function klausur_start(p_klausur text, p_code text, p_klasse text, p_name text) returns json
language plpgsql security definer set search_path = public as $$
declare k klausuren%rowtype; a klausur_abgaben%rowtype; v text; kl text;
begin
  select * into k from klausuren where id = p_klausur;
  if not found or not k.aktiv or k.code = '' or upper(trim(p_code)) <> upper(k.code) then
    return json_build_object('fehler','code');
  end if;
  if length(trim(coalesce(p_name,''))) < 2 or length(trim(coalesce(p_klasse,''))) < 1 then
    return json_build_object('fehler','angaben');
  end if;
  kl := left(trim(p_klasse),12);
  select * into a from klausur_abgaben where klausur = k.id and klasse = kl and lower(trim(name)) = lower(trim(p_name));
  if found then
    if a.abgegeben is not null then return json_build_object('fehler','schon_abgegeben'); end if;
  else
    -- Version A, B, C, D der Reihe nach je Klasse (in der Reihenfolge, wie die Schüler starten)
    v := chr(65 + (select count(*)::int % 4 from klausur_abgaben where klausur = k.id and klasse = kl));
    insert into klausur_abgaben(klausur, klasse, name, version)
    values (k.id, kl, left(trim(p_name),60), v) returning * into a;
  end if;
  return json_build_object(
    'sitzung', a.id, 'version', a.version, 'titel', k.titel, 'untertitel', k.untertitel, 'minuten', k.minuten, 'motiv', k.motiv,
    'beginn', (extract(epoch from a.beginn) * 1000)::bigint,
    'jetzt', (extract(epoch from clock_timestamp()) * 1000)::bigint,
    'fragen', k.fragen);
end $$;

-- 2) Ereignis melden (App verlassen, Kopieren, Split View ...), damit du es live siehst.
create or replace function klausur_ereignis(p_sitzung uuid, p_art text, p_info text) returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from klausur_abgaben where id = p_sitzung and abgegeben is null) then return false; end if;
  if (select count(*) from klausur_ereignisse where abgabe = p_sitzung) >= 300 then return false; end if;
  insert into klausur_ereignisse(abgabe, art, info) values (p_sitzung, left(coalesce(p_art,''),20), left(coalesce(p_info,''),200));
  return true;
end $$;

-- 3) Abgeben: der Server wertet aus und notiert, welche Köder-Option (siehe Klausur-Skill) zur Version gehört. Liefert nur dann Punkte zurück, wenn die Klausur "zeige_ergebnis" hat.
create or replace function klausur_abgeben(p_sitzung uuid, p_antworten jsonb, p_bonus text) returns json
language plpgsql security definer set search_path = public as $$
declare a klausur_abgaben%rowtype; k klausuren%rowtype; f jsonb; fid text; richtig int[]; got int[]; ok boolean;
        erg jsonb := '{}'; kd jsonb := '{}'; pk numeric := 0; mx numeric := 0; pt numeric;
begin
  select * into a from klausur_abgaben where id = p_sitzung for update;
  if not found then return json_build_object('fehler','sitzung'); end if;
  if a.abgegeben is not null then return json_build_object('fehler','schon_abgegeben'); end if;
  if length(coalesce(p_antworten::text,'')) > 30000 then
    return json_build_object('fehler','zu_gross');
  end if;
  select * into k from klausuren where id = a.klausur;
  for f in select * from jsonb_array_elements(k.fragen) loop
    if f->>'typ' = 'mc' then
      fid := f->>'id'; pt := coalesce((f->>'pt')::numeric, 1); mx := mx + pt;
      select coalesce(array_agg(x::int order by x::int), '{}') into richtig from jsonb_array_elements_text(coalesce(k.schluessel->fid,'[]'::jsonb)) x;
      got := '{}';
      if jsonb_typeof(p_antworten->fid) = 'array' then
        select coalesce(array_agg(distinct x::int order by x::int), '{}') into got from jsonb_array_elements_text(p_antworten->fid) x where x ~ '^[0-9]+$';
      end if;
      ok := (cardinality(got) > 0 and got = richtig);
      erg := erg || jsonb_build_object(fid, ok);
      if f->'koeder'->>a.version is not null then kd := kd || jsonb_build_object(fid, (f->'koeder'->>a.version)::int); end if;
      if ok then pk := pk + pt; end if;
    end if;
  end loop;
  update klausur_abgaben set
    abgegeben = now(), verspaetet = (now() > beginn + make_interval(mins => k.minuten + 2)),
    antworten = coalesce(p_antworten,'{}'), koeder = kd, ergebnis = erg,
    punkte = pk, max_punkte = mx, bonus_text = left(coalesce(p_bonus,''), 2000)
  where id = a.id;
  if k.zeige_ergebnis then return json_build_object('ok', true, 'punkte', pk, 'max', mx); end if;
  return json_build_object('ok', true);
end $$;

revoke all on function klausur_start(text,text,text,text), klausur_ereignis(uuid,text,text), klausur_abgeben(uuid,jsonb,text) from public;
grant execute on function klausur_start(text,text,text,text), klausur_ereignis(uuid,text,text), klausur_abgeben(uuid,jsonb,text) to anon, authenticated;
