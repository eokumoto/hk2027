import Weather from './Weather';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, CheckCheck, Clock3, CloudSun, Heart, MapPin, Moon, Navigation, Plane, RotateCcw, Shirt, SkipForward, Smartphone, Sparkles, Sun, TrainFront, Bus, Car, Footprints, Ship, Users, Utensils } from 'lucide-react';
import type { Stop } from './data/trip';
import { restaurants } from './data/restaurants';
import type { Restaurant } from './data/restaurants';
import RestaurantPicker from './RestaurantPicker';
import { days, trip } from './data/trip';
import { countdown, dayLabel, directionsLink, formatTime, hkDate, liveStops, mapLink, resolveDay, stopKey, tripDates } from './lib/trip';

function useSaved<T>(key: string, initial: T, validate: (value: unknown) => boolean) {
  const [value, setValue] = useState<T>(() => {
    try { const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? 'null'); return validate(parsed) ? parsed as T : initial; } catch { return initial; }
  });
  const [failed, setFailed] = useState(false);
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { setFailed(true); } }, [key, value]);
  return [value, setValue, failed] as const;
}
const isFlags = (value: unknown) => !!value && typeof value === 'object' && !Array.isArray(value) && Object.values(value).every(v => typeof v === 'boolean');
const isChoices = (value: unknown) => !!value && typeof value === 'object' && !Array.isArray(value) && Object.values(value).every(v => typeof v === 'string');

function Skyline() {
  return <svg className="skyline" viewBox="0 0 460 170" fill="none" aria-hidden="true">
    <circle cx="350" cy="48" r="33" fill="currentColor" opacity=".08" />
    <path d="M0 135 30 118 65 127 100 103 140 111 182 82 220 99 267 77 310 98 350 75 401 111 460 91V170H0Z" fill="currentColor" opacity=".06" />
    <g stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M14 148V105H41V148M20 105V94H35V105M52 148V82H79V148M57 91H74M57 103H74M57 115H74M57 127H74M92 148V64L105 48 118 64V148M105 48V32M94 76H116M94 88H116M94 100H116M94 112H116M94 124H116M131 148V113H155V148M142 113V102M168 148V72H192V148M173 72V57H187V72M180 57V38M174 83H186M174 95H186M174 107H186M174 119H186M206 148V110H225V148M238 148V47L256 18 274 47V148M256 18V4M238 47H274M238 47L274 94M274 47L238 94M238 94H274M238 94L274 142M274 94L238 142M289 148V91H310V148M295 91V81H304V91M323 148V67H349V148M329 67V55H343V67M329 80H343M329 92H343M329 104H343M329 116H343M363 148V109H385V148M397 148V85H426V148M402 85V74H420V85M405 98H419M405 110H419M405 122H419M437 148V121H453V148M0 149H460" />
      <path d="M20 159H93M108 159H170M187 159H254M275 159H348M369 159H438" opacity=".4" />
    </g>
    <path d="M172 164H220L214 169H180Z" fill="currentColor" /><path d="M196 162V142L182 160H196M199 158V147L209 158H199" fill="currentColor" />
  </svg>;
}

