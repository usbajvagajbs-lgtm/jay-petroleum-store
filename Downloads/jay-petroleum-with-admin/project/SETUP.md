# Jay Petroleum – admin panel setup (5 steps)

## 1. Connect Supabase
In Bolt: click **Connect to Supabase** (top right) and create/select a project.
Bolt then writes `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` into the project's `.env`.
(Outside Bolt: copy `.env.example` to `.env` and fill both values from Supabase → Project Settings → API.)

## 2. Create the tables, security and photo storage
Supabase dashboard → **SQL Editor** → New query → paste everything from `supabase/setup.sql` → **Run**.
It creates the tables, the security rules, a public `site-images` photo bucket, and loads your current
3 brands, 18 products and store info. It is safe to run twice.

## 3. Create the owner's login (no public sign-up exists)
Supabase dashboard → **Authentication → Users → Add user → Create new user**.
Email: jaypetroleum62@gmail.com, choose a password, tick **Auto Confirm User**.

## 4. Make that user an admin (one time)
SQL Editor → paste `supabase/make_admin.sql` → Run. (Change the email in it if you used another.)

Recommended: Supabase → Authentication → Sign In / Providers → turn **OFF** "Allow new users to sign up",
so strangers can never create accounts. (Admin accounts are only made by you in the dashboard.)

## 5. Use the admin panel
Only admins can log in: **your-site-address/admin.html** (not shown in the menu). Customers have no login.
- **Products** – add / edit / hide / delete; main photo + extra photos, short description, full details, specs
- **Brands** – add brands, change brand banner photo
- **Photos & store info** – home page photo, phone, WhatsApp, email, address, hours
- **Admins** – add more admins: create their login in Supabase (Authentication → Users → Add user), then enter their email here

Photos can be uploaded from phone or computer (max 5 MB each) or pasted as a link.

Notes
- Hidden products/brands (eye icon) disappear from the website but stay in the admin list.
- Deleting a brand also deletes all its products.
- Never put the Supabase *service_role* key in the website – only the anon key is used here.
