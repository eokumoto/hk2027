import { describe, expect, it } from 'vitest';
import { formatTemp, parseTemps } from './weather';

describe('daily temperatures', () => {
  it('rounds each day and skips missing values', () => {
    const temps = parseTemps({ daily: { time: ['2027-01-07', '2027-01-08'], temperature_2m_max: [76.6, null], temperature_2m_min: [53.2, 55] } });
    expect(temps).toEqual({ '2027-01-07': { high: 77, low: 53 } });
  });
  it('uses the H: L: layout with degree signs', () => {
    expect(formatTemp({ high: 77, low: 53 })).toBe('H: 77° L: 53°');
  });
});
