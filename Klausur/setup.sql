-- Klausur-System (iPad): einmalig in Supabase ausführen:
-- SQL Editor > New query > alles einfügen > Run (darf mehrfach ausgeführt werden)
--
-- Prinzip: Fragen UND Lösungsschlüssel liegen nur hier in der Datenbank, nie im öffentlichen HTML.
--   * Schüler (anon) haben KEINEN direkten Tabellenzugriff, nur die Funktionen unten.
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
  sprachhilfe boolean not null default false,   -- true = Schüler können Übersetzungen der Aufgaben einblenden (fragen[].uebersetzung)
  beendet boolean not null default false,      -- true = Lehrkraft hat die Klausur für alle beendet
  zuschlaege jsonb not null default '{}',       -- Zeitzuschlag (Nachteilsausgleich): {"vorname nachname": Minuten} (Kleinbuchstaben)
  fragen jsonb not null default '[]',           -- [{id,nr,typ:'mc'|'num'|'zuordnung'|'text',text,optionen:[...],items:[...],pt,quelle,modul,uebersetzung}]
  schluessel jsonb not null default '{}',       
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
  antworten jsonb not null default '{}',        -- mc [Nr] | num 'Text' | zuordnung {Punkt:Nr} (bei Zwischenstand laufend aktualisiert)
  koeder jsonb not null default '{}',           -- {frageId:Optionsnummer} = die falsche "Köder"-Option dieser Version (aus fragen[].koeder)
  ergebnis jsonb not null default '{}',         -- {frageId:true|false} (automatisch)
  punkte numeric,                               -- automatisch (ohne Bonus)
  max_punkte numeric,
  bonus_text text not null default '',
  bonus_punkte numeric,                         -- von dir vergeben
  punkte_je jsonb not null default '{}',        -- {frageId:Punkte} automatisch (auch Teilpunkte bei Zuordnung)
  korrektur jsonb not null default '{}',        -- {frageId:Punkte} wenn du die Auswertung überschreibst
  zuschlag_min int not null default 0,          -- Zeitzuschlag in Minuten für diese Person
  letzter_stand timestamptz,                    -- letzter Zwischenstand vom iPad
  beantwortet int not null default 0,           -- Zahl beantworteter Aufgaben beim letzten Zwischenstand
  geprueft boolean not null default false,
  notiz text not null default ''
);
-- Aktualisierung einer früheren Fassung: Spalten ergänzen bzw. entfernen
alter table klausuren add column if not exists sprachhilfe boolean not null default false;
alter table klausuren add column if not exists beendet boolean not null default false;
alter table klausuren add column if not exists zuschlaege jsonb not null default '{}';
alter table klausur_abgaben add column if not exists punkte_je jsonb not null default '{}';
alter table klausur_abgaben add column if not exists zuschlag_min int not null default 0;
alter table klausur_abgaben add column if not exists letzter_stand timestamptz;
alter table klausur_abgaben add column if not exists beantwortet int not null default 0;
alter table klausuren add column if not exists motiv text not null default '';
alter table klausuren add column if not exists motiv_seit timestamptz;
alter table klausur_abgaben drop column if exists platz cascade;
drop function if exists klausur_start(text,text,text,text,int);
create index if not exists klausur_abgaben_klausur on klausur_abgaben(klausur);
-- Doppelte Namen (aus der Fassung mit Platznummer, z. B. Testeinträge) bereinigen: je Name bleibt die abgegebene bzw. neueste Zeile
delete from klausur_abgaben a using klausur_abgaben b
where a.klausur = b.klausur and a.klasse = b.klasse and lower(trim(a.name)) = lower(trim(b.name)) and a.id <> b.id
  and (coalesce(a.abgegeben, '-infinity'::timestamptz), a.beginn, a.id::text) < (coalesce(b.abgegeben, '-infinity'::timestamptz), b.beginn, b.id::text);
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

