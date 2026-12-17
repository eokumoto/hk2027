## Supabase connection

Set the four variables in [.env.example](./.env.example) in Vercel, then redeploy. For local development copy that file to .env.local and fill it in. Never place a password or service-role key in a VITE variable.

The single password field signs into the configured shared Supabase account. Sessions persist on each browser. Access requires membership in the configured trip. The app reads and upserts trip_choices using (trip_id, kind, item_id), subscribes to Realtime, and refreshes every 15 seconds as a fallback. Database RLS must match the membership policies supplied during setup.

Choices require an online connection. Existing local-only choices are not automatically uploaded. Restaurant choices use day/time identifiers; keep stop times stable once choices have been saved. Theme stays local. The static itinerary is still bundled publicly: the login gates the UI and database choices, not the downloadable itinerary assets.

Run npm run test:backend for simulated two-device backend checks. These do not verify your live Supabase credentials, policies, or Realtime configuration.

## Google Maps reviews and photos

Restaurant pop-ups show Google Maps photos, rating and reviews from the serverless function in api/places.ts, which uses the Places API (New). Add GOOGLE_MAPS_API_KEY (server-only, never prefixed with VITE_) in Vercel and redeploy. Without it the pop-ups show only the catalog details. The function answers only signed-in users and looks up only restaurants in the catalog. It remembers Google place IDs, which Google allows, and stores no other Google content. Photos and reviews show their authors and link back to Google Maps, as Google's policies require. The service worker never caches /api/ responses.

In the restaurant picker, Google data loads only when someone taps Reviews and photos. Place info loads it straight away. Each load is one Place Details call (Enterprise + Atmosphere) and up to 3 photo calls. Google gives 1,000 free calls a month for each of those, so set daily limits on the Places API (New) quotas page to stay inside them.

## Switching activities and place info

Activity stops never default to rest. Switch offers nearby ideas from src/data/ideas.ts, then rest. Choices are saved in trip_choices under kind activity as planned, rest or idea:<id>. Place info opens a sheet: restaurants show catalog details and Google Maps data, other stops show a Wikipedia description and photos found by searching the stop's Maps query. Flight stops have no Place info. Departures show Flight info instead, a note typed on the site and saved in trip_choices under kind restaurant as flightinfo:<booking>, so booking details never go in this public repo.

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
