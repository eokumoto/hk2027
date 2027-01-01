// Saved review notes for each restaurant, looked up by hand on the date below.
// Ratings are a snapshot from the named site; summaries are our own words, not copied reviews.
// Photos are Wikimedia Commons file names. The pop-up loads each one, with its author and licence, from Commons.

export const reviewsChecked = '2026-12-17';

export interface Review {
  rating?: number;      // out of 5, from `source`
  count?: number;       // number of reviews behind the rating
  source: string;       // site the rating and summary come from
  url: string;          // that site's page for the restaurant
  ratingBranch?: string; // set when the rating is for another branch
  summary: string;
  dishes: string[];
  price?: string;       // what a person typically pays, as a source reported it
  michelin?: '1 star' | 'Bib Gourmand' | 'Selected';
  menu?: string;        // the restaurant's own menu page
  photo?: { file: string; note?: string };
  warning?: string;     // closures, moves or anything to check before going
}

export const reviews: Record<string, Review> = {
  yumcha: {
    rating: 4.5, count: 6, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-yum-cha-31780775/', ratingBranch: 'Central (Nan Fung Place)',
    summary: 'Playful, photogenic dim sum like piggy buns and molten custard buns in a stylish room. Pricier and less traditional than old-school spots, and service can be thin.',
    dishes: ['Hot custard molten buns', 'BBQ pork piggy buns', 'XO sauce shrimp balls', 'Crab roe shrimp siu mai'],
    price: 'Reviewers paid about HK$100–200 each',
    warning: 'The Tsim Sha Tsui branch on Granville Road is listed as permanently closed on Mapstr, so check before going. The Central branch at Nan Fung Place, 173 Des Voeux Road Central, is still open.',
  },
  springmoon: {
    rating: 4.4, count: 63, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-spring-moon-11740836/',
    summary: 'A 1920s-style room with private-feeling tables and very attentive staff. The dim sum and claypot fried rice get the most praise. Strict smart-casual dress code.',
    dishes: ['Claypot fried rice with scallops and abalone', 'Lobster wontons', 'Har gow (shrimp dumplings)', 'Grouper rice noodle rolls'],
    michelin: '1 star', menu: 'https://www.peninsula.com/-/media/01-hong-kong-property/spring-moon---a-la-carte-menu--1-jan-26_v2.pdf',
    warning: 'Men need long trousers and closed-toe shoes. Book ahead.',
  },
  shangpalace: {
    rating: 4.8, count: 232, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-shang-palace-10355004/',
    summary: 'Elegant room, careful service and consistent, refined dim sum. A few diners found it pricey or not very memorable, and it fills up, so book.',
    dishes: ['Lobster soup dumplings', 'Honey barbecue pork', 'Crispy roasted eel with candied ginger', 'Shang Palace fried rice'],
    price: 'Reviewers paid about HK$290 each at lunch', michelin: '1 star', menu: 'https://www.shangri-la.com/hongkong/kowloonshangrila/dining/restaurants/shang-palace/',
  },
  tsuiwah: {
    source: 'Trip.com', url: 'https://www.trip.com/travel-guide/restaurant/hong-kong-38-restaurantdetail/tsui-wah-restaurant-11758649.html',
    summary: 'A busy chain cha chaan teng. People come for the condensed-milk crispy bun and milk tea and call it fair-priced comfort food. No rating was listed for this branch.',
    dishes: ['Crispy bun with condensed milk', 'Hong Kong milk tea', 'Hainanese chicken rice', 'Beef satay noodle soup'],
    photo: { file: 'File:Tsui Wah Restaurant, Des Voeux Road Central (Hong Kong).jpg', note: 'Central branch' },
  },
  ausdairy: {
    rating: 4.4, count: 903, source: 'Trip.com', url: 'https://ae.trip.com/restaurant/china/hong-kong/detail/australia-dairy-company-487135',
    summary: 'Famous for silky scrambled egg on thick toast and steamed milk pudding, served in minutes at low prices. Expect cramped seats, curt staff and cash only.',
    dishes: ['Scrambled eggs on thick toast', 'Steamed milk pudding', 'Hong Kong milk tea'],
    photo: { file: 'File:Australia Dairy Company Hong Kong.jpg' },
  },
  tasty: {
    rating: 4.2, count: 78, source: 'Trip.com', url: 'https://www.trip.com/moments/theme/poi-tasty-congee-and-noodle-wantun-shop-13588842-restaurants-993134/', ratingBranch: 'IFC, Central',
    summary: 'Bouncy shrimp wontons in a clear broth and smooth congee, in a comfortable room. Some find it pricey for a noodle shop, and there can be a short wait.',
    dishes: ['Shrimp wonton noodles', 'Fish congee', 'Pan-fried turnip cake', 'Fried wontons'],
    menu: 'https://tasty.com.hk/en/menu/',
    warning: 'Tasty’s own branch list no longer shows an Ocean Terminal shop. Its nearest Kowloon branch on that list is at Elements, by Kowloon Station.',
  },
  yeshanghai: {
    rating: 4.1, count: 8, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-ye-shanghai-33254765/',
    summary: 'Moody old-Shanghai decor and harbour views upstairs, with warm service. The crab dishes, drunken chicken and soup dumplings stand out. Some dishes were bland, and the upstairs may need a minimum spend.',
    dishes: ['Xiaolongbao (soup dumplings)', 'Baked stuffed crab shell', 'Drunken chicken', 'Sautéed river shrimp'],
    price: 'Reviewers paid about HK$500–600 each', michelin: '1 star', menu: 'https://www.elite-concepts.com/our-concepts/kowloon/ye-shanghai/',
  },
  dintaifung: {
    rating: 4.5, count: 49, source: 'Trip.com', url: 'https://us.trip.com/moments/poi-din-tai-fung-11749629/', ratingBranch: 'Causeway Bay',
    summary: 'Reliable, delicate soup dumplings in a bright, clean room, with good lunch sets. Some find the dumplings small, and the wait at peak times is long.',
    dishes: ['Xiaolongbao', 'Pork chop fried rice', 'Wontons in chili oil', 'Noodles with scallion sauce'],
    price: 'Reviewers paid about HK$120–200 each', michelin: 'Bib Gourmand', menu: 'https://dintaifung.com.hk/en/pf/111/',
  },
  haidilao: {
    rating: 4.0, count: 6, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-haidilao-hotpot-42049576/', ratingBranch: 'another Hong Kong branch',
    summary: 'Known for over-the-top friendly service, free snacks and late hours. Soup bases cost extra, and the food quality varies from visit to visit.',
    dishes: ['Split pot with four soup bases', 'Marbled beef platter', 'Hand-pulled noodles', 'Fried mantou with condensed milk'],
    price: 'Reviewers paid about HK$200–300 each', photo: { file: 'File:Haidilao Hot Pot in OP Mall 202005.jpg', note: 'Tsuen Wan branch' },
  },
  sushiro: {
    rating: 4.3, count: 4, source: 'Trip.com', url: 'https://us.trip.com/moments/poi-sushiro-120778483/', ratingBranch: 'Wong Tai Sin',
    summary: 'Fresh, generous salmon at good prices, ordered on a tablet. The catch is the queue, often one to two hours, and a 60-minute seating limit.',
    dishes: ['Soft shell crab roll', 'Crab chawanmushi', 'Tuna and toro sushi', 'Cheese-topped eel sushi'],
    photo: { file: 'File:Sushiro sushi plates.jpg', note: 'Not this branch' },
  },
  genki: {
    rating: 4.1, count: 16, source: 'Trip.com', url: 'https://us.trip.com/moments/poi-genki-sushi-26280177/', ratingBranch: 'Tung Chung',
    summary: 'Cheap, fresh plates sent to your seat on a little express train, which kids love. Crowded at mealtimes, and the basic salmon is ordinary.',
    dishes: ['Thick-cut salmon belly', 'Crab claw chawanmushi', 'Scallop gunkan', 'Spicy salmon hand roll'],
    menu: 'https://order.genkisushi.com.hk/en/dine-in-menu/core-menu-sep-2025',
    photo: { file: 'File:HK TKO 寶琳 Po Lam MCP 新都城中心 Metro City Plaza Two Central mall shop Genki Sushi Restaurant May 2022 Px3 08.jpg', note: 'Po Lam branch' },
    warning: 'Listings give two different Tsim Sha Tsui addresses, and neither was confirmed for this winter, so check Maps first.',
  },
  ichiran: {
    rating: 4.5, count: 179, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-ichiran-hong-kong-tsim-sha-tsui-25264672/',
    summary: 'Rich pork-bone broth you customise on a form, quick polite service and very late hours. Gripes are the queue, thin chashu and the price.',
    dishes: ['Tonkotsu ramen made your way', 'Soft-boiled egg'],
    menu: 'https://en.ichiran.com/ramen/', photo: { file: 'File:Ichiran Ramen at Causeway Bay (20181030141257).jpg', note: 'Causeway Bay branch' },
  },
  chaat: {
    rating: 4.7, count: 10, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-chaat-130488297/',
    summary: 'Bold, layered regional Indian cooking, generous seafood curries and a good-value tasting menu. The main complaint is how hard it is to get a table.',
    dishes: ['Black pepper chicken tikka', 'Kerala lobster curry', 'Butter chicken', 'Truffle and chili cheese naan'],
    michelin: '1 star', menu: 'https://www.rosewoodhotels.com/en/hong-kong/dining/chaat',
    warning: 'Closed on Mondays. Book well ahead.',
  },
  peninsula: {
    rating: 4.7, count: 110, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-the-lobby-10562972/',
    summary: 'The classic tiered tea in a grand gilded lobby with live music. It is expensive, the queue can be long, and some found the sweets too sugary.',
    dishes: ['Classic Afternoon Tea', 'Signature beef burger', 'Blackcurrant layer cake', 'Chocolate tart'],
    price: 'Classic Afternoon Tea was about HK$540 a person plus 10%, per reviewers',
    menu: 'https://www.peninsula.com/-/media/01-hong-kong-property/the-lobby-afternoon-tea-a-la-carte-menu-08012026.pdf',
    photo: { file: 'File:British Afternoon Tea at the Peninsula, Hong Kong.jpg' },
  },
  leigarden: {
    rating: 4.3, count: 46, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-lei-garden-56421888/', ratingBranch: 'IFC, Central',
    summary: 'Tender char siu, crisp roast pork belly and a wide dim sum spread that suits a group lunch. Reviewers raised no real complaints.',
    dishes: ['Barbecued pork (char siu)', 'Crispy roast pork belly', 'Turnip cake', 'Red date cake'],
    menu: 'https://leigarden.hk/signature-dishes/', photo: { file: 'File:HK North Point City Garden Shopping Centre Lei Garden.JPG', note: 'North Point branch' },
  },
  prince: {
    rating: 3.6, count: 56, source: 'Tripadvisor', url: 'https://www.tripadvisor.com/Restaurant_Review-g294217-d7694273-Reviews-Prince_Restaurant_Elements-Hong_Kong.html',
    summary: 'Roomy and handy for Kowloon Station, with good-value dim sum and crisp fried dishes. Some found the food average, service rushed and dinner pricey.',
    dishes: ['Salt-baked crispy chicken', 'Claypot dried grouper', 'Abalone', 'Iberico char siu'],
    menu: 'https://www.princerestaurant.com.hk/pages/hk/menu.aspx',
  },
  mangotree: {
    rating: 4.3, count: 8, source: 'Trip.com', url: 'https://hk.trip.com/moments/poi-city-19614309/',
    summary: 'A bright room with harbour views. Mild coconut curries and smoky grilled chicken get praise. Weekend queues, and some liked the afternoon tea less than before.',
    dishes: ['Yellow curry crab', 'Northern Thai grilled chicken', 'Tom yum goong', 'Mango sticky rice'],
  },
  obihiro: {
    rating: 4.1, count: 27, source: 'Tripadvisor', url: 'https://www.tripadvisor.com/Restaurant_Review-g294217-d11875822-Reviews-Obihiro_Hageten-Hong_Kong.html',
    summary: 'Fresh sashimi, helpful staff and good-value lunch sets. Lunch takes no bookings and it isn’t cheap.',
    dishes: ['Tempura', 'Sashimi platter', 'Hokkaido soup curry', 'Miso black cod'],
  },
  maxims: {
    rating: 4.6, count: 198, source: 'Trip.com', url: 'https://www.trip.com/moments/theme/poi-maxim-s-palace-13588830-restaurants-993134/',
    summary: 'A grand chandeliered hall with harbour views and dim sum still served from trolleys, with friendly staff. Weekend queues are long and the bill adds up fast.',
    dishes: ['Har gow', 'Crab roe siu mai', 'Ma lai go sponge cake', 'Baked BBQ pork buns'],
    price: 'About HK$250 a person, per Time Out',
  },
  lukyu: {
    rating: 4.6, count: 533, source: 'Trip.com', url: 'https://us.trip.com/moments/poi-luk-yu-tea-house-10560802/',
    summary: 'A 1930s tea house with antique wood and stained glass, plump shrimp dumplings and attentive waiters. Prices are high and some feel it runs on its name.',
    dishes: ['Shrimp dumplings', 'Crispy fried chicken', 'Almond and pork lung soup', 'Fried noodles with beef'],
    michelin: 'Selected',
  },
  linheung: {
    rating: 3.0, count: 3, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-lin-heung-lau-152749242/',
    summary: 'Old-school trolley dim sum, now in a brighter, roomier space, with big portions. Expect queues, shared tables, brusque service and some lukewarm dishes.',
    dishes: ['Lotus seed paste buns', 'Pork liver siu mai', 'Chicken steamed in lotus leaf', 'Ba wang duck'],
    photo: { file: 'File:Hong Kong 2026 - Lin Heung Lau 08.jpg', note: 'May show the old Wellington Street shop' },
    warning: 'Moved in spring 2026 from Wellington Street to the Tung Ning Building, 249–253 Des Voeux Road Central, Sheung Wan, next to Sheung Wan MTR Exit B.',
  },
  dimsumsq: {
    rating: 4.0, count: 14, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-dim-sum-square-11749722/',
    summary: 'Solid, fairly priced classics made to order in a clean, quick room. The crispy rice rolls stand out. Peak-hour queues, and some call it good rather than special.',
    dishes: ['Har gow', 'Siu mai', 'Crispy rice noodle rolls', 'BBQ pork buns'],
    price: 'One group paid about HK$66 each',
  },
  maks: {
    rating: 4.5, count: 76, source: 'Trip.com', url: 'https://sg.trip.com/moments/poi-mak-s-noodle-13588828/',
    summary: 'Springy thin noodles, plump shrimp wontons and a tasty broth. Bowls are small for the price, and it may be cash only.',
    dishes: ['Shrimp wonton noodles', 'Beef brisket noodles', 'Choy sum with oyster sauce'],
    price: 'Reviewers paid about HK$50 each',
  },
  kaukee: {
    source: 'Trip.com', url: 'https://sa.trip.com/travel-guide/hong%20kong-38-restaurant/Kau%20Kee%20Restaurant-10560441',
    summary: 'Over 1,000 Trip.com users recommend it for tender beef brisket and tendon in a rich broth, plus curry beef noodles. Long queues, rushed service, cash only, and it can sell out early.',
    dishes: ['Beef brisket noodles in broth', 'Curry beef brisket and tendon', 'Milk tea'],
    michelin: 'Bib Gourmand', photo: { file: 'File:Kau Kee Restaurant.JPG' },
  },
  yatlok: {
    rating: 4.0, count: 112, source: 'Trip.com', url: 'https://sg.trip.com/moments/poi-yat-lok-restaurant-11749171/',
    summary: 'Glossy, crisp-skinned goose with juicy meat, served fast. Long lunch queues, cramped shared tables, cash only, and the lo mein can be salty.',
    dishes: ['Roast goose with rice noodles', 'Char siu', 'Roast pork belly', 'Soy sauce chicken'],
    price: 'One group paid about HK$140 each', michelin: '1 star',
    photo: { file: 'File:HK 中環 Central 士丹利街 Stanley Street shop 一樂燒鵝 Yat Lok Restaurant June 2019 IX2 01.jpg' },
  },
  lanfong: {
    rating: 4.7, count: 325, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-lan-fong-yuen-56421392/',
    summary: 'Strong, silky milk tea, pork chop buns and French toast in a true old-school stall. Crowded, cash only, brisk staff, and some dishes come out dry.',
    dishes: ['Silk stocking milk tea', 'Pork chop bun', 'Hong Kong French toast', 'Tomato macaroni soup'],
    price: 'Reviewers paid about HK$50–100 each',
    photo: { file: 'File:HK 中環 Central 結志街 Gage Street shop Lan Fong Yuen Cafe Restaurant March 2021 SS2.jpg' },
    warning: 'Most posts say it is closed on Sundays.',
  },
  taicheong: {
    rating: 4.5, count: 120, source: 'Trip.com', url: 'https://my.trip.com/moments/poi-tai-cheong-bakery-10560860/',
    summary: 'Buttery, crumbly crust and a silky custard that isn’t too sweet, best warm. A few found the pastry soggy. Takeaway only, no seats.',
    dishes: ['Egg tart', 'Milk tart', 'Chicken pie', 'Egg rolls'],
    photo: { file: 'File:Tai Cheong Bakery (Hong Kong).jpg' },
  },
  socialplace: {
    rating: 4.4, count: 35, source: 'Trip.com', url: 'https://us.trip.com/moments/poi-social-place-19611479/',
    summary: 'Crispy roast pigeon, cute novelty dim sum and a stylish room that suits groups. Some orders got mixed up, and the claypot rice lacked its crispy crust.',
    dishes: ['Roast pigeon', 'Chicken soup in young coconut', 'Matsutake soup dumplings', 'Piggy caramel pudding'],
    menu: 'http://socialplace.hk/menu/',
  },
  joyhing: {
    rating: 4.6, count: 171, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-joy-hing-roasted-meat-11741531/',
    summary: 'Thick, juicy, lightly charred char siu and crackly roast pork at low prices. Cramped shared tables, lunch queues, rushed service and meats that sell out.',
    dishes: ['Char siu rice', 'Char siu and roast pork combo', 'Roast goose', 'Soy sauce chicken rice'],
    price: 'Reviewers paid about HK$50–100 each', photo: { file: 'File:Joy Hing Roasted Meat Restaurant.JPG' },
    warning: 'A post on Trip.com says it is closed on Sundays.',
  },
  kams: {
    rating: 4.8, count: 476, source: 'Trip.com', url: 'https://us.trip.com/moments/poi-kam-s-roast-goose-15055068/',
    summary: 'Goose with crackly, fragrant skin and tender meat, and good char siu too. Long queues, and some found it oily or the breast meat dry.',
    dishes: ['Roast goose (ask for the lower quarter)', 'Char siu', 'Roast suckling pig', 'Lo mein with goose fat'],
    michelin: '1 star', menu: 'https://www.krg.com.hk/!en/food/food.html',
  },
  seventhson: {
    rating: 5.0, count: 10, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-seventh-son-restaurant-31110194/',
    summary: 'Polished, classic Cantonese cooking with standout crispy chicken and roast suckling pig. It is pricey, and some dishes depend on what is available that day.',
    dishes: ['Crispy chicken', 'Roast suckling pig', 'Honey char siu', 'Fried egg custard'],
    michelin: '1 star', menu: 'https://seventhson.hk/delicacy.html',
  },

  timhowan: {
    rating: 4.8, count: 426, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-tim-ho-wan-the-dim-sum-specialists-13588817/',
    summary: 'Cheap, well-made dim sum, above all the crackly baked char siu buns, with quick turnover. Queues and tight seats, and a few call it overhyped.',
    dishes: ['Baked char siu buns', 'Har gow', 'Pan-fried turnip cake', 'Beef balls with tangerine peel'],
    price: 'Reviewers paid about HK$60–120 each', michelin: 'Bib Gourmand', menu: 'https://www.timhowan.com/our-menu',
    photo: { file: 'File:Tim Ho Wan, the Dim-Sum Specialists, Sham Shui Po shop (Hong Kong).jpg' },
  },
  onedimsum: {
    rating: 4.8, count: 46, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-one-dim-sum-17021435/',
    summary: 'Budget dim sum with springy shrimp, fast service and an English picture menu. Peak-time queues, a cramped room with shared tables, and items sell out late.',
    dishes: ['Har gow', 'Siu mai with crab roe', 'Baked char siu buns', 'Pan-fried turnip cake'],
    warning: 'Listings disagree on the address: 209A Tung Choi Street or Kenwood Mansion, 15 Playing Field Road. Both are in Prince Edward, so check Maps first.',
  },
  lausumkee: {
    rating: 4.2, count: 68, source: 'Trip.com', url: 'https://my.trip.com/moments/poi-lau-sum-kee-noodle-19611661/', ratingBranch: 'Kweilin Street',
    summary: 'Springy bamboo-pressed noodles, shrimp roe lo mein and plump wontons. Cash only, lunchtime queues and a cramped room.',
    dishes: ['Lo mein with shrimp roe', 'Shrimp wonton noodles', 'Beef brisket and tendon noodles'],
    michelin: 'Bib Gourmand',
  },
  hopyiktai: {
    rating: 4.3, count: 92, source: 'Trip.com', url: 'https://us.trip.com/moments/poi-hop-yik-tai-11740956/',
    summary: 'Silky rice noodle rolls with sweet, sesame and soy sauces, cheap and fast. Cash only, long queues and uneven service.',
    dishes: ['Rice noodle rolls with mixed sauces', 'Curry fish balls', 'Braised pork skin', 'Braised radish'],
    michelin: 'Selected',
  },
  kungwo: {
    rating: 4.2, count: 84, source: 'Trip.com', url: 'https://www.trip.com/moments/poi-kung-wo-beancurd-factory-17020052/',
    summary: 'Silky tofu pudding, rich soy milk and crisp fried tofu at low prices in a century-old shop. A few find the portions small.',
    dishes: ['Tofu pudding (dau fu fa)', 'Fresh soy milk', 'Fried tofu', 'Pan-fried fish and tofu cake'],
    price: 'Reviewers paid about HK$40 each', michelin: 'Bib Gourmand',
  },
  kamwah: {
    rating: 4.3, count: 438, source: 'Trip.com', url: 'https://us.trip.com/moments/poi-kam-wah-cafe-10354982/',
    summary: 'Famous for crisp pineapple buns with a slab of butter, egg tarts and milk tea in a nostalgic cafe. Queues, cramped seats, cash only, and some buns come out dense.',
    dishes: ['Pineapple bun with butter', 'Egg tart', 'Hong Kong milk tea', 'French toast'],
    photo: { file: 'File:旺角弼街 43-49 號 43-49 Bute Street 金華冰廳 Kam Wah Cafe 通菜街 Tung Choi Street, 2018.jpg' },
  },
  // Diamond Hill lunch picks, near Chi Lin Nunnery and Nan Lian Garden.
  xiamianguan: {
    rating: 4.4, count: 37, source: 'Tripadvisor', url: 'https://www.tripadvisor.com/Restaurant_Review-g294217-d15179917-Reviews-Xia_Mian_Guan-Hong_Kong.html',
    summary: 'Reviewers like the soup dumplings and the rich noodle bowls at fair prices. The main complaint is slow service when it gets busy.',
    dishes: ['Xiao long bao', 'Crab roe noodles', 'Drunken chicken', 'Spare rib dan dan noodles'],
  },
  heichinrou: {
    rating: 4.0, count: 3, source: 'Tripadvisor', url: 'https://www.tripadvisor.com/Restaurant_Review-g294217-d17432308-Reviews-Heichinrou-Hong_Kong.html',
    summary: 'A dependable sit-down dim sum lunch in the mall, with few reviews online. Dim sum runs from 9 am to 3:30 pm.',
    dishes: ['Crispy turnip cake', 'Rice noodle rolls', 'Siu mai'],
    warning: 'Only a handful of reviews. Book for Sunday lunch, when the mall is busy.',
  },
  putien: {
    rating: 4.5, count: 15, source: 'Trip.com', url: 'https://www.trip.com/moments/theme/poi-putien-20587577-food-993052/',
    summary: 'Light, clean-tasting Fujian dishes that reviewers call good value for a chain, with the noodles and oyster pancake picked out most.',
    dishes: ['Xinghua fried vermicelli', 'Oyster pancake', 'Stewed pear dessert'],
    warning: 'Check Sunday lunch hours before going.',
  },
  hoyuen: {
    rating: 4.3, count: 33, source: 'Tripadvisor', url: 'https://www.tripadvisor.com/Restaurant_Review-g294217-d11745462-Reviews-House_of_Ho_Yuen_Noodle_Cuisine-Hong_Kong.html',
    summary: 'A cheap, busy local noodle shop with quick service and set lunches. Plain room, about a 10-minute walk from the garden.',
    dishes: ['Set lunch with noodles'],
    price: 'Set lunches from about HK$46', menu: 'https://ho-yuen.com/restaurant-menu/',
  },
  lochiu: {
    rating: 3.5, count: 26, source: 'Tripadvisor', url: 'https://www.tripadvisor.com/Restaurant_Review-g294217-d12033036-Reviews-Lo_Chiu_Vietnamese_Restaurant_Plaza_Hollywood-Hong_Kong.html',
    summary: 'A fast, casual Vietnamese noodle lunch. Reviews are mixed, and tables come with a time limit at busy hours.',
    dishes: ['Beef rice noodle soup'],
  },
  // Dinner near the airport hotel on Jan 14.
  thejade: {
    source: 'Trip.com', url: 'https://www.trip.com/moments/theme/poi-asiaworld-expo-18687212-restaurant-993134/',
    summary: 'The hotel’s Chinese restaurant, with Shanghainese dishes and set dinners for two. Few rated reviews online.',
    dishes: ['Set dinner for two'],
    price: 'Set dinners for two from about HK$488',
    warning: 'Dinner is 5:30 to 10 pm. Book with the hotel.',
  },
  vivace: {
    rating: 4.7, count: 3, source: 'Tripadvisor', url: 'https://www.tripadvisor.co.nz/Restaurant_Review-g294217-d26589569-Reviews-Vivace_Grill_Bar-Hong_Kong.html',
    summary: 'A grill restaurant inside the hotel, with good notes from the few reviewers.',
    dishes: ['Grills'],
    warning: 'A September 2026 review said it was closed. Ask the hotel before planning on it.',
  },
  nuva: {
    rating: 4.0, count: 5, source: 'Tripadvisor', url: 'https://www.tripadvisor.co.uk/Restaurant_Review-g294217-d20110282-Reviews-Nuva-Hong_Kong.html',
    summary: 'Cantonese restaurant at AsiaWorld-Expo, a short walk from the hotel, with few reviews.',
    dishes: ['Cantonese dinner dishes'],
    warning: 'Tripadvisor lists it as temporarily closed, but a November 2026 notice gives opening hours. Call before going.',
  },
  crystaljade: {
    rating: 3.9, count: 483, source: 'Tripadvisor', url: 'https://www.tripadvisor.co.nz/Restaurant_Review-g294217-d1917369-Reviews-Crystal_Jade_La_Mian_Xiao_Long_Bao_AP-Hong_Kong.html',
    summary: 'A reliable chain for hand-pulled noodles and soup dumplings, open from early morning to midnight. Reviewers find it fine rather than special.',
    dishes: ['Xiao long bao', 'La mian with pork', 'Dan dan noodles'],
  },
  // Boba stops, one a day. Ratings are Google reviews as shown on Wanderlog.

  heyteacentral: {
    rating: 4.3, count: 84, source: 'Google reviews via Wanderlog', url: 'https://wanderlog.com/place/details/9520505/heytea-central',
    summary: 'Fruit teas and cheese-foam drinks with fresh fruit. Lines can form, but drinks come out quickly.',
    dishes: ['Grape Boom', 'Brown sugar boba milk tea'],
    warning: 'Cash or Octopus only. Open 11 am to 9:30 pm.',
  },

  silkmongkok: {
    rating: 4.5, count: 422, source: 'Google reviews via Wanderlog', url: 'https://wanderlog.com/place/details/6381168/silk-mong-kok',
    summary: 'Silky, strong milk tea that reviewers rate among the best in the city. Open until midnight.',
    dishes: ['Smooth King', 'Starburst (fruity)'],
  },
  thealleytst: {
    rating: 4.0, count: 638, source: 'Google reviews via Wanderlog', url: 'https://wanderlog.com/place/details/429080/the-alley',
    summary: 'Known for chewy brown sugar pearls in fresh milk. Pick a low sugar level, since the syrup is sweet.',
    dishes: ['Brown Sugar Deerioca fresh milk', 'Passion fruit green tea'],
  },
  koitheemongkok: {
    rating: 4.0, count: 206, source: 'Google reviews via Wanderlog', url: 'https://wanderlog.com/place/details/1081877/koi-th%C3%A9-dundas-store',
    summary: 'Small, soft golden bubbles in milk tea, made quickly. A good stop between Mong Kok snacks.',
    dishes: ['Golden bubble milk tea', 'Peach tea'],
    warning: 'Sites disagree on the exact address. Check the pin on Maps.',
  },
  silkcitygate: {
    rating: 4.5, count: 422, source: 'Google reviews via Wanderlog', url: 'https://wanderlog.com/place/details/6381168/silk-mong-kok', ratingBranch: 'Mong Kok',
    summary: 'The same milk tea as the Mong Kok shop, at the outlet mall by the cable car. Open 11 am to 10 pm.',
    dishes: ['Smooth King', 'Starburst (fruity)'],
  },
  // Fruit and lemon tea picks for the boba stops.
  heyteak11: {
    rating: 4.6, count: 1164, source: 'Google reviews via Wanderlog', url: 'https://wanderlog.com/list/geoCategory/707',
    summary: 'One of the best-rated tea shops in the city, with fruit teas made from fresh fruit. Expect a short queue in the afternoon.',
    dishes: ['Guava grape tea', 'Grape Boom', 'Mango sago'],
  },
  heyteamongkok: {
    rating: 4.6, count: 269, source: 'Google reviews via Wanderlog', url: 'https://wanderlog.com/place/details/11839847/heytea%E5%96%9C%E8%8C%B6%E6%97%BA%E8%A7%92%E8%B1%89%E6%B2%B9%E8%A1%97%E5%BA%97',
    summary: 'Reviewers praise the fresh fruit and cheese-foam teas, and say they taste the same as HEYTEA abroad for much less. Takeaway only.',
    dishes: ['Grape Boom with cheese foam', 'Mango Boom', 'Coconut Mango Boom'],
    warning: 'Takeaway only, no seats. Open 10:30 am to 11 pm.',
  },
  theonetst: {
    source: 'Time Out Hong Kong', url: 'https://www.timeout.com/hong-kong/restaurants/the-one-lemon-tea',
    summary: 'A hand-crushed lemon tea shop: lemons pounded into the tea for a sharp, fresh, not-too-sweet drink. Time Out lists it among the city’s best.',
    dishes: ['Duck shit lemon tea (a fragrant oolong)', 'Lemon milk tea with coconut milk'],
    warning: 'No online rating found for this branch.',
  },
  theonecentral: {
    source: 'Time Out Hong Kong', url: 'https://www.timeout.com/hong-kong/restaurants/the-one-lemon-tea', ratingBranch: 'Tsim Sha Tsui',
    summary: 'The same hand-crushed lemon teas as the Tsim Sha Tsui shop, on Pottinger Street in Central.',
    dishes: ['Duck shit lemon tea (a fragrant oolong)'],
    warning: 'No online rating found for this branch.',
  },
  lamheunglingcentral: {
    source: 'Time Out Hong Kong', url: 'https://www.timeout.com/hong-kong/restaurants/lam-heung-ling',
    summary: 'One of the shops that started the hand-crushed lemon tea craze, with strong, fresh lemon teas. Time Out lists it among the city’s best.',
    dishes: ['Thai lemon green tea', 'Handmade lemon tea, stronger brew'],
    warning: 'No online rating found for this branch.',
  },
  lamheunglingmongkok: {
    source: 'Time Out Hong Kong', url: 'https://www.timeout.com/hong-kong/restaurants/lam-heung-ling',
    summary: 'The Mong Kok branch of the hand-crushed lemon tea shop, on Dundas Street.',
    dishes: ['Thai lemon green tea'],
    warning: 'No online rating found for this branch.',
  },
  lmmmongkok: {
    source: 'Time Out Hong Kong', url: 'https://www.timeout.com/hong-kong/restaurants/lmm-hand-crashed-lemon-tea',
    summary: 'Hand-crushed lemon teas with unusual citrus, like wampi, a small fragrant fruit. Time Out lists it among the city’s best.',
    dishes: ['Wampi golden egg lemon tea', 'Signature perfume lemon tea', 'Jasmine lemon tea'],
    warning: 'No online rating found for this branch.',
  },
  // Macau boba.
  heyteagalaxy: {
    source: 'Galaxy Macau', url: 'https://www.galaxymacau.com/dining/restaurants/heytea/',
    summary: 'The HEYTEA chain’s Galaxy branch, with teas made from fresh fruit, real milk and tea leaves. Handy before the casinos.',
    dishes: ['Grape Boom', 'Seasonal fresh fruit teas'],
    warning: 'No online rating found for this branch.',
  },
  heyteavenetian: {
    source: 'The Venetian Macao', url: 'https://www.venetianmacao.com/restaurants/heytea.html',
    summary: 'HEYTEA’s Venetian branch, the brand known for cheese-foam teas and fresh fruit teas.',
    dishes: ['Grape Boom', 'Cheese-foam teas'],
    warning: 'No online rating found for this branch.',
  },
};
