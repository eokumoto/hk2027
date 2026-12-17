// Shapes Google Places API (New) data for the restaurant pop-ups.
// Google's terms allow storing place IDs, but no other place content, so nothing here is cached.

export type GoogleAuthor = { name: string; uri: string; photo: string };
export type GooglePhoto = { src: string; author: GoogleAuthor | null };
export type GoogleReview = { author: GoogleAuthor; rating: number; text: string; when: string; translated: boolean; link: string };
export type GoogleInfo =
  | { found: true; name: string; url: string; rating: number; reviewCount: number; photos: GooglePhoto[]; reviews: GoogleReview[] }
  | { found: false };

type RawAuthor = { displayName?: string; uri?: string; photoUri?: string };
type RawReview = {
  rating?: number; relativePublishTimeDescription?: string; googleMapsUri?: string;
  text?: { text?: string; languageCode?: string }; originalText?: { text?: string; languageCode?: string };
  authorAttribution?: RawAuthor;
};
export type RawPhoto = { name?: string; authorAttributions?: RawAuthor[] };
export type RawDetails = {
  displayName?: { text?: string }; rating?: number; userRatingCount?: number; googleMapsUri?: string;
  reviews?: RawReview[]; photos?: RawPhoto[];
};

const https = (u?: string) => (u && u.startsWith('https://') ? u : '');
const author = (a?: RawAuthor): GoogleAuthor => ({ name: a?.displayName || 'Google user', uri: https(a?.uri), photo: https(a?.photoUri) });

export const MAX_PHOTOS = 3;
export const MAX_REVIEWS = 3;

/** Search text for a catalog restaurant, kept inside Hong Kong. */
export function searchText(mapsQuery: string) {
  return /hong kong/i.test(mapsQuery) ? mapsQuery : `${mapsQuery} Hong Kong`;
}

/** photoUris lines up with details.photos; a missing entry drops that photo. */
export function shapeGoogle(details: RawDetails, photoUris: (string | undefined)[]): GoogleInfo {
  const photos: GooglePhoto[] = [];
  (details.photos ?? []).slice(0, MAX_PHOTOS).forEach((p, i) => {
    const src = https(photoUris[i]);
    if (src) photos.push({ src, author: p.authorAttributions?.[0] ? author(p.authorAttributions[0]) : null });
  });
  const reviews = (details.reviews ?? [])
    .filter(r => r.text?.text?.trim())
    .slice(0, MAX_REVIEWS)
    .map(r => ({
      author: author(r.authorAttribution), rating: r.rating ?? 0, text: r.text!.text!.trim(),
      when: r.relativePublishTimeDescription ?? '', link: https(r.googleMapsUri),
      translated: !!(r.originalText?.languageCode && r.text?.languageCode && r.originalText.languageCode !== r.text.languageCode),
    }));
  return {
    found: true, name: details.displayName?.text ?? '', url: https(details.googleMapsUri),
    rating: details.rating ?? 0, reviewCount: details.userRatingCount ?? 0, photos, reviews,
  };
}
