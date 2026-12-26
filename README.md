# The Wild Oasis — hotel management dashboard

An internal dashboard for a small hotel: cabins, bookings, guests, check-ins, settings and charts, with authentication and row-level security on Supabase.


## Live demo

https://the-wild-oasis-4ocu.vercel.app/dashboard — the deployed build, with its sample data. The bookings, cabins and settings pages ask for a login.

![Dashboard of the deployed demo](docs/screenshots/dashboard.png)
*The dashboard in the deployed demo: today's activity, statistics and the sales chart.*

## Features

- Email + password auth, protected routes, profile and password updates
- Cabins: create, edit, delete, upload a photo
- Bookings: filter by status, check in / check out, delete, view details
- Guests: search, sort and paginate
- Dashboard: today's activity, statistics and a 7-day sales chart
- Dark mode, toast notifications, error boundaries, optimistic updates

## Stack

React 18 · Vite 4 · React Router 6 · TanStack Query 4 · styled-components · react-hook-form · Recharts · Supabase

## Run it locally

```bash
git clone https://github.com/Sabbagh96/the-wild-oasis.git
cd the-wild-oasis
npm install
cp .env.example .env      # Supabase URL + anon key
npm run dev
```

### Database

Create a Supabase project, then run these files in the SQL editor, in order:

1. `supabase-schema.sql` — tables, functions and triggers
2. `supabase-public-preview.sql` — public read access for the demo
3. `supabase-availability.sql` — availability checks used by the booking form

### Demo login

Use the demo user you created with the seed SQL (or sign up and confirm the email).

## Deploy

`vercel.json` and `netlify.toml` are both included, so either host works. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the host's environment settings.

## Credits

Built while following Jonas Schmedtmann's Ultimate React Course, then extended with my own Supabase schema and booking flow.

## Problems I solved

**The database was undocumented.** Three SQL files (`supabase-schema.sql`, `supabase-public-preview.sql`, `supabase-availability.sql`) sat in the root with no explanation of what they do or what order to run them in, so the project could not be set up from the repository alone. The README now names each file, its order, and what it creates.

**Deployment was ambiguous.** Both `vercel.json` and `netlify.toml` are present. The README now says either host works and names the two environment variables the build needs.
