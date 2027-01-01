import { useShared } from './useShared';
import { formatTemp, loadTemps } from './lib/weather';
import type { DayTemp } from './lib/weather';
import Weather from './Weather';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ListOrdered, Printer, LocateFixed, Search, ArrowUpRight, Check, CheckCheck, Clock3, CloudSun, Heart, Moon, Navigation, Plane, Shirt, Shuffle, Smartphone, Sparkles, Sun, TrainFront, Bus, Car, Footprints, Info, Ship, Users, Utensils, CupSoda } from 'lucide-react';
import type { Stop } from './data/trip';
import type { Restaurant } from './data/restaurants';
import RestaurantPicker from './RestaurantPicker';
import SwitchSheet from './SwitchSheet';
import PlaceSheet from './PlaceSheet';
import FlightSheet from './FlightSheet';
import SummarySheet from './SummarySheet';
import SearchSheet from './SearchSheet';
import PrintItinerary from './PrintItinerary';
import { printDays } from './lib/print';
import type { SearchHit } from './lib/search';
import type { SummaryRow } from './SummarySheet';
import type { Place } from './PlaceSheet';
import { ideaById, stopIdeas } from './data/ideas';
import { resolveTied } from './lib/links';
import { bobaShops, pickedRestaurant } from './lib/boba';
import { days, trip } from './data/trip';
import { countdown, dayLabel, directionsLink, stopTime, hkDate, liveStops, mapLink, openingDay, resolveDay, stopKey, tripDates } from './lib/trip';

function useSaved<T>(key: string, initial: T, validate: (value: unknown) => boolean) {
  const [value, setValue] = useState<T>(() => {
    try { const parsed: unknown = JSON.parse(localStorage.getItem(key) ?? 'null'); return validate(parsed) ? parsed as T : initial; } catch { return initial; }
  });
  const [failed, setFailed] = useState(false);
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { setFailed(true); } }, [key, value]);
  return [value, setValue, failed] as const;
}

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

function StopCard({ stop, index, anchor, choice, restaurant, tiedNote, current, past, onPick, onSwitch, onInfo, onFlight }: {
  stop: Stop; index: number; anchor: string; choice: string; restaurant?: Restaurant; tiedNote?: string;
  current: boolean; past: boolean; onPick: (index: number) => void; onSwitch: (index: number) => void; onInfo: (place: Place) => void; onFlight: (stop: Stop) => void;
}) {
  const canSwitch = stop.kind === "activity";
  const skip = canSwitch && choice === 'rest';
  const idea = canSwitch && choice.startsWith('idea:') ? ideaById(choice.slice(5)) : undefined;
  const query = idea?.mapsQuery ?? restaurant?.mapsQuery ?? stop.mapsQuery;
  const unpicked = !!stop.meal && !restaurant; // meal with no restaurant yet: no route to show
  const ModeIcon = { mtr: TrainFront, bus: Bus, ferry: Ship, walk: Footprints, taxi: Car }[stop.transitMode];
  const [taxiOpen, setTaxiOpen] = useState(false);
  const place: Place | undefined = restaurant ? { kind: 'restaurant', restaurant } : stop.meal || stop.flight ? undefined
    : idea ? { kind: 'place', title: idea.title, query: idea.mapsQuery, note: idea.note }
    : { kind: 'place', title: stop.title, query: stop.mapsQuery, note: stop.notes || undefined };
  const title = idea ? idea.title : restaurant ? `${stop.title}: ${restaurant.name}` : stop.title;
  return <li id={anchor} className={`timeline-item ${skip ? 'is-skipped' : ''} ${current ? 'is-current' : ''} ${past && !skip ? 'is-past' : ''}`}>
    <span className="timeline-dot">{skip ? <Check size={11} /> : null}</span>
    <article className="stop-card">
      <div className="flex flex-wrap items-center gap-2"><span className="stop-time">{stopTime(stop)}</span>{stop.optional && <span className="tag">Optional</span>}{current && <span className="tag live-tag">Now</span>}{past && !skip && <span className="tag past-tag">Done</span>}{idea && <span className="tag">Switched</span>}</div>
      <h3>{skip ? "Rest" : title}</h3>
      {!skip && !unpicked && <div className="transit"><ModeIcon size={18} aria-label={stop.transitMode} /><p>{stop.transit.split(/(East Tsim Sha Tsui|Austin|The Salisbury YMCA|Central|Wan Chai|Tuen Ma line|Taxi Station|Arrivals Hall)/g).map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}</p></div>}
      {idea && <p className="stop-note">{idea.note} Check the route on Maps.</p>}
      {!skip && stop.placeId && restaurant?.order && <p className="stop-note">Order: {restaurant.order}</p>}
      {!skip && stop.placeId && stop.notes && <p className="stop-note">{stop.notes}</p>}
      {!skip && bobaShops(stop).length > 1 && <div className="meal-choice"><p className="restaurant-note">{restaurant?.type} <span className="meal-price">{restaurant?.price}</span></p><button type="button" onClick={() => onPick(index)}><CupSoda size={16} />Change boba shop<ArrowRight size={16} /></button></div>}
      {tiedNote && <p className="stop-note tied-note">{tiedNote}</p>}
      {!skip && !unpicked && stop.taxiBackup && <details className="taxi-backup" open={taxiOpen} onToggle={e => setTaxiOpen(e.currentTarget.open)}><summary><Car size={16} />Taxi instead?<span>{taxiOpen ? '−' : '+'}</span></summary><p>{stop.taxiBackup}</p></details>}
      
      {!skip && stop.meal && <div className="meal-choice">{restaurant && <><a className="restaurant-chip" href={mapLink(restaurant.mapsQuery)} target="_blank" rel="noreferrer"><Utensils size={16} />{restaurant.name}<ArrowUpRight size={15} /></a><p className="restaurant-note">{restaurant.type} <span className="meal-price">{restaurant.price}</span></p></>}<button type="button" onClick={() => onPick(index)}><Utensils size={16} />{restaurant ? 'Change restaurant' : 'Pick restaurant'}<ArrowRight size={16} /></button></div>}
      {!unpicked && <div className="stop-actions">{!skip && <><a className="direction-button" href={directionsLink(query, stop.transitMode)} target="_blank" rel="noreferrer" aria-label={`Directions to ${idea?.title ?? restaurant?.name ?? stop.title}`}><Navigation size={16} />Directions</a>{place && <button type="button" className="map-button" onClick={() => onInfo(place)} aria-label={`About ${idea?.title ?? restaurant?.name ?? stop.title}`}><Info size={16} />Place info</button>}{stop.flightBooking && <button type="button" className="map-button" onClick={() => onFlight(stop)} aria-label={`Flight info for ${stop.title}`}><Info size={16} />Flight info</button>}</>}{canSwitch && <button type="button" className="skip-button" aria-label={`Switch ${stop.title}`} onClick={() => onSwitch(index)}><Shuffle size={15} />Switch</button>}</div>}
    </article>
  </li>;
}

