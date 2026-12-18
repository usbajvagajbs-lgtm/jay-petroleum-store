-- ===================================================================
-- JAY PETROLEUM: RESET + FULL SETUP IN ONE GO
-- Paste ALL of this into Supabase -> SQL Editor -> New query -> Run.
-- It deletes the old store tables, rebuilds them, loads your products,
-- and makes jaypetroleum62@gmail.com an admin.
-- (Your logins in Authentication -> Users are NOT deleted.)
-- ===================================================================

drop table if exists public.products cascade;
drop table if exists public.brands cascade;
drop table if exists public.site_settings cascade;
drop table if exists public.admins cascade;
drop function if exists public.is_admin() cascade;
drop function if exists public.add_admin_by_email(text) cascade;
drop function if exists public.remove_admin(uuid) cascade;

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
-- Starting data: your current brands, products and site info.
-- Safe to run more than once (existing rows are left alone).

insert into public.brands (slug,name,label,description,hero_url,sort_order) values ($q$livfast$q$,$q$Livfast$q$,$q$Car Batteries$q$,$q$Long-lasting, maintenance-free batteries for every type of vehicle — from hatchbacks to heavy commercial fleets.$q$,$q$https://images.pexels.com/photos/37177070/pexels-photo-37177070.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,1) on conflict (slug) do nothing;
insert into public.brands (slug,name,label,description,hero_url,sort_order) values ($q$castrol$q$,$q$Castrol$q$,$q$Engine Oils$q$,$q$Premium engine oils trusted worldwide — for petrol, diesel and high-performance engines alike.$q$,$q$https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,2) on conflict (slug) do nothing;
insert into public.brands (slug,name,label,description,hero_url,sort_order) values ($q$servo$q$,$q$Servo$q$,$q$Lubricants & Greases$q$,$q$India's own lubricant brand — gear oils, greases and lubricants for cars, bikes and machines.$q$,$q$https://images.pexels.com/photos/4116171/pexels-photo-4116171.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,3) on conflict (slug) do nothing;

insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Livfast Car Battery$q$,$q$Batteries$q$,$q$Most popular$q$,$q$High performance battery suitable for all types of vehicles. Reliable, long-lasting and completely maintenance-free.$q$,$q$https://images.pexels.com/photos/37177070/pexels-photo-37177070.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,1 from public.brands where slug=$q$livfast$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Livfast Car Battery$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Livfast SUV Battery$q$,$q$Batteries$q$,$q$$q$,$q$Extra-capacity battery built for SUVs and big vehicles — strong cranking power in every season.$q$,$q$https://images.pexels.com/photos/32282232/pexels-photo-32282232.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,2 from public.brands where slug=$q$livfast$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Livfast SUV Battery$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Livfast Eco Series$q$,$q$Batteries$q$,$q$$q$,$q$Low-maintenance battery range designed for everyday city cars with long service life.$q$,$q$https://images.pexels.com/photos/37177072/pexels-photo-37177072.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,3 from public.brands where slug=$q$livfast$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Livfast Eco Series$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Livfast Commercial Battery$q$,$q$Batteries$q$,$q$$q$,$q$Heavy-duty battery for trucks, tempos and commercial fleets that face long hours on the road.$q$,$q$https://images.pexels.com/photos/8478228/pexels-photo-8478228.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,4 from public.brands where slug=$q$livfast$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Livfast Commercial Battery$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Free Battery Check-up$q$,$q$Service$q$,$q$In-store$q$,$q$Bring your vehicle in and we will test your battery health, charging system and terminals for free.$q$,$q$https://images.pexels.com/photos/13065689/pexels-photo-13065689.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,5 from public.brands where slug=$q$livfast$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Free Battery Check-up$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Battery Fitting & Old Buyback$q$,$q$Service$q$,$q$$q$,$q$Quick replacement with professional fitting. We also buy back your old battery on the spot.$q$,$q$https://images.pexels.com/photos/8478225/pexels-photo-8478225.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,6 from public.brands where slug=$q$livfast$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Battery Fitting & Old Buyback$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Castrol Petrol Engine Oil$q$,$q$Engine Oils$q$,$q$Most popular$q$,$q$Enhanced performance and protection for petrol engines, keeping the engine clean between services.$q$,$q$https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,1 from public.brands where slug=$q$castrol$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Castrol Petrol Engine Oil$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Castrol Diesel Engine Oil$q$,$q$Engine Oils$q$,$q$$q$,$q$Heavy-duty diesel oil formulated for trucks, tractors and commercial fleets under tough conditions.$q$,$q$https://images.pexels.com/photos/13065691/pexels-photo-13065691.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,2 from public.brands where slug=$q$castrol$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Castrol Diesel Engine Oil$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Castrol Fully Synthetic$q$,$q$Engine Oils$q$,$q$Premium$q$,$q$Top-grade fully synthetic oil for smooth cold starts, less wear and longer engine life.$q$,$q$https://images.pexels.com/photos/13065697/pexels-photo-13065697.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,3 from public.brands where slug=$q$castrol$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Castrol Fully Synthetic$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Oil Change Service$q$,$q$Service$q$,$q$$q$,$q$Fast oil top-up and complete oil change with a fresh filter — done while you wait.$q$,$q$https://images.pexels.com/photos/13065696/pexels-photo-13065696.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,4 from public.brands where slug=$q$castrol$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Oil Change Service$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Workshop & Fleet Supply$q$,$q$Bulk Supply$q$,$q$Bulk$q$,$q$Bulk oil supply for garages, service centres and transport companies at special rates.$q$,$q$https://images.pexels.com/photos/38264273/pexels-photo-38264273.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,5 from public.brands where slug=$q$castrol$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Workshop & Fleet Supply$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Free Oil Level Check$q$,$q$Service$q$,$q$$q$,$q$Not sure if your engine needs oil? Stop by and we will check the level and condition for free.$q$,$q$https://images.pexels.com/photos/41253516/pexels-photo-41253516.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,6 from public.brands where slug=$q$castrol$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Free Oil Level Check$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Servo Multipurpose Lubricant$q$,$q$Lubricants$q$,$q$Most popular$q$,$q$Superior lubricant for cars and commercial vehicles. Ensures smooth operation and longer engine life.$q$,$q$https://images.pexels.com/photos/4116171/pexels-photo-4116171.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,1 from public.brands where slug=$q$servo$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Servo Multipurpose Lubricant$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Servo Gear Oil$q$,$q$Lubricants$q$,$q$$q$,$q$High-performance gear oil that protects transmissions and differentials for smoother, quieter driving.$q$,$q$https://images.pexels.com/photos/28721763/pexels-photo-28721763.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,2 from public.brands where slug=$q$servo$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Servo Gear Oil$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Servo Multi-Purpose Grease$q$,$q$Greases$q$,$q$$q$,$q$Long-lasting grease for bearings, joints and chassis parts — stays put even in heavy loads.$q$,$q$https://images.pexels.com/photos/7568428/pexels-photo-7568428.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,3 from public.brands where slug=$q$servo$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Servo Multi-Purpose Grease$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Servo Bike Engine Oil$q$,$q$Lubricants$q$,$q$$q$,$q$Engine oil made for two-wheelers — protects clutch, gear and engine in one fill.$q$,$q$https://images.pexels.com/photos/5111324/pexels-photo-5111324.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,4 from public.brands where slug=$q$servo$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Servo Bike Engine Oil$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Servo Tractor & Farm Oils$q$,$q$Lubricants$q$,$q$$q$,$q$Oils and fluids for tractors and farm equipment that work long days in dust and heat.$q$,$q$https://images.pexels.com/photos/34185303/pexels-photo-34185303.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,5 from public.brands where slug=$q$servo$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Servo Tractor & Farm Oils$q$);
insert into public.products (brand_id,name,category,tag,description,image_url,sort_order)
select id,$q$Workshop Consumables$q$,$q$Bulk Supply$q$,$q$Bulk$q$,$q$Greases, sprays and workshop lubricants in bulk packs for garages and service centres.$q$,$q$https://images.pexels.com/photos/7565174/pexels-photo-7565174.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$,6 from public.brands where slug=$q$servo$q$
and not exists (select 1 from public.products x where x.brand_id=brands.id and x.name=$q$Workshop Consumables$q$);

insert into public.site_settings (key,value) values ($q$hero_image$q$,$q$https://images.pexels.com/photos/4489776/pexels-photo-4489776.jpeg?auto=compress&cs=tinysrgb&h=650&w=940$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$tagline$q$,$q$Batteries. Oils. Lubricants.$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$lead$q$,$q$Jay Petroleum is your trusted local supplier at Vasad Chowkdi — top brands like Livfast, Servo and Castrol, expert advice, and prompt service for every car owner and commercial client.$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$phone$q$,$q$9825359303$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$whatsapp$q$,$q$919825359303$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$email$q$,$q$jaypetroleum62@gmail.com$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$address$q$,$q$Vasad chaukdi, Brosad, Gujarat 388540$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$map_url$q$,$q$https://maps.app.goo.gl/xjAsuySEA2Pau5BR9$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$hours_1_day$q$,$q$Monday – Saturday$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$hours_1_time$q$,$q$9:00 AM – 7:00 PM$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$hours_2_day$q$,$q$Sunday$q$) on conflict (key) do nothing;
insert into public.site_settings (key,value) values ($q$hours_2_time$q$,$q$Closed$q$) on conflict (key) do nothing;

-- ============ MAKE THE OWNER AN ADMIN ============
-- Change the email here only if your Supabase login uses another email.
insert into public.admins (user_id, email)
select id, email from auth.users
where lower(email) = lower('jaypetroleum62@gmail.com')
on conflict (user_id) do nothing;

-- ============ RESULT (look at the table below after Run) ============
select
  (select count(*) from public.brands)   as brands,
  (select count(*) from public.products) as products,
  (select count(*) from public.admins)   as admins,
  (select string_agg(email, ', ') from public.admins) as admin_emails,
  (select string_agg(email, ', ') from auth.users)    as all_logins;