function StopCard({ stop, selected, index, skipped, restaurant, setSkipped, current, onPick }: {
  stop: Stop; selected: string; index: number; skipped: Record<string, boolean>; restaurant?: Restaurant;
  setSkipped: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  current: boolean; onPick: (index: number) => void;
}) {
  const key = stopKey(selected, stop.time);
  const canSkip = stop.kind === "activity";
  const skip = canSkip && !!skipped[key];
  const query = restaurant?.mapsQuery ?? stop.mapsQuery;
  const ModeIcon = { mtr: TrainFront, bus: Bus, ferry: Ship, walk: Footprints, taxi: Car }[stop.transitMode];
  const [taxiOpen, setTaxiOpen] = useState(false);
  const title = restaurant ? `${stop.title}: ${restaurant.name}` : stop.title;
  return <li className={`timeline-item ${skip ? 'is-skipped' : ''} ${current ? 'is-current' : ''}`}>
    <span className="timeline-dot">{skip ? <Check size={11} /> : null}</span>
    <article className="stop-card">
      <div className="flex flex-wrap items-center gap-2"><span className="stop-time">{formatTime(stop.time)}</span>{stop.optional && <span className="tag">Optional</span>}{current && <span className="tag live-tag">Now</span>}</div>
      <h3>{skip ? "Rest" : title}</h3>
      {!skip && <div className="transit"><ModeIcon size={18} aria-label={stop.transitMode} /><p>{stop.transit.split(/(East Tsim Sha Tsui|Austin|The Salisbury YMCA|Central|Wan Chai|Tuen Ma line|Taxi Station|Arrivals Hall)/g).map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}</p></div>}
      {!skip && stop.taxiBackup && <details className="taxi-backup" open={taxiOpen} onToggle={e => setTaxiOpen(e.currentTarget.open)}><summary><Car size={16} />Taxi instead?<span>{taxiOpen ? '−' : '+'}</span></summary><p>{stop.taxiBackup}</p></details>}
      
      {!skip && stop.meal && <div className="meal-choice">{restaurant && <><a className="restaurant-chip" href={mapLink(restaurant.mapsQuery)} target="_blank" rel="noreferrer"><Utensils size={16} />{restaurant.name}<ArrowUpRight size={15} /></a><p className="restaurant-note">{restaurant.note} <span className="meal-price">{restaurant.price}</span></p></>}<button type="button" onClick={() => onPick(index)}><Utensils size={16} />{restaurant ? 'Change restaurant' : 'Pick restaurant'}<ArrowRight size={16} /></button></div>}
      <div className="stop-actions">{!skip && <><a className="direction-button" href={directionsLink(query, stop.transitMode)} target="_blank" rel="noreferrer" aria-label={`Directions to ${restaurant?.name ?? stop.title}`}><Navigation size={16} />Directions</a><a className="map-button" href={mapLink(query)} target="_blank" rel="noreferrer" aria-label={`Map of ${restaurant?.name ?? stop.title}`}><MapPin size={16} />Place info</a></>}{canSkip && <button type="button" className="skip-button" aria-pressed={skip} aria-label={`${skip ? 'Bring back' : 'Skip'} ${stop.title}`} onClick={() => setSkipped(prev => ({ ...prev, [key]: !prev[key] }))}>{skip ? <RotateCcw size={15} /> : <SkipForward size={15} />}{skip ? 'Restore activity' : 'Rest instead'}</button>}</div>
    </article>
  </li>;
}

