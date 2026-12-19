-- SENDANG EXPLORE: jalankan seluruh skrip ini di Supabase SQL Editor.
-- Setelah membuat akun admin melalui Supabase Authentication, ikuti instruksi bootstrap di README.md.
-- Jangan pernah menaruh service_role key di file frontend.
create extension if not exists pgcrypto;

create table if not exists public.user_roles (
 user_id uuid primary key references auth.users(id) on delete cascade,
 role text not null default 'admin' check (role in ('admin')),
 created_at timestamptz not null default now()
);
alter table public.user_roles enable row level security;
create or replace function public.is_sendang_admin() returns boolean
language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin'); $$;
revoke all on function public.is_sendang_admin() from public;
grant execute on function public.is_sendang_admin() to authenticated;

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create table if not exists public.profiles (
 id uuid primary key default gen_random_uuid(), village_name text not null default 'Desa Sendang',
 history text, geography text, vision text, mission text, office_address text, contact_email text, contact_whatsapp text,
 status text not null default 'draft' check (status in ('draft','published')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.categories (
 id uuid primary key default gen_random_uuid(), name text not null, scope text not null check (scope in ('tourism','umkm','articles','programs','gallery')),
 status text not null default 'published' check (status in ('draft','published')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(name, scope)
);

create table if not exists public.tourism (
 id uuid primary key default gen_random_uuid(), name text not null, category text not null,
 description text, address text, image_url text, maps_url text, latitude double precision, longitude double precision,
 status text not null default 'draft' check (status in ('draft','published')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.umkm (
 id uuid primary key default gen_random_uuid(), business_name text not null, category text not null,
 product_name text, description text, address text, whatsapp text, image_url text, latitude double precision, longitude double precision,
 status text not null default 'draft' check (status in ('draft','published')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.articles (
 id uuid primary key default gen_random_uuid(), title text not null, category text not null,
 excerpt text, body text, image_url text,
 status text not null default 'draft' check (status in ('draft','published')),
 published_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.programs (
 id uuid primary key default gen_random_uuid(), title text not null, description text,
 activity_date date, image_url text,
 status text not null default 'draft' check (status in ('draft','published')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table if not exists public.gallery (
 id uuid primary key default gen_random_uuid(), caption text, image_url text not null,
 status text not null default 'draft' check (status in ('draft','published')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

alter table public.umkm add column if not exists latitude double precision;
alter table public.umkm add column if not exists longitude double precision;

do $$ declare t text; begin
 foreach t in array array['profiles','categories','tourism','umkm','articles','programs','gallery'] loop
  execute format('drop trigger if exists trg_%I_updated_at on public.%I',t,t);
  execute format('create trigger trg_%I_updated_at before update on public.%I for each row execute function public.set_updated_at()',t,t);
  execute format('alter table public.%I enable row level security',t);
  execute format('drop policy if exists "Public can read published %1$s" on public.%1$I',t);
  execute format('create policy "Public can read published %1$s" on public.%1$I for select to anon, authenticated using (status = ''published'')',t);
  execute format('drop policy if exists "Admins manage %1$s" on public.%1$I',t);
  execute format('create policy "Admins manage %1$s" on public.%1$I for all to authenticated using (public.is_sendang_admin()) with check (public.is_sendang_admin())',t);
 end loop;
end $$;

insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('sendang-media','sendang-media',true,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=true, file_size_limit=5242880, allowed_mime_types=array['image/jpeg','image/png','image/webp'];
drop policy if exists "Public can view Sendang media" on storage.objects;
create policy "Public can view Sendang media" on storage.objects for select to anon, authenticated using (bucket_id = 'sendang-media');
drop policy if exists "Admins upload Sendang media" on storage.objects;
create policy "Admins upload Sendang media" on storage.objects for insert to authenticated with check (bucket_id = 'sendang-media' and public.is_sendang_admin());
drop policy if exists "Admins update Sendang media" on storage.objects;
create policy "Admins update Sendang media" on storage.objects for update to authenticated using (bucket_id = 'sendang-media' and public.is_sendang_admin()) with check (bucket_id = 'sendang-media' and public.is_sendang_admin());
drop policy if exists "Admins delete Sendang media" on storage.objects;
create policy "Admins delete Sendang media" on storage.objects for delete to authenticated using (bucket_id = 'sendang-media' and public.is_sendang_admin());
