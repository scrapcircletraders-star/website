# Scrap Circle website (React + Vite + Neon)

## Run locally (two terminals)
    npm run api        # Neon Function API on http://localhost:8787 (uses your Neon database)
    npm run dev        # website on http://localhost:5173

## Admin
- Open /admin and log in with ADMIN_USERNAME / ADMIN_PASSWORD from `.env.local`.
- Scrap Rates tab: add/edit/delete groups, each with many items (icon, name, price, kg or piece, show on home page).
- Contact Details tab: phone, WhatsApp, email, address, support hours.
- Everything is saved in the Neon Postgres database (tables scrap_groups, scrap_items, site_settings).

## Change the admin password
1. Edit ADMIN_PASSWORD (and ADMIN_TOKEN_SECRET) in `.env.local`
2. Run `npm run deploy`  (= `neon deploy --env .env.local`)

## Deploy
- API:      `npm run deploy` -> https://br-fancy-term-bmhts53b-api.compute.c-18.us-east-1.aws.neon.tech
- Website:  `npm run build` -> upload the `dist/` folder to Vercel / Netlify / any static host.
            `.env.production` points the built site at the live API.
            Neon Functions cannot host the website itself.

## Files
- functions/api.ts  -> API (routes, database tables, login)
- neon.ts           -> Neon config (declares the `api` function and its secrets)
- src/config.js     -> fixed text, icon list for the admin picker
- src/pages/Admin.jsx -> admin panel
