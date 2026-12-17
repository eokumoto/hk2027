// Daily high and low for Tsim Sha Tsui from Open-Meteo (free, no key).
// The forecast reaches 16 days ahead, so a trip day shows temperatures once it is in range.
export type DayTemp = { high: number; low: number };

const URL_ = 'https://api.open-meteo.com/v1/forecast?latitude=22.2988&longitude=114.1722'
  + '&daily=temperature_2m_max,temperature_2m_min&temperature_unit=fahrenheit&timezone=Asia%2FHong_Kong&forecast_days=16';
const STORE = 'hk-temps-v1';
const FRESH_MS = 3 * 60 * 60 * 1000;

type Raw = { daily?: { time?: string[]; temperature_2m_max?: (number | null)[]; temperature_2m_min?: (number | null)[] } };

export function parseTemps(raw: Raw): Record<string, DayTemp> {
  const out: Record<string, DayTemp> = {};
  const d = raw.daily;
  d?.time?.forEach((date, i) => {
    const high = d.temperature_2m_max?.[i], low = d.temperature_2m_min?.[i];
    if (typeof high === 'number' && typeof low === 'number') out[date] = { high: Math.round(high), low: Math.round(low) };
  });
  return out;
}

export const formatTemp = (t: DayTemp) => `H: ${t.high}° L: ${t.low}°`;

let pending: Promise<Record<string, DayTemp>> | null = null;

export function loadTemps(): Promise<Record<string, DayTemp>> {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) ?? 'null') as { at: number; temps: Record<string, DayTemp> } | null;
    if (saved && Date.now() - saved.at < FRESH_MS) return Promise.resolve(saved.temps);
  } catch { /* ignore a bad saved copy */ }
  pending ??= fetch(URL_).then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))).then((raw: Raw) => {
    const temps = parseTemps(raw);
    try { localStorage.setItem(STORE, JSON.stringify({ at: Date.now(), temps })); } catch { /* storage full or blocked */ }
    return temps;
  }).catch(() => { pending = null; return {}; });
  return pending;
}
