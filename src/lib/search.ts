// Search the whole trip: stops, activity ideas, and the restaurants each meal offers.
import { days } from '../data/trip';
import type { Stop } from '../data/trip';
import { stopIdeas } from '../data/ideas';
import { restaurantsForArea } from '../RestaurantPicker';
import { bobaShops, pickedRestaurant } from './boba';
import { stopKey } from './trip';

export interface SearchHit {
  dayId: string; date: string; stop: Stop;
  // Why this stop matched, when it wasn't the stop's own title, e.g. "Restaurant option: Kau Kee".
  reasons: string[];
}

// Lower case, no accents, and plain quotes, so "maxims" finds "Maxim’s".
export const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[’‘`']/g, '').replace(/[“”"]/g, '').toLowerCase();

export function searchTrip(query: string, choices: Record<string, string> = {}): SearchHit[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const matches = (...texts: (string | undefined)[]) => { const hay = normalize(texts.filter(Boolean).join(' ')); return words.every(w => hay.includes(w)); };
  const hits: SearchHit[] = [];
  for (const day of days) for (const stop of day.stops) {
    const key = stopKey(day.id, stop.time);
    const reasons: string[] = [];
    const own = matches(stop.title, stop.notes);
    const picked = pickedRestaurant(stop, choices[key]);
    if (picked && matches(picked.name, picked.type, picked.cuisine)) reasons.push(`Picked: ${picked.name}`);
    if (stop.meal) {
      const options = restaurantsForArea(stop.meal.area).filter(r => r.id !== picked?.id && matches(r.name, r.type, r.cuisine));
      if (options.length) reasons.push(`${options.length === 1 ? 'Restaurant option' : `${options.length} restaurant options`}: ${options.slice(0, 3).map(r => r.name).join(', ')}${options.length > 3 ? '…' : ''}`);
    }
    const shops = bobaShops(stop).filter(r => r.id !== picked?.id && matches(r.name, r.type, r.cuisine, r.order));
    if (shops.length) reasons.push(`${shops.length === 1 ? 'Boba option' : `${shops.length} boba options`}: ${shops.map(r => r.name).join(', ')}`);
    const ideas = (stopIdeas[key] ?? []).filter(i => matches(i.title, i.note));
    if (ideas.length) reasons.push(`Switch idea: ${ideas.map(i => i.title).join(', ')}`);
    if (own || reasons.length) hits.push({ dayId: day.id, date: day.date, stop, reasons: own ? [] : reasons });
  }
  return hits;
}
