-- Fotos hochladen (Stufe 1) und KI-Prüfung (Stufe 2)
-- Einmalig in Supabase ausführen: SQL Editor > New query > alles einfügen > Run (darf mehrfach ausgeführt werden).
-- Voraussetzung: Punktekonto/setup.sql wurde schon ausgeführt.

create table if not exists pk_abgaben (
  id uuid primary key default gen_random_uuid(),
  schueler_id uuid not null references pk_schueler(id) on delete cascade,
  lf text not null,
  modul int not null,
  art text not null check (art in ('arbeitsblatt','arbeitsheft')),
  bilder jsonb not null default '[]'::jsonb,   -- verkleinerte Fotos; werden nach deiner Prüfung gelöscht
  status text not null default 'offen' check (status in ('offen','bewertet','nochmal')),
  punkte numeric,
  hinweis text,
  ki_versuche int not null default 0,
  geprueft boolean not null default false,     -- hat die Lehrkraft angesehen?
  erstellt timestamptz default now(),
  geaendert timestamptz default now(),
  unique (schueler_id, lf, modul, art)
);
alter table pk_abgaben enable row level security;
revoke all on pk_abgaben from anon;
grant select, insert, update, delete on pk_abgaben to authenticated;
drop policy if exists "lehrkraft pk_abgaben" on pk_abgaben;
create policy "lehrkraft pk_abgaben" on pk_abgaben for all to authenticated using (true) with check (true);

-- Schalter für die KI-Prüfung: 'aus' (Start), 'test' (nur Konten, deren Kürzel mit "Test" beginnt), 'an'
create table if not exists pk_ki (
  id int primary key check (id = 1),
  modus text not null default 'aus' check (modus in ('aus','test','an'))
);
insert into pk_ki(id, modus) values (1, 'aus') on conflict (id) do nothing;
alter table pk_ki enable row level security;
revoke all on pk_ki from anon;
grant select, update on pk_ki to authenticated;
drop policy if exists "lehrkraft pk_ki" on pk_ki;
create policy "lehrkraft pk_ki" on pk_ki for all to authenticated using (true) with check (true);

-- Schüler: Fotos abgeben. Rückgabe: {"status": "ok"|"code"|"ungueltig"|"vorhanden"|"voll", "id": ..., "ki": true|false}
create or replace function pk_abgabe_senden(p_code text, p_lf text, p_modul int, p_art text, p_bilder jsonb) returns json
language plpgsql security definer set search_path = public as $$
declare s record; alt record; aid uuid; m text; ki boolean;
begin
  select * into s from pk_schueler where code = upper(trim(p_code));
  if not found then return json_build_object('status','code'); end if;
  if p_lf !~ '^LF([3-9]|10)$' or p_modul is null or p_modul < 1 or p_modul > 18 or p_art not in ('arbeitsblatt','arbeitsheft')
     or jsonb_typeof(p_bilder) is distinct from 'array' then return json_build_object('status','ungueltig'); end if;
  if jsonb_array_length(p_bilder) < 1 or jsonb_array_length(p_bilder) > 6
     or exists (select 1 from jsonb_array_elements(p_bilder) b
                where jsonb_typeof(b) <> 'string' or length(b #>> '{}') > 900000 or (b #>> '{}') !~ '^[A-Za-z0-9+/=]+$')
     then return json_build_object('status','ungueltig'); end if;
  -- Platz sparen und Missbrauch begrenzen: höchstens 30 ungeprüfte Abgaben je Person
  if (select count(*) from pk_abgaben where schueler_id = s.id and jsonb_array_length(bilder) > 0) >= 30 then
    return json_build_object('status','voll'); end if;
  if exists (select 1 from pk_eintraege e where e.schueler_id = s.id and e.quelle <> 'auto'
             and e.titel = p_lf || ' M' || p_modul || ' · ' || initcap(p_art)) then
    return json_build_object('status','vorhanden'); end if;
  select * into alt from pk_abgaben where schueler_id = s.id and lf = p_lf and modul = p_modul and art = p_art;
  if found then
    if alt.status <> 'nochmal' then return json_build_object('status','vorhanden'); end if;
    update pk_abgaben set bilder = p_bilder, status = 'offen', geprueft = false, erstellt = now(), geaendert = now() where id = alt.id;
    aid := alt.id;
  else
    insert into pk_abgaben(schueler_id, lf, modul, art, bilder) values (s.id, p_lf, p_modul, p_art, p_bilder) returning id into aid;
  end if;
  select modus into m from pk_ki where id = 1;
  ki := p_art = 'arbeitsblatt' and coalesce(alt.ki_versuche, 0) < 3
        and (m = 'an' or (m = 'test' and s.kuerzel ilike 'test%'));
  return json_build_object('status','ok','id',aid,'ki',coalesce(ki,false));
end $$;

-- Schüler: Stand der eigenen Abgaben (ohne Fotos)
create or replace function pk_abgabe_liste(p_code text) returns json
language sql security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object('lf',a.lf,'modul',a.modul,'art',a.art,'status',a.status,'punkte',a.punkte,'hinweis',a.hinweis,'erstellt',a.erstellt)
                           order by a.geaendert desc), '[]'::json)
  from pk_abgaben a join pk_schueler s on s.id = a.schueler_id
  where s.code = upper(trim(p_code));
$$;

revoke all on function pk_abgabe_senden(text,text,int,text,jsonb), pk_abgabe_liste(text) from public;
grant execute on function pk_abgabe_senden(text,text,int,text,jsonb), pk_abgabe_liste(text) to anon, authenticated;
