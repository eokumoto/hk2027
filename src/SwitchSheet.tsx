import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, BedDouble, Check, MapPin, RotateCcw, X } from 'lucide-react';
import type { Stop } from './data/trip';
import type { Idea } from './data/ideas';
import { mapLink } from './lib/trip';

export default function SwitchSheet({ stop, ideas, choice, onChoose, onClose }: {
  stop: Stop; ideas: Idea[]; choice: string; onChoose: (choice: string) => void; onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal(); document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; };
  }, []);
  const current = (value: string) => choice === value ? <Check size={17} /> : null;
  return <dialog ref={dialogRef} className="restaurant-sheet" aria-labelledby="switch-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="sheet-content"><div className="sheet-handle" /><div className="sheet-top"><span /><span>Switch activity</span><button type="button" className="sheet-close" onClick={onClose} aria-label="Close switch activity"><X size={22} /></button></div>
    <div className="sheet-heading"><p className="eyebrow">Instead of</p><h2 id="switch-title">{stop.title}</h2></div>
    <div className="sheet-options">
      {choice !== 'planned' && <button type="button" className="picker-option" onClick={() => onChoose('planned')}><RotateCcw size={19} /><span>Back to the plan: {stop.title}</span><ArrowRight size={19} /></button>}
      {ideas.map(idea => <article className="restaurant-result" key={idea.id}><h3>{idea.title}</h3><p>{idea.note}</p><div className="result-actions"><a href={mapLink(idea.mapsQuery)} target="_blank" rel="noreferrer"><MapPin size={17} />Map<ArrowUpRight size={16} /></a><button type="button" onClick={() => onChoose(`idea:${idea.id}`)}>{current(`idea:${idea.id}`)}{choice === `idea:${idea.id}` ? 'Keep this' : 'Switch to this'}<ArrowRight size={17} /></button></div></article>)}
      <button type="button" className="picker-option" onClick={() => onChoose('rest')}><BedDouble size={19} /><span>Rest instead</span>{current('rest') ?? <ArrowRight size={19} />}</button>
    </div></div>
  </dialog>;
}
