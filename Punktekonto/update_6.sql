-- Update 6: Abgabedatum bei "Meine Abgaben" und Buchung aus den Fachgesprächen (mit PIN)
-- Danach EINMAL die eigene PIN festlegen, siehe ganz unten.
-- Supabase > SQL Editor > New query > alles einfügen > Run (darf mehrfach ausgeführt werden)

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

create or replace function pk_abgabe_liste(p_code text) returns json
language sql security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object('lf',a.lf,'modul',a.modul,'art',a.art,'status',a.status,'punkte',a.punkte,'hinweis',a.hinweis,'erstellt',a.erstellt)
                           order by a.geaendert desc), '[]'::json)
  from pk_abgaben a join pk_schueler s on s.id = a.schueler_id
  where s.code = upper(trim(p_code));
$$;

-- ===== Fachgespräche: Buchung nur mit der PIN der Lehrkraft =====
-- Die PIN steht nur in der Datenbank. Nach 10 falschen Eingaben ist die Buchung 15 Minuten gesperrt.
create table if not exists pk_fg_pin (
  id int primary key check (id = 1),
  pin text not null,
  fehler int not null default 0,
  seit timestamptz,
  gesperrt_bis timestamptz
);
alter table pk_fg_pin enable row level security;
revoke all on pk_fg_pin from anon, authenticated;

create or replace function pk_fg_buchen(p_pin text, p_code text, p_titel text, p_punkte numeric, p_max numeric) returns text
language plpgsql security definer set search_path = public as $$
declare g record; sid uuid; alt record; n int;
begin
  select * into g from pk_fg_pin where id = 1 for update;
  if not found or g.pin !~ '^[0-9]{6,10}$' or g.pin = '000000' then return 'keinpin'; end if;
  if g.gesperrt_bis > now() then return 'gesperrt'; end if;
  if p_pin is distinct from g.pin then
    n := case when g.seit > now() - interval '15 minutes' then g.fehler + 1 else 1 end;
    update pk_fg_pin set fehler = case when n >= 10 then 0 else n end,
      seit = case when n = 1 then now() else seit end,
      gesperrt_bis = case when n >= 10 then now() + interval '15 minutes' end where id = 1;
    return 'pin';
  end if;
  update pk_fg_pin set fehler = 0, gesperrt_bis = null where id = 1;
  if p_max is null or p_max <= 0 or p_max > 100 or p_punkte is null or p_punkte < 0 or p_punkte > p_max
     or length(trim(coalesce(p_titel,''))) = 0 then return 'ungueltig'; end if;
  select id into sid from pk_schueler where code = upper(trim(p_code));
  if sid is null then return 'code'; end if;
  select * into alt from pk_eintraege where schueler_id = sid and titel = left(trim(p_titel),120) limit 1;
  if found then
    if alt.quelle <> 'auto' then return 'vorhanden'; end if;
    if p_punkte > alt.punkte then update pk_eintraege set punkte = p_punkte, max_punkte = p_max, datum = current_date where id = alt.id; end if;
    return 'ok';
  end if;
  insert into pk_eintraege(schueler_id, kategorie, titel, punkte, max_punkte, quelle)
  values (sid, 'fachgespraech', left(trim(p_titel),120), p_punkte, p_max, 'auto');
  return 'ok';
end $$;
revoke all on function pk_fg_buchen(text,text,text,numeric,numeric) from public;
grant execute on function pk_fg_buchen(text,text,text,numeric,numeric) to anon, authenticated;

-- ===== PIN festlegen (einmal, in einem eigenen Lauf) =====
-- 000000 durch deine eigene PIN ersetzen (6 bis 10 Ziffern), die Zeile ohne die zwei Striche ausführen:
-- insert into pk_fg_pin(id, pin) values (1, '000000') on conflict (id) do update set pin = excluded.pin, fehler = 0, gesperrt_bis = null;
