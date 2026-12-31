-- Möwen-Duell: einmalig in Supabase ausführen (SQL Editor > New query > alles einfügen > Run).
-- Darf mehrfach ausgeführt werden. Gespeichert werden nur Spitznamen, Themen und Antwort-Nummern.
-- Duelle, die 60 Tage nicht gespielt wurden, werden gelöscht.

create table if not exists md_duell (
  code     text primary key,
  themen   jsonb not null,
  name1    text not null,
  name2    text,
  tok1     text not null,
  tok2     text,
  runden   jsonb not null default '[]'::jsonb,
  revanche text,
  geaendert timestamptz not null default now()
);
-- Erweiterung: Klassen, Liga, Tafel-Duell
alter table md_duell add column if not exists klasse1 text;
alter table md_duell add column if not exists klasse2 text;
alter table md_duell add column if not exists tafel boolean not null default false;
alter table md_duell add column if not exists fertig timestamptz;
alter table md_duell add column if not exists suche boolean not null default false;
alter table md_duell add column if not exists art text;   -- null = normal, 'zp', 'ap'

create table if not exists md_liga (   -- je Woche, Klasse und Spitzname
  woche date not null, klasse text not null, name text not null,
  punkte int not null default 0, siege int not null default 0, duelle int not null default 0,
  primary key (woche, klasse, name)
);
alter table md_liga enable row level security;
revoke all on md_liga from anon, authenticated;

-- Lehrer-Einstellung: nur Stoff des 1. Lehrjahres (Standard) oder alles
create table if not exists md_einstellung (id int primary key check (id = 1), nur1 boolean not null);
insert into md_einstellung values (1, true) on conflict (id) do nothing;
alter table md_einstellung enable row level security;
revoke all on md_einstellung from anon, authenticated;

create or replace function md_einstellung() returns boolean
language sql stable security definer set search_path = public as $$ select nur1 from md_einstellung where id = 1; $$;

-- Ändern darf nur die angemeldete Lehrkraft.
create or replace function md_einstellen(p_nur1 boolean) returns boolean
language sql security definer set search_path = public as $$ update md_einstellung set nur1 = p_nur1 where id = 1 returning nur1; $$;
revoke all on function md_einstellen(boolean) from public, anon;
grant execute on function md_einstellen(boolean) to authenticated;

-- Themen, die in einem Duell gerade erlaubt sind. Die Prüfungs-Varianten haben feste Themen.
drop function if exists md_neu(text,jsonb,text,boolean);
drop function if exists md_zufall(text,text,jsonb);
create or replace function md_themen(p jsonb) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare erste constant text[] := array['LF1','LF2','LF3','LF4','LF5','WiSo1','WPF-Methoden','WPF-Grafiken','WPF-Rechenfit']; r jsonb;
begin
  if not md_einstellung() then return p; end if;
  select jsonb_agg(t) into r from jsonb_array_elements_text(p) t where t = any(erste);
  return coalesce(r, to_jsonb(erste));
end $$;
revoke all on function md_themen(jsonb) from public, anon, authenticated;

drop function if exists md_neu(text,jsonb);
create or replace function md_themen(p jsonb, p_art text) returns jsonb
language sql stable security definer set search_path = public as $$
  select case p_art when 'ap' then p when 'zp' then p else md_themen(p) end;
$$;
revoke all on function md_themen(jsonb,text) from public, anon, authenticated;
drop function if exists md_beitreten(text,text);
drop function if exists md_waehlen(text,text,text,jsonb);

create or replace function md_woche() returns date language sql stable as $$
  select date_trunc('week', now() at time zone 'Europe/Berlin')::date;
$$;
create or replace function md_buchen(p_klasse text, p_name text, p_punkte int, p_sieg int, p_duell int) returns void
language sql security definer set search_path = public as $$
  insert into md_liga(woche, klasse, name, punkte, siege, duelle)
  select md_woche(), p_klasse, p_name, p_punkte, p_sieg, p_duell where p_klasse is not null
  on conflict (woche, klasse, name) do update
    set punkte = md_liga.punkte + excluded.punkte, siege = md_liga.siege + excluded.siege, duelle = md_liga.duelle + excluded.duelle;
$$;
revoke all on function md_buchen(text,text,int,int,int) from public, anon, authenticated;

-- Liga dieser und der letzten Woche (Spitznamen nur von Leuten, die eine Klasse gewählt haben)
create or replace function md_rangliste() returns json
language sql security definer set search_path = public as $$
  select json_build_object('woche', md_woche(), 'zeilen', coalesce((
    select json_agg(json_build_object('woche', woche, 'klasse', klasse, 'name', name, 'punkte', punkte, 'siege', siege, 'duelle', duelle))
    from md_liga where woche >= md_woche() - 7), '[]'::json));
$$;

-- Kein direkter Zugriff auf die Tabelle, nur über die Funktionen unten.
alter table md_duell enable row level security;
revoke all on md_duell from anon, authenticated;

