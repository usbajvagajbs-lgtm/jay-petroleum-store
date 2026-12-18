-- Jay Petroleum store: schema, security (RLS), and photo storage.
-- Safe to run more than once.

-- ============ TABLES ============
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.brands (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  label text not null default '',
  description text not null default '',
  hero_url text not null default '',
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid not null references public.brands(id) on delete cascade,
  name text not null,
  category text not null default '',
  tag text not null default '',
  description text not null default '',
  details text not null default '',
  image_url text not null default '',
  gallery jsonb not null default '[]'::jsonb,   -- extra photos: ["https://...", ...]
  specs jsonb not null default '[]'::jsonb,     -- [{"label":"Warranty","value":"48 months"}]
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
create index if not exists products_brand_idx on public.products(brand_id);

create table if not exists public.site_settings (
  key text primary key,
  value text not null default '',
  updated_at timestamptz not null default now()
);

-- ============ ADMIN HELPERS ============
create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- An existing admin can promote any person who already created an account.
create or replace function public.add_admin_by_email(p_email text)
returns void
language plpgsql security definer
set search_path = public
as $$
declare
  v_id uuid;
  v_email text;
begin
  if not public.is_admin() then
    raise exception 'Only admins can add admins';
  end if;
  select id, email into v_id, v_email
  from auth.users where lower(email) = lower(trim(p_email)) limit 1;
  if v_id is null then
    raise exception 'No account with that email yet. Ask them to create an account on the login page first, then try again.';
  end if;
  insert into public.admins (user_id, email) values (v_id, v_email)
  on conflict (user_id) do nothing;
end;
$$;

create or replace function public.remove_admin(p_user_id uuid)
returns void
language plpgsql security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can remove admins';
  end if;
  if p_user_id = auth.uid() then
    raise exception 'You cannot remove yourself';
  end if;
  delete from public.admins where user_id = p_user_id;
end;
$$;

revoke all on function public.add_admin_by_email(text) from public, anon;
revoke all on function public.remove_admin(uuid) from public, anon;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.add_admin_by_email(text) to authenticated;
grant execute on function public.remove_admin(uuid) to authenticated;

-- ============ ROW LEVEL SECURITY ============
alter table public.admins enable row level security;
alter table public.brands enable row level security;
alter table public.products enable row level security;
alter table public.site_settings enable row level security;

drop policy if exists "admins can view admins" on public.admins;
create policy "admins can view admins" on public.admins
  for select to authenticated using (public.is_admin());

drop policy if exists "public read brands" on public.brands;
create policy "public read brands" on public.brands
  for select to anon, authenticated using (is_active or public.is_admin());
drop policy if exists "admin insert brands" on public.brands;
create policy "admin insert brands" on public.brands
  for insert to authenticated with check (public.is_admin());
drop policy if exists "admin update brands" on public.brands;
create policy "admin update brands" on public.brands
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin delete brands" on public.brands;
create policy "admin delete brands" on public.brands
  for delete to authenticated using (public.is_admin());

drop policy if exists "public read products" on public.products;
create policy "public read products" on public.products
  for select to anon, authenticated using (is_active or public.is_admin());
drop policy if exists "admin insert products" on public.products;
create policy "admin insert products" on public.products
  for insert to authenticated with check (public.is_admin());
drop policy if exists "admin update products" on public.products;
create policy "admin update products" on public.products
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin delete products" on public.products;
create policy "admin delete products" on public.products
  for delete to authenticated using (public.is_admin());

drop policy if exists "public read settings" on public.site_settings;
create policy "public read settings" on public.site_settings
  for select to anon, authenticated using (true);
drop policy if exists "admin insert settings" on public.site_settings;
create policy "admin insert settings" on public.site_settings
  for insert to authenticated with check (public.is_admin());
drop policy if exists "admin update settings" on public.site_settings;
create policy "admin update settings" on public.site_settings
  for update to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists "admin delete settings" on public.site_settings;
create policy "admin delete settings" on public.site_settings
  for delete to authenticated using (public.is_admin());

-- ============ PHOTO STORAGE ============
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', true, 5242880,
        array['image/jpeg','image/png','image/webp','image/gif','image/avif'])
on conflict (id) do update
  set public = true, file_size_limit = 5242880,
      allowed_mime_types = array['image/jpeg','image/png','image/webp','image/gif','image/avif'];

drop policy if exists "public read site images" on storage.objects;
create policy "public read site images" on storage.objects
  for select to anon, authenticated using (bucket_id = 'site-images');
drop policy if exists "admin upload site images" on storage.objects;
create policy "admin upload site images" on storage.objects
  for insert to authenticated with check (bucket_id = 'site-images' and public.is_admin());
drop policy if exists "admin update site images" on storage.objects;
create policy "admin update site images" on storage.objects
  for update to authenticated using (bucket_id = 'site-images' and public.is_admin());
drop policy if exists "admin delete site images" on storage.objects;
create policy "admin delete site images" on storage.objects
  for delete to authenticated using (bucket_id = 'site-images' and public.is_admin());