export default function App() {
  const [now, setNow] = useState(new Date());
  const [pickerIndex, setPickerIndex] = useState<number | null>(null);
  const [selected, setSelected] = useState(() => resolveDay(location.hash));
  const [skipped, setSkipped, skipFailed] = useSaved<Record<string, boolean>>('hk27-skips-v1', {}, isFlags);
  const [checked, setChecked, checkFailed] = useSaved<Record<string, boolean>>('hk27-bookings-v1', {}, isFlags);
  const [choices, setChoices, choiceFailed] = useSaved<Record<string, string>>('hk27-restaurants-v2', {}, isChoices);
  const [theme, setTheme] = useSaved<string>('hk27-theme-v1', 'system', v => ['light', 'dark', 'system'].includes(v as string));
  const [systemDark, setSystemDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches);
  const selectedRef = useRef<HTMLButtonElement>(null);
  const dark = theme === 'system' ? systemDark : theme === 'dark';
  useEffect(() => {
    const interval = window.setInterval(() => setNow(new Date()), 15000);
    const refresh = () => setNow(new Date());
    const hash = () => setSelected(resolveDay(location.hash));
    window.addEventListener('hashchange', hash);
    document.addEventListener('visibilitychange', refresh);
    if (!tripDates().some(d => `#${d.id}` === location.hash)) history.replaceState(null, '', `#${resolveDay(location.hash)}`);
    return () => { clearInterval(interval); window.removeEventListener('hashchange', hash); document.removeEventListener('visibilitychange', refresh); };
  }, []);
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSystemDark(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  useEffect(() => { selectedRef.current?.scrollIntoView({ block: 'nearest', inline: 'center' }); }, [selected]);
  const date = tripDates().find(d => d.id === selected)!;
  const day = days.find(d => d.id === selected);
  const hk = hkDate(now);
  const before = hk.date < trip.startDate;
  const live = liveStops(now, skipped);
  const after = hk.date > trip.endDate && !live.isCarryOver;
  const active = day?.stops.filter(s => !skipped[stopKey(selected, s.time)]) ?? [];
  const first = active[0];
  function chosenRestaurant(stop: Stop, index: number) {
    const saved = choices[`${selected}:${index}`];
    return restaurants.find(r => r.id === saved) ?? restaurants.find(r => r.id === stop.meal?.presetId);
  }
  const pickerStop = pickerIndex !== null ? day?.stops[pickerIndex] : undefined;
  const dayNumber = tripDates().findIndex(d => d.id === selected) + 1;
  const done = day?.bookings.filter(b => checked[`${selected}/${b.id}`]).length ?? 0;
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: trip.timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);
  const selectDay = (id: string) => { setPickerIndex(null); setSelected(id); location.hash = id; };
  const [installOpen, setInstallOpen] = useState(false);


  return <>
    <a className="skip-content" href="#day-content">Skip to itinerary</a>
    <header className="hero"><div className="shell">
      <div className="topbar"><a className="wordmark" href={`#${tripDates()[0].id}`}><span className="brand-mark">港</span> ITINERARY</a><button className="theme-button" type="button" aria-label={dark ? 'Use light mode' : 'Use dark mode'} onClick={() => setTheme(dark ? 'light' : 'dark')}>{dark ? <Sun size={19} /> : <Moon size={19} />}</button></div>
      <div className="hero-main"><div className="hero-copy"><div className="eyebrow"><span className="tiny-line" /> JANUARY 7—14, 2027</div><h1>{trip.title}</h1><div className="traveler-pill"><Users size={15} /><span>{trip.travelers}</span><span className="pill-dot">·</span><span>8 days</span></div></div><div className="hero-art"><Skyline /></div></div>
      <div className="hero-bottom"><span><span className="live-dot" />{clock} in Hong Kong</span></div>
    </div></header>
    <nav className="day-nav" aria-label="Trip days"><div className="day-list shell">{tripDates().map((d, i) => <button type="button" key={d.id} ref={selected === d.id ? selectedRef : undefined} aria-current={selected === d.id ? 'date' : undefined} onClick={() => selectDay(d.id)} className={`day-tab ${selected === d.id ? 'selected' : ''}`}><span>{dayLabel(d.date, { weekday: 'short' })}</span><strong>{Number(d.date.slice(-2))}</strong><span>{i === 0 ? 'Arrival' : i === 7 ? 'Last day' : 'January'}</span><i /></button>)}</div></nav>
    <main className="shell main-content" id="day-content">
      <section className="now-card" aria-label={before ? 'Trip countdown' : 'Now and next'}>
        <div className="now-primary"><div className="now-icon">{before ? <Plane size={22} /> : <Clock3 size={22} />}</div><div><p className="eyebrow">{before ? 'COUNTDOWN' : after ? 'TRIP COMPLETE' : `RIGHT NOW · ${clock} HKT`}</p><h2>{before ? `${countdown(now)} ${countdown(now) === 1 ? 'day' : 'days'} until Hong Kong` : after ? 'Trip complete' : live.current?.title ?? (!live.hasPlan ? 'No plans' : live.allSkipped ? 'No remaining stops' : 'No current stop')}</h2></div></div>
        <div className="next-block"><span className="eyebrow">{before || after ? 'FIRST ON THIS DAY' : 'UP NEXT TODAY'}<ArrowRight size={14} /></span><p>{before || after ? first?.title ?? 'An open day' : live.next?.title ?? (live.hasPlan ? 'Nothing else planned today' : 'Today’s plan is still open')}</p><span className="next-time">{before || after ? first ? `${formatTime(first.time)} · ${dayLabel(date.date, { month: 'short', day: 'numeric' })}` : '' : live.next ? formatTime(live.next.time) : ''}</span></div>
      </section>
      {(skipFailed || checkFailed || choiceFailed) && <p role="status" className="storage-warning">Your browser couldn’t save changes. Keep this tab open to retain them for this session.</p>}
      <div className="content-grid"><section className="itinerary" aria-labelledby="day-title">
        <div className="day-heading"><div><p className="eyebrow">DAY {String(dayNumber).padStart(2, '0')} <span className="heading-slash">/</span> {dayLabel(date.date, { weekday: 'long', month: 'long', day: 'numeric' })}</p><h2 id="day-title">{day?.title ?? 'Itinerary'}</h2></div><span className="stop-count">{active.length} stops <ArrowDown size={14} /></span></div>
        
        {day?.stops.length ? <ol className="timeline">{day.stops.map((stop, index) => <StopCard key={`${selected}/${stop.time}`} stop={stop} index={index} selected={selected} skipped={skipped} restaurant={chosenRestaurant(stop, index)} setSkipped={setSkipped} current={live.dayId === day.id && live.current === stop && !skipped[stopKey(selected, stop.time)]} onPick={setPickerIndex} />)}</ol> : <div className="empty-state"><Sparkles size={30} /><h3>No plans.</h3><p>This day is waiting for your plans. Add its stops in <code>src/data/trip.ts</code> when you’re ready.</p><button onClick={() => selectDay('jan-8')}>Explore a sample day <ArrowRight size={16} /></button></div>}
      </section>
      <aside className="day-sidebar"><section className="essentials"><div className="section-kicker"><Sun size={18} /><h2>Essentials</h2></div><div className="essential-row"><Shirt size={20} /><div><h3>What to wear</h3><p>{day?.whatToWear ?? 'Add your packing notes for this day.'}</p></div></div><div className="essential-row"><CloudSun size={21} /><div><h3>Temperature</h3><Weather date={date.date} /></div></div></section>
      <section className="bookings"><div className="section-kicker"><CheckCheck size={19} /><h2>Bookings</h2><span className="booking-count">{done}/{day?.bookings.length ?? 0}</span></div>{day?.bookings.length ? <ul>{day.bookings.map(booking => { const key = `${selected}/${booking.id}`; return <li key={booking.id} className={checked[key] ? 'completed' : ''}><label><input type="checkbox" checked={!!checked[key]} onChange={e => setChecked(prev => ({ ...prev, [key]: e.target.checked }))} /><span>{booking.label}</span></label>{booking.link && <a href={booking.link} target="_blank" rel="noreferrer" aria-label={`Open ${booking.label}`}><ArrowUpRight size={19} /></a>}</li>; })}</ul> : <p className="muted">Nothing to book here yet.</p>}<div className="saved-note"><Smartphone size={16} /><p>Saved on this device.</p></div></section>
      
      </aside></div>
      <div className="install-strip"><button type="button" onClick={() => setInstallOpen(!installOpen)} aria-expanded={installOpen}>Add to home screen <ArrowUpRight size={16} /></button>{installOpen && <p className="install-help">On iPhone, open this site in Safari, tap Share, then “Add to Home Screen.” On Android, use Chrome’s menu → “Add to home screen” or “Install app.” Open it online once to save the itinerary for offline use. Maps still need a connection.</p>}</div>
    </main>
    {pickerStop?.meal && pickerIndex !== null && <RestaurantPicker area={pickerStop.meal.area} mealTitle={pickerStop.title} chosenId={chosenRestaurant(pickerStop, pickerIndex)?.id} onClose={() => setPickerIndex(null)} onChoose={restaurant => { setChoices(prev => ({ ...prev, [`${selected}:${pickerIndex}`]: restaurant.id })); setPickerIndex(null); }} />}
    <footer className="site-footer shell"><span className="footer-brand">香港 <Heart size={13} /> {trip.travelers}</span><span>HONG KONG · 2027</span></footer>
  </>;
}
