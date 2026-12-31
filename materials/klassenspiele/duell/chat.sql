-- Möwen-Duell Chat: einmalig in Supabase ausführen (SQL Editor > New query > alles einfügen > Run).
-- Darf mehrfach ausgeführt werden. Setzt supabase.sql voraus. Der Chat ist zuerst AUS.
create table if not exists md_chat (
  id bigint generated always as identity primary key,
  code text not null references md_duell(code) on delete cascade,
  ich int not null,
  name text not null,
  text text not null,
  zeit timestamptz not null default now()
);
create index if not exists md_chat_code on md_chat(code, id);
alter table md_chat enable row level security;
revoke all on md_chat from anon, authenticated;
alter table md_einstellung add column if not exists chat boolean not null default false;

create or replace function md_chat_an() returns boolean
language sql stable security definer set search_path = public as $$ select chat from md_einstellung where id = 1; $$;

create or replace function md_chat_einstellen(p_an boolean) returns boolean
language sql security definer set search_path = public as $$ update md_einstellung set chat = p_an where id = 1 returning chat; $$;

create or replace function md_chat_holen(p_code text, p_token text) returns json
language plpgsql security definer set search_path = public as $$
declare d md_duell; ich int;
begin
  if not md_chat_an() then return json_build_object('an', false); end if;
  select * into d from md_duell where code = upper(trim(p_code));
  ich := case when p_token = d.tok1 then 1 when p_token = d.tok2 then 2 end;
  if ich is null then return json_build_object('an', false); end if;
  return json_build_object('an', true, 'zeilen', coalesce((
    select json_agg(json_build_object('ich', x.ich, 'name', x.name, 'text', x.text) order by x.id)
    from (select * from md_chat where code = d.code order by id desc limit 50) x), '[]'::json));
end $$;

create or replace function md_chat_senden(p_code text, p_token text, p_text text) returns json
language plpgsql security definer set search_path = public as $$
declare d md_duell; wer int; t text := left(trim(coalesce(p_text,'')), 200);
begin
  if not md_chat_an() then return json_build_object('an', false); end if;
  select * into d from md_duell where code = upper(trim(p_code)) for update;
  wer := case when p_token = d.tok1 then 1 when p_token = d.tok2 then 2 end;
  if wer is null then return json_build_object('an', false); end if;
  -- höchstens 10 Nachrichten pro Minute und 300 pro Duell
  if t <> '' and (select count(*) from md_chat c where c.code = d.code and c.ich = wer and c.zeit > now() - interval '1 minute') < 10
     and (select count(*) from md_chat c where c.code = d.code) < 300 then
    insert into md_chat(code, ich, name, text) values (d.code, wer, case wer when 1 then d.name1 else d.name2 end, t);
  end if;
  return md_chat_holen(d.code, p_token);
end $$;

-- Lehrkraft: mitlesen und löschen
create or replace function md_chat_lehrer() returns json
language sql security definer set search_path = public as $$
  select coalesce(json_agg(json_build_object('id', x.id, 'code', x.code, 'name', x.name, 'klasse', x.klasse, 'text', x.text, 'zeit', x.zeit) order by x.id desc), '[]'::json)
  from (select c.*, case c.ich when 1 then d.klasse1 else d.klasse2 end as klasse
        from md_chat c join md_duell d on d.code = c.code order by c.id desc limit 200) x;
$$;
create or replace function md_chat_loeschen(p_id bigint) returns boolean
language sql security definer set search_path = public as $$ delete from md_chat where id = p_id; select true; $$;

revoke all on function md_chat_einstellen(boolean), md_chat_lehrer(), md_chat_loeschen(bigint) from public, anon;
grant execute on function md_chat_einstellen(boolean), md_chat_lehrer(), md_chat_loeschen(bigint) to authenticated;
grant execute on function md_chat_an(), md_chat_holen(text,text), md_chat_senden(text,text,text) to anon, authenticated;
