import { days } from '../data/trip';
import type { Stop } from '../data/trip';
import { ideaById } from '../data/ideas';
import { pickedRestaurant } from './boba';
import { resolveTied } from './links';
import { dayLabel, formatTime, stopKey } from './trip';

export interface PrintRow { time: string; title: string; place?: string; local?: boolean }
export interface PrintDay { id: string; heading: string; title: string; rows: PrintRow[] }

// One line per stop for the printed itinerary. A meal or boba stop shows its picked place
// after a dash, and an empty place when nothing is picked yet ("Lunch -").
export function printRow(dayId: string, stop: Stop, choices: Record<string, string>, choiceOf: (key: string) => string): PrintRow {
  const key = stopKey(dayId, stop.time);
  // Flight times in another zone print as that local time with a *, explained in a footnote.
  const time = stop.localTime ? `${formatTime(stop.localTime)}*` : formatTime(stop.time);
  const local = !!stop.localTime || undefined;
  if (stop.kind === 'activity') {
    const choice = choiceOf(key);
    if (choice === 'rest') return { time, local, title: 'Rest' };
    if (choice.startsWith('idea:')) return { time, local, title: ideaById(choice.slice(5))?.title ?? stop.title };
  }
  if (stop.printAs) return { time, local, ...stop.printAs };
  if (stop.meal || stop.placeId) return { time, local, title: stop.title, place: pickedRestaurant(stop, choices[key])?.name ?? '' };
  return { time, local, title: stop.title, place: stop.printBlank ? '' : undefined };
}

export function printDays(choices: Record<string, string>, choiceOf: (key: string) => string): PrintDay[] {
  return days.map(day => ({
    id: day.id,
    heading: dayLabel(day.date, { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', ''),
    title: day.title,
    rows: resolveTied(day, choiceOf).stops.flatMap(stop => stop ? [printRow(day.id, stop, choices, choiceOf)] : []),
  }));
}
