# Hong Kong, together

A mobile-first trip companion for Emi and Mom, January 7–14, 2027. React + Vite + TypeScript + Tailwind CSS, with no backend, API keys, or account setup.

## Run locally

Use Node.js 22.12+ or 24 LTS.

```sh
npm install
npm run dev
```

Open the Local URL Vite prints. For an iPhone on the same Wi-Fi, use the Network URL. To verify and preview production:

```sh
npm test
npm run build
npm run preview
```

## Edit the trip

All eight days, trip settings, transport directions, clothing/weather notes, and bookings live in **`src/data/trip.ts`**. The restaurant catalog and nearby-area rules live in **`src/data/restaurants.ts`**.

A day has `id`, ISO `date`, `title`, `whatToWear`, `weatherNote`, `stops`, and `bookings`. A stop looks like:

```ts
{
  time: '13:30',
  title: 'Lunch',
  transit: 'Walk to Elements mall at Kowloon Station.',
  transitMode: 'walk', // 'mtr' | 'bus' | 'ferry' | 'walk' | 'taxi'
  taxiBackup: 'Tired feet? A short taxi is an option.', // optional
  notes: 'Take our time over lunch.',
  mapsQuery: 'Elements Hong Kong',
  optional: false,
  meal: { area: 'wk', presetId: 'leigarden' }, // optional, remove for fixed meals
}
```

Keep stops in chronological order using 24-hour `HH:mm` times, unique within each day. `24:30` represents 00:30 the following day; the final flight stays in the live card until 01:00 on January 15. Booking items use `{ id, label, link? }`.

Restaurant entries have `id`, `name`, `area`, `cuisine`, `type`, `price` (`$` through `$$$$`), `note`, and `mapsQuery`. The catalog contains the 41 requested entries. Area IDs: `tst`, `wk`, `central`, `wanchai`, `dh`, `ssp`, `disney`, `ocean`, `airport`.

The meal picker offers only cuisines/types available in the meal’s area and its configured nearby areas. It skips single-option steps and shows up to three restaurants at once; “More options” cycles through additional results. A choice updates the stop heading, note, Map link, and Directions destination. Brunch on January 9 defaults to Maxim’s Palace; lunch on January 10 defaults to Chi Lin Vegetarian. The Grand Buffet and Po Lin vegetarian lunch remain fixed meals.

Taxi is the default only for the January 7 hotel transfer. Other stops use public transport or walking, with optional “Taxi instead?” disclosures. Directions use Google Maps transit mode except for taxi stops, which use driving mode. Taxi estimates and restaurant descriptions are editable planning notes; Maps can provide current venue information.

The original visual reference is preserved in `original-inspiration.html`. The existing travel itinerary remains in `current_plan.md` under the app build plan.

## Dates and saved progress

- Valid URL hashes such as `#jan-8` select a day. Otherwise the app selects today in `Asia/Hong_Kong` during the trip, or January 7 outside it.
- Now / Next always follows the actual day in Hong Kong, independently of the selected day. Skipped stops are excluded. Without explicit end times, a stop remains current until the next stop or midnight. Before the trip, the card shows a calendar-day countdown and the selected day’s first unskipped stop.
- Restaurant selections are stored in localStorage under `hk27-restaurants-v2`, keyed by `${dayId}:${stopIndex}`. A saved choice takes priority over `presetId`. Reordering stops changes these keys, so clear this storage entry if you rearrange meal stops.
- Skips use `hk27-skips-v1` with day/time keys; bookings use `hk27-bookings-v1` with day/booking-ID keys. Keep these identifiers stable to preserve progress.
- Progress stays on this browser and doesn’t sync between phones. Clearing site data removes it. If storage fails, the app reports it and continues in memory.
- Theme follows the device initially; the sun/moon button saves an override.

## Install and offline use

After deployment, open the site online once. On iPhone: Safari → Share → Add to Home Screen. On Android: Chrome menu → Install app / Add to home screen. The manifest includes PNG icons and an Apple touch icon.

The production-only service worker caches the app and loaded assets. Reopen offline to use the itinerary and saved progress. External maps and booking sites need a connection. An online reload fetches updated content. After editing trip data, rebuild and redeploy. Service workers require HTTPS or localhost. Deployment assumes the root path of a domain.

## Deploy free to Vercel

1. Push this folder to a Git repository and import it into Vercel.
2. Select the Vite preset. Build command: `npm run build`. Output directory: `dist`.
3. Deploy. No environment variables needed.

Or run `npx vercel` in this folder and follow the prompts.

## Deploy free to Netlify

Import the Git repository into Netlify. Set build command `npm run build` and publish directory `dist`. Alternatively, build locally and drag `dist` into Netlify Drop. No SPA redirect is needed because navigation uses URL hashes. Free hosting is subject to each provider’s usage limits.

## Browser checks

```sh
npm run build
npm run test:ui
```

The browser script launches a local preview server and checks the restaurant flow, presets, local persistence, Maps URLs, themes, taxi disclosure, responsive overflow, and offline reload. It uses installed Google Chrome on macOS; on other systems first run `npx playwright install chromium`. It writes a mobile screenshot to `/tmp/hk-mobile.png`.
