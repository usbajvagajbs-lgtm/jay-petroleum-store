# Vertex Media Website — Setup Guide

## How this site is secured (read this first)

This is a static site that talks to Supabase directly from the browser. Two things people often assume are true, aren't:

- **The Supabase URL and anon key are not secret.** They are always visible to anyone who opens dev tools, no matter how you store them. That's normal and expected for every client-side Supabase/Firebase app — Google, and every other company that builds this way, ships their public API keys the same way.
- **Security comes from Row Level Security (RLS) policies**, not from hiding the key. The SQL below locks the database down so that:
  - Anyone can *read* the public portfolio (needed for the site to work).
  - Only a signed-in user whose email matches yours can *insert* or *delete* items.
  - Nobody can sign up for a new account (you disable that in step 4), so only you can ever get an admin session.

What we've changed here is **keeping your real credentials out of your git repo/history**, so if you ever push this to a public GitHub repo, your keys aren't sitting in the commit log:
- `supabase-config.js` holds your real values and is listed in `.gitignore` — it never gets committed.
- `supabase-config.example.js` is a safe-to-commit template.
- For deployment, a small `build-config.js` script generates `supabase-config.js` from environment variables you set in your host's dashboard (Netlify/Vercel), so the real values live only in their encrypted settings, not your code.

**On SQL injection:** the site uses the official `supabase-js` library (`.select()`, `.insert()`, `.eq()`, etc.), which sends parameterized requests to Supabase's REST API. There's no raw SQL built from user input anywhere in the code, so classic SQL injection isn't a realistic attack path here. The SQL below adds database-level `check` constraints as extra defense-in-depth (rejecting junk/oversized input at the database itself, regardless of what hits the API).

---

## 1. Create a Supabase project
1. Go to supabase.com → **New project**. Pick any name/region and a database password (save it somewhere safe).
2. Once it's ready: **Project Settings → API** → copy the **Project URL** and the **anon / public key**.

## 2. Create the database table (with hardening)
In Supabase, open **SQL Editor → New query**, paste this, and run it:

```sql
create extension if not exists pgcrypto;

create table portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  category text not null check (
    category in ('Web Development', 'Graphic Design', 'Video Editing', 'Student Project')
  ),
  image_url text not null check (char_length(image_url) < 2000),
  storage_path text not null check (char_length(storage_path) < 500),
  created_at timestamptz not null default now()
);

alter table portfolio_items enable row level security;

create policy "Public can view portfolio"
on portfolio_items for select
to anon
using (true);

create policy "Admin can insert"
on portfolio_items for insert
to authenticated
with check (auth.jwt() ->> 'email' = 'YOUR_ADMIN_EMAIL');

create policy "Admin can delete"
on portfolio_items for delete
to authenticated
using (auth.jwt() ->> 'email' = 'YOUR_ADMIN_EMAIL');
```

Replace `'YOUR_ADMIN_EMAIL'` in **both** policies with the email you'll log into the admin page with (e.g. `vertexmedia6@gmail.com`).

The `check` constraints mean even if someone got a valid write request through, the database itself refuses titles over 200 characters, categories outside your four fixed options, or abnormally long URLs.

## 3. Create the image storage bucket
1. In Supabase: **Storage → New bucket** → name it exactly `portfolio-images` → toggle it **Public**.
2. Back in **SQL Editor**, run this (again swapping in your admin email in both spots):

```sql
create policy "Public read portfolio images"
on storage.objects for select
to public
using (bucket_id = 'portfolio-images');

create policy "Admin upload portfolio images"
on storage.objects for insert
to authenticated
with check (bucket_id = 'portfolio-images' and auth.jwt() ->> 'email' = 'YOUR_ADMIN_EMAIL');

create policy "Admin delete portfolio images"
on storage.objects for delete
to authenticated
using (bucket_id = 'portfolio-images' and auth.jwt() ->> 'email' = 'YOUR_ADMIN_EMAIL');
```

