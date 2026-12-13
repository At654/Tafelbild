-- In Supabase ausführen: SQL Editor > New query > einfügen > Run (darf mehrfach ausgeführt werden)
create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  klasse text not null,
  autor text not null,
  text text default '',
  bild text not null,
  pfad text not null,
  created_at timestamptz default now()
);
create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid references posts(id) on delete cascade,
  autor text not null,
  text text not null,
  created_at timestamptz default now()
);
create table if not exists likes (
  post_id uuid references posts(id) on delete cascade,
  autor text not null,
  primary key (post_id, autor)
);
grant usage on schema public to anon, authenticated;
grant select, insert, delete on posts, comments, likes to anon, authenticated;

alter table posts enable row level security;
alter table comments enable row level security;
alter table likes enable row level security;
drop policy if exists "alle lesen posts" on posts;
create policy "alle lesen posts" on posts for select using (true);
drop policy if exists "alle schreiben posts" on posts;
create policy "alle schreiben posts" on posts for insert with check (true);
drop policy if exists "alle loeschen posts" on posts;
create policy "alle loeschen posts" on posts for delete using (true);
drop policy if exists "alle lesen comments" on comments;
create policy "alle lesen comments" on comments for select using (true);
drop policy if exists "alle schreiben comments" on comments;
create policy "alle schreiben comments" on comments for insert with check (true);
drop policy if exists "alle loeschen comments" on comments;
create policy "alle loeschen comments" on comments for delete using (true);
drop policy if exists "alle lesen likes" on likes;
create policy "alle lesen likes" on likes for select using (true);
drop policy if exists "alle schreiben likes" on likes;
create policy "alle schreiben likes" on likes for insert with check (true);
drop policy if exists "alle loeschen likes" on likes;
create policy "alle loeschen likes" on likes for delete using (true);
insert into storage.buckets (id, name, public) values ('fotos','fotos',true) on conflict (id) do update set public = true;
drop policy if exists "fotos lesen" on storage.objects;
create policy "fotos lesen" on storage.objects for select using (bucket_id='fotos');
drop policy if exists "fotos hochladen" on storage.objects;
create policy "fotos hochladen" on storage.objects for insert with check (bucket_id='fotos');
drop policy if exists "fotos loeschen" on storage.objects;
create policy "fotos loeschen" on storage.objects for delete using (bucket_id='fotos');
