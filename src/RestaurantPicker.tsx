import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MapPin, Utensils, X } from 'lucide-react';
import { areaNames, nearbyAreas, restaurants } from './data/restaurants';
import type { AreaId, Restaurant } from './data/restaurants';
import { mapLink } from './lib/trip';
import { RatingLine } from './ReviewDetails';
import { reviews } from './data/reviews';

export function restaurantsForArea(area: AreaId) {
  return nearbyAreas[area].flatMap(a => restaurants.filter(r => r.area === a && r.kind !== 'boba'));
}
const unique = (items: string[]) => [...new Set(items)];

// With `options` (a boba stop's shops), it skips the cuisine and type steps and lists them directly.
export default function RestaurantPicker({ area, mealTitle, chosenId, options, onChoose, onClose }: {
  area: AreaId; mealTitle: string; chosenId?: string; options?: Restaurant[]; onChoose: (restaurant: Restaurant) => void; onClose: () => void;
}) {
  const available = options ?? restaurantsForArea(area);
  const cuisines = unique(available.map(r => r.cuisine));
  const initialCuisine = cuisines.length === 1 ? cuisines[0] : '';
  const initialTypes = unique(available.filter(r => r.cuisine === initialCuisine).map(r => r.type));
  const [cuisine, setCuisine] = useState(initialCuisine);
  const [type, setType] = useState(initialTypes.length === 1 ? initialTypes[0] : '');
  const [step, setStep] = useState<'cuisine' | 'type' | 'results'>(options ? 'results' : !initialCuisine ? 'cuisine' : initialTypes.length === 1 ? 'results' : 'type');
  const [page, setPage] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const types = unique(available.filter(r => r.cuisine === cuisine).map(r => r.type));
  const matches = options ?? available.filter(r => r.cuisine === cuisine && r.type === type);
  useEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal(); document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; };
  }, []);
  // The sheet keeps one height; each new step starts at the top.
  useEffect(() => { dialogRef.current?.scrollTo({ top: 0 }); }, [step, cuisine, type, page]);
  function back() {
    setPage(0);
    if (options) { onClose(); return; }
    if (step === 'results' && types.length > 1) { setStep('type'); return; }
    if (step !== 'cuisine' && cuisines.length > 1) { setStep('cuisine'); return; }
    onClose();
  }
  return <dialog ref={dialogRef} className="restaurant-sheet" aria-labelledby="picker-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="sheet-content"><div className="sheet-handle" /><div className="sheet-top"><button type="button" onClick={back}><ArrowLeft size={19} />Back</button><span>{areaNames[area]}</span><button type="button" className="sheet-close" onClick={onClose} aria-label={options ? 'Close boba shop picker' : 'Close restaurant picker'}><X size={22} /></button></div>
    <div className="sheet-heading"><p className="eyebrow">{mealTitle} · {step === 'cuisine' ? '01 / CUISINE' : step === 'type' ? '02 / FOOD TYPE' : '03 / YOUR PICKS'}</p><h2 id="picker-title">{step === 'cuisine' ? 'Choose cuisine' : step === 'type' ? 'Choose food type' : options ? 'Choose boba shop' : 'Choose restaurant'}</h2>{cuisine && !options && <p>{step === 'type' ? cuisine : `${cuisine} · ${type}`}</p>}</div>
    <div className="sheet-options" key={`${step}-${cuisine}-${type}-${page}`}>
      {step === 'cuisine' && cuisines.map(item => <button type="button" className="picker-option" key={item} onClick={() => { setCuisine(item); setPage(0); const nextTypes = unique(available.filter(r => r.cuisine === item).map(r => r.type)); if (nextTypes.length === 1) { setType(nextTypes[0]); setStep('results'); } else { setType(''); setStep('type'); } }}><Utensils size={19} /><span>{item}</span><ArrowRight size={19} /></button>)}
      {step === 'type' && types.map(item => <button type="button" className="picker-option" key={item} onClick={() => { setType(item); setPage(0); setStep('results'); }}><span>{item}</span><ArrowRight size={19} /></button>)}
      {step === 'results' && <>{matches.slice(page * 3, page * 3 + 3).map(r => <article className="restaurant-result" key={r.id}><div className="result-top"><span>{areaNames[r.area]}{r.area !== area ? ' · Nearby' : ''}</span><span aria-label={`Price level ${r.price.length} of 4`}>{r.price}</span></div><h3>{r.name}</h3><p>{r.type}</p>{r.order && <p className="result-order">Order: {r.order}</p>}<RatingLine id={r.id} />{reviews[r.id]?.warning && <p className="rv-warning rv-warning-small">{reviews[r.id].warning}</p>}<div className="result-actions"><a href={mapLink(r.mapsQuery)} target="_blank" rel="noreferrer"><MapPin size={17} />Map<ArrowUpRight size={16} /></a><button type="button" onClick={() => onChoose(r)}>{chosenId === r.id ? <Check size={17} /> : null}{chosenId === r.id ? 'Keep this choice' : 'Choose'}<ArrowRight size={17} /></button></div></article>)}{matches.length > 3 && <div className="result-pages"><span>{page * 3 + 1}–{Math.min(page * 3 + 3, matches.length)} of {matches.length}</span><button type="button" onClick={() => setPage((page + 1) % Math.ceil(matches.length / 3))}>More options <ArrowRight size={17} /></button></div>}</>}
    </div></div>
  </dialog>;
}