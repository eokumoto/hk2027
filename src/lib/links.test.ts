import { describe, expect, it } from 'vitest';
import { days } from '../data/trip';
import { resolveTied } from './links';

const day = (id: string) => days.find(d => d.id === id)!;
const pick = (map: Record<string, string>) => (key: string) => map[key] ?? 'planned';
const titles = (r: ReturnType<typeof resolveTied>) => r.stops.filter(Boolean).map(s => s!.title);

describe('tied stops follow their activity', () => {
  it('keeps everything as planned by default', () => {
    const r = resolveTied(day('jan-9'), pick({}));
    expect(r.dropped).toEqual([]);
    expect(r.bookings.map(b => b.id)).toEqual(['gb', 'peak', 'sky428']);
    expect(r.tiedNotes).toEqual({});
  });
  it('drops the Peak Tram and reroutes to Wan Chai when Sky Terrace is rest', () => {
    const r = resolveTied(day('jan-9'), pick({ 'jan-9/17:30': 'rest' }));
    expect(r.dropped).toEqual(['jan-9/16:30']);
    expect(titles(r)).not.toContain('Peak Tram up');
    expect(r.stops.find(s => s?.time === '19:00')?.transit).toContain('Central to Wan Chai');
    expect(r.bookings.map(b => b.id)).toEqual(['gb']);
    expect(r.tiedNotes['17:30']).toContain('Peak Tram up is off the plan');
    expect(r.stops.findIndex(s => s?.time === '19:30')).toBe(day('jan-9').stops.findIndex(s => s.time === '19:30'));
  });
  it('keeps the tram for ideas at the Peak, but not the Sky Terrace ticket', () => {
    const r = resolveTied(day('jan-9'), pick({ 'jan-9/17:30': 'idea:lionspavilion' }));
    expect(r.dropped).toEqual([]);
    expect(r.bookings.map(b => b.id)).toEqual(['gb', 'peak']);
  });
  it('goes back to the hotel instead of Stanley on rest, and drops bus 973', () => {
    const r = resolveTied(day('jan-13'), pick({ 'jan-13/16:00': 'rest' }));
    expect(titles(r)).toContain('Back to the hotel');
    expect(titles(r)).not.toContain('Bus 973 back to Tsim Sha Tsui');
  });
  it('heads to Repulse Bay and back when that idea is picked', () => {
    const r = resolveTied(day('jan-13'), pick({ 'jan-13/16:00': 'idea:repulsebay' }));
    expect(titles(r)).toEqual(expect.arrayContaining(['To Repulse Bay', 'Back to Tsim Sha Tsui']));
    expect(r.dropped).toEqual([]);
  });
});
