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

create or replace function md_neu(p_name text, p_themen jsonb) returns json
language plpgsql security definer set search_path = public as $$
declare c text; t text := gen_random_uuid()::text;
begin
  delete from md_duell where geaendert < now() - interval '60 days';
  if (select count(*) from md_duell) >= 5000 then raise exception 'voll'; end if;
  if length(trim(coalesce(p_name,''))) = 0 or jsonb_typeof(p_themen) <> 'array' or length(p_themen::text) > 400 then
    raise exception 'ungueltig';
  end if;
  c := md_code();
  insert into md_duell(code, themen, name1, tok1) values (c, p_themen, left(trim(p_name),16), t);
  return json_build_object('code', c, 'token', t);
end $$;

create or replace function md_beitreten(p_code text, p_name text) returns json
language plpgsql security definer set search_path = public as $$
declare t text := gen_random_uuid()::text; c text := upper(trim(p_code));
begin
  if length(trim(coalesce(p_name,''))) = 0 then raise exception 'ungueltig'; end if;
  update md_duell set name2 = left(trim(p_name),16), tok2 = t, geaendert = now() where code = c and tok2 is null;
  if found then return json_build_object('code', c, 'token', t); end if;
  return json_build_object('fehler', case when exists (select 1 from md_duell where code = c) then 'voll' else 'fehlt' end);
end $$;

-- Die Antworten der anderen Person sieht man erst, wenn man die Runde selbst gespielt hat.
create or replace function md_holen(p_code text, p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare d md_duell; ich int; r jsonb;
begin
  select * into d from md_duell where code = upper(trim(p_code));
  if d.code is null then return json_build_object('fehler','fehlt'); end if;
  ich := case when p_token = d.tok1 then 1 when p_token = d.tok2 then 2 end;
  if ich is null then return json_build_object('fehler','fremd','name1',d.name1,'frei',d.tok2 is null); end if;
  select coalesce(jsonb_agg(
           case when jsonb_array_length(e -> (case ich when 1 then 'a' else 'b' end)) < 3
                then jsonb_set(e, array[case ich when 1 then 'b' else 'a' end], '[]'::jsonb) else e end order by n), '[]'::jsonb)
    into r from jsonb_array_elements(d.runden) with ordinality as x(e, n);
  return json_build_object('code', d.code, 'ich', ich, 'name1', d.name1, 'name2', d.name2,
                           'themen', d.themen, 'runden', r, 'revanche', d.revanche);
end $$;

-- Runde eröffnen: Thema und drei Fragen. Person 1 wählt die Runden 1, 3, 5, Person 2 die Runden 2, 4, 6.
create or replace function md_waehlen(p_code text, p_token text, p_thema text, p_fragen jsonb) returns json
language plpgsql security definer set search_path = public as $$
declare d md_duell; ich int; n int;
begin
  select * into d from md_duell where code = upper(trim(p_code)) for update;
  ich := case when p_token = d.tok1 then 1 when p_token = d.tok2 then 2 end;
  if ich is null then return json_build_object('fehler','fremd'); end if;
  n := jsonb_array_length(d.runden);
  if n < 6 and ich = (case when n % 2 = 0 then 1 else 2 end)
     and (n = 0 or (jsonb_array_length(d.runden->(n-1)->'a') = 3 and jsonb_array_length(d.runden->(n-1)->'b') = 3))
     and d.themen ? p_thema and jsonb_typeof(p_fragen) = 'array' and jsonb_array_length(p_fragen) = 3
     and length(p_fragen::text) < 100 then
    update md_duell set runden = runden || jsonb_build_array(jsonb_build_object('kat', p_thema, 'fr', p_fragen, 'a', '[]'::jsonb, 'b', '[]'::jsonb)),
                        geaendert = now() where code = d.code;
  end if;
  return md_holen(d.code, p_token);
end $$;

-- Eine Antwort speichern. p_nr = 0..2; jede Frage kann nur einmal beantwortet werden. -1 = Zeit abgelaufen.
create or replace function md_antwort(p_code text, p_token text, p_runde int, p_nr int, p_wahl int) returns json
language plpgsql security definer set search_path = public as $$
declare d md_duell; ich int; s text; n int;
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
    insert into md_duell(code, themen, name1, name2, tok1, tok2) values (c, d.themen, d.name2, d.name1, d.tok2, d.tok1);
    update md_duell set revanche = c where code = d.code;
  end if;
  return json_build_object('code', c, 'token', p_token);
end $$;

grant execute on function md_neu(text,jsonb), md_beitreten(text,text), md_holen(text,text),
  md_waehlen(text,text,text,jsonb), md_antwort(text,text,int,int,int), md_revanche(text,text) to anon, authenticated;
