-- Push-Nachricht aufs Handy bei neuen Fotos (über die kostenlose App "ntfy").
-- Einmal in Supabase ausführen: SQL Editor > New query > einfügen > Run. Darf mehrfach ausgeführt werden.
-- Danach: Thema auslesen (siehe unten) und in der ntfy-App abonnieren. Das Thema ist dein "Passwort": nicht weitergeben.

create extension if not exists pg_net with schema extensions;

-- Geheimer Speicher: für die App (anon) weder lesbar noch schreibbar
create table if not exists app_geheim (name text primary key, wert text not null);
alter table app_geheim enable row level security;
revoke all on app_geheim from anon, authenticated;
insert into app_geheim (name, wert)
  values ('ntfy_topic', 'fotoapp-' || replace(gen_random_uuid()::text, '-', ''))
  on conflict (name) do nothing;

create or replace function neues_foto_push() returns trigger
language plpgsql security definer set search_path = public, extensions as $$
declare t text; c jsonb; modus text; msg text;
begin
  select wert into t from app_geheim where name = 'ntfy_topic';
  if t is null then return new; end if;
  select daten into c from einstellungen where klasse = new.klasse;
  if coalesce(c->>'push_an', 'false') <> 'true' then return new; end if;
  modus := coalesce(c->>'push_modus', 'alle');
  if modus = 'freigabe' and new.freigegeben is not false then return new; end if;
  msg := 'Neues Foto in ' || upper(new.klasse) || E'\n' || new.autor || ': '
         || coalesce(nullif(new.text, ''), '(ohne Text)')
         || case when coalesce(new.aufgabe, '') <> '' then E'\nAuftrag: ' || new.aufgabe else '' end
         || case when new.freigegeben is false then E'\n⏳ wartet auf deine Freigabe' else '' end;
  perform net.http_post(
    url := 'https://ntfy.sh/',
    headers := '{"Content-Type":"application/json"}'::jsonb,
    body := jsonb_build_object('topic', t, 'title', 'Exkursions-Fotos', 'message', left(msg, 500), 'tags', jsonb_build_array('camera'))
  );
  return new;
exception when others then
  return new;   -- ein Fehler bei der Nachricht darf den Foto-Upload nie verhindern
end $$;

drop trigger if exists posts_push on posts;
create trigger posts_push after insert on posts for each row execute function neues_foto_push();

-- Dein geheimes Thema anzeigen (Ergebnis in der ntfy-App abonnieren):
select wert as dein_ntfy_thema from app_geheim where name = 'ntfy_topic';
