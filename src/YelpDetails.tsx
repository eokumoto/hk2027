import { useEffect, useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { supabase } from './backend';
import { YELP_CACHE_MS } from './lib/yelp';
import type { YelpInfo } from './lib/yelp';

type State = { status: 'loading' } | { status: 'hidden' } | { status: 'ready'; info: YelpInfo };
const cache = new Map<string, { at: number; info: YelpInfo }>();

async function loadYelp(id: string): Promise<YelpInfo | null> {
  const hit = cache.get(id);
  if (hit && Date.now() - hit.at < YELP_CACHE_MS) return hit.info;
  const token = (await supabase?.auth.getSession())?.data.session?.access_token;
  if (!token) return null;
  const res = await fetch(`/api/yelp?id=${encodeURIComponent(id)}`, { headers: { authorization: `Bearer ${token}` } });
  if (!res.ok) return null;
  const info = await res.json() as YelpInfo;
  cache.set(id, { at: Date.now(), info });
  return info;
}

export default function YelpDetails({ id }: { id: string }) {
  const [state, setState] = useState<State>({ status: 'loading' });
  useEffect(() => {
    let alive = true;
    loadYelp(id).then(info => { if (alive) setState(info ? { status: 'ready', info } : { status: 'hidden' }); })
      .catch(() => { if (alive) setState({ status: 'hidden' }); });
    return () => { alive = false; };
  }, [id]);
  if (state.status === 'hidden') return null;
  if (state.status === 'loading') return <div className="yelp-block yelp-loading" aria-hidden="true"><div className="yelp-photos"><span /><span /><span /></div></div>;
  const { info } = state;
  if (!info.found) return <p className="yelp-none">No Yelp listing found.</p>;
  const [first, ...rest] = info.reviews;
  return <div className="yelp-block">
    {info.photos.length > 0 && <div className="yelp-photos">{info.photos.map((src, i) => <img key={src} src={src} alt={`${info.name}, photo ${i + 1} from Yelp`} loading="lazy" />)}</div>}
    <p className="yelp-rating"><Star size={15} fill="currentColor" aria-hidden="true" /><strong>{info.rating.toFixed(1)}</strong><span>· {info.reviewCount.toLocaleString()} reviews</span></p>
    {first && <blockquote className="yelp-review">“{first.text}”<cite>{first.author}</cite></blockquote>}
    {rest.length > 0 && <details className="yelp-more"><summary>{rest.length} more {rest.length === 1 ? 'review' : 'reviews'}</summary>{rest.map(r => <blockquote className="yelp-review" key={r.url + r.author}>“{r.text}”<cite>{r.author}</cite></blockquote>)}</details>}
    <a className="yelp-link" href={info.url} target="_blank" rel="noreferrer">Reviews and photos from Yelp<ArrowUpRight size={15} /></a>
  </div>;
}
