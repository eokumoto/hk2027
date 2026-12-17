import { describe, expect, it } from 'vitest';
import { daySummary } from './summary';

describe('daily plan summary', () => {
  it('applies restaurant picks, switches and rest', () => {
    const text = daySummary('2027-01-08', [
      { kind: 'restaurant', item_id: 'jan-8/09:30', value: 'yumcha' },
      { kind: 'activity', item_id: 'jan-8/11:00', value: 'idea:hkmoa' },
      { kind: 'activity', item_id: 'jan-8/20:30', value: 'rest' },
    ])!;
    expect(text).toContain('Day 2 of 9');
    expect(text).toContain('9:30 am · Breakfast: Yum Cha');
    expect(text).toContain('Hong Kong Museum of Art (switched from Hong Kong Palace Museum)');
    expect(text).toContain('Rest (instead of Temple Street Night Market)');
    expect(text).toContain('Dinner: no restaurant picked yet');
  });
  it('falls back to the plan when choices cannot load, and knows only trip days', () => {
    expect(daySummary('2027-01-09', null)).toContain('could not be loaded');
    expect(daySummary('2027-02-01', [])).toBeNull();
  });
  it('never defaults a stop to rest', () => {
    const text = daySummary('2027-01-13', [])!;
    expect(text).not.toMatch(/\bRest\b/);
  });
});
