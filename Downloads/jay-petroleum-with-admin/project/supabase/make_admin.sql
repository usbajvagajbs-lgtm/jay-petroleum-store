-- Run ONCE, after the owner has created an account on the site's login page.
-- Change the email below to the owner's login email.
insert into public.admins (user_id, email)
select id, email from auth.users
where lower(email) = lower('jaypetroleum62@gmail.com')
on conflict (user_id) do nothing;
