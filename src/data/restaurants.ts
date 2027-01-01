export type AreaId = 'tst' | 'wk' | 'central' | 'wanchai' | 'dh' | 'ssp' | 'disney' | 'ocean' | 'airport' | 'macau';
export interface Restaurant {
  id: string; name: string; area: AreaId; cuisine: string; type: string;
  price: '$' | '$$' | '$$$' | '$$$$'; note: string; mapsQuery: string;
  kind?: 'boba'; // boba shops: picked at boba stops, never at meals
  order?: string; // boba: what to get
}
export const areaNames: Record<AreaId, string> = {
  tst: 'Tsim Sha Tsui', wk: 'West Kowloon / Elements', central: 'Central & Sheung Wan',
  wanchai: 'Wan Chai', dh: 'Diamond Hill', ssp: 'Sham Shui Po / Mong Kok',
  disney: 'Disneyland', ocean: 'Ocean Park', airport: 'Airport / SkyCity', macau: 'Macau',
};
export const nearbyAreas: Record<AreaId, AreaId[]> = {
  tst: ['tst', 'wk'], wk: ['wk', 'tst'], central: ['central', 'wanchai'],
  wanchai: ['wanchai', 'central'], dh: ['dh'], ssp: ['ssp', 'tst'],
  disney: ['disney'], ocean: ['ocean'], airport: ['airport'], macau: ['macau'],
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
    "id": "heyteacentral",
    "name": "HEYTEA Central",
    "area": "central",
    "cuisine": "Boba",
    "type": "Fruit tea",
    "price": "$",
    "note": "Popular Chinese tea chain on Wellington Street, known for fresh fruit teas. Cash or Octopus only.",
    "mapsQuery": "HEYTEA 18 Wellington Street Central",
    "kind": "boba",
    "order": "Grape Boom"
  },
  {
    "id": "silkmongkok",
    "name": "Silk.",
    "area": "ssp",
    "cuisine": "Boba",
    "type": "Milk tea and fruit tea",
    "price": "$",
    "note": "Local milk tea shop in Mong Kok, open until midnight.",
    "mapsQuery": "Silk Sai Yeung Choi Street South Mong Kok",
    "kind": "boba",
    "order": "Starburst, their fruity tea, or Smooth King at 50% sugar"
  },
  {
    "id": "thealleytst",
    "name": "The Alley",
    "area": "tst",
    "cuisine": "Boba",
    "type": "Milk tea and fruit tea",
    "price": "$",
    "note": "Taiwan chain known for brown sugar “deerioca” pearls, on Nathan Road.",
    "mapsQuery": "The Alley Alpha House Nathan Road Tsim Sha Tsui",
    "kind": "boba",
    "order": "Passion fruit green tea, or Brown Sugar Deerioca with 30% sugar"
  },
  {
    "id": "koitheemongkok",
    "name": "KOI Thé",
    "area": "ssp",
    "cuisine": "Boba",
    "type": "Milk tea",
    "price": "$",
    "note": "Taiwan chain known for golden bubbles, on Dundas Street.",
    "mapsQuery": "KOI Thé Dundas Street Mong Kok",
    "kind": "boba",
    "order": "Golden bubble milk tea, 1/4 sugar"
  },
  {
    "id": "silkcitygate",
    "name": "Silk. Citygate",
    "area": "airport",
    "cuisine": "Boba",
    "type": "Milk tea and fruit tea",
    "price": "$",
    "note": "The Mong Kok shop’s branch in Citygate Outlets, next to the cable car.",
    "mapsQuery": "Silk Citygate Outlets Tung Chung",
    "kind": "boba",
    "order": "Starburst, their fruity tea, or Smooth King for milk tea"
  },
  {
    "id": "heyteak11",
    "name": "HEYTEA K11 Art Mall",
    "area": "tst",
    "cuisine": "Boba",
    "type": "Fruit tea",
    "price": "$",
    "note": "Chinese tea chain known for fresh fruit teas, on the ground floor of K11 Art Mall near the waterfront.",
    "mapsQuery": "HEYTEA K11 Art Mall 18 Hanoi Road Tsim Sha Tsui",
    "kind": "boba",
    "order": "Guava grape tea, or Grape Boom"
  },
  {
    "id": "theonetst",
    "name": "The One Lemon Tea",
    "area": "tst",
    "cuisine": "Boba",
    "type": "Lemon tea",
    "price": "$",
    "note": "Hand-crushed lemon tea shop on Carnarvon Road. Open noon to 11 pm.",
    "mapsQuery": "The One Lemon Tea 45-47 Carnarvon Road Tsim Sha Tsui",
    "kind": "boba",
    "order": "Duck shit lemon tea, the best seller. The name is a fragrant oolong, nothing to do with ducks"
  },
  {
    "id": "theonecentral",
    "name": "The One Lemon Tea Central",
    "area": "central",
    "cuisine": "Boba",
    "type": "Lemon tea",
    "price": "$",
    "note": "The Tsim Sha Tsui lemon tea shop’s branch on Pottinger Street.",
    "mapsQuery": "The One Lemon Tea 28 Pottinger Street Central",
    "kind": "boba",
    "order": "Duck shit lemon tea, the best seller. The name is a fragrant oolong, nothing to do with ducks"
  },
  {
    "id": "lamheunglingcentral",
    "name": "Lam Heung Ling",
    "area": "central",
    "cuisine": "Boba",
    "type": "Lemon tea",
    "price": "$",
    "note": "Hand-crushed lemon tea shop on Stanley Street, a few minutes from Central MTR.",
    "mapsQuery": "Lam Heung Ling Lemon Tea 42-44 Stanley Street Central",
    "kind": "boba",
    "order": "Thai lemon green tea"
  },
  {
    "id": "lamheunglingmongkok",
    "name": "Lam Heung Ling Mong Kok",
    "area": "ssp",
    "cuisine": "Boba",
    "type": "Lemon tea",
    "price": "$",
    "note": "Hand-crushed lemon tea shop on Dundas Street.",
    "mapsQuery": "Lam Heung Ling Lemon Tea 55 Dundas Street Mong Kok",
    "kind": "boba",
    "order": "Thai lemon green tea"
  },
  {
    "id": "lmmmongkok",
    "name": "LMM Hand Crashed Lemon Tea",
    "area": "ssp",
    "cuisine": "Boba",
    "type": "Lemon tea",
    "price": "$",
    "note": "Lemon tea shop on Dundas Street with unusual citrus mixes. Open noon to 11 pm.",
    "mapsQuery": "LMM Hand Crashed Lemon Tea 44-46 Dundas Street Mong Kok",
    "kind": "boba",
    "order": "Wampi golden egg lemon tea, or the signature perfume lemon tea"
  },
  {
    "id": "heyteamongkok",
    "name": "HEYTEA Mong Kok",
    "area": "ssp",
    "cuisine": "Boba",
    "type": "Fruit tea",
    "price": "$",
    "note": "Takeaway HEYTEA on Soy Street, open until 11 pm.",
    "mapsQuery": "HEYTEA 28-34 Soy Street Mong Kok",
    "kind": "boba",
    "order": "Grape Boom or Coconut Mango Boom"
  },
  {
    "id": "heyteagalaxy",
    "name": "HEYTEA Galaxy Macau",
    "area": "macau",
    "cuisine": "Boba",
    "type": "Fruit tea",
    "price": "$",
    "note": "In the Promenade East food court at Galaxy Macau, where the free Diamond Show is. Open 11 am to 10 pm.",
    "mapsQuery": "HEYTEA Galaxy Macau Promenade East",
    "kind": "boba",
    "order": "Grape Boom, or whatever fresh fruit tea is in season"
  },
  {
    "id": "heyteavenetian",
    "name": "HEYTEA The Venetian",
    "area": "macau",
    "cuisine": "Boba",
    "type": "Fruit tea",
    "price": "$",
    "note": "Level 3 of The Venetian Macao, shop 809. Open 10 am to 10 pm.",
    "mapsQuery": "HEYTEA The Venetian Macao Shop 809",
    "kind": "boba",
    "order": "Grape Boom, or whatever fresh fruit tea is in season"
  }
];
