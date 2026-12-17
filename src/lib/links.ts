// Tied stops: getting to and from an activity follows the switch on that activity.
// A stop with forStop is dropped when its activity is switched to rest, or to an idea
// somewhere else. If the day still needs it (like getting to dinner), ifSkipped replaces it.
// An idea in the same place (keepsTied) keeps the tied stops, with any ifIdea changes.
import type { Booking, Day, Stop } from '../data/trip';
import { ideaById } from '../data/ideas';
import { stopKey } from './trip';

export type Choice = (key: string) => string;

/** True when the activity is switched away from its place, so its tied stops no longer apply. */
export function tiedOff(choice: string) {
  if (choice === 'rest') return true;
  if (choice.startsWith('idea:')) return !ideaById(choice.slice(5))?.keepsTied;
  return false;
}

export interface ResolvedDay {
  stops: (Stop | null)[];          // same order as day.stops; null = dropped
  dropped: string[];               // stop keys taken off the plan
  bookings: Booking[];             // bookings still needed
  tiedNotes: Record<string, string>; // activity time → what changed with it
}

const list = (items: string[]) => items.length < 3 ? items.join(' and ') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`;

export function resolveTied(day: Day, choiceOf: Choice): ResolvedDay {
  const dropped: string[] = [];
  const changes: Record<string, { gone: string[]; changed: string[] }> = {};
  const stops = day.stops.map(stop => {
    if (!stop.forStop) return stop;
    const choice = choiceOf(stopKey(day.id, stop.forStop));
    const entry = changes[stop.forStop] ??= { gone: [], changed: [] };
    if (tiedOff(choice)) {
      if (stop.ifSkipped) { entry.changed.push(stop.ifSkipped.title ?? stop.title); return { ...stop, ...stop.ifSkipped }; }
      entry.gone.push(stop.title); dropped.push(stopKey(day.id, stop.time)); return null;
    }
    const override = choice.startsWith('idea:') ? stop.ifIdea?.[choice.slice(5)] : undefined;
    if (override) { entry.changed.push(override.title ?? stop.title); return { ...stop, ...override }; }
    return stop;
  });
  const tiedNotes: Record<string, string> = {};
  for (const [time, { gone, changed }] of Object.entries(changes)) {
    const parts = [gone.length ? `${list(gone)} ${gone.length === 1 ? 'is' : 'are'} off the plan` : '', changed.length ? `${list(changed)} ${changed.length === 1 ? 'is' : 'are'} updated to match` : ''].filter(Boolean);
    if (parts.length) tiedNotes[time] = `${parts.join(', and ')}. Times after this stay the same.`;
  }
  const bookings = day.bookings.filter(b => {
    if (!b.forStop) return true;
    const choice = choiceOf(stopKey(day.id, b.forStop));
    return b.onlyIfPlanned ? choice === 'planned' : !tiedOff(choice);
  });
  return { stops, dropped, bookings, tiedNotes };
}
