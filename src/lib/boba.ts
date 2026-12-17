import { restaurants } from '../data/restaurants';
import type { Restaurant } from '../data/restaurants';
import type { Stop } from '../data/trip';

// Shops a boba stop can use: its default first, then the switch options.
export function bobaShops(stop: Stop): Restaurant[] {
  if (!stop.placeId) return [];
  return [...new Set([stop.placeId, ...(stop.bobaOptions ?? [])])]
    .map(id => restaurants.find(r => r.id === id))
    .filter((r): r is Restaurant => !!r && r.kind === 'boba');
}

// The restaurant a stop shows: a meal's saved pick or preset, or a set place,
// swapped for a saved boba pick when it's one of the stop's options.
export function pickedRestaurant(stop: Stop, saved?: string): Restaurant | undefined {
  if (stop.meal) return restaurants.find(r => r.id === saved) ?? restaurants.find(r => r.id === stop.meal?.presetId);
  if (!stop.placeId) return undefined;
  const shops = bobaShops(stop);
  return shops.find(r => r.id === saved) ?? restaurants.find(r => r.id === stop.placeId);
}
