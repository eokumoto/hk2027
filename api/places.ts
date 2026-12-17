// Vercel serverless function: GET /api/places?id=<restaurant id>
// Keeps GOOGLE_MAPS_API_KEY on the server and only answers signed-in trip members.
import { restaurants } from '../src/data/restaurants.js';
import { MAX_PHOTOS, searchText, shapeGoogle } from '../src/lib/google.js';
import type { RawDetails } from '../src/lib/google.js';

// Google allows storing place IDs indefinitely; no other place content is kept.
const placeIds = new Map<string, string | null>();
const BASE = 'https://places.googleapis.com/v1';
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
});

async function signedIn(request: Request) {
  const url = process.env.VITE_SUPABASE_URL, key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!url || !key || !token) return false;
  const res = await fetch(`${url}/auth/v1/user`, { headers: { apikey: key, authorization: `Bearer ${token}` } });
  return res.ok;
}

async function google(path: string, apiKey: string, init: RequestInit & { fieldMask?: string } = {}) {
  const { fieldMask, ...rest } = init;
  const headers: Record<string, string> = { 'X-Goog-Api-Key': apiKey, ...(fieldMask ? { 'X-Goog-FieldMask': fieldMask } : {}) };
  if (rest.body) headers['content-type'] = 'application/json';
  const res = await fetch(`${BASE}${path}`, { ...rest, headers });
  if (!res.ok) throw new Error(`Google ${res.status}`);
  return res.json();
}

async function findPlaceId(mapsQuery: string, apiKey: string): Promise<string | null> {
  // Asking only for places.id keeps this on Google's IDs-only text search.
  const body = {
    textQuery: searchText(mapsQuery), pageSize: 1, languageCode: 'en', regionCode: 'HK',
    locationBias: { circle: { center: { latitude: 22.3, longitude: 114.17 }, radius: 30000 } },
  };
  const data = await google('/places:searchText', apiKey, { method: 'POST', body: JSON.stringify(body), fieldMask: 'places.id' });
  return data.places?.[0]?.id ?? null;
}

export async function GET(request: Request) {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) return json({ error: 'not_configured' }, 503);
  if (!(await signedIn(request))) return json({ error: 'unauthorized' }, 401);
  const id = new URL(request.url).searchParams.get('id');
  const restaurant = restaurants.find(r => r.id === id);
  if (!restaurant) return json({ error: 'unknown_restaurant' }, 404);
  try {
    let placeId = placeIds.get(restaurant.id);
    if (placeId === undefined) { placeId = await findPlaceId(restaurant.mapsQuery, apiKey); placeIds.set(restaurant.id, placeId); }
    if (!placeId) return json({ found: false });
    const details = await google(`/places/${encodeURIComponent(placeId)}?languageCode=en`, apiKey, {
      fieldMask: 'displayName,rating,userRatingCount,googleMapsUri,reviews,photos',
    }) as RawDetails;
    const photoUris = await Promise.all((details.photos ?? []).slice(0, MAX_PHOTOS).map(p => p.name
      ? google(`/${p.name}/media?maxWidthPx=480&skipHttpRedirect=true`, apiKey).then(d => d.photoUri as string | undefined).catch(() => undefined)
      : Promise.resolve(undefined)));
    return json(shapeGoogle(details, photoUris));
  } catch {
    return json({ error: 'google_unavailable' }, 502);
  }
}
