-- Agak-Agak Slice 1: families, recipes, clips.
-- Run by hand in Supabase SQL editor (see README). RLS is on with no public rules
-- so the anon key can read nothing; routes use the service-role key.

create extension if not exists "pgcrypto";

create table if not exists families (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text,
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists recipes (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references families(id) on delete cascade,
  title text not null,
  asked_by text,
  ask_note text,
  status text not null default 'asked',  -- asked -> answered
  card jsonb,
  created_at timestamptz not null default now()
);

create table if not exists clips (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid not null references recipes(id) on delete cascade,
  audio_path text,
  mime text,
  seconds int,
  transcript text,
  status text not null default 'new',    -- new | uploaded | audio_only
  created_at timestamptz not null default now()
);

create index if not exists recipes_family_idx on recipes (family_id, created_at desc);
create index if not exists clips_recipe_idx on clips (recipe_id, created_at);

alter table families  enable row level security;
alter table recipes   enable row level security;
alter table clips     enable row level security;
-- No policies: the anon/public key can do nothing. Route handlers use service role.