-- 1) Klausur starten (oder nach Neuladen/Absturz/Gerätewechsel wieder aufnehmen). Liefert die Fragen OHNE Lösungen
--    (Übersetzungen nur, wenn "sprachhilfe" an ist) und den zuletzt gespeicherten Zwischenstand.
create or replace function klausur_start(p_klausur text, p_code text, p_klasse text, p_name text) returns json
language plpgsql security definer set search_path = public as $$
declare k klausuren%rowtype; a klausur_abgaben%rowtype; v text; kl text; zm int; fr jsonb;
begin
  select * into k from klausuren where id = p_klausur;
  if not found or not k.aktiv or k.code = '' or upper(trim(p_code)) <> upper(k.code) then
    return json_build_object('fehler','code');
  end if;
  if length(trim(coalesce(p_name,''))) < 2 or length(trim(coalesce(p_klasse,''))) < 1 then
    return json_build_object('fehler','angaben');
  end if;
  kl := left(trim(p_klasse),12);
  zm := case when (k.zuschlaege->>lower(trim(p_name))) ~ '^[0-9]{1,3}$' then (k.zuschlaege->>lower(trim(p_name)))::int else 0 end;
  select * into a from klausur_abgaben where klausur = k.id and klasse = kl and lower(trim(name)) = lower(trim(p_name));
  if found then
    if a.abgegeben is not null then return json_build_object('fehler','schon_abgegeben'); end if;
    if a.zuschlag_min = 0 and zm > 0 then update klausur_abgaben set zuschlag_min = zm where id = a.id returning * into a; end if;
  else
    -- Version A, B, C, D der Reihe nach je Klasse (in der Reihenfolge, wie die Schüler starten)
    v := chr(65 + (select count(*)::int % 4 from klausur_abgaben where klausur = k.id and klasse = kl));
    insert into klausur_abgaben(klausur, klasse, name, version, zuschlag_min)
    values (k.id, kl, left(trim(p_name),60), v, zm) returning * into a;
  end if;
  if k.sprachhilfe then fr := k.fragen;
  else select coalesce(jsonb_agg(f - 'uebersetzung' order by o), '[]'::jsonb) into fr from jsonb_array_elements(k.fragen) with ordinality t(f,o);
  end if;
  return json_build_object(
    'sitzung', a.id, 'version', a.version, 'titel', k.titel, 'untertitel', k.untertitel,
    'minuten', k.minuten + a.zuschlag_min, 'zuschlag', a.zuschlag_min, 'motiv', k.motiv, 'sprachhilfe', k.sprachhilfe,
    'beginn', (extract(epoch from a.beginn) * 1000)::bigint,
    'jetzt', (extract(epoch from clock_timestamp()) * 1000)::bigint,
    'antworten', a.antworten, 'bonus', a.bonus_text,
    'fragen', fr);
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

-- 3) Zwischenstand (alle ~25 s vom iPad): speichert die Antworten (Absicherung bei Absturz), zeigt dir live den Fortschritt
--    und liefert Zeit (inkl. Zuschlag) und "beendet" zurück.
create or replace function klausur_zwischenstand(p_sitzung uuid, p_antworten jsonb, p_bonus text) returns json
language plpgsql security definer set search_path = public as $$
declare a klausur_abgaben%rowtype; k klausuren%rowtype; n int := 0;
begin
  select * into a from klausur_abgaben where id = p_sitzung for update;
  if not found then return json_build_object('fehler','sitzung'); end if;
  if a.abgegeben is not null then return json_build_object('abgegeben', true); end if;
  select * into k from klausuren where id = a.klausur;
  if jsonb_typeof(p_antworten) = 'object' and length(p_antworten::text) <= 30000 then
    select count(*)::int into n from jsonb_each(p_antworten) e
      where e.value not in ('[]'::jsonb, '""'::jsonb, '{}'::jsonb, 'null'::jsonb);
    update klausur_abgaben set antworten = p_antworten, bonus_text = left(coalesce(p_bonus,''), 2000),
      letzter_stand = now(), beantwortet = n where id = a.id;
  end if;
  return json_build_object('ok', true, 'beendet', k.beendet,
    'minuten', k.minuten + a.zuschlag_min,
    'beginn', (extract(epoch from a.beginn) * 1000)::bigint,
    'jetzt', (extract(epoch from clock_timestamp()) * 1000)::bigint);
end $$;

-- 4) Intern: Auswertung (nur von klausur_abgeben / klausur_erzwingen aufgerufen, nicht frei zugänglich).
--    mc: Menge der angekreuzten Optionen = Schlüssel; num: Zahl innerhalb der Toleranz (Komma/€/% werden verstanden);
--    zuordnung: anteilige Punkte je richtiger Zuordnung; notiert die Köder-Option dieser Version.
create or replace function klausur_abschliessen(p_sitzung uuid, p_antworten jsonb, p_bonus text, p_spaet boolean) returns json
language plpgsql security definer set search_path = public as $$
declare a klausur_abgaben%rowtype; k klausuren%rowtype; f jsonb; fid text; typ text; richtig int[]; got int[]; ok boolean;
        erg jsonb := '{}'; kd jsonb := '{}'; pje jsonb := '{}'; pk numeric := 0; mx numeric := 0; pt numeric; p numeric;
        s text; v numeric; c int; nn int; it text; sk jsonb; ant jsonb := coalesce(p_antworten,'{}'::jsonb);
