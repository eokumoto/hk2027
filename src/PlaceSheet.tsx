import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { areaNames } from './data/restaurants';
import type { Restaurant } from './data/restaurants';
import ReviewDetails from './ReviewDetails';
import { placeInfo } from './lib/wiki';
import type { PlaceInfo } from './lib/wiki';

export type Place =
  | { kind: 'restaurant'; restaurant: Restaurant }
  | { kind: 'place'; title: string; query: string; note?: string };

function WikiDetails({ query, note }: { query: string; note?: string }) {
  const [info, setInfo] = useState<PlaceInfo | null | undefined>(undefined);
  useEffect(() => { let alive = true; placeInfo(query).then(i => { if (alive) setInfo(i); }); return () => { alive = false; }; }, [query]);
  return <>
    {info === undefined && <div className="gm-block gm-loading" aria-hidden="true"><div className="gm-photos"><span /><span /><span /></div></div>}
    {info?.photos.length ? <div className="gm-photos place-photos">{info.photos.map((src, i) => <img key={src} src={src} alt={`${info.title}, photo ${i + 1}`} loading="lazy" />)}</div> : null}
    {info?.description && <p className="place-kicker">{info.description}</p>}
    {info?.extract && <p className="place-text">{info.extract}</p>}
    {note && <p className="place-text">{note}</p>}
    {info === null && !note && <p className="place-text">No details found for this place yet.</p>}
    {info && <a className="gm-link" href={info.url} target="_blank" rel="noreferrer">Text and photos from Wikipedia: {info.title}<ArrowUpRight size={15} /></a>}
  </>;
}

export default function PlaceSheet({ place, onClose }: { place: Place; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal(); document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; };
  }, []);
  const title = place.kind === 'restaurant' ? place.restaurant.name : place.title;
  return <dialog ref={dialogRef} className="restaurant-sheet" aria-labelledby="place-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="sheet-content"><div className="sheet-handle" /><div className="sheet-top"><span /><span>Place info</span><button type="button" className="sheet-close" onClick={onClose} aria-label="Close place info"><X size={22} /></button></div>
    <div className="sheet-heading"><p className="eyebrow">{place.kind === 'restaurant' ? `${place.restaurant.cuisine} · ${place.restaurant.type}` : 'About this place'}</p><h2 id="place-title">{title}</h2>
      {place.kind === 'restaurant' && <p>{areaNames[place.restaurant.area]} · <span aria-label={`Price level ${place.restaurant.price.length} of 4`}>{place.restaurant.price}</span> · {place.restaurant.note}</p>}</div>
    <div className="place-body">{place.kind === 'restaurant' ? <ReviewDetails id={place.restaurant.id} name={place.restaurant.name} /> : <WikiDetails query={place.query} note={place.note} />}</div>
    </div>
  </dialog>;
}
