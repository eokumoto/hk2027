import { describe, expect, it } from 'vitest';
import { matchBusiness, shapeYelp } from './yelp';

describe('Yelp matching and shaping', () => {
  it('matches only a business with a plainly matching name', () => {
    const results = [{ name: 'Starbucks' }, { name: 'Lei Garden (Elements)' }];
    expect(matchBusiness('Lei Garden', results)?.name).toBe('Lei Garden (Elements)');
    expect(matchBusiness("Mak's Noodle", [{ name: 'Maks Noodle' }])?.name).toBe('Maks Noodle');
    expect(matchBusiness('Yum Cha', [{ name: 'Tim Ho Wan' }])).toBeUndefined();
  });
  it('prefers the branch in the planned area', () => {
    const branches = [{ name: 'Tsui Wah Restaurant', location: { display_address: ['Wellington St', 'Central'] } }, { name: 'Tsui Wah Restaurant', location: { display_address: ['Carnarvon Rd', 'Tsim Sha Tsui'] } }];
    expect(matchBusiness('Tsui Wah', branches, 'Tsim Sha Tsui')?.location?.display_address).toContain('Tsim Sha Tsui');
  });
  it('keeps at most three https photos and three reviews', () => {
    const info = shapeYelp(
      { name: 'X', url: 'https://www.yelp.com/biz/x', rating: 4.5, review_count: 10, photos: ['https://a', 'http://b', 'https://c', 'https://d', 'https://e'] },
      [{ text: 'a', user: { name: 'A' } }, { text: '' }, { text: 'b' }, { text: 'c' }, { text: 'd' }],
    );
    expect(info.found && info.photos).toEqual(['https://a', 'https://c', 'https://d']);
    expect(info.found && info.reviews.map(r => r.text)).toEqual(['a', 'b', 'c']);
    expect(info.found && info.reviews[1].author).toBe('Yelp user');
  });
});
