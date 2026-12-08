-- locaties.ai · database
-- Plak dit hele bestand in Supabase → SQL Editor → New query, en klik op Run.
-- Daarna één regel om jezelf beheerder te maken (zie onderaan).

create table if not exists admins (
  email text primary key
);

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));
$$;

-- Locaties: iedereen ziet gepubliceerde locaties. Ingelogde aanbieders zien en beheren hun eigen.
create table if not exists venues (
  id text primary key,
  data jsonb not null,
  owner uuid default auth.uid(),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

-- Alleen een beheerder publiceert meteen; andere aanmeldingen wachten op goedkeuring.
create or replace function venues_before_insert() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.owner := auth.uid();
  new.published := is_admin();
  return new;
end $$;
drop trigger if exists venues_bi on venues;
create trigger venues_bi before insert on venues for each row execute function venues_before_insert();

create or replace function venues_before_update() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  new.owner := old.owner;
  if not is_admin() then new.published := old.published; end if;
  return new;
end $$;
drop trigger if exists venues_bu on venues;
create trigger venues_bu before update on venues for each row execute function venues_before_update();

alter table venues enable row level security;
drop policy if exists venues_read on venues;
create policy venues_read on venues for select using (published or owner = auth.uid() or is_admin());
drop policy if exists venues_insert on venues;
create policy venues_insert on venues for insert to authenticated with check (true);
drop policy if exists venues_update on venues;
create policy venues_update on venues for update to authenticated using (owner = auth.uid() or is_admin());
drop policy if exists venues_delete on venues;
create policy venues_delete on venues for delete to authenticated using (owner = auth.uid() or is_admin());

-- Aanvragen: iedereen mag er een sturen. Alleen de beheerder en de eigenaar van de locatie zien ze.
create table if not exists requests (
  id text primary key,
  data jsonb not null,
  venue text,
  created_at timestamptz not null default now()
);
alter table requests enable row level security;
drop policy if exists requests_insert on requests;
create policy requests_insert on requests for insert with check (
  length(data::text) < 20000 and venue = data ->> 'venue'
);
drop policy if exists requests_read on requests;
create policy requests_read on requests for select to authenticated using (
  is_admin() or exists (select 1 from venues v where v.id = requests.venue and v.owner = auth.uid())
);
drop policy if exists requests_update on requests;
create policy requests_update on requests for update to authenticated using (
  is_admin() or exists (select 1 from venues v where v.id = requests.venue and v.owner = auth.uid())
);
drop policy if exists requests_delete on requests;
create policy requests_delete on requests for delete to authenticated using (is_admin());

-- Reviews: iedereen leest en schrijft; alleen de beheerder verwijdert.
create table if not exists reviews (
  id text primary key,
  data jsonb not null,
  created_at timestamptz not null default now()
);
alter table reviews enable row level security;
drop policy if exists reviews_read on reviews;
create policy reviews_read on reviews for select using (true);
drop policy if exists reviews_insert on reviews;
create policy reviews_insert on reviews for insert with check (
  length(data::text) < 1500000 and (data ->> 'rating')::int between 1 and 5
);
drop policy if exists reviews_delete on reviews;
create policy reviews_delete on reviews for delete to authenticated using (is_admin());

-- "Net geboekt": alleen voornaam, soort bijeenkomst en locatie, nooit contactgegevens.
create or replace function public_feed() returns table (name text, ev text, venue text, status text, created bigint)
language sql stable security definer set search_path = public as $$
  select split_part(r.data ->> 'name', ' ', 1), r.data ->> 'ev', r.venue, r.data ->> 'status',
         (extract(epoch from r.created_at) * 1000)::bigint
  from requests r join venues v on v.id = r.venue and v.published
  order by r.created_at desc limit 6;
$$;
grant execute on function public_feed() to anon, authenticated;

-- Rechten en fotomap (ook los te draaien als update-1-fotos.sql)
-- Rechten voor de website (bezoekers en ingelogde gebruikers); de regels (RLS) bepalen wat er echt mag.
grant usage on schema public to anon, authenticated;
grant select on venues, reviews to anon, authenticated;
grant insert on requests, reviews to anon, authenticated;
grant insert, update, delete on venues to authenticated;
grant select, update, delete on requests to authenticated;
grant delete on reviews to authenticated;
grant execute on function is_admin() to anon, authenticated;
grant execute on function public_feed() to anon, authenticated;

-- Fotomap: openbaar te bekijken, alleen afbeeldingen tot 5 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists photos_read on storage.objects;
create policy photos_read on storage.objects for select using (bucket_id = 'photos');
-- Ingelogde aanbieders uploaden locatiefoto's; iedereen mag een foto bij een review uploaden.
drop policy if exists photos_upload on storage.objects;
create policy photos_upload on storage.objects for insert with check (
  bucket_id = 'photos' and (auth.role() = 'authenticated' or (storage.foldername(name))[1] = 'reviews')
);
drop policy if exists photos_update on storage.objects;
create policy photos_update on storage.objects for update to authenticated using (bucket_id = 'photos');

-- ▼ Maak jezelf beheerder: vervang het e-mailadres en klik nog een keer op Run.
-- insert into admins (email) values ('jouw@email.nl');
