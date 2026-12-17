import { useEffect, useState } from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { supabase } from './backend';
import type { GoogleAuthor, GoogleInfo, GoogleReview } from './lib/google';

type State = { status: 'idle' } | { status: 'loading' } | { status: 'hidden' } | { status: 'ready'; info: GoogleInfo };
// Held only in memory for this visit, so reopening a pop-up doesn't use up the free Google lookups.
const recent = new Map<string, { at: number; info: GoogleInfo }>();
const RECENT_MS = 10 * 60 * 1000;

async function loadGoogle(id: string): Promise<GoogleInfo | null> {
  const hit = recent.get(id);
  if (hit && Date.now() - hit.at < RECENT_MS) return hit.info;
  const token = (await supabase?.auth.getSession())?.data.session?.access_token;
  if (!token) return null;
  const res = await fetch(`/api/places?id=${encodeURIComponent(id)}`, { headers: { authorization: `Bearer ${token}` } });
  if (!res.ok) return null;
  const info = await res.json() as GoogleInfo;
  recent.set(id, { at: Date.now(), info });
  return info;
}

const Author = ({ a }: { a: GoogleAuthor }) => a.uri ? <a href={a.uri} target="_blank" rel="noreferrer">{a.name}</a> : <>{a.name}</>;

function Review({ r }: { r: GoogleReview }) {
  return <blockquote className="gm-review">
    <cite>{r.author.photo && <img src={r.author.photo} alt="" width={24} height={24} loading="lazy" referrerPolicy="no-referrer" />}<Author a={r.author} /><span>· {'★'.repeat(Math.round(r.rating))} {r.when}{r.translated ? ' · Translated' : ''}</span></cite>
    “{r.text}”
    {r.link && <a className="gm-review-link" href={r.link} target="_blank" rel="noreferrer">View on <span translate="no">Google Maps</span></a>}
  </blockquote>;
}

export default function GoogleDetails({ id, auto = false }: { id: string; auto?: boolean }) {
  const [state, setState] = useState<State>({ status: auto ? 'loading' : 'idle' });
  useEffect(() => {
    if (state.status !== 'loading') return;
    let alive = true;
    loadGoogle(id).then(info => { if (alive) setState(info ? { status: 'ready', info } : { status: 'hidden' }); })
      .catch(() => { if (alive) setState({ status: 'hidden' }); });
    return () => { alive = false; };
  }, [id, state.status]);
  useEffect(() => { setState({ status: auto ? 'loading' : 'idle' }); }, [id, auto]);
  if (state.status === 'idle') return <button type="button" className="gm-open" onClick={() => setState({ status: 'loading' })}><Star size={16} aria-hidden="true" />Reviews and photos</button>;
  if (state.status === 'hidden') return null;
  if (state.status === 'loading') return <div className="gm-block gm-loading" aria-hidden="true"><div className="gm-photos"><span /><span /><span /></div></div>;
  const { info } = state;
  if (!info.found) return <p className="gm-none">No <span translate="no">Google Maps</span> listing found.</p>;
  const [first, ...rest] = info.reviews;
  return <div className="gm-block">
    {info.photos.length > 0 && <div className="gm-photos">{info.photos.map((p, i) => <figure key={p.src}><img src={p.src} alt={`${info.name}, photo ${i + 1}`} loading="lazy" referrerPolicy="no-referrer" />{p.author && <figcaption><Author a={p.author} /></figcaption>}</figure>)}</div>}
    {info.rating > 0 && <p className="gm-rating"><Star size={15} fill="currentColor" aria-hidden="true" /><strong>{info.rating.toFixed(1)}</strong><span>· {info.reviewCount.toLocaleString()} reviews</span></p>}
    {first && <Review r={first} />}
    {rest.length > 0 && <details className="gm-more"><summary>{rest.length} more {rest.length === 1 ? 'review' : 'reviews'}</summary>{rest.map(r => <Review key={r.link + r.author.name} r={r} />)}</details>}
    {first && <p className="gm-notice">Reviews are sorted by relevance. Google doesn't check reviews, but it removes fake ones it finds.</p>}
    {info.url && <a className="gm-link" href={info.url} target="_blank" rel="noreferrer">See it on <span translate="no">Google Maps</span><ArrowUpRight size={15} /></a>}
  </div>;
}
