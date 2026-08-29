-- ============================================================
-- VERTEX MEDIA — SUPABASE SETUP
-- Run this whole file in: Supabase Dashboard → SQL Editor → New query → Run
--
-- ⚠️ IMPORTANT: Before running, you must first create the storage bucket
-- through the UI (SQL can't create buckets):
--   Storage → New bucket → name it exactly "portfolio-images" → toggle Public
-- Then come back and run this entire file in one go.
--
-- If you already ran an earlier version of this file (table already exists),
-- don't re-run "create table" — instead just run this one line to add
-- video support to your existing table:
--   alter table portfolio_items add column media_type text not null default 'image' check (media_type in ('image', 'video'));
-- ============================================================

-- 1. TABLE
create extension if not exists pgcrypto;

create table portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  category text not null check (
    category in ('Web Development', 'Graphic Design', 'Video Editing', 'Student Project')
  ),
  image_url text not null check (char_length(image_url) < 2000),
  storage_path text not null check (char_length(storage_path) < 500),
  media_type text not null default 'image' check (media_type in ('image', 'video')),
  created_at timestamptz not null default now()
);

alter table portfolio_items enable row level security;

-- 2. TABLE POLICIES
create policy "Public can view portfolio"
on portfolio_items for select
to anon
using (true);

create policy "Admin can insert"
on portfolio_items for insert
to authenticated
with check (auth.jwt() ->> 'email' = 'vertexmedia54@gmail.com');

create policy "Admin can delete"
on portfolio_items for delete
to authenticated
using (auth.jwt() ->> 'email' = 'vertexmedia54@gmail.com');

-- 3. STORAGE POLICIES (requires "portfolio-images" bucket to already exist — see note above)
create policy "Public read portfolio images"
on storage.objects for select
to public
using (bucket_id = 'portfolio-images');

create policy "Admin upload portfolio images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'portfolio-images' and auth.jwt() ->> 'email' = 'vertexmedia54@gmail.com');

create policy "Admin delete portfolio images"
on storage.objects for delete
to authenticated
using (bucket_id = 'portfolio-images' and auth.jwt() ->> 'email' = 'vertexmedia54@gmail.com');
