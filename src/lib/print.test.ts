import { describe, expect, it } from 'vitest';
import { printDays } from './print';

const planned = () => 'planned';

describe('printed itinerary', () => {
  it('covers every day and leaves unpicked meals blank after the dash', () => {
    const out = printDays({}, planned);
    expect(out).toHaveLength(9);
    const jan8 = out.find(d => d.id === 'jan-8')!;
    const breakfast = jan8.rows.find(r => r.title === 'Breakfast')!;
    expect(breakfast.place).toBe('');
  });
  it('shows a picked restaurant, a preset and the default boba shop', () => {
    const out = printDays({ 'jan-8/09:30': 'maxims' }, planned);
    const jan8 = out.find(d => d.id === 'jan-8')!;
    expect(jan8.rows.find(r => r.title === 'Breakfast')?.place).toBe(out.find(d => d.id === 'jan-9')!.rows.find(r => r.title === 'Brunch')?.place);
    expect(jan8.rows.find(r => r.title === 'Boba')?.place).toBeTruthy();
  });
  it('prints the Grand Buffet as a dinner with its place', () => {
    const jan9 = printDays({}, planned).find(d => d.id === 'jan-9')!;
    expect(jan9.rows.find(r => r.time === '5:30 pm')).toMatchObject({ title: 'Dinner', place: 'The Grand Buffet' });
  });
  it('follows rest and tied stops', () => {
    const rest = (key: string) => key === 'jan-9/15:15' ? 'rest' : 'planned';
    const jan9 = printDays({}, rest).find(d => d.id === 'jan-9')!;
    expect(jan9.rows.map(r => r.title)).toContain('Rest');
    expect(jan9.rows.map(r => r.title)).not.toContain('Peak Tram up');
  });
});
