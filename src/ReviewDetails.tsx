import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, Star, TriangleAlert } from 'lucide-react';
import { reviews, reviewsChecked } from './data/reviews';
import type { Review } from './data/reviews';
import { commonsPhoto } from './lib/commons';
import type { CommonsPhoto } from './lib/commons';

const checkedLabel = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${reviewsChecked}T12:00:00Z`));
const michelinLabel = (m: NonNullable<Review['michelin']>) => m === 'Selected' ? 'In the Michelin Guide' : `Michelin ${m}`;

export function RatingLine({ id }: { id: string }) {
  const r = reviews[id];
  if (!r || (!r.rating && !r.michelin)) return null;
  return <p className="rv-rating">{r.rating ? <><Star size={15} fill="currentColor" aria-hidden="true" /><strong>{r.rating.toFixed(1)}</strong><span>· {r.count?.toLocaleString()} reviews on {r.source}{r.ratingBranch ? ` (${r.ratingBranch})` : ''}</span></> : null}{r.michelin && <span className="rv-michelin"><Award size={14} aria-hidden="true" />{michelinLabel(r.michelin)}</span>}</p>;
}

function Photo({ file, note, name }: { file: string; note?: string; name: string }) {
  const [photo, setPhoto] = useState<CommonsPhoto | null | undefined>(undefined);
  useEffect(() => { let alive = true; commonsPhoto(file).then(p => { if (alive) setPhoto(p); }); return () => { alive = false; }; }, [file]);
  if (photo === undefined) return <div className="rv-photo rv-photo-loading" aria-hidden="true" />;
  if (!photo) return null;
  return <figure className="rv-photo"><img src={photo.src} alt={`${name}${note ? `, ${note}` : ''}`} loading="lazy" /><figcaption>{note ? `${note}. ` : ''}Photo: <a href={photo.page} target="_blank" rel="noreferrer">{photo.author}</a>, {photo.license}, via Wikimedia Commons</figcaption></figure>;
}

export default function ReviewDetails({ id, name }: { id: string; name: string }) {
  const r = reviews[id];
  if (!r) return <p className="place-text">No saved reviews for this place yet.</p>;
  return <div className="rv-block">
    {r.warning && <p className="rv-warning"><TriangleAlert size={17} aria-hidden="true" />{r.warning}</p>}
    {r.photo && <Photo file={r.photo.file} note={r.photo.note} name={name} />}
    <RatingLine id={id} />
    <p className="place-text">{r.summary}</p>
    <div><h3 className="rv-heading">Known for</h3><ul className="rv-dishes">{r.dishes.map(d => <li key={d}>{d}</li>)}</ul></div>
    {r.price && <p className="rv-price">{r.price}.</p>}
    <div className="rv-links">
      {r.menu && <a className="gm-link" href={r.menu} target="_blank" rel="noreferrer">See the menu<ArrowUpRight size={15} /></a>}
      <a className="gm-link" href={r.url} target="_blank" rel="noreferrer">Read reviews on {r.source}<ArrowUpRight size={15} /></a>
    </div>
    <p className="gm-notice">Saved from {r.source} on {checkedLabel}. Summaries are our own words, so ratings may have changed since.</p>
  </div>;
}
