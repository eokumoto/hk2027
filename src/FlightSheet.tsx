import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

// Booking details are typed in on the site and saved to the trip's shared choices,
// which only signed-in trip members can read. Never put them in this public repo.
export default function FlightSheet({ title, value, failed, onSave, onClose }: {
  title: string; value: string; failed: boolean; onSave: (text: string) => void; onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [text, setText] = useState(value);
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    const dialog = dialogRef.current!;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal(); document.body.style.overflow = 'hidden';
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; };
  }, []);
  useEffect(() => { setSaved(false); }, [text]);
  const changed = text.trim() !== value.trim();
  return <dialog ref={dialogRef} className="restaurant-sheet" aria-labelledby="flight-title" onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
    <div className="sheet-content"><div className="sheet-handle" /><div className="sheet-top"><span /><span>Flight info</span><button type="button" className="sheet-close" onClick={onClose} aria-label="Close flight info"><X size={22} /></button></div>
      <div className="sheet-heading"><p className="eyebrow">Booking details</p><h2 id="flight-title">{title}</h2>
        <p>Only people signed in to the trip can see this.</p></div>
      <div className="place-body">
        <label className="flight-label" htmlFor="flight-notes">Confirmation code, seats, bags and check-in notes</label>
        <textarea id="flight-notes" className="flight-notes" rows={7} maxLength={2000} value={text} onChange={e => setText(e.target.value)} placeholder="Confirmation code: ..." />
        <button type="button" className="flight-save" disabled={!changed} onClick={() => { onSave(text.trim()); setSaved(true); }}>Save</button>
        {saved && !failed && <p className="place-text" role="status">Saved.</p>}
        {failed && <p className="place-text" role="alert">Could not save. Check your connection and try again.</p>}
      </div>
    </div>
  </dialog>;
}