## 4. Create your admin login
1. **Authentication → Users → Add user**. Set the same email you used above, plus a password. Enable "Auto Confirm User" so you don't need to click an email link.
2. Then go to **Authentication → Providers → Email** and turn **off** "Allow new users to sign up." This makes sure no one but you can ever create an account, even if they find your project URL.
3. Optional extra hardening: **Authentication → Rate Limits** — Supabase applies sensible defaults, but you can tighten sign-in attempt limits here if you want.

## 5. Local setup (one-time)

You need [Node.js](https://nodejs.org) installed (just for the tiny helper scripts — there's no framework here).

```bash
cd vertex-media-website
cp .env.example .env
```

Open `.env` and paste in your real Project URL and anon key from step 1. This one `.env` file is used for both local dev and, later, as the model for what you'll set in your host's dashboard when deploying — one source of truth, never committed to git.

## 6. Run it on localhost

```bash
npm run dev
```

This reads `.env`, generates `supabase-config.js` from it, then starts a local static server (via `npx serve`) at **http://localhost:5500**. Any static server works too (e.g. VS Code's "Live Server" extension, or `python3 -m http.server 5500`) as long as you've run `npm run build` (or `npm run dev`) at least once first, so `supabase-config.js` exists.

> Note: opening `index.html` directly by double-clicking it (a `file://` URL) will NOT work — the browser blocks `supabase-config.js` from loading that way. Always use a local server.

> If you ever edit `supabase-config.js` by hand instead of using `.env`, be aware that running `npm run dev`/`npm run build` again will regenerate and overwrite it from `.env`. Treat `.env` as the real source of truth.

## 7. Deploying

You have two options:

### Option A — Simple (Netlify/Vercel drag-and-drop, GitHub Pages, Hostinger, etc.)
Run `npm run build` locally first (it reads your `.env` and writes a real `supabase-config.js`). Then upload the whole project folder — including that generated `supabase-config.js` — to your host. Since `supabase-config.js` is git-ignored, it won't end up in any repo you push, but you can still upload it directly to a host that doesn't use git.

### Option B — Recommended (Netlify/Vercel connected to a Git repo)
This keeps your real keys out of GitHub entirely, even in the deployed history:
1. Push this project to a GitHub repo as-is — `supabase-config.js` will correctly be excluded by `.gitignore`.
2. In Netlify or Vercel, create a new site from that repo.
3. In the host's **Environment Variables** settings, add:
   - `SUPABASE_URL` = your Project URL
   - `SUPABASE_ANON_KEY` = your anon key
4. Set the **Build command** to `npm run build` and the **Publish/output directory** to `.` (the project root).
5. Deploy. The build step runs `build-config.js`, which writes `supabase-config.js` from those environment variables automatically — you never paste real keys into any file that touches git.

Either way, remember: the key is still visible in the browser once the site is live — that's expected. What you've gained is that it's not sitting in your git history or a public repo.

## 8. Using the Admin page
- On your live site, go to `yoursite.com/#admin`, or click the small **Admin** link at the bottom of the footer.
- Log in with the email and password from step 4.
- Fill in a title, pick a category (Web Development / Graphic Design / Video Editing / Student Project), choose an **image or video** file, and click **Add to portfolio** — it shows up in the public "Work" section right away, playing inline if it's a video.
- Click **Remove** next to any item in the admin list to take it down (this also deletes the stored file).
- **Video file size**: Supabase's free tier caps individual file uploads around 50MB by default. For longer/higher-res clips, compress them first or raise the limit in **Storage → portfolio-images → bucket settings** (Project Settings → Storage on paid tiers allows higher global limits).

## Notes
- Until `supabase-config.js` has real values, the Work section shows a "Setup pending" message instead of breaking — the rest of the site works normally.
- **Start a Conversation** and **DM us now** buttons open your Instagram: `https://www.instagram.com/vertex_media54`.
- The categories in the admin dropdown must stay as typed (`Web Development`, `Graphic Design`, `Video Editing`, `Student Project`) since both the filter buttons and the new database `check` constraint match them exactly. If you rename them in the code, update the filter buttons (`<div class="filter-row">` in `index.html`) **and** the `check (category in (...))` constraint in Supabase to match.
