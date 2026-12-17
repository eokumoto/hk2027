import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export interface SummaryRow { key: string; time: string; title: string; state?: 'past' | 'now' | 'skipped' }

export default function SummarySheet({ heading, rows, onJump, onClose }: { heading: string; rows: SummaryRow[]; onJump: (key: string) => void; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal(); document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; };
  }, []);
  return <dialog ref={dialogRef} className="restaurant-sheet" aria-labelledby="summary-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="sheet-content"><div className="sheet-handle" /><div className="sheet-top"><span /><span>Day summary</span><button type="button" className="sheet-close" onClick={onClose} aria-label="Close day summary"><X size={22} /></button></div>
    <div className="sheet-heading"><p className="eyebrow">At a glance</p><h2 id="summary-title">{heading}</h2></div>
    {rows.length ? <ol className="summary-list">{rows.map(row => <li key={row.key} className={row.state ? `is-${row.state}` : undefined}><button type="button" onClick={() => onJump(row.key)}><span className="summary-time">{row.time}</span><span className="summary-title">{row.title}{row.state === 'now' && <span className="tag live-tag">Now</span>}</span></button></li>)}</ol> : <p className="place-text">Nothing planned for this day yet.</p>}
    <p className="gm-notice summary-hint">Tap a line to jump to that stop.</p>
    </div>
  </dialog>;
}
