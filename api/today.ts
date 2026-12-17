// Vercel serverless function: GET /api/today?key=<PLAN_LINK_KEY>[&date=YYYY-MM-DD]
// Read-only plain-text plan for one day (default: today in Hong Kong) with restaurant picks and switches.
// Anyone with the key can read the plan, so keep the link private. It never writes anything.
import { createHash, timingSafeEqual } from 'node:crypto';
import { daySummary, hongKongDate } from '../src/lib/summary.js';
import type { ChoiceRow } from '../src/lib/summary.js';

const text = (body: string, status = 200) => new Response(body, {
  status, headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' },
});
const digest = (value: string) => createHash('sha256').update(value).digest();

async function loadChoices(): Promise<ChoiceRow[] | null> {
  const url = process.env.VITE_SUPABASE_URL, serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY, tripId = process.env.VITE_TRIP_ID;
  if (!url || !serviceKey || !tripId) return null;
  try {
    const res = await fetch(`${url}/rest/v1/trip_choices?select=kind,item_id,value&trip_id=eq.${encodeURIComponent(tripId)}`, {
      headers: { apikey: serviceKey, authorization: `Bearer ${serviceKey}` },
    });
    return res.ok ? await res.json() as ChoiceRow[] : null;
  } catch { return null; }
}

export async function GET(request: Request) {
  const expected = process.env.PLAN_LINK_KEY;
  if (!expected || expected.length < 16) return text('The plan link is not set up yet.', 503);
  const params = new URL(request.url).searchParams;
  if (!timingSafeEqual(digest(params.get('key') ?? ''), digest(expected))) return text('Not found.', 404);
  const date = params.get('date') ?? hongKongDate();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return text('Use date=YYYY-MM-DD.', 400);
  const summary = daySummary(date, await loadChoices());
  return summary ? text(summary) : text(`No trip plan for ${date}. The trip runs January 7 to 15, 2027 (Hong Kong time).`, 404);
}
