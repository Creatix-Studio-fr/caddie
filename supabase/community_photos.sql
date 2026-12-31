-- ============================================================================
-- Caddie — Banque collaborative de photos culinaires communautaires (Supabase)
-- 100 % compatible avec le plan gratuit Supabase (Free Tier, sans carte bancaire)
-- ============================================================================
-- 1. Exécutez ce script dans Supabase -> SQL Editor.
-- 2. Ajoutez ces 3 variables d'environnement dans Vercel -> Settings -> Environment Variables :
--    - SUPABASE_URL              (ex. https://xxxx.supabase.co)
--    - SUPABASE_SERVICE_ROLE_KEY (clé secrète serveur uniquement — jamais exposée au client)
--    - CADDIE_ADMIN_TOKEN        (mot de passe long choisi par vous pour l'interface de modération)
-- ============================================================================

create extension if not exists pgcrypto;

create table if not exists public.community_photos (
  id uuid primary key default gen_random_uuid(),
  recipe_sig text not null,
  builtin_id text not null default '',
  culinary_key text not null,
  course_bucket text not null default 'semaine',
  diet text not null default 'vegetarien',
  base_bucket text not null default 'autre',
  primary_family text not null default 'vegetal',
  core_ids text[] not null default '{}',
  recipe_snapshot jsonb not null default '{}'::jsonb,
  storage_bucket text not null default 'community-pending',
  storage_path text not null,
  public_url text not null default '',
  mime_type text not null default 'image/webp',
  width integer not null default 0,
  height integer not null default 0,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'withdrawn')),
  is_primary boolean not null default false,
  consent_accepted boolean not null default true,
  consent_version text not null default 'v1-2026',
  consent_at timestamptz not null default now(),
  removal_token_hash text not null,
  ip_hash text not null default '',
  moderation_note text not null default '',
  created_at timestamptz not null default now(),
  approved_at timestamptz
);

create index if not exists idx_community_photos_status on public.community_photos (status, is_primary desc, approved_at desc);
create index if not exists idx_community_photos_builtin on public.community_photos (builtin_id) where status = 'approved';
create index if not exists idx_community_photos_culinary on public.community_photos (culinary_key) where status = 'approved';

-- Sécurité stricte (Row Level Security) : aucun accès direct depuis le navigateur.
-- Toutes les lectures/écritures passent par /api/community côté serveur Vercel.
alter table public.community_photos enable row level security;

-- Buckets Supabase Storage :
-- 1) community-pending  (PRIVÉ : les photos en attente ne sont jamais accessibles publiquement)
-- 2) community-approved (PUBLIC en lecture uniquement après validation par un modérateur)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('community-pending', 'community-pending', false, 2097152, array['image/webp', 'image/jpeg', 'image/png']),
  ('community-approved', 'community-approved', true, 2097152, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do nothing;
