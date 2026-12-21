-- Tablas de Gastos en Supabase.
-- Se puede volver a ejecutar sin perder datos.
--
-- La app cifra cada registro en el móvil antes de enviarlo: la columna "datos" es un texto ilegible para el servidor.
-- Row Level Security: cada usuario solo ve y modifica sus filas.

-- ---------------------------------------------------------------------------
--  Perfil: la sal para derivar la clave y un texto cifrado para comprobarla
-- ---------------------------------------------------------------------------
create table if not exists public.mg_perfil (
    user_id     uuid primary key default auth.uid() references auth.users (id) on delete cascade,
    sal         text not null,
    verificador text not null,
    creado      timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
--  Tablas de datos (todas iguales: id + datos cifrados)
-- ---------------------------------------------------------------------------
create table if not exists public.mg_categoria (
    id      bigint generated always as identity primary key,
    user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    datos   text not null check (datos like 'v1:%'),
    creado  timestamptz not null default now()
);

create table if not exists public.mg_gasto (
    id      bigint generated always as identity primary key,
    user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    datos   text not null check (datos like 'v1:%'),
    creado  timestamptz not null default now()
);

-- Gastos fijos: suscripciones, facturas... (sus cobros se apuntan en mg_gasto cuando pasa el día)
create table if not exists public.mg_gasto_fijo (
    id      bigint generated always as identity primary key,
    user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    datos   text not null check (datos like 'v1:%'),
    creado  timestamptz not null default now()
);

create table if not exists public.mg_regla (
    id      bigint generated always as identity primary key,
    user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    datos   text not null check (datos like 'v1:%'),
    creado  timestamptz not null default now()
);

create table if not exists public.mg_movimiento (
    id      bigint generated always as identity primary key,
    user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
    datos   text not null check (datos like 'v1:%'),
    creado  timestamptz not null default now()
);

create index if not exists mg_categoria_usuario  on public.mg_categoria  (user_id, id);
create index if not exists mg_gasto_usuario      on public.mg_gasto      (user_id, id);
create index if not exists mg_gasto_fijo_usuario on public.mg_gasto_fijo (user_id, id);
create index if not exists mg_regla_usuario      on public.mg_regla      (user_id, id);
create index if not exists mg_movimiento_usuario on public.mg_movimiento (user_id, id);

-- ---------------------------------------------------------------------------
--  Seguridad: cada usuario, lo suyo
-- ---------------------------------------------------------------------------
alter table public.mg_perfil     enable row level security;
alter table public.mg_categoria  enable row level security;
alter table public.mg_gasto      enable row level security;
alter table public.mg_gasto_fijo enable row level security;
alter table public.mg_regla      enable row level security;
alter table public.mg_movimiento enable row level security;

drop policy if exists "perfil del usuario" on public.mg_perfil;
create policy "perfil del usuario" on public.mg_perfil
    for all to authenticated
    using (user_id = (select auth.uid()))
    with check (user_id = (select auth.uid()));

drop policy if exists "categoria del usuario" on public.mg_categoria;
create policy "categoria del usuario" on public.mg_categoria
    for all to authenticated
    using (user_id = (select auth.uid()))
    with check (user_id = (select auth.uid()));

drop policy if exists "gasto del usuario" on public.mg_gasto;
create policy "gasto del usuario" on public.mg_gasto
    for all to authenticated
    using (user_id = (select auth.uid()))
    with check (user_id = (select auth.uid()));

drop policy if exists "gasto fijo del usuario" on public.mg_gasto_fijo;
create policy "gasto fijo del usuario" on public.mg_gasto_fijo
    for all to authenticated
    using (user_id = (select auth.uid()))
    with check (user_id = (select auth.uid()));

drop policy if exists "regla del usuario" on public.mg_regla;
create policy "regla del usuario" on public.mg_regla
    for all to authenticated
    using (user_id = (select auth.uid()))
    with check (user_id = (select auth.uid()));

drop policy if exists "movimiento del usuario" on public.mg_movimiento;
create policy "movimiento del usuario" on public.mg_movimiento
    for all to authenticated
    using (user_id = (select auth.uid()))
    with check (user_id = (select auth.uid()));

-- Sin sesión (rol anon) no se puede tocar nada
revoke all on public.mg_perfil, public.mg_categoria, public.mg_gasto, public.mg_gasto_fijo, public.mg_regla, public.mg_movimiento from anon;
grant select, insert, update, delete on public.mg_categoria, public.mg_gasto, public.mg_gasto_fijo, public.mg_regla, public.mg_movimiento to authenticated;
-- El perfil no se cambia ni se borra desde la app (cambiarlo dejaría los datos sin poder descifrar)
grant select, insert on public.mg_perfil to authenticated;
