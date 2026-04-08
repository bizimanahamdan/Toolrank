create table if not exists tools (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null,
  description text not null,
  pros jsonb not null default '[]'::jsonb,
  cons jsonb not null default '[]'::jsonb,
  pricing jsonb not null default '[]'::jsonb,
  affiliate_link text not null,
  rating numeric not null default 4,
  best_for text not null,
  sponsored boolean not null default false,
  created_at timestamptz default now()
);

create table if not exists posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  seo_title text not null,
  meta_description text not null,
  content text not null,
  featured_image text,
  status text not null default 'draft',
  created_at timestamptz default now()
);

create table if not exists comparisons (
  id uuid primary key default gen_random_uuid(),
  tool_a_slug text not null,
  tool_b_slug text not null,
  created_at timestamptz default now()
);

create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now()
);

create table if not exists site_settings (
  id uuid primary key default gen_random_uuid(),
  site_name text not null default 'ToolRank',
  affiliate_disclosure text not null default 'Affiliate disclosure: Some links may be affiliate links.',
  banner_ad_code text,
  created_at timestamptz default now()
);
