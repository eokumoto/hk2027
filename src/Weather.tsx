import { useEffect, useState } from 'react';

export default function Weather({ date }: { date: string }) {
  const [data, setData] = useState<{ daily?: { time: string[]; temperature_2m_min: number[]; temperature_2m_max: number[] } }>();
  const [error, setError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.open-meteo.com/v1/forecast?latitude=22.3&longitude=114.17&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FHong_Kong&forecast_days=16', { signal: controller.signal })
      .then(r => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setData).catch(e => { if (e.name !== 'AbortError') setError(true); });
    return () => controller.abort();
  }, []);
  const index = data?.daily?.time.indexOf(date) ?? -1;
  return <p>{error ? 'Temperature unavailable. Try again later.' : !data ? 'Loading temperature…' : index < 0 ? 'Forecast not available for this date yet.' : <><strong>{Math.round(data.daily!.temperature_2m_min[index])}–{Math.round(data.daily!.temperature_2m_max[index])}°C</strong><br />Forecast low / high · Hong Kong<br /><a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a></>}</p>;
}
