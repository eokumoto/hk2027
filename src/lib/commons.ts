// Loads a freely licensed photo, with its author and licence, from Wikimedia Commons in the browser (no key needed).
export interface CommonsPhoto { src: string; author: string; license: string; page: string }

const cache = new Map<string, Promise<CommonsPhoto | null>>();
// DOMParser never runs scripts or loads images, so the author markup from Commons is read as text only.
const plain = (html = '') => (new DOMParser().parseFromString(html, 'text/html').body.textContent ?? '').trim();

interface Meta { value?: string }
interface File { missing?: boolean; imageinfo?: { thumburl?: string; descriptionurl?: string; extmetadata?: Record<string, Meta> }[] }

async function load(file: string): Promise<CommonsPhoto | null> {
  const url = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', origin: '*', titles: file, prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '800' })}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  const page = ((await res.json()) as { query?: { pages?: File[] } }).query?.pages?.[0];
  const info = page && !page.missing ? page.imageinfo?.[0] : undefined;
  const meta = info?.extmetadata ?? {};
  const license = plain(meta.LicenseShortName?.value);
  if (!info?.thumburl || !info.descriptionurl || !license) return null;
  return { src: info.thumburl, author: plain(meta.Artist?.value) || 'Wikimedia Commons contributor', license, page: info.descriptionurl };
}

export function commonsPhoto(file: string) {
  if (!cache.has(file)) cache.set(file, load(file).catch(() => { cache.delete(file); return null; }));
  return cache.get(file)!;
}
