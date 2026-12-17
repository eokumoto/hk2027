import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { restaurants } from './data/restaurants';
import { searchTrip } from './lib/search';
import type { SearchHit } from './lib/search';
import { dayLabel, stopKey, stopTime } from './lib/trip';

const MAX = 40;

export default function SearchSheet({ choices, hidden = {}, onJump, onClose }: { choices: Record<string, string>; hidden?: Record<string, boolean>; onJump: (hit: SearchHit) => void; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  useEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal(); document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; };
  }, []);
  // Stops dropped by a switch (hidden) stay out of the results.
  const hits = useMemo(() => searchTrip(query, choices).filter(h => !hidden[stopKey(h.dayId, h.stop.time)]), [query, choices, hidden]);
  const titleOf = (hit: SearchHit) => {
    const picked = hit.stop.meal ? restaurants.find(r => r.id === (choices[stopKey(hit.dayId, hit.stop.time)] ?? hit.stop.meal?.presetId)) : restaurants.find(r => r.id === hit.stop.placeId);
    return picked ? `${hit.stop.title}: ${picked.name}` : hit.stop.title;
  };
  return <dialog ref={dialogRef} className="restaurant-sheet" aria-labelledby="search-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="sheet-content"><div className="sheet-handle" /><div className="sheet-top"><span /><span id="search-title">Search the trip</span><button type="button" className="sheet-close" onClick={onClose} aria-label="Close search"><X size={22} /></button></div>
    <form className="search-field" role="search" onSubmit={e => { e.preventDefault(); if (hits[0]) onJump(hits[0]); }}>
      <Search size={18} aria-hidden="true" />
      <input ref={inputRef} type="search" value={query} onChange={e => setQuery(e.currentTarget.value)} placeholder="Grand Buffet, dim sum, Peak…" aria-label="Search stops, activities and restaurants" enterKeyHint="search" autoComplete="off" />
    </form>
    {query.trim() ? <p className="search-count" role="status">{hits.length ? `${hits.length} ${hits.length === 1 ? 'match' : 'matches'}${hits.length > MAX ? `, showing the first ${MAX}` : ''}` : 'Nothing on the trip matches that.'}</p>
      : <p className="search-count">Search stops, activities, switch ideas and the restaurants each meal offers.</p>}
    {hits.length > 0 && <ol className="summary-list search-results">{hits.slice(0, MAX).map(hit => <li key={stopKey(hit.dayId, hit.stop.time)}><button type="button" onClick={() => onJump(hit)}>
      <span className="search-when">{dayLabel(hit.date, { weekday: 'short', month: 'short', day: 'numeric' })}<span>{stopTime(hit.stop)}</span></span>
      <span className="search-what"><span>{titleOf(hit)}</span>{hit.reasons.map(r => <small key={r}>{r}</small>)}</span>
    </button></li>)}</ol>}
    </div>
  </dialog>;
}
