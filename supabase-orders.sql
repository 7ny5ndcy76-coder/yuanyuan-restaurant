create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  items jsonb not null default '[]'::jsonb,
  remark text default '',
  status text not null default '等待元元接单',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_orders_updated_at on public.orders;

create trigger set_orders_updated_at
before update on public.orders
for each row
execute function public.set_updated_at();

alter table public.orders enable row level security;

drop policy if exists "Allow public read orders" on public.orders;
drop policy if exists "Allow public insert orders" on public.orders;
drop policy if exists "Allow public update orders" on public.orders;
drop policy if exists "Allow public delete orders" on public.orders;

create policy "Allow public read orders"
on public.orders
for select
to anon
using (true);

create policy "Allow public insert orders"
on public.orders
for insert
to anon
with check (true);

create policy "Allow public update orders"
on public.orders
for update
to anon
using (true)
with check (true);

create policy "Allow public delete orders"
on public.orders
for delete
to anon
using (true);
