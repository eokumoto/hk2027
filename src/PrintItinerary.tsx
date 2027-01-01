import { createPortal } from 'react-dom';
import { trip } from './data/trip';
import type { PrintDay } from './lib/print';

// A plain, print-only copy of the whole trip. It sits outside the app's root so that
// print styles can hide the app and show only this. An empty place prints as a blank line.
export default function PrintItinerary({ days }: { days: PrintDay[] }) {
  const hasLocal = days.some(d => d.rows.some(r => r.local));
  return createPortal(<div className="print-itinerary" aria-hidden="true">
    <header className="print-head"><h1>{trip.title} trip</h1><p>{trip.travelers} · Jan 7 to 15, 2027</p></header>
    {days.map(day => <section key={day.id} className="print-day">
      <h2><span>{day.heading}</span>{day.title}</h2>
      {day.rows.map((row, i) => <div key={i} className="print-row"><div className="print-time">{row.time}</div><div>{row.title}{row.place !== undefined && <> - {row.place || <span className="print-blank" />}</>}</div></div>)}
    </section>)}
    {hasLocal && <p className="print-foot">* Local time where the flight is. Other times are Hong Kong time.</p>}
  </div>, document.body);
}
