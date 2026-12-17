import { describe, expect, it } from 'vitest';
import { countdown, defaultDay, directionsLink, hkDate, liveStops, mapLink, openingDay, resolveDay, tripDates } from './trip';

describe('Hong Kong itinerary time and navigation', () => {
  it('lists all nine trip days, including days without content', () => {
    expect(tripDates()).toHaveLength(9);
    expect(tripDates().at(-1)?.id).toBe('jan-15');
  });
  it('uses Hong Kong midnight rather than the device date', () => {
    const instant = new Date('2027-01-07T16:01:00Z');
    expect(hkDate(instant)).toEqual({ date: '2027-01-08', minutes: 1 });
    expect(defaultDay(instant)).toBe('jan-8');
    expect(defaultDay(new Date('2027-01-14T15:59:00Z'))).toBe('jan-14');
    expect(defaultDay(new Date('2027-01-14T16:00:00Z'))).toBe('jan-15');
  });
  it('honors valid hashes and falls back for invalid hashes', () => {
    expect(resolveDay('#jan-13')).toBe('jan-13');
    expect(resolveDay('#oops', new Date('2027-01-09T01:00:00Z'))).toBe('jan-9');
  });
  it('counts calendar days in Hong Kong before the trip', () => {
    expect(countdown(new Date('2027-01-05T16:01:00Z'))).toBe(1);
    expect(countdown(new Date('2027-01-06T16:00:00Z'))).toBe(0);
  });
  it('skips omitted stops in both now and next', () => {
    const now = new Date('2027-01-08T04:00:00Z'); // noon HKT
    expect(liveStops(now, {}).current?.time).toBe('11:00');
    expect(liveStops(now, {}).next?.time).toBe('13:30');
    const result = liveStops(now, { 'jan-8/11:00': true, 'jan-8/13:30': true });
    expect(result.current?.time).toBe('09:30');
    expect(result.next?.time).toBe('15:00');
  });
  it('handles before first stop, after last stop, and empty days', () => {
    expect(liveStops(new Date('2027-01-06T20:00:00Z'), {}).current).toBeUndefined();
    expect(liveStops(new Date('2027-01-08T15:00:00Z'), {}).next).toBeUndefined();
    expect(liveStops(new Date('2027-01-16T04:00:00Z'), {}).hasPlan).toBe(false);
  });
  it('keeps the late departure visible after midnight on January 15', () => {
    const live = liveStops(new Date('2027-01-14T17:30:00Z'), {});
    expect(live.dayId).toBe('jan-15');
    expect(live.current?.title).toBe('Jetstar GK28 to Tokyo Narita');
    expect(live.next?.title).toBe('Land at Tokyo Narita');
  });
  it('encodes map destinations and requests transit directions', () => {
    expect(new URL(mapLink('Tea & dim sum 香港')).searchParams.get('query')).toBe('Tea & dim sum 香港');
    const url = new URL(directionsLink('A & B'));
    expect(url.searchParams.get('destination')).toBe('A & B');
    expect(url.searchParams.get('travelmode')).toBe('transit');
    expect(new URL(directionsLink('Hotel', 'taxi')).searchParams.get('travelmode')).toBe('driving');
  });
});

it('opens today despite an old hash', () => { expect(openingDay('#jan-7', new Date('2027-01-14T16:10:00Z'))).toBe('jan-15'); });
