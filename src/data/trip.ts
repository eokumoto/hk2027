import type { AreaId } from './restaurants';
export type TransitMode = 'mtr' | 'bus' | 'ferry' | 'walk' | 'taxi';
export interface Stop {
  kind?: "activity";
  flight?: boolean; // flights and landings: no Place info button
  flightBooking?: string; // departures: shows Flight info, notes saved per booking behind the trip login
  time: string; // 24-hour Hong Kong local time. 24:30 = 00:30 the following day.
  localTime?: string; localZone?: string; // shown instead of time for stops outside Hong Kong, e.g. 16:55 + "Japan time"
  title: string; transit: string; transitMode: TransitMode; taxiBackup?: string;
  notes: string; mapsQuery: string; optional: boolean;
  meal?: { area: AreaId; presetId?: string };
  placeId?: string; // a set place from the restaurant list, like a boba stop, shown with its reviews
  bobaOptions?: string[]; // other boba shops this stop can switch to; placeId stays the default
  // Tied stops: forStop is the time of the activity this stop serves, on the same day.
  // If that activity is switched to rest, or to an idea somewhere else, the stop is dropped,
  // or swapped for ifSkipped when the trip still needs it (getting to dinner another way).
  forStop?: string;
  ifIdea?: Record<string, Partial<Pick<Stop, 'title' | 'transit' | 'transitMode' | 'taxiBackup' | 'notes' | 'mapsQuery'>>>;
  ifSkipped?: { title?: string; transit: string; transitMode: TransitMode; taxiBackup?: string; notes?: string; mapsQuery?: string };
}
// forStop hides a booking when its activity is switched away; onlyIfPlanned hides it for any switch.
export interface Booking { id: string; label: string; link?: string; forStop?: string; onlyIfPlanned?: boolean }
export interface Day {
  id: string; date: string; title: string; whatToWear: string; weatherNote: string;
  stops: Stop[]; bookings: Booking[];
}
export const trip = {
  title: 'Hong Kong', travelers: 'Emi & Mom',
  startDate: '2027-01-07', endDate: '2027-01-15', timeZone: 'Asia/Hong_Kong',
};
// Editable itinerary. Verify services, fares, opening times, and reservations before travel.
export const days: Day[] = [
  {
    "id": "jan-7",
    "date": "2027-01-07",
    "title": "Fly to Hong Kong",
    "whatToWear": "Comfy layers for the flight",
    "weatherNote": "January is usually cool and mild. Bring layers; check the local forecast before heading out.",
    "stops": [
      {
        "time": "06:30",
        "title": "ANA 181 to Tokyo Narita",
        "flight": true,
        "flightBooking": "ana",
        "localTime": "12:30",
        "localZone": "Honolulu time, Jan 6",
        "transit": "Check in at Honolulu airport. ANA flights leave from the international check-in area.",
        "transitMode": "walk",
        "notes": "Premium Economy. Lands at Narita at 4:55 pm Japan time on January 7.",
        "mapsQuery": "Daniel K. Inouye International Airport",
        "optional": false
      },
      {
        "time": "15:55",
        "title": "Land at Tokyo Narita",
        "flight": true,
        "localTime": "16:55",
        "localZone": "Japan time",
        "transit": "Follow the transfer signs for connecting international flights.",
        "transitMode": "walk",
        "notes": "Layover of 1 hr 40 min. Your next flight is ANA 811.",
        "mapsQuery": "Narita International Airport",
        "optional": false
      },
      {
        "time": "17:35",
        "title": "ANA 811 to Hong Kong",
        "flight": true,
        "flightBooking": "ana",
        "localTime": "18:35",
        "localZone": "Japan time",
        "transit": "Board at the gate shown on your boarding pass.",
        "transitMode": "walk",
        "notes": "Economy. Lands in Hong Kong at 10:50 pm.",
        "mapsQuery": "Narita International Airport",
        "optional": false
      },
      {
        "time": "22:50",
        "title": "Land at HKG",
        "flight": true,
        "transit": "Follow the arrivals signs to immigration, baggage claim, and the airport taxi stand.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "Hong Kong International Airport",
        "optional": false
      },
      {
        "time": "23:45",
        "title": "Taxi to the hotel",
        "transit": "After customs, leave the Terminal 1 Arrivals Hall and follow the left-hand ramp to the Taxi Station. Join the red (urban) taxi queue for The Salisbury YMCA, ~35 min, ~HK$300–380 (~US$40–50) incl. tolls and luggage fees.",
        "transitMode": "taxi",
        "notes": "An easy door-to-door arrival with our bags. Travel time and fare are planning estimates.",
        "mapsQuery": "The Salisbury YMCA of Hong Kong",
        "optional": false
      }
    ],
    "bookings": [
      {
        "id": "oct",
        "label": "Get an Octopus card — a reloadable payment card for MTR, buses, ferries and shops"
      }
    ]
  },
  {
    "id": "jan-8",
    "date": "2027-01-08",
    "title": "Easy Kowloon day",
    "whatToWear": "Sneakers and layers. The museum is air-conditioned",
    "weatherNote": "January is usually cool and mild. Bring layers; check the local forecast before heading out.",
    "stops": [
      {
        "time": "09:30",
        "title": "Breakfast",
        "transit": "Walk to the mapped location in this area; check the route before setting off.",
        "transitMode": "walk",
        "notes": "Take your time. Yum cha in the morning is normal here.",
        "mapsQuery": "dim sum Tsim Sha Tsui",
        "optional": false,
        "meal": {
          "area": "tst"
        }
      },
      {
        "time": "11:00",
        "title": "Hong Kong Palace Museum",
        "kind": "activity",
        "transit": "MTR Tuen Ma line from East Tsim Sha Tsui to Austin (1 stop), then about 15 minutes flat walk.",
        "transitMode": "mtr",
        "notes": "Lifts and benches inside. Closed Tuesdays.",
        "mapsQuery": "Hong Kong Palace Museum",
        "optional": false
      },
      {
        "time": "13:30",
        "title": "Lunch",
        "transit": "Walk toward Elements mall at Kowloon Station; use the mapped route and allow time for the West Kowloon walk.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "Elements mall Kowloon",
        "optional": false,
        "meal": {
          "area": "wk"
        }
      },
      {
        "time": "15:00",
        "title": "M+ museum",
        "kind": "activity",
        "transit": "Walk across West Kowloon from Elements, about 10 minutes and flat.",
        "transitMode": "walk",
        "notes": "Modern art and design next to the Palace Museum, with lifts and seating. Afterwards, Tuen Ma line Austin → East Tsim Sha Tsui for the waterfront.",
        "mapsQuery": "M+ West Kowloon",
        "optional": false
      },
      {
        "time": "16:45",
        "title": "Boba",
        "transit": "Tuen Ma line from Austin to East Tsim Sha Tsui (1 stop), then walk to the shop. The waterfront is right after.",
        "transitMode": "mtr",
        "notes": "",
        "mapsQuery": "HEYTEA K11 Art Mall 18 Hanoi Road Tsim Sha Tsui",
        "optional": false,
        "placeId": "heyteak11",
        "bobaOptions": [
          "theonetst",
          "thealleytst"
        ]
      },
      {
        "time": "17:30",
        "title": "Tsim Sha Tsui waterfront",
        "kind": "activity",
        "transit": "About 5 minutes flat walk from the YMCA.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "Tsim Sha Tsui Promenade",
        "optional": false
      },
      {
        "time": "18:30",
        "title": "Dinner",
        "transit": "Short walk.",
        "transitMode": "walk",
        "notes": "Book ahead.",
        "mapsQuery": "restaurants near Avenue of Stars",
        "optional": false,
        "meal": {
          "area": "tst"
        }
      },
      {
        "time": "20:00",
        "title": "Symphony of Lights",
        "kind": "activity",
        "transit": "Watch from the Avenue of Stars. Free 10-minute show.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "Avenue of Stars",
        "optional": false
      },
      {
        "time": "20:30",
        "title": "Temple Street Night Market",
        "kind": "activity",
        "transit": "MTR Tsuen Wan line to Jordan (1 stop), exit A.",
        "transitMode": "mtr",
        "notes": "Busy and narrow, so go only if Mom feels up to it.",
        "mapsQuery": "Temple Street Night Market",
        "optional": true
      }
    ],
    "bookings": [
      {
        "id": "pm",
        "label": "Palace Museum tickets (same-day can sell out)"
      },
      {
        "id": "din8",
        "label": "Dinner reservation for Fri"
      }
    ]
  },
  {
    "id": "jan-9",
    "date": "2027-01-09",
    "title": "Hong Kong Island and Victoria Peak",
    "whatToWear": "Comfy shoes, plus a jacket for the Peak at night",
    "weatherNote": "January is usually cool and mild. Bring layers; check the local forecast before heading out.",
    "stops": [
      {
        "time": "10:00",
        "title": "Star Ferry to Central",
        "transit": "From the Tsim Sha Tsui pier, about 10 minutes with flat ramps. Tap Octopus.",
        "transitMode": "ferry",
        "notes": "",
        "mapsQuery": "Star Ferry Pier Tsim Sha Tsui",
        "optional": false
      },
      {
        "time": "10:30",
        "title": "Brunch",
        "transit": "Walk from Central Star Ferry Pier to City Hall Maxim’s Palace.",
        "transitMode": "walk",
        "notes": "Old-school pushcarts and harbour views.",
        "mapsQuery": "City Hall Maxim’s Palace",
        "optional": false,
        "meal": {
          "area": "central",
          "presetId": "maxims"
        }
      },
      {
        "time": "12:30",
        "title": "Tai Kwun",
        "kind": "activity",
        "transit": "Ride the Mid-Levels Escalator up from Queen’s Road Central. It does the uphill for you.",
        "transitMode": "walk",
        "notes": "Restored historic compound with shops, cafés, lifts and seating.",
        "mapsQuery": "Tai Kwun",
        "optional": false
      },
      {
        "time": "14:30",
        "title": "Cafe break",
        "transit": "Walk to the mapped location in this area; check the route before setting off.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "cafe Tai Kwun",
        "optional": false,
        "meal": {
          "area": "central"
        }
      },
      {
        "time": "15:45",
        "title": "Boba",
        "transit": "Walk down to Wellington and Stanley Streets, about 5 minutes.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "Lam Heung Ling Lemon Tea 42-44 Stanley Street Central",
        "optional": false,
        "placeId": "lamheunglingcentral",
        "bobaOptions": [
          "heyteacentral",
          "theonecentral"
        ]
      },
      {
        "time": "16:30",
        "title": "Peak Tram up",
        "transit": "Walk downhill about 15 minutes to the lower terminus on Garden Road.",
        "transitMode": "walk",
        "notes": "Weekend lines can be long, so book tickets ahead.",
        "mapsQuery": "Peak Tram Garden Road",
        "optional": false,
        "forStop": "17:30"
      },
      {
        "time": "17:30",
        "title": "Sky Terrace 428",
        "kind": "activity",
        "transit": "Lift access, mostly flat.",
        "transitMode": "walk",
        "notes": "Sunset is around 6pm. Stay for the city lights.",
        "mapsQuery": "Sky Terrace 428",
        "optional": false
      },
      {
        "time": "19:00",
        "title": "To Wan Chai",
        "transit": "Peak Tram down, then walk to Admiralty MTR. Island line → Wan Chai, Exit A3. Allow time for the tram queue.",
        "transitMode": "mtr",
        "notes": "A taxi from the Peak takes about 20 minutes if you are tired.",
        "mapsQuery": "Hopewell Centre Wan Chai",
        "optional": false,
        "taxiBackup": "Tired after the Peak? Take a taxi to Hopewell Centre. Check current fares and traffic.",
        "forStop": "17:30",
        "ifSkipped": {
          "transit": "MTR Island line from Central to Wan Chai, Exit A3, then a short walk. A taxi takes about 10 minutes.",
          "transitMode": "mtr",
          "notes": "",
          "taxiBackup": "Take a taxi to Hopewell Centre. Check current fares and traffic."
        }
      },
      {
        "time": "19:30",
        "title": "The Grand Buffet",
        "transit": "62nd floor of Hopewell Centre, by lift.",
        "transitMode": "walk",
        "notes": "Revolving restaurant. Ask for a window table.",
        "mapsQuery": "The Grand Buffet Hopewell Centre",
        "optional": false
      }
    ],
    "bookings": [
      {
        "id": "gb",
        "label": "The Grand Buffet dinner, window table"
      },
      {
        "id": "peak",
        "label": "Peak Tram tickets",
        "forStop": "17:30"
      },
      {
        "id": "sky428",
        "label": "Sky Terrace 428 tickets",
        "forStop": "17:30",
        "onlyIfPlanned": true
      }
    ]
  },
  {
    "id": "jan-10",
    "date": "2027-01-10",
    "title": "Macau day trip",
    "whatToWear": "Comfy walking shoes and layers. The old town has some steps",
    "weatherNote": "January is usually cool and mild. Bring layers; check the local forecast before heading out.",
    "stops": [
      {
        "time": "08:30",
        "title": "Breakfast",
        "transit": "Walk from the hotel; most Tsim Sha Tsui picks are a few minutes away.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "breakfast Tsim Sha Tsui",
        "optional": false,
        "meal": {
          "area": "tst"
        }
      },
      {
        "time": "09:30",
        "title": "Ferry to Macau",
        "transit": "MTR Tsuen Wan line to Central, then Island line one stop to Sheung Wan, exit D to the Macau Ferry Terminal at Shun Tak Centre. The TurboJET ferry takes about 55 minutes.",
        "transitMode": "ferry",
        "notes": "Bring both passports for the border.",
        "mapsQuery": "Hong Kong Macau Ferry Terminal Shun Tak Centre",
        "optional": false
      },
      {
        "time": "11:00",
        "title": "Senado Square and the Ruins of St Paul's",
        "transit": "Taxi from the Outer Harbour Ferry Terminal, about 10 minutes.",
        "transitMode": "taxi",
        "notes": "Walk up from the square to the Ruins of St Paul's. The pastel houses of Travessa da Paixão are right beside it. Flat to the square, then some steps up to the ruins.",
        "mapsQuery": "Senado Square Macau",
        "optional": false,
        "kind": "activity"
      },
      {
        "time": "13:00",
        "title": "Lunch",
        "transit": "Walk from the old town.",
        "transitMode": "walk",
        "notes": "Try minchi, a Macanese minced meat and potato dish. Time Out suggests La Famiglia or Riquexó; check where they are on Maps.",
        "mapsQuery": "Macanese restaurant near Senado Square Macau",
        "optional": false
      },
      {
        "time": "14:30",
        "title": "Taipa Village",
        "transit": "Taxi across the bridge to Taipa, about 20 minutes.",
        "transitMode": "taxi",
        "notes": "Snack along Rua do Cunha. Tai Lei Loi Kei is known for its pork chop bun.",
        "mapsQuery": "Rua do Cunha Taipa Macau",
        "optional": false,
        "kind": "activity"
      },
      {
        "time": "16:00",
        "title": "Boba",
        "transit": "Short taxi to Galaxy Macau in Cotai, about 5 minutes.",
        "transitMode": "taxi",
        "notes": "",
        "mapsQuery": "HEYTEA Galaxy Macau",
        "optional": false,
        "placeId": "heyteagalaxy",
        "bobaOptions": [
          "heyteavenetian"
        ]
      },
      {
        "time": "16:30",
        "title": "Casinos in Cotai",
        "transit": "Galaxy Macau, The Venetian and The Londoner are close together in Cotai.",
        "transitMode": "walk",
        "notes": "Casinos only let in people 21 and over and can check ID, so keep your passports on you. Galaxy's free Diamond Show runs in the lobby every 30 minutes. The House of Dancing Water show is at City of Dreams nearby; check its show times.",
        "mapsQuery": "Galaxy Macau",
        "optional": false,
        "kind": "activity"
      },
      {
        "time": "19:00",
        "title": "Dinner in Cotai",
        "transit": "Eat inside the resorts.",
        "transitMode": "walk",
        "notes": "The resorts have restaurants at every price.",
        "mapsQuery": "restaurants Cotai Macau",
        "optional": false
      },
      {
        "time": "20:30",
        "title": "Ferry back to Hong Kong",
        "transit": "TurboJET from Taipa Ferry Terminal or the Outer Harbour to Sheung Wan, about 1 hour, then MTR to Tsim Sha Tsui.",
        "transitMode": "ferry",
        "notes": "Check the last sailing before you go.",
        "mapsQuery": "Taipa Ferry Terminal Macau",
        "optional": false
      }
    ],
    "bookings": [
      {
        "id": "turbojet",
        "label": "TurboJET ferry tickets to Macau and back (weekend sailings fill up)"
      },
      {
        "id": "passports",
        "label": "Bring both passports for Macau"
      }
    ]
  },
  {
    "id": "jan-11",
    "date": "2027-01-11",
    "title": "Hong Kong Disneyland",
    "whatToWear": "Your comfiest shoes and layers. Bring a small backpack",
    "weatherNote": "January is usually cool and mild. Bring layers; check the local forecast before heading out.",
    "stops": [
      {
        "time": "09:30",
        "title": "Train to Disneyland",
        "transit": "Tsuen Wan line to Lai King, Tung Chung line to Sunny Bay, then the Disneyland Resort line. About 45 minutes.",
        "transitMode": "mtr",
        "notes": "",
        "mapsQuery": "Disneyland Resort Station",
        "optional": false
      },
      {
        "time": "10:30",
        "title": "Disneyland",
        "transit": "Walk from Disneyland Resort station.",
        "transitMode": "walk",
        "notes": "Eat in the park whenever you're hungry. The app has wait times, menus and show times. The “Momentous” night show is at 8:30 pm at the castle.",
        "mapsQuery": "Hong Kong Disneyland",
        "optional": false
      },
      {
        "time": "21:00",
        "title": "Train back to the hotel",
        "transit": "Disneyland Resort line → Sunny Bay, Tung Chung line → Lai King, Tsuen Wan line → Tsim Sha Tsui.",
        "transitMode": "mtr",
        "notes": "",
        "mapsQuery": "The Salisbury YMCA of Hong Kong",
        "optional": false
      }
    ],
    "bookings": [
      {
        "id": "dis",
        "label": "Disneyland dated ticket plus park reservation"
      },
      {
        "id": "disapp",
        "label": "Download the Hong Kong Disneyland app"
      }
    ]
  },
  {
    "id": "jan-12",
    "date": "2027-01-12",
    "title": "Ocean Park",
    "whatToWear": "Sneakers and a jacket, since the cable car is breezy",
    "weatherNote": "January is usually cool and mild. Bring layers; check the local forecast before heading out.",
    "stops": [
      {
        "time": "09:15",
        "title": "Breakfast",
        "transit": "Walk from the hotel; most Tsim Sha Tsui picks are a few minutes away.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "breakfast Tsim Sha Tsui",
        "optional": false,
        "meal": {
          "area": "tst"
        }
      },
      {
        "time": "10:00",
        "title": "MTR to Ocean Park",
        "transit": "Tsuen Wan line to Admiralty, then the South Island line to Ocean Park station.",
        "transitMode": "mtr",
        "notes": "",
        "mapsQuery": "Ocean Park Hong Kong",
        "optional": false
      },
      {
        "time": "10:30",
        "title": "Ocean Park Waterfront",
        "kind": "activity",
        "transit": "The Waterfront zone, mostly flat.",
        "transitMode": "walk",
        "notes": "Pandas and the Grand Aquarium, mostly flat.",
        "mapsQuery": "Ocean Park Hong Kong",
        "optional": false
      },
      {
        "time": "12:30",
        "title": "Lunch in the park",
        "transit": "Eat inside the park, wherever is closest.",
        "transitMode": "walk",
        "notes": "Any of the park's restaurants works. The park app lists menus and opening times.",
        "mapsQuery": "Ocean Park Hong Kong",
        "optional": false
      },
      {
        "time": "14:00",
        "title": "The Summit",
        "kind": "activity",
        "transit": "Cable car or the Ocean Express train.",
        "transitMode": "walk",
        "notes": "Hilly, so skip it if Mom is tired.",
        "mapsQuery": "Ocean Park Hong Kong",
        "optional": true
      },
      {
        "time": "16:30",
        "title": "MTR back to Tsim Sha Tsui",
        "transit": "South Island line: Ocean Park → Admiralty, then Tsuen Wan line → Tsim Sha Tsui.",
        "transitMode": "mtr",
        "notes": "",
        "mapsQuery": "The Salisbury YMCA of Hong Kong",
        "optional": false
      },
      {
        "time": "17:30",
        "title": "Boba",
        "transit": "Walk to the shop from Tsim Sha Tsui MTR, about 5 minutes.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "The One Lemon Tea 45-47 Carnarvon Road Tsim Sha Tsui",
        "optional": false,
        "placeId": "theonetst",
        "bobaOptions": [
          "heyteak11",
          "thealleytst"
        ]
      },
      {
        "time": "19:30",
        "title": "Dinner",
        "transit": "Walk to the mapped location in this area; check the route before setting off.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "restaurants Tsim Sha Tsui",
        "optional": false,
        "meal": {
          "area": "tst"
        }
      }
    ],
    "bookings": [
      {
        "id": "op",
        "label": "Ocean Park tickets (open-dated)"
      }
    ]
  },
  {
    "id": "jan-13",
    "date": "2027-01-13",
    "title": "Photoshoot and Stanley Market",
    "whatToWear": "A button-up or zip-up top so you keep your hair and makeup, and comfy shoes for Stanley",
    "weatherNote": "January is usually cool and mild. Bring layers; check the local forecast before heading out.",
    "stops": [
      {
        "time": "08:45",
        "title": "Breakfast",
        "transit": "Walk from the hotel; most Tsim Sha Tsui picks are a few minutes away.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "breakfast Tsim Sha Tsui",
        "optional": false,
        "meal": {
          "area": "tst"
        }
      },
      {
        "time": "09:30",
        "title": "MTR to Sheung Wan",
        "transit": "Tsuen Wan line to Admiralty, Island line to Sheung Wan, exit E2.",
        "transitMode": "mtr",
        "notes": "",
        "mapsQuery": "20s.hk Kam On Building 176A Queen’s Road Central",
        "optional": false
      },
      {
        "time": "10:00",
        "title": "Qipao photoshoot at 20s.hk",
        "kind": "activity",
        "transit": "Walk to the mapped location in this area; check the route before setting off.",
        "transitMode": "walk",
        "notes": "About 3 hours with fitting, hair and makeup. Mom can rest at a café nearby or come along.",
        "mapsQuery": "20s.hk Kam On Building 176A Queen’s Road Central",
        "optional": false
      },
      {
        "time": "13:30",
        "title": "Lunch",
        "transit": "Walk to the mapped location in this area; check the route before setting off.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "restaurants Sheung Wan",
        "optional": false,
        "meal": {
          "area": "central"
        }
      },
      {
        "time": "14:45",
        "title": "Boba",
        "transit": "Walk toward Central, about 10 minutes.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "The One Lemon Tea 28 Pottinger Street Central",
        "optional": false,
        "placeId": "theonecentral",
        "bobaOptions": [
          "lamheunglingcentral",
          "heyteacentral"
        ]
      },
      {
        "time": "15:15",
        "title": "To Stanley",
        "transit": "Bus 6, 6X or 260 from Exchange Square in Central, about 45 minutes.",
        "transitMode": "bus",
        "notes": "Sit upstairs for the coastal views.",
        "mapsQuery": "Exchange Square Bus Terminus",
        "optional": false,
        "forStop": "16:00",
        "ifSkipped": {
          "title": "Back to the hotel",
          "transit": "MTR Tsuen Wan line from Central to Tsim Sha Tsui.",
          "transitMode": "mtr",
          "notes": "",
          "mapsQuery": "Tsim Sha Tsui Station"
        },
        "ifIdea": {
          "repulsebay": {
            "title": "To Repulse Bay",
            "transit": "Bus 6X or 260 from Exchange Square to Repulse Bay, about 30 minutes."
          }
        }
      },
      {
        "time": "16:00",
        "title": "Stanley Market",
        "transit": "Walk from the bus terminus.",
        "transitMode": "walk",
        "notes": "Flat, with cafés to rest in. Many stalls close around 6 pm, so shop first.",
        "mapsQuery": "Stanley Market",
        "optional": false,
        "kind": "activity"
      },
      {
        "time": "18:00",
        "title": "Bus 973 back to Tsim Sha Tsui",
        "transit": "Bus 973 runs straight from Stanley to Tsim Sha Tsui.",
        "transitMode": "bus",
        "notes": "",
        "mapsQuery": "Stanley Village Bus Terminus",
        "optional": false,
        "forStop": "16:00",
        "ifIdea": {
          "repulsebay": {
            "title": "Back to Tsim Sha Tsui",
            "transit": "Bus back to Central from the Repulse Bay stop, then MTR Tsuen Wan line to Tsim Sha Tsui. Check the route on Maps.",
            "mapsQuery": "Repulse Bay Beach Bus Stop"
          }
        }
      },
      {
        "time": "19:30",
        "title": "Dinner",
        "transit": "Walk from where bus 973 drops you in Tsim Sha Tsui, then to the selected restaurant.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "restaurants Tsim Sha Tsui",
        "optional": false,
        "meal": {
          "area": "tst"
        }
      }
    ],
    "bookings": [
      {
        "id": "shoot",
        "label": "Book the photoshoot"
      },
      {
        "id": "mk",
        "label": "Ask 20s.hk: is makeup included, and can it be natural?"
      }
    ]
  },
  {
    "id": "jan-14",
    "date": "2027-01-14",
    "title": "Lunch with family, then Lantau",
    "whatToWear": "A comfy outfit you can fly in, plus a jacket for Ngong Ping",
    "weatherNote": "January is usually cool and mild. Bring layers; check the local forecast before heading out.",
    "stops": [
      {
        "time": "09:30",
        "title": "Breakfast",
        "transit": "Walk to the mapped location in this area; check the route before setting off.",
        "transitMode": "walk",
        "notes": "Finish packing after, then check out and ask the front desk to hold your bags while you're at lunch.",
        "mapsQuery": "The Salisbury YMCA of Hong Kong",
        "optional": false
      },
      {
        "time": "12:00",
        "title": "Lunch with relatives",
        "transit": "Walk from the YMCA; it's in Tsim Sha Tsui too.",
        "transitMode": "walk",
        "notes": "In Tsim Sha Tsui. The time and the restaurant aren't set yet, so noon is a placeholder until your mom hears from the relatives.",
        "mapsQuery": "Tsim Sha Tsui",
        "optional": false
      },
      {
        "time": "14:15",
        "title": "Taxi to the airport hotel",
        "transit": "Pick up your bags at the YMCA, then a taxi straight to the Regala Skycity hotel, about 30 to 45 minutes.",
        "transitMode": "taxi",
        "notes": "Leave bags at the front desk before heading to the cable car. A red taxi from Tsim Sha Tsui is about HK$290, plus HK$6 for each bag in the trunk. The train route needs 3 changes, so the taxi is easier with bags.",
        "mapsQuery": "Regala Skycity Hotel",
        "optional": false
      },
      {
        "time": "15:15",
        "title": "Ngong Ping 360 cable car",
        "transit": "Bus S1 from the airport to Tung Chung (about 10 min). The cable car is next to the station.",
        "transitMode": "bus",
        "notes": "About 25 minutes each way, sitting down. The cable car runs 10 am to 6 pm, so this is a shorter visit: see the Big Buddha from below (268 steps to the top) and the village, then head down.",
        "mapsQuery": "Ngong Ping 360 Tung Chung Terminal",
        "optional": false
      },
      {
        "time": "17:00",
        "title": "Cable car down",
        "transit": "Cable car down to Tung Chung before it stops at 6 pm.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "Ngong Ping 360 Tung Chung Terminal",
        "optional": false
      },
      {
        "time": "17:30",
        "title": "Boba",
        "transit": "Citygate Outlets is next to the cable car station in Tung Chung.",
        "transitMode": "walk",
        "notes": "Then bus S1 to the airport and the hotel shuttle.",
        "mapsQuery": "Silk Citygate Outlets Tung Chung",
        "optional": false,
        "placeId": "silkcitygate"
      },
      {
        "time": "18:15",
        "title": "Hotel check-in",
        "transit": "Bus S1 from Tung Chung to the airport, then the hotel shuttle.",
        "transitMode": "bus",
        "notes": "Self-service washers and dryers at the hotel. Shower and do laundry before dinner.",
        "mapsQuery": "Regala Skycity Hotel",
        "optional": false
      },
      {
        "time": "19:30",
        "title": "Dinner",
        "transit": "Walk to the mapped location in this area; check the route before setting off.",
        "transitMode": "walk",
        "notes": "",
        "mapsQuery": "restaurants SkyCity Hong Kong Airport",
        "optional": false,
        "meal": {
          "area": "airport"
        }
      },
      {
        "time": "21:00",
        "title": "Shuttle to Terminal 1",
        "transit": "Take the hotel shuttle to Terminal 1 for the Jetstar flight. Confirm the timetable with reception.",
        "transitMode": "bus",
        "notes": "",
        "mapsQuery": "Hong Kong International Airport",
        "optional": false
      }
    ],
    "bookings": [
      {
        "id": "reg",
        "label": "Regala Skycity, night of Jan 14"
      },
      {
        "id": "np",
        "label": "Ngong Ping 360 tickets"
      },
      {
        "id": "ymca",
        "label": "Confirm YMCA check-out time"
      }
    ]
  },
  {
    "id": "jan-15",
    "date": "2027-01-15",
    "title": "Flight to Hokkaido",
    "whatToWear": "Flight layers; keep your warm coat in your carry-on.",
    "weatherNote": "",
    "stops": [
      {
        "time": "01:10",
        "title": "Jetstar GK28 to Tokyo Narita",
        "flight": true,
        "flightBooking": "jetstar",
        "transit": "Check in at Terminal 1, then follow the signs through security to your gate.",
        "transitMode": "walk",
        "notes": "Lands at Narita Terminal 3 at 6:20 am Japan time. Online check-in opens 48 hours before the flight.",
        "mapsQuery": "Hong Kong International Airport Terminal 1",
        "optional": false
      },
      {
        "time": "05:20",
        "title": "Land at Tokyo Narita",
        "flight": true,
        "localTime": "06:20",
        "localZone": "Japan time",
        "transit": "Stay in Terminal 3 for the connecting Jetstar flight.",
        "transitMode": "walk",
        "notes": "Layover of 2 hr 15 min. You enter Japan here, so expect immigration and customs first. Ask at check-in in Hong Kong whether your bags go through to Sapporo or need collecting at Narita.",
        "mapsQuery": "Narita International Airport Terminal 3",
        "optional": false
      },
      {
        "time": "07:35",
        "title": "Jetstar GK105 to Sapporo",
        "flight": true,
        "flightBooking": "jetstar",
        "localTime": "08:35",
        "localZone": "Japan time",
        "transit": "Domestic departures in Terminal 3. Board at the gate shown on your boarding pass.",
        "transitMode": "walk",
        "notes": "Lands at New Chitose at 10:15 am Japan time.",
        "mapsQuery": "Narita International Airport Terminal 3",
        "optional": false
      },
      {
        "time": "09:15",
        "title": "Land in Sapporo",
        "flight": true,
        "localTime": "10:15",
        "localZone": "Japan time",
        "transit": "Arrive at the New Chitose domestic terminal.",
        "transitMode": "walk",
        "notes": "End of the Hong Kong plan. Welcome to Hokkaido!",
        "mapsQuery": "New Chitose Airport",
        "optional": false
      }
    ],
    "bookings": [
      {
        "id": "checkin",
        "label": "Check in online for both Jetstar flights (opens 48 hours before)"
      }
    ]
  }
];