create or replace function md_code() returns text language plpgsql set search_path = public as $$
declare a constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; c text;
begin
  loop
    select string_agg(substr(a, 1 + floor(random()*length(a))::int, 1), '') into c from generate_series(1,6);
    exit when not exists (select 1 from md_duell where code = c);
  end loop;
  return c;
end $$;
revoke all on function md_code() from public, anon, authenticated;

create or replace function md_neu(p_name text, p_themen jsonb, p_klasse text default null, p_tafel boolean default false, p_art text default null) returns json
language plpgsql security definer set search_path = public as $$
declare c text; t text := gen_random_uuid()::text;
begin
  delete from md_duell where geaendert < now() - interval '60 days';
  delete from md_liga where woche < md_woche() - 60;
  if (select count(*) from md_duell) >= 5000 then raise exception 'voll'; end if;
  if length(trim(coalesce(p_name,''))) = 0 or jsonb_typeof(p_themen) <> 'array' or length(p_themen::text) > 400 then
    raise exception 'ungueltig';
  end if;
  c := md_code();
  insert into md_duell(code, themen, name1, tok1, klasse1, tafel, art) values (c, p_themen, left(trim(p_name),16), t, left(nullif(trim(p_klasse),''),8), coalesce(p_tafel,false),
    case when p_art in ('zp','ap') then p_art end);
  return json_build_object('code', c, 'token', t);
end $$;

create or replace function md_beitreten(p_code text, p_name text, p_klasse text default null) returns json
language plpgsql security definer set search_path = public as $$
declare t text := gen_random_uuid()::text; c text := upper(trim(p_code));
begin
  if length(trim(coalesce(p_name,''))) = 0 then raise exception 'ungueltig'; end if;
  update md_duell set name2 = left(trim(p_name),16), klasse2 = left(nullif(trim(p_klasse),''),8), tok2 = t, geaendert = now() where code = c and tok2 is null;
  if found then return json_build_object('code', c, 'token', t); end if;
  return json_build_object('fehler', case when exists (select 1 from md_duell where code = c) then 'voll' else 'fehlt' end);
end $$;

-- Gegner aus einer anderen Klasse: einem wartenden Duell beitreten, sonst selbst eines eröffnen und warten.
create or replace function md_zufall(p_name text, p_klasse text, p_themen jsonb, p_art text default null) returns json
language plpgsql security definer set search_path = public as $$
declare c text; t text := gen_random_uuid()::text; k text := left(nullif(trim(p_klasse),''),8); x json;
begin
  if length(trim(coalesce(p_name,''))) = 0 or k is null then raise exception 'ungueltig'; end if;
  perform pg_advisory_xact_lock(hashtext('md_zufall'));   -- damit zwei gleichzeitig Suchende sich finden
  select code into c from md_duell
    where suche and tok2 is null and klasse1 <> k and art is not distinct from p_art and geaendert > now() - interval '7 days'
    order by geaendert limit 1 for update skip locked;
  if c is not null then
    update md_duell set name2 = left(trim(p_name),16), klasse2 = k, tok2 = t, geaendert = now() where code = c;
    return json_build_object('code', c, 'token', t);
  end if;
  x := md_neu(p_name, p_themen, k, false, p_art);
  update md_duell set suche = true where code = x->>'code';
  return x;
end $$;

