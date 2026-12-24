-- ============================================================================
-- AIRFAN Industrial Ventilation Store & Admin CRM
-- Complete PostgreSQL Schema for Supabase (Part 3 Production Ready)
-- Includes: 7 tables, FK constraints, CHECK validations, indexes, triggers,
--           strict RLS policies, admin role helper, and safe order lookup RPC.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- Utility trigger: auto-update updated_at timestamp
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 1. PROFILES (linked to auth.users — stores admin/customer roles)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_profiles_role on public.profiles(role);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Helper function for RLS (SECURITY DEFINER prevents recursive RLS lookups)
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Automatically create a profile row on auth.users signup (always 'customer' by default)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    'customer'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 2. CATEGORIES
-- ----------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (char_length(slug) >= 2),
  name text not null check (char_length(name) >= 2),
  short_description text not null default '',
  image_url text not null default '/images/axial-fan.svg',
  sort_order integer not null default 0 check (sort_order >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_categories_sort_order on public.categories(sort_order);

drop trigger if exists trg_categories_updated_at on public.categories;
create trigger trg_categories_updated_at
  before update on public.categories
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. PRODUCTS
-- ----------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique check (char_length(sku) >= 2),
  slug text not null unique check (char_length(slug) >= 2),
  name text not null check (char_length(name) >= 2),
  series text not null default 'AIRFAN',
  category_slug text not null references public.categories(slug) on update cascade on delete restrict,
  category_name text not null,
  short_description text not null default '',
  description text not null default '',
  applications jsonb not null default '[]'::jsonb,
  features jsonb not null default '[]'::jsonb,
  price_uzs numeric(14, 0) not null check (price_uzs >= 0),
  old_price_uzs numeric(14, 0) check (old_price_uzs is null or old_price_uzs >= 0),
  in_stock boolean not null default true,
  stock_qty integer not null default 0 check (stock_qty >= 0),
  is_featured boolean not null default false,
  is_new boolean not null default false,
  badge text,
  rating numeric(2, 1) not null default 5.0 check (rating >= 0 and rating <= 5),
  reviews_count integer not null default 0 check (reviews_count >= 0),
  image_url text not null default '/images/axial-fan.svg',
  gallery jsonb not null default '[]'::jsonb,
  specs jsonb not null default '{}'::jsonb,
  certifications jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_products_category_slug on public.products(category_slug);
create index if not exists idx_products_is_featured on public.products(is_featured);
create index if not exists idx_products_in_stock on public.products(in_stock);
create index if not exists idx_products_price_uzs on public.products(price_uzs);
create index if not exists idx_products_created_at on public.products(created_at desc);

drop trigger if exists trg_products_updated_at on public.products;
create trigger trg_products_updated_at
  before update on public.products
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 4. ORDERS
-- ----------------------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique check (char_length(order_number) >= 5),
  user_id uuid references auth.users(id) on delete set null,
  status text not null default 'new' check (status in ('new', 'in_progress', 'delivered', 'cancelled', 'confirmed', 'shipped', 'completed')),
  customer_type text not null check (customer_type in ('individual', 'business')),
  full_name text not null check (char_length(full_name) >= 2),
  phone text not null check (char_length(phone) >= 9),
  email text not null check (email ~* '^[^@]+@[^@]+\.[^@]+$'),
  company_name text,
  inn text check (inn is null or inn ~ '^\d{9}$'),
  legal_address text,
  delivery_method text not null check (delivery_method in ('pickup', 'tashkent', 'regions')),
  region text not null,
  address text,
  payment_method text not null check (payment_method in ('invoice', 'cash', 'card')),
  comment text,
  promo_code text,
  subtotal_uzs numeric(14, 0) not null default 0 check (subtotal_uzs >= 0),
  discount_uzs numeric(14, 0) not null default 0 check (discount_uzs >= 0),
  delivery_uzs numeric(14, 0) not null default 0 check (delivery_uzs >= 0),
  total_uzs numeric(14, 0) not null default 0 check (total_uzs >= 0),
  status_history jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_orders_order_number on public.orders(order_number);
create index if not exists idx_orders_status on public.orders(status);
create index if not exists idx_orders_created_at on public.orders(created_at desc);
create index if not exists idx_orders_user_id on public.orders(user_id);

drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. ORDER ITEMS
-- ----------------------------------------------------------------------------
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null,
  sku text not null,
  name text not null,
  slug text not null,
  image_url text not null,
  unit_price_uzs numeric(14, 0) not null check (unit_price_uzs >= 0),
  quantity integer not null check (quantity > 0 and quantity <= 999),
  line_total_uzs numeric(14, 0) not null check (line_total_uzs >= 0)
);

create index if not exists idx_order_items_order_id on public.order_items(order_id);
create index if not exists idx_order_items_sku on public.order_items(sku);

-- ----------------------------------------------------------------------------
-- 6. INQUIRIES (Contacts & Commercial Quotes)
-- ----------------------------------------------------------------------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) >= 2),
  phone text not null check (char_length(phone) >= 9),
  email text,
  company text,
  topic text not null default 'consultation' check (topic in ('consultation', 'quote', 'partnership', 'service')),
  message text not null check (char_length(message) >= 5),
  product_sku text,
  product_name text,
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved')),
  manager_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_inquiries_status on public.inquiries(status);
create index if not exists idx_inquiries_created_at on public.inquiries(created_at desc);

