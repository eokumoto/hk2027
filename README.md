## Supabase connection

Set the four variables in [.env.example](./.env.example) in Vercel, then redeploy. For local development copy that file to .env.local and fill it in. Never place a password or service-role key in a VITE variable.

The single password field signs into the configured shared Supabase account. Sessions persist on each browser. Access requires membership in the configured trip. The app reads and upserts trip_choices using (trip_id, kind, item_id), subscribes to Realtime, and refreshes every 15 seconds as a fallback. Database RLS must match the membership policies supplied during setup.

Choices require an online connection. Existing local-only choices are not automatically uploaded. Restaurant choices use day/time identifiers; keep stop times stable once choices have been saved. Theme stays local. The static itinerary is still bundled publicly: the login gates the UI and database choices, not the downloadable itinerary assets.

Run npm run test:backend for simulated two-device backend checks. These do not verify your live Supabase credentials, policies, or Realtime configuration.

## Restaurant reviews, menus and photos

Restaurant details live in two files. src/data/restaurants.ts holds each restaurant's name, area, cuisine, type, price level, short note and Maps search. The card shows the type as its tagline, and the note shows in Place info. src/data/reviews.ts holds the saved review notes, keyed by the same id: a rating and review count from the named site, a short summary in our own words, signature dishes, what people paid where a source said, any Michelin listing, a menu link and any warning such as a closure or a move. These were looked up by hand on the date in reviewsChecked, so they are a snapshot. Update them in that file.

Photos are Wikimedia Commons file names. The Place info pop-up loads each photo with its author and licence from the Commons API in the browser, with no key, and shows nothing if the file can't be found. Only use freely licensed Commons files, never photos from Google, Yelp or a restaurant's own site.

## Switching activities and place info

Activity stops never default to rest. Switch offers nearby ideas from src/data/ideas.ts, then rest. Choices are saved in trip_choices under kind activity as planned, rest or idea:<id>. Place info opens a sheet: restaurants show catalog details and the saved reviews, other stops show a Wikipedia description and photos found by searching the stop's Maps query. Flight stops have no Place info. Departures show Flight info instead, a note typed on the site and saved in trip_choices under kind restaurant as flightinfo:<booking>, so booking details never go in this public repo.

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

## Day page

On the day that's happening now in Hong Kong time, stops before the current one are greyed out and marked Done. Jump to now scrolls to the current stop, or the next one before the day starts. Summary opens a one-line-per-stop list of the day, with the picked restaurant's name on meals; tapping a line jumps to that stop.

## Search

The search bar at the top searches every day's stops and notes, the switch ideas on activity stops, and the restaurants each meal stop offers (by name, cuisine or type, so "dim sum" works too). Each match shows its date and time and why it matched; tapping it opens that day and scrolls to the stop. The search code is in `src/lib/search.ts`.

## Fixed meals

Meal stops with a `meal` field get the restaurant picker. Meals without one are fixed, like The Grand Buffet, the Po Lin lunch, and the lunch and dinner inside Disneyland and Ocean Park.
