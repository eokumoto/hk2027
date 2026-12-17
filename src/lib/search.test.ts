import { describe, expect, it } from 'vitest';
import { searchTrip } from './search';

describe('trip search', () => {
  it('finds a stop by its title, with its day and time', () => {
    const hits = searchTrip('grand buffet');
    expect(hits).toHaveLength(1);
    expect(hits[0]).toMatchObject({ dayId: 'jan-9', reasons: [] });
    expect(hits[0].stop.time).toBe('19:30');
  });
  it('ignores case, accents and curly quotes', () => {
    expect(searchTrip('MAXIMS').some(h => h.dayId === 'jan-9' && h.stop.time === '10:30')).toBe(true);
  });
  it('finds meals that offer a restaurant', () => {
    const hits = searchTrip('kau kee');
    expect(hits.length).toBeGreaterThan(0);
    expect(hits.every(h => h.stop.meal?.area === 'central')).toBe(true);
    expect(hits[0].reasons[0]).toContain('Kau Kee');
  });
  it('finds the meal where a restaurant is picked', () => {
    const hits = searchTrip('kau kee', { 'jan-13/13:30': 'kaukee' });
    expect(hits.find(h => h.dayId === 'jan-13')?.reasons[0]).toBe('Picked: Kau Kee');
  });
  it('finds switch ideas and returns nothing for an empty query', () => {
    expect(searchTrip('man mo').some(h => h.reasons[0]?.startsWith('Switch idea'))).toBe(true);
    expect(searchTrip('   ')).toEqual([]);
  });
});