drop trigger if exists trg_inquiries_updated_at on public.inquiries;
create trigger trg_inquiries_updated_at
  before update on public.inquiries
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 7. SETTINGS (public-safe store config; NO secrets/tokens stored here!)
--    Telegram Bot Token & Chat ID must live strictly in Edge Function secrets.
-- ----------------------------------------------------------------------------
create table if not exists public.settings (
  id text primary key default 'storefront',
  brand_name text not null default 'AIRFAN',
  legal_name text not null default 'ООО «AIRFAN INDUSTRIAL SYSTEMS»',
  inn text not null default '309482716',
  address text not null default 'г. Ташкент, Сергелийский район, промзона «Янги Хаёт», ул. Бинокор, 42',
  schedule text not null default 'Пн–Сб: 09:00–18:00 · Вс: выходной',
  phone text not null default '+998 71 200 45 80',
  sales_phone text not null default '+998 90 118 45 80',
  email text not null default 'sales@airfan.uz',
  engineering_email text not null default 'engineering@airfan.uz',
  currency text not null default 'UZS' check (currency in ('UZS')),
  vat_percent numeric(4, 1) not null default 12.0 check (vat_percent >= 0 and vat_percent <= 30),
  telegram_enabled boolean not null default false,
  notify_on_order boolean not null default true,
  notify_on_inquiry boolean not null default true,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_settings_updated_at on public.settings;
create trigger trg_settings_updated_at
  before update on public.settings
  for each row execute function public.set_updated_at();

-- ----------------------------------------------------------------------------
-- SAFE PUBLIC RPC: fetch a single order by exact order_number (no listing!)
-- ----------------------------------------------------------------------------
create or replace function public.get_order_by_number(p_order_number text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_order public.orders%rowtype;
  v_items jsonb;
begin
  select * into v_order
  from public.orders
  where upper(order_number) = upper(trim(p_order_number))
  limit 1;

  if not found then
    return null;
  end if;

  select coalesce(jsonb_agg(to_jsonb(oi)), '[]'::jsonb)
  into v_items
  from public.order_items oi
  where oi.order_id = v_order.id;

  return to_jsonb(v_order) || jsonb_build_object('items', v_items);
end;
$$;

revoke all on function public.get_order_by_number(text) from public;
grant execute on function public.get_order_by_number(text) to anon, authenticated;

-- ----------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS)
-- ----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.inquiries enable row level security;
alter table public.settings enable row level security;

-- PROFILES
drop policy if exists "Users read own profile or admin reads all" on public.profiles;
create policy "Users read own profile or admin reads all"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

drop policy if exists "Users update own non-role fields" on public.profiles;
create policy "Users update own non-role fields"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id and role = (select p.role from public.profiles p where p.id = auth.uid()));

drop policy if exists "Admin manages profiles" on public.profiles;
create policy "Admin manages profiles"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

-- CATEGORIES
drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories"
  on public.categories for select
  using (true);

drop policy if exists "Admin manages categories" on public.categories;
create policy "Admin manages categories"
  on public.categories for all
  using (public.is_admin())
  with check (public.is_admin());

-- PRODUCTS
drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select
  using (true);

drop policy if exists "Admin manages products" on public.products;
create policy "Admin manages products"
  on public.products for all
  using (public.is_admin())
  with check (public.is_admin());

-- ORDERS (customers can INSERT; only admin can SELECT list / UPDATE / DELETE)
drop policy if exists "Public can create orders" on public.orders;
create policy "Public can create orders"
  on public.orders for insert
  with check (status = 'new');

drop policy if exists "Authenticated user reads own orders or admin reads all" on public.orders;
create policy "Authenticated user reads own orders or admin reads all"
  on public.orders for select
  using (public.is_admin() or (auth.uid() is not null and user_id = auth.uid()));

drop policy if exists "Admin updates orders" on public.orders;
create policy "Admin updates orders"
  on public.orders for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin deletes orders" on public.orders;
create policy "Admin deletes orders"
  on public.orders for delete
  using (public.is_admin());

-- ORDER ITEMS
drop policy if exists "Public can insert order items" on public.order_items;
create policy "Public can insert order items"
  on public.order_items for insert
  with check (quantity > 0 and line_total_uzs >= 0);

drop policy if exists "Admin or owner reads order items" on public.order_items;
create policy "Admin or owner reads order items"
  on public.order_items for select
  using (
    public.is_admin()
    or exists (
      select 1 from public.orders o
      where o.id = order_id
        and auth.uid() is not null
        and o.user_id = auth.uid()
    )
  );

drop policy if exists "Admin manages order items" on public.order_items;
create policy "Admin manages order items"
  on public.order_items for all
  using (public.is_admin())
  with check (public.is_admin());

-- INQUIRIES (anyone can submit; only admin can read/update/delete)
drop policy if exists "Public can create inquiries" on public.inquiries;
create policy "Public can create inquiries"
  on public.inquiries for insert
  with check (status = 'new');

drop policy if exists "Admin manages inquiries" on public.inquiries;
create policy "Admin manages inquiries"
  on public.inquiries for all
  using (public.is_admin())
  with check (public.is_admin());

-- SETTINGS (public read non-secret store settings; admin write)
drop policy if exists "Public reads storefront settings" on public.settings;
create policy "Public reads storefront settings"
  on public.settings for select
  using (true);

drop policy if exists "Admin manages settings" on public.settings;
create policy "Admin manages settings"
  on public.settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- Enable Realtime for live storefront ↔ admin sync (optional, idempotent)
-- ----------------------------------------------------------------------------
do $$
begin
  alter publication supabase_realtime add table public.products;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.orders;
exception when duplicate_object then null;
end $$;
do $$
begin
  alter publication supabase_realtime add table public.inquiries;
exception when duplicate_object then null;
end $$;
