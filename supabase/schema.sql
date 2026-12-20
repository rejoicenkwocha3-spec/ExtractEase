-- ExtractEase schema. Run once in Supabase → SQL Editor.
create extension if not exists "pgcrypto";

-- Profiles (one per auth user) -------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale')),
  credits integer not null default 50 check (credits >= 0),
  stripe_customer_id text,
  created_at timestamptz not null default now()
);
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name) values (new.id, new.email, new.raw_user_meta_data->>'full_name')
  on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Extraction schemas ("workflows") ---------------------------------------
create table if not exists public.schemas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null, description text,
  fields jsonb not null default '[]', line_items boolean not null default false,
  created_at timestamptz not null default now()
);
-- Documents + extraction results -----------------------------------------
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  schema_id uuid references public.schemas(id) on delete set null,
  schema_name text, file_name text not null, mime_type text, size_bytes integer, storage_path text,
  status text not null default 'processing' check (status in ('processing','completed','failed')),
  result jsonb, error text, model text, credits_used integer not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists documents_user_idx on public.documents(user_id, created_at desc);
-- Credit ledger (usage tracking) -----------------------------------------
create table if not exists public.usage_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null, credits integer not null, note text,
  created_at timestamptz not null default now()
);
-- Subscription / payment records (written only by the verified webhook) ---
create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null, amount_cents integer, stripe_session_id text unique,
  status text not null default 'paid', created_at timestamptz not null default now()
);

-- Row Level Security ------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.schemas enable row level security;
alter table public.documents enable row level security;
alter table public.usage_events enable row level security;
alter table public.subscriptions enable row level security;

create policy "own profile read" on public.profiles for select using (auth.uid() = id);
-- Users may edit only non-billing columns:
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
revoke update on public.profiles from authenticated;
grant update (full_name, company) on public.profiles to authenticated;

create policy "own schemas" on public.schemas for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own documents read" on public.documents for select using (auth.uid() = user_id);
create policy "own documents insert" on public.documents for insert with check (auth.uid() = user_id);
create policy "own documents update" on public.documents for update using (auth.uid() = user_id);
create policy "own documents delete" on public.documents for delete using (auth.uid() = user_id);
create policy "own usage read" on public.usage_events for select using (auth.uid() = user_id);
create policy "own subscriptions read" on public.subscriptions for select using (auth.uid() = user_id);

-- Atomic credit spend (spend only; there is deliberately no user-callable refund/credit-add function)
create or replace function public.spend_credits(p_amount int, p_note text) returns int
language plpgsql security definer set search_path = public as $$
declare remaining int;
begin
  update public.profiles set credits = credits - p_amount where id = auth.uid() and credits >= p_amount returning credits into remaining;
  if remaining is null then raise exception 'INSUFFICIENT_CREDITS'; end if;
  insert into public.usage_events(user_id, kind, credits, note) values (auth.uid(), 'extraction', -p_amount, p_note);
  return remaining;
end $$;
revoke all on function public.spend_credits(int,text) from public, anon;
grant execute on function public.spend_credits(int,text) to authenticated;

-- Private storage bucket; files live under <user_id>/...
insert into storage.buckets (id, name, public) values ('documents','documents',false) on conflict (id) do nothing;
create policy "own files read" on storage.objects for select using (bucket_id='documents' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "own files insert" on storage.objects for insert with check (bucket_id='documents' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "own files delete" on storage.objects for delete using (bucket_id='documents' and auth.uid()::text = (storage.foldername(name))[1]);
