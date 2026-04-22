-- ============================================================
-- Fiestaware Tracker: storage bucket + policies for photos
-- Run after schema.sql, in the Supabase SQL editor.
-- The bucket must exist first. You can create it either:
--   (A) via the Dashboard: Storage → New bucket → name 'photos', private
--   (B) by running this file, which will create it if missing
-- ============================================================

insert into storage.buckets (id, name, public)
values ('photos', 'photos', false)
on conflict (id) do nothing;

-- Any authenticated user can read/write any object in the photos bucket.
-- Two-user household model — change if you ever want per-user isolation.

drop policy if exists "photos authed select" on storage.objects;
create policy "photos authed select" on storage.objects
  for select to authenticated
  using (bucket_id = 'photos');

drop policy if exists "photos authed insert" on storage.objects;
create policy "photos authed insert" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'photos');

drop policy if exists "photos authed update" on storage.objects;
create policy "photos authed update" on storage.objects
  for update to authenticated
  using (bucket_id = 'photos')
  with check (bucket_id = 'photos');

drop policy if exists "photos authed delete" on storage.objects;
create policy "photos authed delete" on storage.objects
  for delete to authenticated
  using (bucket_id = 'photos');
