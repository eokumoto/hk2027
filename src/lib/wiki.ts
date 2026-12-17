// Free place descriptions and photos from Wikipedia, fetched in the browser (no key needed).
export interface PlaceInfo { title: string; description?: string; extract?: string; url: string; photos: string[] }

const api = (params: Record<string, string>) => `https://en.wikipedia.org/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', origin: '*', ...params })}`;
const skipFile = /logo|map|icon|flag|symbol|location|diagram|\.svg/i;
const cache = new Map<string, Promise<PlaceInfo | null>>();

interface Page { title: string; description?: string; extract?: string; fullurl?: string; thumbnail?: { source: string }; imageinfo?: { thumburl?: string; mime?: string }[] }

async function load(query: string): Promise<PlaceInfo | null> {
  const found = await fetch(api({ generator: 'search', gsrsearch: query, gsrlimit: '1', prop: 'extracts|pageimages|description|info', exintro: '1', explaintext: '1', exsentences: '4', piprop: 'thumbnail', pithumbsize: '640', inprop: 'url' }));
  if (!found.ok) return null;
  const page = ((await found.json()) as { query?: { pages?: Page[] } }).query?.pages?.[0];
  if (!page) return null;
  const photos = page.thumbnail ? [page.thumbnail.source] : [];
  try {
    const images = await fetch(api({ titles: page.title, generator: 'images', gimlimit: '30', prop: 'imageinfo', iiprop: 'url|mime', iiurlwidth: '640' }));
    const files = ((await images.json()) as { query?: { pages?: Page[] } }).query?.pages ?? [];
    for (const file of files) {
      const info = file.imageinfo?.[0];
      if (info?.thumburl && info.mime === 'image/jpeg' && !skipFile.test(file.title) && !photos.includes(info.thumburl)) photos.push(info.thumburl);
    }
  } catch { /* the lead photo is enough */ }
  return { title: page.title, description: page.description, extract: page.extract, url: page.fullurl ?? `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title)}`, photos: photos.slice(0, 4) };
}

export function placeInfo(query: string) {
  if (!cache.has(query)) cache.set(query, load(query).catch(() => { cache.delete(query); return null; }));
  return cache.get(query)!;
}
