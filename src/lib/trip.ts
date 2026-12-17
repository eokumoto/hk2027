import type { TransitMode } from '../data/trip';
import { days, trip } from '../data/trip';
export function hkDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: trip.timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const get = (type: string) => parts.find(p => p.type === type)!.value;
  return { date: `${get('year')}-${get('month')}-${get('day')}`, minutes: +get('hour') * 60 + +get('minute') };
}
export function tripDates() {
  const result: { id: string; date: string }[] = [];
  for (let ms = Date.parse(`${trip.startDate}T00:00:00Z`); ms <= Date.parse(`${trip.endDate}T00:00:00Z`); ms += 86400000) {
    const date = new Date(ms).toISOString().slice(0, 10);
    result.push({ id: `jan-${Number(date.slice(-2))}`, date });
  }
  return result;
}
export function defaultDay(now = new Date()) { return tripDates().find(d => d.date === hkDate(now).date)?.id ?? tripDates()[0].id; }
export function resolveDay(hash: string, now = new Date()) { return tripDates().find(d => d.id === hash.replace(/^#/, ''))?.id ?? defaultDay(now); }
export const stopKey = (dayId: string, time: string) => `${dayId}/${time}`;
export const minutes = (time: string) => { const [h, m] = time.split(':').map(Number); return h * 60 + m; };
export function formatTime(time: string) { const [h, m] = time.split(':').map(Number); return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h % 24 < 12 ? 'am' : 'pm'}`; }
export const stopTime = (stop: { time: string; localTime?: string; localZone?: string }) => stop.localTime ? `${formatTime(stop.localTime)} ${stop.localZone ?? ''}`.trim() : formatTime(stop.time);
export const dayLabel = (date: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
export const mapLink = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
export const directionsLink = (query: string, mode: TransitMode = 'mtr') => `https://www.google.com/maps/dir/?api=1&travelmode=${mode === 'taxi' ? 'driving' : 'transit'}&destination=${encodeURIComponent(query)}`;
export function liveStops(now: Date, skipped: Record<string, boolean>) {
  const hk = hkDate(now);
  const previousDate = new Date(Date.parse(`${hk.date}T00:00:00Z`) - 86400000).toISOString().slice(0, 10);
  const previous = days.find(d => d.date === previousDate && d.stops.some(s => minutes(s.time) >= 1440));
  const isCarryOver = !!previous && hk.minutes < 60;
  const day = isCarryOver ? previous : days.find(d => d.date === hk.date);
  const localMinutes = hk.minutes + (isCarryOver ? 1440 : 0);
  const active = day?.stops.filter(s => !skipped[stopKey(day.id, s.time)]) ?? [];
  return { current: active.filter(s => minutes(s.time) <= localMinutes).at(-1), next: active.find(s => minutes(s.time) > localMinutes), hasPlan: !!day, allSkipped: active.length === 0, dayId: day?.id, isCarryOver };
}
export function countdown(now: Date) { return Math.max(0, Math.round((Date.parse(`${trip.startDate}T00:00:00Z`) - Date.parse(`${hkDate(now).date}T00:00:00Z`)) / 86400000)); }

export function openingDay(hash: string, now = new Date()) { return tripDates().find(d => d.date === hkDate(now).date)?.id ?? resolveDay(hash, now); }
