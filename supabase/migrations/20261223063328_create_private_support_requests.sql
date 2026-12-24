-- Mirrors the already-applied remote migration:
-- 20261223063328_create_private_support_requests
-- Public visitors may submit support requests, but cannot read or modify them.

create table public.support_requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  support_type text not null
    constraint support_requests_support_type_check
    check (support_type in ('personal_support', 'homeless_support', 'general')),
  name text not null
    constraint support_requests_name_check
    check (char_length(name) between 2 and 100),
  email text
    constraint support_requests_email_check
    check (email is null or char_length(email) <= 254),
  message text not null
    constraint support_requests_message_check
    check (char_length(message) between 10 and 3000),
  source text not null default 'website'
    constraint support_requests_source_check
    check (source = 'website')
);

alter table public.support_requests enable row level security;

grant insert on table public.support_requests to anon;

create policy "Public can submit support requests"
on public.support_requests
for insert
to anon
with check (
  support_type in ('personal_support', 'homeless_support', 'general')
  and char_length(name) between 2 and 100
  and (email is null or char_length(email) <= 254)
  and char_length(message) between 10 and 3000
  and source = 'website'
);
