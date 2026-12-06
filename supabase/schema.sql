-- Jalankan di Supabase: SQL Editor > New query > Run.
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 2 and 100),
  whatsapp    text not null check (whatsapp ~ '^\+?[0-9]{9,15}$'),
  event_date  date,
  package     text not null default 'belum-tahu' check (package in ('essential','premium','royal','belum-tahu')),
  message     text check (char_length(message) <= 500),
  source      text not null default 'landing'
);

alter table public.leads enable row level security;

-- Pengunjung (anon) hanya boleh MENAMBAH data. Tanpa policy select/update/delete,
-- mereka tidak bisa membaca atau mengubah leads. Baca data lewat dashboard Supabase.
drop policy if exists "anon can insert leads" on public.leads;
create policy "anon can insert leads" on public.leads
  for insert to anon with check (true);