export default function App() {
  const [now, setNow] = useState(new Date());
  const [temps, setTemps] = useState<Record<string, DayTemp>>({});
  useEffect(() => { let alive = true; loadTemps().then(t => { if (alive) setTemps(t); }); return () => { alive = false; }; }, []);
  const [pickerIndex, setPickerIndex] = useState<number | null>(null);
  const [selected, setSelected] = useState(() => openingDay(location.hash));
  const [activity, setActivity, skipFailed] = useShared<string>('activity');
  const [switchIndex, setSwitchIndex] = useState<number | null>(null);
  const [infoPlace, setInfoPlace] = useState<Place | null>(null);
  const [flightStop, setFlightStop] = useState<Stop | null>(null);
  const skipped: Record<string, boolean> = Object.fromEntries(Object.entries(activity).filter(([, v]) => v === 'rest').map(([k]) => [k, true]));
  const [checked, setChecked, checkFailed] = useShared<boolean>('booking');
  const [choices, setChoices, choiceFailed] = useShared<string>('restaurant');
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
    history.replaceState(null, '', `#${openingDay(location.hash)}`);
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
  // Stops tied to a switched activity (like the Peak Tram for Sky Terrace) drop out on every day.
  const tiedDropped: Record<string, boolean> = Object.fromEntries(days.flatMap(d => resolveTied(d, choiceOf).dropped).map(k => [k, true]));
  const live = liveStops(now, { ...skipped, ...tiedDropped });
  const resolved = day ? resolveTied(day, choiceOf) : undefined;
  const shownStops = resolved?.stops ?? [];
  const bookings = resolved?.bookings ?? [];
  const after = hk.date > trip.endDate && !live.isCarryOver;
  const active = shownStops.filter((s): s is Stop => !!s && !skipped[stopKey(selected, s.time)]);
  const first = active[0];
  function chosenRestaurant(stop: Stop, _index: number) {
    return pickedRestaurant(stop, choices[`${selected}/${stop.time}`]);
  }
  // Switched ideas are saved with the restaurant picks, since the activity rows only take rest or planned.
  function choiceOf(key: string) {
    if (activity[key] === 'rest') return 'rest';
    if (choices[key]?.startsWith('idea:')) return choices[key];
    return activity[key]?.startsWith('idea:') ? activity[key] : 'planned';
  }
  function chooseActivity(key: string, value: string) {
    if (value === 'rest') { setActivity(prev => ({ ...prev, [key]: 'rest' })); return; }
    if (activity[key] && activity[key] !== 'planned') setActivity(prev => ({ ...prev, [key]: 'planned' }));
    if (value.startsWith('idea:')) setChoices(prev => ({ ...prev, [key]: value }));
    else if (choices[key]?.startsWith('idea:')) setChoices(prev => ({ ...prev, [key]: 'planned' }));
  }
  const pickerStop = pickerIndex !== null ? day?.stops[pickerIndex] : undefined;
  const dayNumber = tripDates().findIndex(d => d.id === selected) + 1;
  const done = bookings.filter(b => checked[`${selected}/${b.id}`]).length;
  const clock = new Intl.DateTimeFormat('en-GB', { timeZone: trip.timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);
  const selectDay = (id: string) => { setPickerIndex(null); setSwitchIndex(null); setInfoPlace(null); setSummaryOpen(false); setSelected(id); location.hash = id; };
  const switchStop = switchIndex !== null ? day?.stops[switchIndex] : undefined;
  const liveTitle = (stop?: Stop) => {
    if (!stop || !live.dayId) return stop?.title;
    const v = choiceOf(stopKey(live.dayId, stop.time));
    if (v?.startsWith('idea:')) return ideaById(v.slice(5))?.title ?? stop.title;
    const liveDayData = days.find(d => d.id === live.dayId);
    return (liveDayData && resolveTied(liveDayData, choiceOf).stops[liveDayData.stops.indexOf(stop)]?.title) ?? stop.title;
  };
  const [installOpen, setInstallOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pendingJump, setPendingJump] = useState<string | null>(null);
  // On the day that's happening now (Hong Kong time), stops before the current one are done.
  const liveDay = !!day && live.dayId === day.id;
  const currentIndex = day && liveDay && live.current ? day.stops.indexOf(live.current) : -1;
  const nextIndex = day && liveDay && live.next ? day.stops.indexOf(live.next) : -1;
  const doneBefore = currentIndex >= 0 ? currentIndex : nextIndex >= 0 ? nextIndex : 0;
  const nowIndex = currentIndex >= 0 ? currentIndex : nextIndex;
  const anchorFor = (dayId: string, stop: Stop) => `stop-${dayId}-${stop.time.replace(':', '')}`;
  const anchorOf = (stop: Stop) => anchorFor(selected, stop);
  const jumpTo = (anchor: string) => document.getElementById(anchor)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  // After a search result opens its day, scroll to the stop and flash it so it's easy to spot.
  useEffect(() => {
    if (!pendingJump) return;
    const frame = requestAnimationFrame(() => {
      jumpTo(pendingJump);
      const el = document.getElementById(pendingJump);
      el?.classList.add('is-found');
      window.setTimeout(() => el?.classList.remove('is-found'), 2400);
      setPendingJump(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [pendingJump, selected]);
  const openHit = (hit: SearchHit) => { setSearchOpen(false); if (hit.dayId !== selected) selectDay(hit.dayId); setPendingJump(anchorFor(hit.dayId, hit.stop)); };
  function summaryTitle(stop: Stop) {
    const choice = choiceOf(stopKey(selected, stop.time));
    if (stop.kind === 'activity' && choice === 'rest') return 'Rest';
    if (stop.kind === 'activity' && choice.startsWith('idea:')) return ideaById(choice.slice(5))?.title ?? stop.title;
    const restaurant = stop.meal || stop.placeId ? chosenRestaurant(stop, 0) : undefined;
    return restaurant ? `${stop.title} at ${restaurant.name}` : stop.title;
  }
  const summaryRows: SummaryRow[] = shownStops.flatMap((stop, i) => {
    if (!stop) return [];
    const skip = stop.kind === 'activity' && choiceOf(stopKey(selected, stop.time)) === 'rest';
    return [{ key: anchorOf(stop), time: stopTime(stop), title: summaryTitle(stop), state: skip ? 'skipped' : i === currentIndex ? 'now' : liveDay && i < doneBefore ? 'past' : undefined }];
  });


  return <>
    <a className="skip-content" href="#day-content">Skip to itinerary</a>
    <header className="hero"><div className="shell">
      <div className="topbar"><a className="wordmark" href={`#${tripDates()[0].id}`}><span className="brand-mark">港</span> ITINERARY</a><button type="button" className="search-bar" onClick={() => setSearchOpen(true)}><Search size={17} aria-hidden="true" /><span>Search the trip</span></button><button className="theme-button" type="button" aria-label="Print itinerary" title="Print itinerary" onClick={() => window.print()}><Printer size={19} /></button><button className="theme-button" type="button" aria-label={dark ? 'Use light mode' : 'Use dark mode'} onClick={() => setTheme(dark ? 'light' : 'dark')}>{dark ? <Sun size={19} /> : <Moon size={19} />}</button></div>
      <div className="hero-main"><div className="hero-copy"><div className="eyebrow"><span className="tiny-line" /> JANUARY 7—15, 2027</div><h1>{trip.title}</h1><div className="traveler-pill"><Users size={15} /><span>{trip.travelers}</span><span className="pill-dot">·</span><span>9 days</span></div></div><div className="hero-art"><Skyline /></div></div>
      <div className="hero-bottom"><span><span className="live-dot" />{clock} in Hong Kong</span></div>
    </div></header>
    <nav className="day-nav" aria-label="Trip days"><div className="day-list shell">{tripDates().map((d, i) => <button type="button" key={d.id} ref={selected === d.id ? selectedRef : undefined} aria-current={selected === d.id ? 'date' : undefined} onClick={() => selectDay(d.id)} className={`day-tab ${selected === d.id ? 'selected' : ''}`}><span>{dayLabel(d.date, { weekday: 'short' })}</span><strong>{Number(d.date.slice(-2))}</strong><span>{i === 0 ? 'Arrival' : i === tripDates().length - 1 ? 'Flight' : 'January'}</span><i /></button>)}</div></nav>
    <main className="shell main-content" id="day-content">
      <section className="now-card" aria-label={before ? 'Trip countdown' : 'Now and next'}>
        <div className="now-primary"><div className="now-icon">{before ? <Plane size={22} /> : <Clock3 size={22} />}</div><div><p className="eyebrow">{before ? 'COUNTDOWN' : after ? 'TRIP COMPLETE' : `RIGHT NOW · ${clock} HKT`}</p><h2>{before ? `${countdown(now)} ${countdown(now) === 1 ? 'day' : 'days'} until Hong Kong` : after ? 'Trip complete' : liveTitle(live.current) ?? (!live.hasPlan ? 'No plans' : live.allSkipped ? 'No remaining stops' : 'No current stop')}</h2></div></div>
        <div className="next-block"><span className="eyebrow">{before || after ? 'FIRST ON THIS DAY' : 'UP NEXT TODAY'}<ArrowRight size={14} /></span><p>{before || after ? first?.title ?? 'An open day' : liveTitle(live.next) ?? (live.hasPlan ? 'Nothing else planned today' : 'Today’s plan is still open')}</p><span className="next-time">{before || after ? first ? `${stopTime(first)} · ${dayLabel(date.date, { month: 'short', day: 'numeric' })}` : '' : live.next ? stopTime(live.next) : ''}</span></div>
      </section>
      {(skipFailed || checkFailed || choiceFailed) && <p role="status" className="storage-warning">Could not load or save shared choices. Check your connection and try again.</p>}
      <div className="content-grid"><section className="itinerary" aria-labelledby="day-title">
        <div className="day-heading"><div><p className="eyebrow">DAY {String(dayNumber).padStart(2, '0')} <span className="heading-slash">/</span> {dayLabel(date.date, { weekday: 'long', month: 'long', day: 'numeric' })}</p><h2 id="day-title">{day?.title ?? 'Itinerary'}</h2>{temps[date.date] && <p className="day-temp" aria-label={`High ${temps[date.date].high} degrees, low ${temps[date.date].low} degrees Fahrenheit`}>{formatTemp(temps[date.date])}</p>}</div><span className="stop-count">{active.length} stops <ArrowDown size={14} /></span></div>
        {day?.stops.length ? <div className="day-tools"><button type="button" onClick={() => setSummaryOpen(true)}><ListOrdered size={16} />Summary</button>{nowIndex >= 0 && <button type="button" onClick={() => jumpTo(anchorOf(day.stops[nowIndex]))}><LocateFixed size={16} />Jump to now</button>}</div> : null}
        
        {day?.stops.length ? <ol className="timeline">{shownStops.map((stop, index) => stop && <StopCard key={`${selected}/${stop.time}`} stop={stop} index={index} anchor={anchorOf(stop)} past={liveDay && index < doneBefore} choice={choiceOf(stopKey(selected, stop.time))} restaurant={chosenRestaurant(stop, index)} tiedNote={stop.kind === 'activity' ? resolved?.tiedNotes[stop.time] : undefined} current={live.dayId === day.id && live.current === day.stops[index] && !skipped[stopKey(selected, stop.time)]} onPick={setPickerIndex} onSwitch={setSwitchIndex} onInfo={setInfoPlace} onFlight={setFlightStop} />)}</ol> : <div className="empty-state"><Sparkles size={30} /><h3>No plans.</h3><p>This day is waiting for your plans. Add its stops in <code>src/data/trip.ts</code> when you’re ready.</p><button onClick={() => selectDay('jan-8')}>Explore a sample day <ArrowRight size={16} /></button></div>}
      </section>
      <aside className="day-sidebar"><section className="essentials"><div className="section-kicker"><Sun size={18} /><h2>Essentials</h2></div><div className="essential-row"><Shirt size={20} /><div><h3>What to wear</h3><p>{day?.whatToWear ?? 'Add your packing notes for this day.'}</p></div></div><div className="essential-row"><CloudSun size={21} /><div><h3>Temperature</h3><Weather date={date.date} /></div></div></section>
      <section className="bookings"><div className="section-kicker"><CheckCheck size={19} /><h2>Bookings</h2><span className="booking-count">{done}/{bookings.length}</span></div>{bookings.length ? <ul>{bookings.map(booking => { const key = `${selected}/${booking.id}`; return <li key={booking.id} className={checked[key] ? 'completed' : ''}><label><input type="checkbox" checked={!!checked[key]} onChange={e => { const checked = e.currentTarget.checked; setChecked(prev => ({ ...prev, [key]: checked })); }} /><span>{booking.label}</span></label>{booking.link && <a href={booking.link} target="_blank" rel="noreferrer" aria-label={`Open ${booking.label}`}><ArrowUpRight size={19} /></a>}</li>; })}</ul> : <p className="muted">Nothing to book here yet.</p>}<div className="saved-note"><Smartphone size={16} /><p>Shared between your devices. Changes require a connection.</p></div></section>
      
      </aside></div>
      <div className="install-strip"><button type="button" onClick={() => setInstallOpen(!installOpen)} aria-expanded={installOpen}>Add to home screen <ArrowUpRight size={16} /></button>{installOpen && <p className="install-help">On iPhone, open this site in Safari, tap Share, then “Add to Home Screen.” On Android, use Chrome’s menu → “Add to home screen” or “Install app.” Open it online once to save the itinerary for offline use. Maps still need a connection.</p>}</div>
    </main>
    {pickerStop && (pickerStop.meal || pickerStop.placeId) && pickerIndex !== null && <RestaurantPicker area={pickerStop.meal?.area ?? bobaShops(pickerStop)[0]?.area ?? 'tst'} options={pickerStop.meal ? undefined : bobaShops(pickerStop)} mealTitle={pickerStop.title} chosenId={chosenRestaurant(pickerStop, pickerIndex)?.id} onClose={() => setPickerIndex(null)} onChoose={restaurant => { setChoices(prev => ({ ...prev, [`${selected}/${pickerStop.time}`]: restaurant.id })); setPickerIndex(null); }} />}
    {switchStop?.kind === 'activity' && switchIndex !== null && <SwitchSheet stop={switchStop} ideas={stopIdeas[stopKey(selected, switchStop.time)] ?? []} choice={choiceOf(stopKey(selected, switchStop.time))} onClose={() => setSwitchIndex(null)} onChoose={value => { chooseActivity(stopKey(selected, switchStop.time), value); setSwitchIndex(null); }} />}
    {summaryOpen && day && <SummarySheet heading={dayLabel(date.date, { weekday: 'long', month: 'long', day: 'numeric' })} rows={summaryRows} onClose={() => setSummaryOpen(false)} onJump={anchor => { setSummaryOpen(false); requestAnimationFrame(() => jumpTo(anchor)); }} />}
    {searchOpen && <SearchSheet choices={choices} hidden={tiedDropped} onJump={openHit} onClose={() => setSearchOpen(false)} />}
    {infoPlace && <PlaceSheet place={infoPlace} onClose={() => setInfoPlace(null)} />}
    {flightStop?.flightBooking && <FlightSheet key={flightStop.flightBooking} title={flightStop.title} value={choices[`flightinfo:${flightStop.flightBooking}`] ?? ''} failed={choiceFailed} onSave={text => setChoices(prev => ({ ...prev, [`flightinfo:${flightStop.flightBooking}`]: text }))} onClose={() => setFlightStop(null)} />}
    <PrintItinerary days={printDays(choices, choiceOf)} />
    <footer className="site-footer shell"><span className="footer-brand">香港 <Heart size={13} /> {trip.travelers}</span><span>HONG KONG · 2027</span></footer>
  </>;
}
