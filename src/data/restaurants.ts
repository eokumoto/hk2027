export type AreaId = 'tst' | 'wk' | 'central' | 'wanchai' | 'dh' | 'ssp' | 'disney' | 'ocean' | 'airport';
export interface Restaurant {
  id: string; name: string; area: AreaId; cuisine: string; type: string;
  price: '$' | '$$' | '$$$' | '$$$$'; note: string; mapsQuery: string;
  kind?: 'boba'; // boba shops are set stops, not meal picks
}
export const areaNames: Record<AreaId, string> = {
  tst: 'Tsim Sha Tsui', wk: 'West Kowloon / Elements', central: 'Central & Sheung Wan',
  wanchai: 'Wan Chai', dh: 'Diamond Hill', ssp: 'Sham Shui Po / Mong Kok',
  disney: 'Disneyland', ocean: 'Ocean Park', airport: 'Airport / SkyCity',
};
export const nearbyAreas: Record<AreaId, AreaId[]> = {
  tst: ['tst', 'wk'], wk: ['wk', 'tst'], central: ['central', 'wanchai'],
  wanchai: ['wanchai', 'central'], dh: ['dh'], ssp: ['ssp', 'tst'],
  disney: ['disney'], ocean: ['ocean'], airport: ['airport'],
};
export const restaurantHoursNote = 'Check hours on Maps before you go.';
// Notes and price levels are editable planning suggestions, not live venue information.
export const restaurants: Restaurant[] = [
  {
    "id": "yumcha",
    "name": "Yum Cha",
    "area": "tst",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$$",
    "note": "Cute, photogenic buns",
    "mapsQuery": "Yum Cha Tsim Sha Tsui"
  },
  {
    "id": "springmoon",
    "name": "Spring Moon",
    "area": "tst",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$$$$",
    "note": "Splurge, inside The Peninsula",
    "mapsQuery": "Spring Moon The Peninsula Hong Kong"
  },
  {
    "id": "shangpalace",
    "name": "Shang Palace",
    "area": "tst",
    "cuisine": "Cantonese",
    "type": "Fine dining",
    "price": "$$$",
    "note": "Michelin star",
    "mapsQuery": "Shang Palace Kowloon Shangri-La"
  },
  {
    "id": "tsuiwah",
    "name": "Tsui Wah",
    "area": "tst",
    "cuisine": "Cantonese",
    "type": "Cafe-style (cha chaan teng)",
    "price": "$",
    "note": "French toast, milk tea",
    "mapsQuery": "Tsui Wah Restaurant Tsim Sha Tsui"
  },
  {
    "id": "ausdairy",
    "name": "Australia Dairy Company",
    "area": "tst",
    "cuisine": "Cantonese",
    "type": "Cafe-style (cha chaan teng)",
    "price": "$",
    "note": "Egg toast, cash only, in Jordan",
    "mapsQuery": "Australia Dairy Company Jordan"
  },
  {
    "id": "tasty",
    "name": "Tasty Congee & Noodle",
    "area": "tst",
    "cuisine": "Cantonese",
    "type": "Noodles & congee",
    "price": "$",
    "note": "Wonton noodles",
    "mapsQuery": "Tasty Congee and Noodle Wantun Shop Ocean Terminal"
  },
  {
    "id": "yeshanghai",
    "name": "Ye Shanghai",
    "area": "tst",
    "cuisine": "Other Chinese",
    "type": "Dumplings",
    "price": "$$",
    "note": "Michelin star, soup dumplings",
    "mapsQuery": "Ye Shanghai K11 Musea"
  },
  {
    "id": "dintaifung",
    "name": "Din Tai Fung",
    "area": "tst",
    "cuisine": "Other Chinese",
    "type": "Dumplings",
    "price": "$$",
    "note": "Taiwanese soup dumplings",
    "mapsQuery": "Din Tai Fung Tsim Sha Tsui"
  },
  {
    "id": "haidilao",
    "name": "Haidilao",
    "area": "tst",
    "cuisine": "Other Chinese",
    "type": "Hot pot",
    "price": "$$",
    "note": "Sichuan hot pot",
    "mapsQuery": "Haidilao Hot Pot Tsim Sha Tsui"
  },
  {
    "id": "sushiro",
    "name": "Sushiro",
    "area": "tst",
    "cuisine": "Japanese",
    "type": "Sushi",
    "price": "$",
    "note": "Conveyor-belt sushi",
    "mapsQuery": "Sushiro Tsim Sha Tsui"
  },
  {
    "id": "genki",
    "name": "Genki Sushi",
    "area": "tst",
    "cuisine": "Japanese",
    "type": "Sushi",
    "price": "$",
    "note": "Conveyor-belt sushi",
    "mapsQuery": "Genki Sushi Tsim Sha Tsui"
  },
  {
    "id": "ichiran",
    "name": "Ichiran",
    "area": "tst",
    "cuisine": "Japanese",
    "type": "Ramen",
    "price": "$$",
    "note": "Tonkotsu ramen",
    "mapsQuery": "Ichiran Tsim Sha Tsui"
  },
  {
    "id": "chaat",
    "name": "Chaat",
    "area": "tst",
    "cuisine": "Indian & SE Asian",
    "type": "Indian",
    "price": "$$$",
    "note": "Michelin star",
    "mapsQuery": "Chaat Rosewood Hong Kong"
  },
  {
    "id": "peninsula",
    "name": "The Lobby, The Peninsula",
    "area": "tst",
    "cuisine": "Cafes & sweets",
    "type": "Afternoon tea",
    "price": "$$$",
    "note": "Classic afternoon tea",
    "mapsQuery": "The Lobby The Peninsula Hong Kong"
  },
  {
    "id": "leigarden",
    "name": "Lei Garden",
    "area": "wk",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$$$",
    "note": "Elegant Cantonese",
    "mapsQuery": "Lei Garden Elements"
  },
  {
    "id": "prince",
    "name": "Prince Restaurant",
    "area": "wk",
    "cuisine": "Cantonese",
    "type": "Roast meats & claypot",
    "price": "$$",
    "note": "Dim sum and claypot dishes",
    "mapsQuery": "Prince Restaurant Elements"
  },
  {
    "id": "mangotree",
    "name": "Mango Tree",
    "area": "wk",
    "cuisine": "Indian & SE Asian",
    "type": "Thai",
    "price": "$$",
    "note": "Thai",
    "mapsQuery": "Mango Tree Elements"
  },
  {
    "id": "obihiro",
    "name": "Obihiro Hageten",
    "area": "wk",
    "cuisine": "Japanese",
    "type": "Rice bowls",
    "price": "$$",
    "note": "Hokkaido pork bowls",
    "mapsQuery": "Obihiro Hageten Elements"
  },
  {
    "id": "maxims",
    "name": "City Hall Maxim's Palace",
    "area": "central",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$$",
    "note": "Pushcarts, harbour view",
    "mapsQuery": "City Hall Maxim's Palace"
  },
  {
    "id": "lukyu",
    "name": "Luk Yu Tea House",
    "area": "central",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$$$",
    "note": "1930s tea house",
    "mapsQuery": "Luk Yu Tea House Central"
  },
  {
    "id": "linheung",
    "name": "Lin Heung Lau",
    "area": "central",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$",
    "note": "Old-school pushcarts, now in Sheung Wan",
    "mapsQuery": "Lin Heung Lau Tung Ning Building 249 Des Voeux Road Central Sheung Wan"
  },
  {
    "id": "dimsumsq",
    "name": "Dim Sum Square",
    "area": "central",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$",
    "note": "Made-to-order dim sum",
    "mapsQuery": "Dim Sum Square Sheung Wan"
  },
  {
    "id": "maks",
    "name": "Mak's Noodle",
    "area": "central",
    "cuisine": "Cantonese",
    "type": "Noodles & congee",
    "price": "$",
    "note": "Michelin Bib Gourmand wonton noodles",
    "mapsQuery": "Mak's Noodle Wellington Street"
  },
  {
    "id": "kaukee",
    "name": "Kau Kee",
    "area": "central",
    "cuisine": "Cantonese",
    "type": "Noodles & congee",
    "price": "$",
    "note": "Beef brisket noodles",
    "mapsQuery": "Kau Kee Gough Street"
  },
  {
    "id": "yatlok",
    "name": "Yat Lok",
    "area": "central",
    "cuisine": "Cantonese",
    "type": "Roast meats & claypot",
    "price": "$",
    "note": "Roast goose",
    "mapsQuery": "Yat Lok Stanley Street Central"
  },
  {
    "id": "lanfong",
    "name": "Lan Fong Yuen",
    "area": "central",
    "cuisine": "Cantonese",
    "type": "Cafe-style (cha chaan teng)",
    "price": "$",
    "note": "Milk tea, pork chop buns",
    "mapsQuery": "Lan Fong Yuen Gage Street"
  },
  {
    "id": "taicheong",
    "name": "Tai Cheong Bakery",
    "area": "central",
    "cuisine": "Cafes & sweets",
    "type": "Bakery",
    "price": "$",
    "note": "Egg tarts",
    "mapsQuery": "Tai Cheong Bakery Lyndhurst Terrace"
  },
  {
    "id": "socialplace",
    "name": "Social Place",
    "area": "central",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$$",
    "note": "Modern, photogenic dim sum",
    "mapsQuery": "Social Place Central"
  },
  {
    "id": "joyhing",
    "name": "Joy Hing Roasted Meat",
    "area": "wanchai",
    "cuisine": "Cantonese",
    "type": "Roast meats & claypot",
    "price": "$",
    "note": "Char siu",
    "mapsQuery": "Joy Hing Roasted Meat Hennessy Road"
  },
  {
    "id": "kams",
    "name": "Kam's Roast Goose",
    "area": "wanchai",
    "cuisine": "Cantonese",
    "type": "Roast meats & claypot",
    "price": "$$",
    "note": "Roast goose",
    "mapsQuery": "Kam's Roast Goose Wan Chai"
  },
  {
    "id": "seventhson",
    "name": "Seventh Son",
    "area": "wanchai",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$$$",
    "note": "Classic Cantonese",
    "mapsQuery": "Seventh Son Wan Chai"
  },
  {
    "id": "timhowan",
    "name": "Tim Ho Wan (original)",
    "area": "ssp",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$",
    "note": "Baked BBQ pork buns",
    "mapsQuery": "Tim Ho Wan Fuk Wing Street Sham Shui Po"
  },
  {
    "id": "onedimsum",
    "name": "One Dim Sum",
    "area": "ssp",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$",
    "note": "Prince Edward",
    "mapsQuery": "One Dim Sum Prince Edward"
  },
  {
    "id": "lausumkee",
    "name": "Lau Sum Kee",
    "area": "ssp",
    "cuisine": "Cantonese",
    "type": "Noodles & congee",
    "price": "$",
    "note": "Handmade wonton noodles",
    "mapsQuery": "Lau Sum Kee Noodle Fuk Wing Street"
  },
  {
    "id": "hopyiktai",
    "name": "Hop Yik Tai",
    "area": "ssp",
    "cuisine": "Cantonese",
    "type": "Street snacks",
    "price": "$",
    "note": "Rice noodle rolls",
    "mapsQuery": "Hop Yik Tai Sham Shui Po"
  },
  {
    "id": "kungwo",
    "name": "Kung Wo Beancurd Factory",
    "area": "ssp",
    "cuisine": "Cafes & sweets",
    "type": "Tofu dessert",
    "price": "$",
    "note": "Tofu pudding",
    "mapsQuery": "Kung Wo Beancurd Factory Sham Shui Po"
  },
  {
    "id": "kamwah",
    "name": "Kam Wah Cafe",
    "area": "ssp",
    "cuisine": "Cafes & sweets",
    "type": "Bakery",
    "price": "$",
    "note": "Pineapple buns",
    "mapsQuery": "Kam Wah Cafe Mong Kok"
  },
  {
    "id": "xiamianguan",
    "name": "Xia Mian Guan",
    "area": "dh",
    "cuisine": "Other Chinese",
    "type": "Shanghai noodles and dumplings",
    "price": "$$",
    "note": "Shanghai-style noodles and soup dumplings in Plaza Hollywood, right above Diamond Hill MTR.",
    "mapsQuery": "Xia Mian Guan Plaza Hollywood Diamond Hill"
  },
  {
    "id": "heichinrou",
    "name": "Heichinrou",
    "area": "dh",
    "cuisine": "Cantonese",
    "type": "Dim sum",
    "price": "$$",
    "note": "Long-running dim sum restaurant in Plaza Hollywood. Book for a Sunday lunch.",
    "mapsQuery": "Heichinrou Plaza Hollywood Diamond Hill"
  },
  {
    "id": "putien",
    "name": "PUTIEN",
    "area": "dh",
    "cuisine": "Other Chinese",
    "type": "Fujian home-style",
    "price": "$$",
    "note": "Fujian chain in Plaza Hollywood, known for Xinghua noodles and oyster pancakes.",
    "mapsQuery": "PUTIEN Plaza Hollywood Diamond Hill"
  },
  {
    "id": "hoyuen",
    "name": "House of Ho Yuen",
    "area": "dh",
    "cuisine": "Cantonese",
    "type": "Noodles",
    "price": "$",
    "note": "Cheap Cantonese noodle shop in Lions Rise Mall, about a 10-minute walk.",
    "mapsQuery": "House of Ho Yuen Noodle Cuisine Lions Rise Mall"
  },
  {
    "id": "lochiu",
    "name": "Lo Chiu Vietnamese",
    "area": "dh",
    "cuisine": "Indian & SE Asian",
    "type": "Vietnamese noodles",
    "price": "$$",
    "note": "Vietnamese rice noodle chain in Plaza Hollywood. Tables have a time limit.",
    "mapsQuery": "Lo Chiu Vietnamese Restaurant Plaza Hollywood"
  },
  {
    "id": "thejade",
    "name": "The Jade",
    "area": "airport",
    "cuisine": "Other Chinese",
    "type": "Shanghainese",
    "price": "$$$",
    "note": "Chinese restaurant on the 12th floor of the Regala Skycity hotel. Book ahead.",
    "mapsQuery": "The Jade Regala Skycity Hotel"
  },
  {
    "id": "vivace",
    "name": "Vivace Grill & Bar",
    "area": "airport",
    "cuisine": "Western",
    "type": "Grill",
    "price": "$$$",
    "note": "Grill and bar on the hotel’s 3rd floor. Call first to check it’s open.",
    "mapsQuery": "Vivace Grill Bar Regala Skycity Hotel"
  },
  {
    "id": "nuva",
    "name": "NUVA",
    "area": "airport",
    "cuisine": "Cantonese",
    "type": "Cantonese",
    "price": "$$$",
    "note": "Chinese restaurant at AsiaWorld-Expo, next to the hotel. Call first to check it’s open.",
    "mapsQuery": "NUVA AsiaWorld-Expo"
  },
  {
    "id": "crystaljade",
    "name": "Crystal Jade La Mian Xiao Long Bao",
    "area": "airport",
    "cuisine": "Other Chinese",
    "type": "Noodles and dumplings",
    "price": "$$",
    "note": "In Terminal 1 Arrivals and open late, one stop away on the hotel shuttle.",
    "mapsQuery": "Crystal Jade La Mian Xiao Long Bao Hong Kong International Airport Terminal 1"
  },
  {
    "id": "chunshuitangwk",
    "name": "Chun Shui Tang",
    "area": "wk",
    "cuisine": "Boba",
    "type": "Bubble tea",
    "price": "$",
    "note": "Taiwan tea house that says it invented pearl milk tea, in West Kowloon Station.",
    "mapsQuery": "Chun Shui Tang West Kowloon Station",
    "kind": "boba"
  },
  {
    "id": "heyteacentral",
    "name": "HEYTEA Central",
    "area": "central",
    "cuisine": "Boba",
    "type": "Bubble tea",
    "price": "$",
    "note": "Popular Chinese tea chain on Wellington Street.",
    "mapsQuery": "HEYTEA 18 Wellington Street Central",
    "kind": "boba"
  },
  {
    "id": "tenrenhollywood",
    "name": "TenRen’s Tea",
    "area": "dh",
    "cuisine": "Boba",
    "type": "Bubble tea",
    "price": "$",
    "note": "Long-running Taiwan tea brand, on the ground floor of Plaza Hollywood.",
    "mapsQuery": "TenRen's Tea Plaza Hollywood Diamond Hill",
    "kind": "boba"
  },
  {
    "id": "silkmongkok",
    "name": "Silk.",
    "area": "ssp",
    "cuisine": "Boba",
    "type": "Bubble tea",
    "price": "$",
    "note": "Local milk tea shop in Mong Kok, open until midnight.",
    "mapsQuery": "Silk Sai Yeung Choi Street South Mong Kok",
    "kind": "boba"
  },
  {
    "id": "thealleytst",
    "name": "The Alley",
    "area": "tst",
    "cuisine": "Boba",
    "type": "Bubble tea",
    "price": "$",
    "note": "Taiwan chain known for brown sugar “deerioca” pearls, on Nathan Road.",
    "mapsQuery": "The Alley Alpha House Nathan Road Tsim Sha Tsui",
    "kind": "boba"
  },
  {
    "id": "koitheemongkok",
    "name": "KOI Thé",
    "area": "ssp",
    "cuisine": "Boba",
    "type": "Bubble tea",
    "price": "$",
    "note": "Taiwan chain known for golden bubbles, on Dundas Street.",
    "mapsQuery": "KOI Thé Dundas Street Mong Kok",
    "kind": "boba"
  },
  {
    "id": "silkcitygate",
    "name": "Silk. Citygate",
    "area": "airport",
    "cuisine": "Boba",
    "type": "Bubble tea",
    "price": "$",
    "note": "The Mong Kok shop’s branch in Citygate Outlets, next to the cable car.",
    "mapsQuery": "Silk Citygate Outlets Tung Chung",
    "kind": "boba"
  }
];
