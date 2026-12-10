-- Storyline schema (keep limits in sync with src/lib/plans.ts)
-- free: idea_runs 5, pitches 3, find_me 1, story_regens 3, brand_matches 1
-- pro: idea_runs 100, pitches 100, find_me 10, story_regens unlimited, brand_matches unlimited

create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text, handle text unique,
  user_type text check (user_type in ('creator','athlete')),
  platform text check (platform in ('tiktok','instagram','youtube','x')),
  niche text, city text, sport text, position text, team text,
  class_year int, level text, is_minor boolean default false, guardian_email text,
  followers int default 0, avg_views int default 0, engagement_rate numeric default 0,
  avatar_url text, plan text not null default 'free' check (plan in ('free','pro')),
  stripe_customer_id text, onboarded_at timestamptz, created_at timestamptz default now()
);

create table public.sources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null, url text, title text, raw_text text,
  confirmed boolean default false, created_at timestamptz default now()
);

create table public.source_searches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  query_name text not null, confirmed_is_me boolean default false,
  created_at timestamptz default now()
);

create table public.stories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  version int default 1, data jsonb not null, confirmed_at timestamptz,
  created_at timestamptz default now()
);

create table public.voice_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  data jsonb not null, updated_at timestamptz default now()
);

create table public.generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null, input jsonb, output jsonb, created_at timestamptz default now()
);

create table public.ideas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  generation_id uuid, data jsonb not null, saved boolean default false, posted_at timestamptz
);

create table public.brand_matches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  data jsonb not null, created_at timestamptz default now()
);

create table public.pitches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  brand text not null, channel text not null, status text not null default 'draft',
  data jsonb, sent_at timestamptz, follow_up_at timestamptz, deal_value numeric, notes text
);

create table public.media_kits (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  data jsonb not null, public boolean default false, slug text unique
);

create table public.usage (
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null, period_start date not null, count int default 0,
  primary key (user_id, kind, period_start)
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end; $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.sources enable row level security;
alter table public.source_searches enable row level security;
alter table public.stories enable row level security;
alter table public.voice_profiles enable row level security;
alter table public.generations enable row level security;
alter table public.ideas enable row level security;
alter table public.brand_matches enable row level security;
alter table public.pitches enable row level security;
alter table public.media_kits enable row level security;
alter table public.usage enable row level security;

create policy profiles_self on public.profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy sources_self on public.sources for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy searches_self on public.source_searches for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy stories_self on public.stories for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy voice_self on public.voice_profiles for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy gens_self on public.generations for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy ideas_self on public.ideas for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy brands_self on public.brand_matches for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy pitches_self on public.pitches for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy kits_self on public.media_kits for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy kits_public on public.media_kits for select using (public = true);
create policy usage_self on public.usage for all using (user_id = auth.uid()) with check (user_id = auth.uid());