begin
  select * into a from klausur_abgaben where id = p_sitzung for update;
  if not found then return json_build_object('fehler','sitzung'); end if;
  if a.abgegeben is not null then return json_build_object('fehler','schon_abgegeben'); end if;
  if jsonb_typeof(ant) <> 'object' or length(ant::text) > 30000 then return json_build_object('fehler','zu_gross'); end if;
  select * into k from klausuren where id = a.klausur;
  for f in select * from jsonb_array_elements(k.fragen) loop
    fid := f->>'id'; typ := f->>'typ'; pt := coalesce((f->>'pt')::numeric, 1); sk := k.schluessel->fid;
    if typ = 'mc' then
      mx := mx + pt;
      select coalesce(array_agg(x::int order by x::int), '{}') into richtig from jsonb_array_elements_text(coalesce(sk,'[]'::jsonb)) x;
      got := '{}';
      if jsonb_typeof(ant->fid) = 'array' then
        select coalesce(array_agg(distinct x::int order by x::int), '{}') into got from jsonb_array_elements_text(ant->fid) x where x ~ '^[0-9]+$';
      end if;
      ok := (cardinality(got) > 0 and got = richtig); p := case when ok then pt else 0 end;
      if f->'koeder'->>a.version is not null then kd := kd || jsonb_build_object(fid, (f->'koeder'->>a.version)::int); end if;
    elsif typ = 'num' then
      mx := mx + pt; ok := false;
      s := case when jsonb_typeof(ant->fid) in ('string','number') then ant->>fid else '' end;
      s := regexp_replace(s, '[^0-9,.\-]', '', 'g');
      if s ~ '^-?[0-9]{1,3}(\.[0-9]{3})+(,[0-9]+)?$' then s := replace(replace(s,'.',''),',','.');
      else s := replace(s, ',', '.'); end if;
      if s ~ '^-?[0-9]+(\.[0-9]+)?$' and sk ? 'wert' then
        v := s::numeric;
        ok := abs(v - (sk->>'wert')::numeric) <= coalesce((sk->>'tol')::numeric, 0) + 0.0000001;
      end if;
      p := case when ok then pt else 0 end;
    elsif typ = 'zuordnung' then
      mx := mx + pt; c := 0; nn := 0;
      for it in select jsonb_object_keys(coalesce(sk,'{}'::jsonb)) loop
        nn := nn + 1;
        if jsonb_typeof(ant->fid) = 'object' and (ant->fid->>it) = (sk->>it) then c := c + 1; end if;
      end loop;
      ok := (nn > 0 and c = nn); p := case when nn > 0 then round(pt * c / nn, 2) else 0 end;
    else
      continue;
    end if;
    erg := erg || jsonb_build_object(fid, ok); pje := pje || jsonb_build_object(fid, p); pk := pk + p;
  end loop;
  update klausur_abgaben set
    abgegeben = now(), verspaetet = p_spaet or (now() > beginn + make_interval(mins => k.minuten + zuschlag_min + 2)),
    antworten = ant, koeder = kd, ergebnis = erg, punkte_je = pje, punkte = pk, max_punkte = mx,
    bonus_text = left(coalesce(p_bonus,''), 2000)
  where id = a.id;
  if k.zeige_ergebnis then return json_build_object('ok', true, 'punkte', pk, 'max', mx); end if;
  return json_build_object('ok', true);
end $$;

-- 5) Abgeben (Schüler).
create or replace function klausur_abgeben(p_sitzung uuid, p_antworten jsonb, p_bonus text) returns json
language plpgsql security definer set search_path = public as $$
begin
  return klausur_abschliessen(p_sitzung, p_antworten, p_bonus, false);
end $$;

-- 6) Nur Lehrkraft: gespeicherten Zwischenstand auswerten (iPad abgestürzt/ausgeschaltet) – einzeln oder für alle offenen Abgaben.
create or replace function klausur_erzwingen(p_id uuid) returns json
language plpgsql security definer set search_path = public as $$
declare a klausur_abgaben%rowtype; r json;
begin
  if auth.role() is distinct from 'authenticated' then return json_build_object('fehler','nur_lehrkraft'); end if;
  select * into a from klausur_abgaben where id = p_id;
  if not found then return json_build_object('fehler','sitzung'); end if;
  r := klausur_abschliessen(a.id, a.antworten, a.bonus_text, false);
  insert into klausur_ereignisse(abgabe, art, info) values (a.id, 'erzwungen', 'Zwischenstand von dir ausgewertet (letzter Stand '||coalesce(to_char(a.letzter_stand at time zone 'Europe/Berlin','HH24:MI:SS'),'keiner')||')');
  return r;
end $$;

create or replace function klausur_erzwingen_alle(p_klausur text) returns int
language plpgsql security definer set search_path = public as $$
declare a klausur_abgaben%rowtype; n int := 0;
begin
  if auth.role() is distinct from 'authenticated' then return 0; end if;
  for a in select * from klausur_abgaben where klausur = p_klausur and abgegeben is null loop
    perform klausur_erzwingen(a.id); n := n + 1;
  end loop;
  return n;
end $$;

revoke all on function klausur_start(text,text,text,text), klausur_ereignis(uuid,text,text), klausur_zwischenstand(uuid,jsonb,text),
  klausur_abschliessen(uuid,jsonb,text,boolean), klausur_abgeben(uuid,jsonb,text), klausur_erzwingen(uuid), klausur_erzwingen_alle(text) from public;
revoke all on function klausur_abschliessen(uuid,jsonb,text,boolean), klausur_erzwingen(uuid), klausur_erzwingen_alle(text) from anon, authenticated;
grant execute on function klausur_start(text,text,text,text), klausur_ereignis(uuid,text,text), klausur_zwischenstand(uuid,jsonb,text), klausur_abgeben(uuid,jsonb,text) to anon, authenticated;
grant execute on function klausur_erzwingen(uuid), klausur_erzwingen_alle(text) to authenticated;
