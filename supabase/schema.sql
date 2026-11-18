-- Execute no SQL Editor do Supabase.
create table if not exists public.records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  created_at timestamptz not null default now(),
  constraint records_title_length check (char_length(trim(title)) between 3 and 80),
  constraint records_description_length check (description is null or char_length(description) <= 280)
);

alter table public.records enable row level security;

drop policy if exists "Users can read own records" on public.records;
create policy "Users can read own records" on public.records for select to authenticated using (auth.uid() = user_id);

drop policy if exists "Users can insert own records" on public.records;
create policy "Users can insert own records" on public.records for insert to authenticated with check (auth.uid() = user_id);

-- Teste fora do formulário: deve falhar por causa da constraint.
-- insert into public.records (user_id, title) values (auth.uid(), 'x');
