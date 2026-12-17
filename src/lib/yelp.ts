// Shared between the /api/yelp function and the app. Yelp content may be cached for 24 hours at most.
export const YELP_CACHE_MS = 24 * 60 * 60 * 1000;

export interface YelpReview { text: string; rating: number; author: string; url: string }
export type YelpInfo =
  | { found: true; name: string; url: string; rating: number; reviewCount: number; photos: string[]; reviews: YelpReview[] }
  | { found: false };

const normalize = (name: string) => name.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, ' ')
  .replace(/\b(restaurant|the|hong kong|hk|tsim sha tsui|tst|central)\b/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * Picks the search result whose name plainly matches ours, or none, so a wrong place is never shown.
 * For chains, a branch whose address mentions the area (such as "Tsim Sha Tsui") wins.
 */
export function matchBusiness<T extends { name: string; location?: { display_address?: string[] } }>(ourName: string, businesses: T[], areaHint = ''): T | undefined {
  const ours = normalize(ourName);
  if (!ours) return undefined;
  const named = businesses.filter(b => { const theirs = normalize(b.name); return !!theirs && (theirs.includes(ours) || ours.includes(theirs)); });
  const hints = areaHint.toLowerCase().split(/[/&]/).map(h => h.trim()).filter(Boolean);
  return named.find(b => { const address = (b.location?.display_address ?? []).join(' ').toLowerCase(); return hints.some(h => address.includes(h)); }) ?? named[0];
}

interface RawDetails { name: string; url: string; rating?: number; review_count?: number; photos?: string[]; image_url?: string }
interface RawReview { text?: string; rating?: number; url?: string; user?: { name?: string } }

export function shapeYelp(details: RawDetails, reviews: RawReview[]): YelpInfo {
  const photos = (details.photos?.length ? details.photos : details.image_url ? [details.image_url] : []).filter(p => p.startsWith('https://')).slice(0, 3);
  return {
    found: true, name: details.name, url: details.url, rating: details.rating ?? 0, reviewCount: details.review_count ?? 0, photos,
    reviews: reviews.filter(r => r.text).slice(0, 3).map(r => ({ text: r.text!, rating: r.rating ?? 0, author: r.user?.name ?? 'Yelp user', url: r.url ?? details.url })),
  };
}
