-- Update 9: „Mein Stand“ im Tagesplan (was ist erledigt, was fehlt noch)
-- Supabase > SQL Editor > New query > alles einfügen > Run (darf mehrfach ausgeführt werden)
-- Gespeichert wird je Schülercode: Datum, Bezeichnung und Link des Auftrags, erledigt ja/nein. Keine Namen außer dem vorhandenen Kürzel.

create table if not exists pk_stand (
  schueler_id uuid not null references pk_schueler(id) on delete cascade,
  datum date not null,
  k text not null,                    -- Kennung des Auftrags (Datei bzw. Bezeichnung)
  titel text not null,
  url text not null default '',
  erledigt boolean not null default false,
  geaendert timestamptz not null default now(),
  primary key (schueler_id, datum, k)
);
alter table pk_stand enable row level security;
revoke all on pk_stand from anon;
grant select, delete on pk_stand to authenticated;
drop policy if exists "lehrkraft pk_stand" on pk_stand;
create policy "lehrkraft pk_stand" on pk_stand for all to authenticated using (true) with check (true);

-- p_items: [{"k":…,"t":…,"u":…,"d":true|false|null}]  (null = Stand auf dem Server behalten)
create or replace function pk_stand_sync(p_code text, p_datum date, p_items jsonb) returns json
language plpgsql security definer set search_path = public as $$
declare s record; x jsonb; v_k text; v_t text; v_d boolean;
begin
  select id, kuerzel into s from pk_schueler where code = upper(trim(p_code));
  if not found then return json_build_object('status','code'); end if;
  delete from pk_stand where schueler_id = s.id and datum < current_date - 120;
  if p_datum between current_date - 60 and current_date + 30 and jsonb_typeof(p_items) = 'array'
     and jsonb_array_length(p_items) <= 40 and (select count(*) from pk_stand where schueler_id = s.id) < 1500 then
    for x in select * from jsonb_array_elements(p_items) loop
      v_k := left(coalesce(x->>'k',''), 300);
      v_t := left(trim(coalesce(x->>'t','')), 160);
      v_d := case x->>'d' when 'true' then true when 'false' then false end;
      continue when v_k = '' or v_t = '';
      insert into pk_stand(schueler_id, datum, k, titel, url, erledigt)
      values (s.id, p_datum, v_k, v_t, left(coalesce(x->>'u',''), 500), coalesce(v_d, false))
      on conflict (schueler_id, datum, k) do update
        set titel = excluded.titel, url = excluded.url, erledigt = coalesce(v_d, pk_stand.erledigt), geaendert = now();
      if v_d = false then update pk_stand set erledigt = false where schueler_id = s.id and k = v_k; end if;
    end loop;
  end if;
  return json_build_object('status','ok','kuerzel', s.kuerzel,
    'items', coalesce((select json_agg(json_build_object('datum',t.datum,'k',t.k,'t',t.titel,'u',t.url,'d',t.erledigt) order by t.datum desc, t.titel)
                       from pk_stand t where t.schueler_id = s.id and t.datum >= current_date - 60), '[]'::json));
end $$;
revoke all on function pk_stand_sync(text, date, jsonb) from public;
grant execute on function pk_stand_sync(text, date, jsonb) to anon, authenticated;

-- Smiley-Frage am Ende der Stunde („Wie gut hast du das heute verstanden?“, 4 = sehr gut … 1 = gar nicht)
create table if not exists pk_stimmung (
  schueler_id uuid not null references pk_schueler(id) on delete cascade,
  datum date not null,
  wert int not null check (wert between 1 and 4),
  primary key (schueler_id, datum)
);
alter table pk_stimmung enable row level security;
revoke all on pk_stimmung from anon;
grant select, delete on pk_stimmung to authenticated;
drop policy if exists "lehrkraft pk_stimmung" on pk_stimmung;
create policy "lehrkraft pk_stimmung" on pk_stimmung for all to authenticated using (true) with check (true);

create or replace function pk_stimmung_senden(p_code text, p_datum date, p_wert int) returns text
language plpgsql security definer set search_path = public as $$
declare sid uuid;
begin
  select id into sid from pk_schueler where code = upper(trim(p_code));
  if sid is null then return 'code'; end if;
  if p_wert is null or p_wert not between 1 and 4 or p_datum is null or p_datum not between current_date - 60 and current_date + 30 then return 'nein'; end if;
  insert into pk_stimmung(schueler_id, datum, wert) values (sid, p_datum, p_wert)
  on conflict (schueler_id, datum) do update set wert = excluded.wert;
  return 'ok';
end $$;
revoke all on function pk_stimmung_senden(text, date, int) from public;
grant execute on function pk_stimmung_senden(text, date, int) to anon, authenticated;

-- Klassenbalken am Smartboard: nur Summen, keine Namen; Zahlen erst ab 3 Personen.
create or replace function pk_stand_klasse(p_klasse text, p_datum date) returns json
language sql security definer set search_path = public as $$
  select case when count(distinct t.schueler_id) >= 3
    then json_build_object('personen', count(distinct t.schueler_id), 'erledigt', count(*) filter (where t.erledigt), 'gesamt', count(*))
    else json_build_object('personen', count(distinct t.schueler_id)) end
  from pk_stand t join pk_schueler s on s.id = t.schueler_id
  where s.klasse = p_klasse and t.datum = p_datum;
$$;
revoke all on function pk_stand_klasse(text, date) from public;
grant execute on function pk_stand_klasse(text, date) to anon, authenticated;
