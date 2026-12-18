-- Storyline schema v2
-- Keep limits in sync with src/lib/plans.ts
-- free: idea_runs 5, pitches 3, find_me 1, story_regens 3, brand_matches 0
-- pro ($19/mo): idea_runs 100, pitches 100, find_me 10, story_regens unlimited, brand_matches unlimited
-- Features: Free = basic rates + 30d history; Pro = full rates, brand suggestions, pitch tracker, media kit, priority support

create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  handle text unique,
  user_type text check (user_type in ('creator','athlete')),
  platform text check (platform in ('tiktok','instagram','youtube','x')),
  niche text,
  city text,
  sport text,
  position text,
  team text,
  class_year int,
  level text,
  is_minor boolean default false,
  guardian_email text,
  followers int default 0,
  avg_views int default 0,
  engagement_rate numeric default 0,
  avatar_url text,
  plan text not null default 'free' check (plan in ('free','pro')),
  stripe_customer_id text,
  referral_code text unique,
  referred_by uuid references public.profiles (id),
  is_admin boolean not null default false,
  plan_source text check (plan_source in ('stripe','comp','referral')),
  pro_until timestamptz,
  onboarded_at timestamptz,
  created_at timestamptz default now()
);

create table public.sources (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null,
  url text,
  title text,
  raw_text text,
  confirmed boolean default false,
  created_at timestamptz default now()
);

create table public.source_searches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  query_name text not null,
  confirmed_is_me boolean default false,
  created_at timestamptz default now()
);

create table public.stories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  version int default 1,
  data jsonb not null,
  confirmed_at timestamptz,
  created_at timestamptz default now()
);

create table public.voice_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table public.generations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null,
  input jsonb,
  output jsonb,
  created_at timestamptz default now()
);

create table public.ideas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  generation_id uuid,
  data jsonb not null,
  saved boolean default false,
  posted_at timestamptz,
  created_at timestamptz default now()
);

create table public.brand_matches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  data jsonb not null,
  created_at timestamptz default now()
);

create table public.pitches (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  brand text not null,
  channel text not null,
  status text not null default 'draft',
  data jsonb,
  sent_at timestamptz,
  follow_up_at timestamptz,
  deal_value numeric,
  notes text
);

create table public.media_kits (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  data jsonb not null,
  public boolean default false,
  slug text unique
);

create table public.usage (
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null,
  period_start date not null,
  count int default 0,
  primary key (user_id, kind, period_start)
);

create table public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  user_type text check (user_type in ('creator','athlete')),
  source text,
  referral_code text,
  created_at timestamptz default now()
);

create table public.referrals (
  id uuid primary key default gen_random_uuid(),
  referrer_id uuid not null references public.profiles(id) on delete cascade,
  referred_id uuid not null unique references public.profiles(id) on delete cascade,
  code text not null,
  status text not null default 'signed_up'
    check (status in ('signed_up','converted','rewarded')),
  converted_at timestamptz,
  rewarded_at timestamptz,
  created_at timestamptz default now()
);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null,
  name text not null,
  props jsonb,
  created_at timestamptz default now()
);

create table public.support_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  note text not null,
  created_at timestamptz default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, referral_code)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.email),
    coalesce(new.raw_user_meta_data->>'referral_code', substr(replace(new.id::text, '-', ''), 1, 10))
  );
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Atomic monthly usage (keep kinds/limits in sync with lib/plans.ts)
create or replace function public.consume_usage(p_user_id uuid, p_kind text)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  v_plan text;
  v_limit int;
  v_period date := date_trunc('month', now())::date;
  v_count int;
begin
  select plan into v_plan from public.profiles where id = p_user_id;
  if v_plan is null then return false; end if;
  v_limit := case
    when p_kind = 'idea_runs' then case when v_plan = 'pro' then 100 else 5 end
    when p_kind = 'pitches' then case when v_plan = 'pro' then 100 else 3 end
    when p_kind = 'find_me' then case when v_plan = 'pro' then 10 else 1 end
    when p_kind = 'story_regens' then case when v_plan = 'pro' then null else 3 end
    when p_kind = 'brand_matches' then case when v_plan = 'pro' then null else 0 end
    else 0
  end;
  if v_limit = 0 then return false; end if;
  insert into public.usage (user_id, kind, period_start, count)
  values (p_user_id, p_kind, v_period, 0)
  on conflict do nothing;
  select count into v_count from public.usage
  where user_id = p_user_id and kind = p_kind and period_start = v_period
  for update;
  if v_limit is not null and v_count >= v_limit then return false; end if;
  update public.usage set count = count + 1
  where user_id = p_user_id and kind = p_kind and period_start = v_period;
  return true;
end; $$;

create or replace function public.refund_usage(p_user_id uuid, p_kind text)
returns void language plpgsql security definer set search_path = public as $$
declare v_period date := date_trunc('month', now())::date;
begin
  update public.usage set count = greatest(0, count - 1)
  where user_id = p_user_id and kind = p_kind and period_start = v_period;
end; $$;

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
alter table public.waitlist enable row level security;
alter table public.referrals enable row level security;
alter table public.events enable row level security;
alter table public.support_requests enable row level security;

-- Profiles: users may read/update their own row, but never privilege columns.
-- plan / is_admin / plan_source / pro_until / stripe_customer_id stay service-role only.
create policy profiles_select_own on public.profiles
  for select using (id = auth.uid());
create policy profiles_update_own on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

revoke update on table public.profiles from authenticated, anon;
grant select on table public.profiles to authenticated;
grant update (
  full_name,
  handle,
  user_type,
  platform,
  niche,
  city,
  sport,
  position,
  team,
  class_year,
  level,
  is_minor,
  guardian_email,
  followers,
  avg_views,
  engagement_rate,
  avatar_url,
  referral_code,
  referred_by,
  onboarded_at
) on table public.profiles to authenticated;

create or replace function public.protect_profile_privileges()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- authenticated JWTs cannot change billing/admin fields (defense in depth).
  if coalesce(auth.role(), '') = 'authenticated' then
    if new.is_admin is distinct from old.is_admin
      or new.plan is distinct from old.plan
      or new.plan_source is distinct from old.plan_source
      or new.pro_until is distinct from old.pro_until
      or new.stripe_customer_id is distinct from old.stripe_customer_id then
      raise exception 'Cannot modify privileged profile fields';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_protect_privileges on public.profiles;
create trigger profiles_protect_privileges
  before update on public.profiles
  for each row execute function public.protect_profile_privileges();

create policy sources_self on public.sources for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy searches_self on public.source_searches for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy stories_self on public.stories for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy voice_self on public.voice_profiles for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy generations_self on public.generations for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy ideas_self on public.ideas for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy brands_self on public.brand_matches for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy pitches_self on public.pitches for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy kits_self on public.media_kits for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy kits_public_read on public.media_kits for select using (public = true);
create policy usage_self on public.usage for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy referrals_referrer_read on public.referrals for select using (referrer_id = auth.uid());
create policy support_self on public.support_requests for all using (user_id = auth.uid()) with check (user_id = auth.uid());
-- waitlist: insert via server action only (no public policies)
-- events: server-side write only (no user read policies)
