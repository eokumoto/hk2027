import { describe, expect, it } from 'vitest';
import { searchText, shapeGoogle } from './google';

describe('Google Maps shaping', () => {
  it('keeps searches inside Hong Kong', () => {
    expect(searchText('Yum Cha Tsim Sha Tsui')).toBe('Yum Cha Tsim Sha Tsui Hong Kong');
    expect(searchText('Spring Moon The Peninsula Hong Kong')).toBe('Spring Moon The Peninsula Hong Kong');
  });
  it('keeps at most three https photos with their authors', () => {
    const info = shapeGoogle(
      { displayName: { text: 'X' }, googleMapsUri: 'https://maps.google.com/?cid=1', rating: 4.4, userRatingCount: 900,
        photos: [{ name: 'a', authorAttributions: [{ displayName: 'Ann', uri: 'https://maps.google.com/contrib/1' }] }, { name: 'b' }, { name: 'c' }, { name: 'd' }] },
      ['https://lh3.example/a', 'http://insecure/b', 'https://lh3.example/c', 'https://lh3.example/d'],
    );
    expect(info.found && info.photos.map(p => p.src)).toEqual(['https://lh3.example/a', 'https://lh3.example/c']);
    expect(info.found && info.photos[0].author?.name).toBe('Ann');
    expect(info.found && info.photos[1].author).toBeNull();
  });
  it('keeps three reviews with text and marks translations', () => {
    const info = shapeGoogle({ reviews: [
      { text: { text: 'Great dim sum', languageCode: 'en' }, originalText: { text: '好', languageCode: 'zh-Hant' }, rating: 5, authorAttribution: { displayName: 'Bo' } },
      { text: { text: '  ' } }, { text: { text: 'b' } }, { text: { text: 'c' } }, { text: { text: 'd' } },
    ] }, []);
    expect(info.found && info.reviews.map(r => r.text)).toEqual(['Great dim sum', 'b', 'c']);
    expect(info.found && info.reviews[0].translated).toBe(true);
    expect(info.found && info.reviews[1].author.name).toBe('Google user');
  });
});
