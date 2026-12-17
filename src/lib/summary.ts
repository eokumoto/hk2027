// Plain-text plan for one trip day, with the shared choices applied. Used by /api/today.
// Imports use .js so the Vercel function can load them as ES modules.
import { days } from '../data/trip.js';
import { areaNames, restaurants } from '../data/restaurants.js';
import { ideaById } from '../data/ideas.js';

export interface ChoiceRow { kind: string; item_id: string; value: unknown }

const time = (t: string) => { const [h, m] = t.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h % 24 < 12 ? 'am' : 'pm'}`; };
const longDate = (date: string) => new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));

export function daySummary(date: string, rows: ChoiceRow[] | null): string | null {
  const index = days.findIndex(d => d.date === date);
  if (index < 0) return null;
  const day = days[index];
  const value = (kind: string, key: string) => rows?.find(r => r.kind === kind && r.item_id === key)?.value;
  const lines = [`${longDate(date)} · Day ${index + 1} of ${days.length} · ${day.title}`, `Wear: ${day.whatToWear}`, ''];
  for (const stop of day.stops) {
    const key = `${day.id}/${stop.time}`;
    let text = stop.title;
    const activity = stop.kind === 'activity' ? value('activity', key) : undefined;
    if (activity === 'rest') text = `Rest (instead of ${stop.title})`;
    else if (typeof activity === 'string' && activity.startsWith('idea:')) text = `${ideaById(activity.slice(5))?.title ?? stop.title} (switched from ${stop.title})`;
    if (stop.meal && activity !== 'rest') {
      const picked = restaurants.find(r => r.id === value('restaurant', key)) ?? restaurants.find(r => r.id === stop.meal?.presetId);
      text += picked ? `: ${picked.name} (${picked.cuisine}, ${areaNames[picked.area]})` : ': no restaurant picked yet';
    }
    lines.push(`${time(stop.time)} · ${text}${stop.optional ? ' (optional)' : ''}`);
  }
  const open = day.bookings.filter(b => value('booking', `${day.id}/${b.id}`) !== true).map(b => b.label);
  if (open.length) lines.push('', `Still to book: ${open.join('; ')}`);
  if (!rows) lines.push('', 'Restaurant picks and switches could not be loaded, so this shows the original plan.');
  return lines.join('\n');
}

export function hongKongDate(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Hong_Kong', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}
