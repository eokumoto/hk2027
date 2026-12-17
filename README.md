## Supabase connection

Set the four variables in [.env.example](./.env.example) in Vercel, then redeploy. For local development copy that file to .env.local and fill it in. Never place a password or service-role key in a VITE variable.

The single password field signs into the configured shared Supabase account. Sessions persist on each browser. Access requires membership in the configured trip. The app reads and upserts trip_choices using (trip_id, kind, item_id), subscribes to Realtime, and refreshes every 15 seconds as a fallback. Database RLS must match the membership policies supplied during setup.

Choices require an online connection. Existing local-only choices are not automatically uploaded. Restaurant choices use day/time identifiers; keep stop times stable once choices have been saved. Theme stays local. The static itinerary is still bundled publicly: the login gates the UI and database choices, not the downloadable itinerary assets.

Run npm run test:backend for simulated two-device backend checks. These do not verify your live Supabase credentials, policies, or Realtime configuration.

## Yelp reviews and photos

Restaurant results show Yelp photos, rating and review excerpts from the serverless function in api/yelp.ts. Add YELP_API_KEY (server-only, never prefixed with VITE_) in Vercel and redeploy. Without it the results look as before. The function answers only signed-in users, looks up only restaurants in the catalog, and keeps Yelp content for at most 24 hours, as Yelp's terms require. The service worker never caches /api/ responses.

Yelp's Base plan returns no photos or review excerpts; the Enhanced plan returns up to 3 of each. Each restaurant costs up to 3 Yelp calls per 24 hours per server instance.

## Daily plan link

GET /api/today?key=PLAN_LINK_KEY returns today's plan in Hong Kong time as plain text, with restaurant picks, switched activities and open bookings applied. Add date=YYYY-MM-DD for another day. It only reads. To turn it on, add two server-only variables in Vercel and redeploy:

- PLAN_LINK_KEY: a long random string you make up (16+ characters). Anyone with the link can read the plan, so keep it private.
- SUPABASE_SERVICE_ROLE_KEY: from Supabase project settings, used only to read trip_choices on the server.

## Switching activities and place info

Activity stops never default to rest. Switch offers nearby ideas from src/data/ideas.ts, then rest. Choices are saved in trip_choices under kind activity as planned, rest or idea:<id>. Place info opens a sheet: restaurants show catalog details and Yelp data, other stops show a Wikipedia description and photos found by searching the stop's Maps query.

## Run

Use Node.js 22.12+ or 24 LTS.

```sh
npm install
npm run dev
npm test
npm run test:backend
npm run build
```

The backend browser checks use Google Chrome on macOS. The older check-ui script predates authentication and should not be used as a backend acceptance test.

## Trip data

Edit [trip data](./src/data/trip.ts) and [restaurants](./src/data/restaurants.ts). January 15 contains the departure flight, pending confirmed flight details. Opening the app during the trip selects today's Hong Kong date; day tabs still allow manual navigation.

Only activities can be switched. Restaurant hours are not verified or filtered yet. Weather displays forecast lows/highs only when the selected date is available from Open-Meteo.

## Deployment

Import the GitHub repository into Vercel, use the Vite preset, build with npm run build and publish dist. Add all four environment variables before building.

The service worker caches static app assets, not Supabase responses. Offline sign-in and shared-choice edits are not supported.
