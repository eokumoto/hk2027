// Other things to do at an activity stop. "Switch" offers these first, then rest.
// Editable planning suggestions: check opening days and routes before going.
// keepsTied: the idea is in the same place, so the stops tied to the activity (getting there and back) stay.
export interface Idea { id: string; title: string; note: string; mapsQuery: string; keepsTied?: boolean }

const idea = (id: string, title: string, note: string, mapsQuery: string, keepsTied?: boolean): Idea => ({ id, title, note, mapsQuery, ...(keepsTied ? { keepsTied } : {}) });
const artMuseum = idea('hkmoa', 'Hong Kong Museum of Art', 'On the Tsim Sha Tsui waterfront, close to the hotel.', 'Hong Kong Museum of Art');
const artPark = idea('artpark', 'Art Park lawn by the harbour', 'Flat, open lawn with harbour views in West Kowloon.', 'Art Park West Kowloon');
const harbourCity = idea('harbourcity', 'Harbour City shopping', 'Big indoor mall by the Star Ferry pier, with plenty of places to sit.', 'Harbour City Tsim Sha Tsui');
const k11 = idea('k11musea', 'K11 Musea', 'Art-filled mall on the Victoria Dock waterfront.', 'K11 Musea');
const starFerry = idea('starferry', 'Star Ferry across the harbour and back', 'About 10 minutes each way, sitting down, with the city lights.', 'Star Ferry Pier Tsim Sha Tsui');
const ladies = idea('ladiesmarket', 'Ladies’ Market, Mong Kok', 'Street stalls for souvenirs. Busy, so go only if Mom feels up to it.', 'Ladies Market Mong Kok');
const manMo = idea('manmo', 'Man Mo Temple', 'Small incense-filled temple on Hollywood Road.', 'Man Mo Temple Hong Kong');
const pmq = idea('pmq', 'PMQ design shops', 'Local design studios in a former police quarters, with lifts.', 'PMQ Hong Kong');
const lionsPavilion = idea('lionspavilion', 'Lions Pavilion lookout', 'Free harbour view a short walk from the Peak Tower.', 'Lions Pavilion The Peak', true);
const peakGalleria = idea('peakgalleria', 'The Peak Galleria', 'Indoor shops and cafés at the Peak if it’s cold or windy.', 'The Peak Galleria', true);
const wongTaiSin = idea('wongtaisin', 'Wong Tai Sin Temple', 'One MTR stop from Diamond Hill. Some steps, and busy on Sundays.', 'Wong Tai Sin Temple');
const walledCity = idea('walledcity', 'Kowloon Walled City Park', 'Quiet, flat garden with a little history. Short taxi from Diamond Hill.', 'Kowloon Walled City Park');
const repulseBay = idea('repulsebay', 'Repulse Bay beach', 'Wide sandy beach on the bus route between Central and Stanley.', 'Repulse Bay Beach', true);

export const stopIdeas: Record<string, Idea[]> = {
  'jan-8/11:00': [artMuseum, artPark],
  'jan-8/15:00': [artPark, harbourCity],
  'jan-8/17:30': [k11, artMuseum],
  'jan-8/20:00': [starFerry, harbourCity],
  'jan-8/20:30': [ladies, starFerry],
  'jan-9/12:30': [pmq, manMo],
  'jan-9/17:30': [lionsPavilion, peakGalleria],
  'jan-10/10:00': [wongTaiSin, walledCity],
  'jan-10/14:15': [repulseBay],
  'jan-13/15:00': [manMo, harbourCity],
  'jan-13/17:00': [ladies, harbourCity],
};

export const ideaById = (id: string) => Object.values(stopIdeas).flat().find(i => i.id === id);

/** Activity choice saved per stop: 'planned' (default), 'rest', or 'idea:<id>'. */
export type ActivityChoice = string;
export const isActivityChoice = (value: unknown): value is ActivityChoice =>
  value === 'planned' || value === 'rest' || (typeof value === 'string' && /^idea:[a-z0-9-]+$/.test(value));
