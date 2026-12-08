-- locaties.ai · update 1: foto's en rechten
-- Plak dit in Supabase → SQL Editor → New query en klik op Run. Je kunt het veilig vaker draaien.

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
