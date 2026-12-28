-- Update 8: Sterne fürs Wiederholen und Klassenziel
-- Supabase > SQL Editor > New query > alles einfügen > Run (darf mehrfach ausgeführt werden)
-- Stern: ein selbst gebuchter Test oder Spiel wird nach mindestens 3 Tagen mit mindestens 80 % wiederholt.
-- 5 Sterne in einem Lernfeld = 1 Punkt (Eintrag „LF3 · Sternepunkt 1“), höchstens 10 Punkte je Lernfeld.

create table if not exists pk_sterne (
  id uuid primary key default gen_random_uuid(),
  schueler_id uuid not null references pk_schueler(id) on delete cascade,
  titel text not null,
  datum date not null default current_date,
  erstellt timestamptz default now(),
  unique (schueler_id, titel, datum)
);
create table if not exists pk_ziel (
  klasse text primary key,
  ziel int not null check (ziel > 0),
  belohnung text not null default '',
  seit date not null default current_date
);
alter table pk_sterne enable row level security;
alter table pk_ziel enable row level security;
revoke all on pk_sterne, pk_ziel from anon;
grant select, insert, update, delete on pk_sterne, pk_ziel to authenticated;
drop policy if exists "lehrkraft pk_sterne" on pk_sterne;
create policy "lehrkraft pk_sterne" on pk_sterne for all to authenticated using (true) with check (true);
drop policy if exists "lehrkraft pk_ziel" on pk_ziel;
create policy "lehrkraft pk_ziel" on pk_ziel for all to authenticated using (true) with check (true);

create or replace function pk_ueben(p_code text, p_titel text, p_anteil numeric) returns text
language plpgsql security definer set search_path = public as $$
declare sid uuid; alt record; zuletzt date; fach text; n int; t text;
begin
  select id into sid from pk_schueler where code = upper(trim(p_code)) for update;
  if sid is null then return 'code'; end if;
  if p_anteil is null or p_anteil < 0.8 or p_anteil > 1 then return 'nein'; end if;
  select * into alt from pk_eintraege where schueler_id = sid and titel = p_titel and quelle = 'auto' limit 1;
  if not found then return 'nein'; end if;
  select greatest(alt.erstellt::date, coalesce(max(datum), alt.erstellt::date)) into zuletzt from pk_sterne where schueler_id = sid and titel = p_titel;
  if current_date - zuletzt < 3 then return 'warten'; end if;
  insert into pk_sterne(schueler_id, titel) values (sid, p_titel) on conflict do nothing;
  fach := substring(p_titel from '^(LF[0-9]+|LFX|ENG|WiSo[0-9]|WPF-[A-Za-z]+) ');
  if fach is null then return 'stern'; end if;
  select count(*) into n from pk_sterne where schueler_id = sid and titel like fach || ' %';
  if n % 5 = 0 and n <= 50 then
    t := fach || ' · Sternepunkt ' || (n / 5);
    if not exists (select 1 from pk_eintraege where schueler_id = sid and titel = t) then
      insert into pk_eintraege(schueler_id, kategorie, titel, punkte, max_punkte, quelle) values (sid, 'aufgabe', t, 1, 1, 'auto');
      return 'punkt';
    end if;
  end if;
  return 'stern';
end $$;
revoke all on function pk_ueben(text, text, numeric) from public;
grant execute on function pk_ueben(text, text, numeric) to anon, authenticated;

create or replace function pk_konto(p_code text) returns json
language sql security definer set search_path = public as $$
  select json_build_object(
    'kuerzel', s.kuerzel,
    'klasse', s.klasse,
    'klausuren', coalesce((select json_object_agg(x.lf, x.klausuren) from pk_einstellungen x where x.klasse = s.klasse), '{}'::json),
    'eintraege', coalesce((select json_agg(json_build_object('kategorie',e.kategorie,'titel',e.titel,'punkte',e.punkte,'max',e.max_punkte,'datum',e.datum,'quelle',e.quelle) order by e.datum desc, e.erstellt desc)
                           from pk_eintraege e where e.schueler_id = s.id), '[]'::json),
    'eigene', coalesce((select json_agg(json_build_object('id',g.id,'titel',g.titel,'notiz',g.notiz,'punkte',g.punkte,'erstellt',g.erstellt) order by g.erstellt desc)
                        from pk_eigene g where g.schueler_id = s.id), '[]'::json),
    'sterne', coalesce((select json_agg(json_build_object('titel',t.titel,'datum',t.datum) order by t.datum desc) from pk_sterne t where t.schueler_id = s.id), '[]'::json),
    'ziel', (select json_build_object('ziel', z.ziel, 'belohnung', z.belohnung,
               'stand', (select count(*) from pk_sterne t join pk_schueler m on m.id = t.schueler_id where m.klasse = s.klasse and t.datum >= z.seit))
             from pk_ziel z where z.klasse = s.klasse)
  )
  from pk_schueler s where s.code = upper(trim(p_code));
$$;
