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
