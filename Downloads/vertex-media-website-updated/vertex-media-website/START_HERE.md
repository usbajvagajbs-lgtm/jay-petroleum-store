# START HERE — 3 things to do before this runs

This zip is fully wired up except for two secrets only YOU can get (I have
no access to your Supabase account, so I can't fill these in for you):

## 1. Create your Supabase project → get 2 values
- Go to supabase.com → New project
- Once ready: **Project Settings → API** → copy the **Project URL** and **anon public key**
- Open `supabase-config.js` in this folder and paste them in place of
  `YOUR_SUPABASE_PROJECT_URL` and `YOUR_SUPABASE_ANON_KEY`

## 2. Run the database setup
- In Supabase: **Storage → New bucket** → name it exactly `portfolio-images` → toggle **Public**
- Then **SQL Editor → New query** → paste the entire contents of `supabase-setup.sql` → Run
- That file is currently locked to the admin email `vertexmedia54@gmail.com`.
  If that's not your email, open `supabase-setup.sql` and replace all 3
  instances of it with the email you want to log in with, BEFORE running it.

## 3. Create your admin login (this is where your password lives — nowhere in code)
- **Authentication → Users → Add user** → same email as step 2 → set any password you want → check "Auto Confirm User"
- Then **Authentication → Providers → Email** → turn OFF "Allow new users to sign up"

## Run it locally
```bash
npx serve -l 5500 .
```
Open http://localhost:5500 — then go to `/#admin` (or the footer Admin link)
and log in with the email + password from step 3.

Full details, deployment (Netlify/Vercel), and how the security model works
are in SETUP.md.
