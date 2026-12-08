# Mr Red OSB Service

Run `pnpm install --store-dir D:\.pnpm-store` and `pnpm run dev` from this folder. To publish, run `pnpm run build` and upload the contents of `dist/`, including .htaccess. Run `pnpm run preview` to preview the built site.

The public homepage (`index.html`) and all 9 public marketing subpages are built from editable React + TypeScript source under `src/public-site/` via Vite. Additional SEO pages, styles, images, and browser scripts are under `public/`. The React account portal is under `src/`. The original Supabase project files are under `supabase/` and `combined_migrations.sql`.

`supabaseUrl` defaults to `https://ypjjftqehynfxvwycyxa.supabase.co`. Set `supabasePublishableKey` in `public/assets/mrx-backend-config.js` before building (or in `dist/assets/mrx-backend-config.js` after building), or pass `VITE_SUPABASE_PUBLISHABLE_KEY`. Both the public site and the account portal read this config. Server credentials belong on the server.

The Sign in link opens `/portal/login`. Customers sign in to submit bookings, manage vehicles, view service records, invoices, loyalty rewards, and service reminders. Staff and super_admin users reach staff workflows (`/portal/admin`). These flows use the original project schema and require no new migration.
"# Mrred" 
