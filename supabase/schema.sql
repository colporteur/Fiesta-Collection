-- ============================================================
-- Fiestaware Tracker: database schema
-- Run this once in Supabase SQL editor.
-- ============================================================

-- Extensions
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- pieces: one row per item in the collection
-- ------------------------------------------------------------
create table if not exists public.pieces (
  id                   uuid primary key default gen_random_uuid(),
  created_at           timestamptz not null default now(),
  updated_at           timestamptz not null default now(),
  created_by           uuid references auth.users(id) on delete set null,

  name                 text not null,
  dish_type            text,
  color                text,
  condition            text,
  quantity             int  not null default 1 check (quantity >= 0),

  era                  text check (era in ('vintage','post_1986') or era is null),
  is_retired           boolean not null default false,
  is_limited_edition   boolean not null default false,
  season               text,                 -- holiday, e.g. 'Halloween','Christmas','Easter'
  paired_colors        text[] not null default '{}',

  memories             text,
  flag_to_sell         boolean not null default false,

  photo_path           text,                 -- path inside the 'photos' storage bucket

  acquisition_date     date,
  acquisition_price    numeric(10,2),
  acquisition_source   text,
  location             text,
  markings             text,

  -- Assessed value: user may set an override. If null, the app uses the most recent sold price.
  assessed_value       numeric(10,2),

  -- Sold price history: array of { price:number, date:'YYYY-MM-DD', url:string, notes:string }
  sold_prices          jsonb not null default '[]'::jsonb
);

create index if not exists pieces_name_idx       on public.pieces (lower(name));
create index if not exists pieces_color_idx      on public.pieces (color);
create index if not exists pieces_dish_type_idx  on public.pieces (dish_type);
create index if not exists pieces_flag_sell_idx  on public.pieces (flag_to_sell) where flag_to_sell;

-- Keep updated_at current on every write
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists pieces_set_updated_at on public.pieces;
create trigger pieces_set_updated_at
  before update on public.pieces
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- custom_seasons: lets either user add extra holidays on the fly
-- ------------------------------------------------------------
create table if not exists public.custom_seasons (
  id         uuid primary key default gen_random_uuid(),
  name       text unique not null,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- ============================================================
-- Row Level Security
-- Model: any authenticated user can read & write all rows.
-- This is fine for a shared two-user household collection.
-- If you ever want per-user isolation, swap policies for
-- ones that match created_by = auth.uid().
-- ============================================================

alter table public.pieces          enable row level security;
alter table public.custom_seasons  enable row level security;

drop policy if exists pieces_authed_all on public.pieces;
create policy pieces_authed_all on public.pieces
  for all to authenticated
  using (true)
  with check (true);

drop policy if exists seasons_authed_all on public.custom_seasons;
create policy seasons_authed_all on public.custom_seasons
  for all to authenticated
  using (true)
  with check (true);
