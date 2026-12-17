// Vercel serverless function: GET /api/yelp?id=<restaurant id>
// Keeps YELP_API_KEY on the server and only answers signed-in trip members.
import { areaNames, restaurants } from '../src/data/restaurants.js';
import { matchBusiness, shapeYelp, YELP_CACHE_MS } from '../src/lib/yelp.js';
import type { YelpInfo } from '../src/lib/yelp.js';

const cache = new Map<string, { at: number; info: YelpInfo }>();
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status, headers: { 'content-type': 'application/json', 'cache-control': 'private, max-age=3600' },
});

async function signedIn(request: Request) {
  const url = process.env.VITE_SUPABASE_URL, key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  const token = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  if (!url || !key || !token) return false;
  const res = await fetch(`${url}/auth/v1/user`, { headers: { apikey: key, authorization: `Bearer ${token}` } });
  return res.ok;
}

async function yelp(path: string, apiKey: string) {
  const res = await fetch(`https://api.yelp.com/v3${path}`, { headers: { authorization: `Bearer ${apiKey}`, accept: 'application/json' } });
  if (!res.ok) throw new Error(`Yelp ${res.status}`);
  return res.json();
}

export async function GET(request: Request) {
  const apiKey = process.env.YELP_API_KEY;
  if (!apiKey) return json({ error: 'not_configured' }, 503);
  if (!(await signedIn(request))) return json({ error: 'unauthorized' }, 401);
  const id = new URL(request.url).searchParams.get('id');
  const restaurant = restaurants.find(r => r.id === id);
  if (!restaurant) return json({ error: 'unknown_restaurant' }, 404);
  const hit = cache.get(restaurant.id);
  if (hit && Date.now() - hit.at < YELP_CACHE_MS) return json(hit.info);
  try {
    const params = new URLSearchParams({ term: restaurant.name, location: 'Hong Kong', limit: '10' });
    const search = await yelp(`/businesses/search?${params}`, apiKey);
    const match = matchBusiness(restaurant.name, search.businesses ?? [], areaNames[restaurant.area]) as { id: string } | undefined;
    let info: YelpInfo = { found: false };
    if (match) {
      const [details, reviews] = await Promise.all([
        yelp(`/businesses/${encodeURIComponent(match.id)}`, apiKey),
        yelp(`/businesses/${encodeURIComponent(match.id)}/reviews?limit=3&sort_by=yelp_sort`, apiKey).catch(() => ({ reviews: [] })),
      ]);
      info = shapeYelp(details, reviews.reviews ?? []);
    }
    cache.set(restaurant.id, { at: Date.now(), info });
    return json(info);
  } catch {
    return json({ error: 'yelp_unavailable' }, 502);
  }
}