-- Die Antworten der anderen Person sieht man erst, wenn man die Runde selbst gespielt hat.
create or replace function md_holen(p_code text, p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare d md_duell; ich int; r jsonb;
begin
  select * into d from md_duell where code = upper(trim(p_code));
  if d.code is null then return json_build_object('fehler','fehlt'); end if;
  ich := case when p_token = d.tok1 then 1 when p_token = d.tok2 then 2 end;
  if ich is null then return json_build_object('fehler','fremd','name1',d.name1,'frei',d.tok2 is null,'tafel',d.tafel); end if;
  select coalesce(jsonb_agg(
           case when jsonb_array_length(e -> (case ich when 1 then 'a' else 'b' end)) < 3
                then jsonb_set(e, array[case ich when 1 then 'b' else 'a' end], '[]'::jsonb) else e end order by n), '[]'::jsonb)
    into r from jsonb_array_elements(d.runden) with ordinality as x(e, n);
  return json_build_object('code', d.code, 'ich', ich, 'name1', d.name1, 'name2', d.name2,
                           'themen', md_themen(d.themen, d.art), 'tafel', d.tafel, 'suche', d.suche, 'klasse_gegner', case ich when 1 then d.klasse2 else d.klasse1 end, 'runden', r, 'revanche', d.revanche);
end $$;

-- Runde eröffnen: Thema und drei Fragen. Person 1 wählt die Runden 1, 3, 5, Person 2 die Runden 2, 4, 6.
create or replace function md_waehlen(p_code text, p_token text, p_thema text, p_fragen jsonb, p_loesung jsonb default null) returns json
language plpgsql security definer set search_path = public as $$
declare d md_duell; ich int; n int;
begin
  select * into d from md_duell where code = upper(trim(p_code)) for update;
  ich := case when p_token = d.tok1 then 1 when p_token = d.tok2 then 2 end;
  if ich is null then return json_build_object('fehler','fremd'); end if;
  n := jsonb_array_length(d.runden);
  if n < 6 and ich = (case when n % 2 = 0 then 1 else 2 end)
     and (n = 0 or (jsonb_array_length(d.runden->(n-1)->'a') = 3 and jsonb_array_length(d.runden->(n-1)->'b') = 3))
     and md_themen(d.themen, d.art) ? p_thema and jsonb_typeof(p_fragen) = 'array' and jsonb_array_length(p_fragen) = 3
     and length(p_fragen::text) < 100 and length(coalesce(p_loesung::text,'')) < 40 then
    update md_duell set runden = runden || jsonb_build_array(jsonb_build_object('kat', p_thema, 'fr', p_fragen, 'l', p_loesung, 'a', '[]'::jsonb, 'b', '[]'::jsonb)),
                        geaendert = now() where code = d.code;
  end if;
  return md_holen(d.code, p_token);
end $$;

-- Eine Antwort speichern. p_nr = 0..2; jede Frage kann nur einmal beantwortet werden. -1 = Zeit abgelaufen.
create or replace function md_antwort(p_code text, p_token text, p_runde int, p_nr int, p_wahl int) returns json
language plpgsql security definer set search_path = public as $$
declare d md_duell; ich int; s text; n int; pa int; pb int; fruehere int;
begin
  select * into d from md_duell where code = upper(trim(p_code)) for update;
  ich := case when p_token = d.tok1 then 1 when p_token = d.tok2 then 2 end;
  if ich is null then return json_build_object('fehler','fremd'); end if;
  s := case ich when 1 then 'a' else 'b' end;
  n := jsonb_array_length(d.runden);
  if p_runde = n - 1 and p_nr between 0 and 2 and p_wahl between -1 and 7
     and jsonb_array_length(d.runden->p_runde->s) = p_nr then
    update md_duell set runden = jsonb_set(runden, array[p_runde::text, s], (runden->p_runde->s) || to_jsonb(p_wahl)),
                        geaendert = now() where code = d.code;
    -- Liga: richtige Antworten zählen sofort, Siege am Ende. Tafel-Duelle zählen nicht.
    if not d.tafel and (d.runden->p_runde->'l'->>p_nr) = p_wahl::text then
      perform md_buchen(case ich when 1 then d.klasse1 else d.klasse2 end, case ich when 1 then d.name1 else d.name2 end, 1, 0, 0);
    end if;
    select * into d from md_duell where code = d.code;
    if not d.tafel and d.fertig is null and jsonb_array_length(d.runden) = 6
       and jsonb_array_length(d.runden->5->'a') = 3 and jsonb_array_length(d.runden->5->'b') = 3 then
      -- Dieselben zwei Namen zählen höchstens zweimal pro Woche.
      select count(*) into fruehere from md_duell x where x.fertig >= (md_woche()::timestamp at time zone 'Europe/Berlin')
        and least(x.name1, x.name2) = least(d.name1, d.name2) and greatest(x.name1, x.name2) = greatest(d.name1, d.name2);
      update md_duell set fertig = now() where code = d.code;
      if fruehere < 2 then
        select count(*) filter (where e->'a'->i = e->'l'->i), count(*) filter (where e->'b'->i = e->'l'->i)
          into pa, pb from jsonb_array_elements(d.runden) e, generate_series(0,2) i;
        perform md_buchen(d.klasse1, d.name1, 0, (pa > pb)::int, 1);
        perform md_buchen(d.klasse2, d.name2, 0, (pb > pa)::int, 1);
      end if;
    end if;
  end if;
  return md_holen(d.code, p_token);
end $$;

-- Revanche: neues Duell mit denselben beiden Personen, die Reihenfolge wird getauscht.
create or replace function md_revanche(p_code text, p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare d md_duell; c text;
begin
  select * into d from md_duell where code = upper(trim(p_code)) for update;
  if d.code is null or p_token not in (d.tok1, coalesce(d.tok2,'')) or d.tok2 is null
     or jsonb_array_length(d.runden) < 6 or jsonb_array_length(d.runden->5->'a') < 3 or jsonb_array_length(d.runden->5->'b') < 3 then
    return json_build_object('fehler','nicht_moeglich');
  end if;
  c := d.revanche;
  if c is null or not exists (select 1 from md_duell where code = c) then
    c := md_code();
    insert into md_duell(code, themen, name1, name2, tok1, tok2, klasse1, klasse2, tafel, suche, art) values (c, d.themen, d.name2, d.name1, d.tok2, d.tok1, d.klasse2, d.klasse1, d.tafel, d.suche, d.art);
    update md_duell set revanche = c where code = d.code;
  end if;
  return json_build_object('code', c, 'token', p_token);
end $$;

grant execute on function md_neu(text,jsonb,text,boolean,text), md_beitreten(text,text,text), md_holen(text,text), md_rangliste(), md_einstellung(), md_zufall(text,text,jsonb,text),
  md_waehlen(text,text,text,jsonb,jsonb), md_antwort(text,text,int,int,int), md_revanche(text,text) to anon, authenticated;
