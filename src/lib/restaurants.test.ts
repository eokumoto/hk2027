import { describe, expect, it } from 'vitest';
import { days } from '../data/trip';
import { nearbyAreas, restaurants } from '../data/restaurants';
import { restaurantsForArea } from '../RestaurantPicker';

describe('restaurant catalog and meal plans', () => {
  it('has unique IDs and all supplied restaurants', () => {
    expect(restaurants).toHaveLength(39);
    expect(new Set(restaurants.map(r => r.id)).size).toBe(39);
  });
  it('includes only the specified nearby areas, in local-first order', () => {
    expect(nearbyAreas.tst).toEqual(['tst', 'wk']);
    expect(nearbyAreas.ssp).toEqual(['ssp', 'tst']);
    expect(restaurantsForArea('central').every(r => ['central', 'wanchai'].includes(r.area))).toBe(true);
    expect(restaurantsForArea('wk')[0].id).toBe('leigarden');
    expect(restaurantsForArea('dh').map(r => r.id)).toEqual(['chilinveg']);
  });
  it('has all nine days and the exact meal presets', () => {
    expect(days).toHaveLength(9);
    expect(days.flatMap(d => d.stops.filter(s => s.meal)).length).toBe(16);
    const presets = days.flatMap(d => d.stops.flatMap(s => s.meal?.presetId ?? []));
    expect(presets).toEqual(['maxims', 'chilinveg']);
    expect(presets.every(id => restaurants.some(r => r.id === id))).toBe(true);
  });
  it('defaults only the arrival taxi to taxi mode', () => {
    const taxis = days.flatMap(d => d.stops.filter(s => s.transitMode === 'taxi').map(() => d.id));
    expect(taxis).toEqual(['jan-7']);
    expect(days.find(d => d.id === 'jan-14')?.stops.find(s => s.time === '11:00')?.taxiBackup).toContain('Regala Skycity');
  });
  it('gives every full day breakfast, lunch and dinner, and no Home stop', () => {
    for (const d of days.slice(1, 8)) {
      const titles = d.stops.map(s => s.title.toLowerCase());
      expect(titles.some(t => t.includes('breakfast') || t.includes('brunch')), d.id).toBe(true);
      expect(titles.some(t => t.includes('lunch') || t.includes('brunch')), d.id).toBe(true);
      expect(titles.some(t => t.includes('dinner') || t.includes('buffet')), d.id).toBe(true);
    }
    expect(days.flatMap(d => d.stops).some(s => s.title === 'Home')).toBe(false);
  });
  it('keeps fixed meals out of the picker', () => {
    expect(days[2].stops.find(s => s.title === 'The Grand Buffet')?.meal).toBeUndefined();
    expect(days[7].stops.find(s => s.title === 'Po Lin vegetarian lunch')?.meal).toBeUndefined();
  });
});
