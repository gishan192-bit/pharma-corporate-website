create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  organisation text,
  message text not null,
  created_at timestamptz not null default now()
);
alter table public.enquiries enable row level security;
grant all on public.enquiries to service_role;