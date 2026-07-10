-- Run this once in your Supabase project's SQL Editor
-- (Dashboard → SQL Editor → New Query → paste → Run)

create table if not exists inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  type text not null check (type in ('admission', 'contact')),
  parent_name text,
  phone text,
  student_name text,
  grade text,
  email text,
  subject text,
  message text
);

-- Row Level Security is enabled with NO policies added on purpose.
-- This means the table can only be read or written using the
-- SERVICE ROLE key (server-side only, via SUPABASE_SERVICE_ROLE_KEY).
-- It is NOT accessible from the browser or the public anon key at all,
-- which is exactly what we want for a form that stores contact details.
alter table inquiries enable row level security;

-- Optional: index to make the dashboard's "newest first" sort fast
-- as the table grows.
create index if not exists inquiries_created_at_idx
  on inquiries (created_at desc);
