# Parcial 03: Reportes del campus

> [!IMPORTANT]
> Por cuestiones de seguridad, no publico las llaves de mi proyecto de Supabase, así que dejo la template en `.env.example`. La metodología es: duplicar `.env.example`, renombrarlo como `.env` y colocar los valores de su propio proyecto (en la sección [Crear la base de datos en Supabase](#crear-la-base-de-datos-en-supabase) está el paso a paso para crearlo desde cero).

✓ Login y registro con Supabase Auth (email y contraseña)

✓ Mapa con Leaflet que carga desde Supabase los reportes guardados, un marcador por cada uno

✓ Al tocar un marcador se muestra la categoría, la descripción, la fecha, la temperatura guardada y la elevación del punto

✓ Botón **Ubicarme**: obtiene la ubicación del dispositivo, centra el mapa, muestra un marcador temporal y vuelve a consultar el clima y la elevación en cada toque

✓ Crear un reporte en tres pasos: ubicación, movimiento (acelerómetro durante 3 segundos, se guarda la última muestra válida y se detiene la escucha) y hallazgo (categoría Obstáculo, Infraestructura u Otro + descripción)

✓ Consumo de la API de [Open-Meteo](https://open-meteo.com/): temperatura (°C) y humedad relativa (%) con `/v1/forecast`, y elevación del terreno con `/v1/elevation`

✓ Persistencia en la tabla `reportes` de Supabase. El reporte solo se guarda cuando están completos los datos, y al reabrir la app se cargan de nuevo

✓ Mensaje y botón **Reintentar** si se niega el permiso de ubicación o falla la consulta del clima o el guardado

## Modelo de datos

Tabla `reportes`:

| Campo | Tipo | Detalle |
|---|---|---|
| `id` | `uuid` | Llave primaria, se genera sola |
| `created_at` | `timestamptz` | Se completa sola con `now()` |
| `user_id` | `uuid` | Usuario que creó el reporte, se completa sola con `auth.uid()` |
| `categoria` | `text` | `Obstáculo`, `Infraestructura` u `Otro` |
| `descripcion` | `text` | Descripción breve del hallazgo |
| `latitud`, `longitud` | `double precision` | Ubicación del dispositivo |
| `accel_x`, `accel_y`, `accel_z` | `double precision` | Última muestra válida del acelerómetro |
| `temperatura_c` | `double precision` | Temperatura en °C (Open-Meteo) |
| `humedad_pct` | `double precision` | Humedad relativa en % (Open-Meteo) |

## Crear la base de datos en Supabase

### 1. Crear la cuenta y el proyecto

1. Entrar a [supabase.com](https://supabase.com) y presionar **Start your project**. Se puede crear la cuenta con GitHub o con correo.
2. Crear una organización si lo pide (el plan **Free** es suficiente).
3. Presionar **New project** y completar:
   - **Name:** el que prefiera (por ejemplo `parcial-03`).
   - **Database Password:** una contraseña segura. Guardarla, no se usa en la app pero Supabase no la vuelve a mostrar.
   - **Region:** la más cercana (por ejemplo `South America (São Paulo)`).
4. Presionar **Create new project** y esperar un par de minutos a que termine de aprovisionarse.

### 2. Configurar la autenticación

1. En el menú lateral ir a **Authentication** → **Sign In / Providers** (en versiones anteriores: **Authentication** → **Providers**).
2. Verificar que **Email** esté habilitado.
3. **Desactivar** la opción **Confirm email** y guardar. Si queda activa, al registrarse no se crea la sesión hasta confirmar el correo y la app mostrará "Confirma tu correo".

### 3. Crear la tabla, las políticas y el Realtime

1. En el menú lateral ir a **SQL Editor** y presionar **New query**.
2. Pegar el siguiente script completo y presionar **Run**:

```sql
-- 1. Tabla de reportes
create table public.reportes (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  categoria     text not null check (categoria in ('Obstáculo', 'Infraestructura', 'Otro')),
  descripcion   text not null,
  latitud       double precision not null,
  longitud      double precision not null,
  accel_x       double precision not null,
  accel_y       double precision not null,
  accel_z       double precision not null,
  temperatura_c double precision not null,
  humedad_pct   double precision not null
);

-- 2. Seguridad a nivel de fila (RLS)
alter table public.reportes enable row level security;

-- Todos los usuarios autenticados ven todos los reportes del campus
create policy "reportes_select" on public.reportes
  for select to authenticated
  using (true);

-- Cada usuario solo puede crear reportes a su nombre
create policy "reportes_insert" on public.reportes
  for insert to authenticated
  with check (user_id = auth.uid());

-- 3. Realtime: los reportes nuevos aparecen en el mapa sin recargar
alter publication supabase_realtime add table public.reportes;
```

3. Debe aparecer el mensaje **Success. No rows returned**.
4. Verificar en **Table Editor** que existe la tabla `reportes` y que muestra el aviso de RLS habilitado.

### 4. Obtener las llaves del proyecto

1. Ir a **Project Settings** (ícono de engranaje) → **API Keys**. Si el proyecto muestra un botón **Connect** en la parte superior, también están ahí.
2. Copiar dos valores:
   - **Project URL:** tiene la forma `https://<ref>.supabase.co`.
   - **Publishable key** (empieza con `sb_publishable_...`) o, en proyectos más antiguos, la **anon public key**. Es la llave pública: nunca usar la `service_role` ni la `secret` en el cliente.

> [!WARNING]
> La URL debe ir **sin ruta**: solo `https://<ref>.supabase.co`. Si se copia la que termina en `/rest/v1/`, el login falla con `Invalid path specified in request URL`, porque `supabase-js` agrega los paths por su cuenta.

### 5. Configurar las variables de entorno

```bash
cp .env.example .env
```

Editar `.env` con los valores del paso anterior:

```
VITE_SUPABASE_URL=https://<ref>.supabase.co
VITE_SUPABASE_KEY=<publishable key>
```

## Ejecutar el proyecto

```bash
npm install
npm run dev
```

> Eddie Santiago Delgado Campo - 2235060
