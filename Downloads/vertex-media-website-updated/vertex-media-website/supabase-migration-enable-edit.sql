-- ============================================================
-- OPTIONAL MIGRATION — enables editing a portfolio item's title/category
-- from the new admin dashboard (the original setup only allowed
-- insert + delete, not update).
--
-- Run this once in: Supabase Dashboard → SQL Editor → New query → Run
-- Safe to run even if you're not sure whether you already have it —
-- it will just error harmlessly if the policy already exists.
-- ============================================================

create policy "Admin can update"
on portfolio_items for update
to authenticated
using (auth.jwt() ->> 'email' = 'vertexmedia54@gmail.com')
with check (auth.jwt() ->> 'email' = 'vertexmedia54@gmail.com');
