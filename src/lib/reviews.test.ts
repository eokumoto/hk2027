import { describe, expect, it } from 'vitest';
import { restaurants } from '../data/restaurants';
import { reviews } from '../data/reviews';

describe('saved reviews', () => {
  const real = restaurants.filter(r => !r.id.endsWith('-food'));
  it('covers every real restaurant, and only those', () => {
    expect(real).toHaveLength(58);
    expect(Object.keys(reviews).sort()).toEqual(real.map(r => r.id).sort());
  });
  it('has a summary, dishes and a source link for each', () => {
    for (const [id, r] of Object.entries(reviews)) {
      expect(r.summary.length, id).toBeGreaterThan(40);
      expect(r.dishes.length, id).toBeGreaterThan(0);
      expect(r.url, id).toMatch(/^https:\/\//);
      if (r.rating !== undefined) { expect(r.rating, id).toBeGreaterThan(0); expect(r.rating, id).toBeLessThanOrEqual(5); expect(r.count, id).toBeGreaterThan(0); }
      if (r.photo) expect(r.photo.file, id).toMatch(/^File:.+\.(jpe?g|JPG|png)$/);
    }
  });
});
