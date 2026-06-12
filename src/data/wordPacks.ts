// src/data/wordPacks.ts

import { WordCategory } from '../types';

export const WORD_PACKS: WordCategory[] = [

  // ═══════════════════════════════════════════════════
  // NEPALI CATEGORIES
  // ═══════════════════════════════════════════════════

  {
    id: 'nepali_people',
    name: 'Famous Nepali People',
    emoji: '👤',
    language: 'nepali',
    words: [
      { word: 'Balen Shah',           hint: 'rapper turned Mayor of Kathmandu' },
      { word: 'Sandeep Lamichhane',   hint: 'spins the ball like a top' },
      { word: 'Paras Khadka',         hint: 'Nepal cricket captain, holds the bat' },
      { word: 'Madan Krishna Shrestha', hint: 'the king of Nepali comedy' },
      { word: 'Rajesh Hamal',         hint: 'action hero of Nepali cinema' },
      { word: 'Hari Bansha Acharya',  hint: 'comedy duo partner' },
      { word: 'Ani Choying Drolma',   hint: 'Buddhist nun who sings' },
      { word: 'Prashant Tamang',      hint: 'won Indian Idol with Nepali votes' },
      { word: 'Manisha Koirala',      hint: 'Nepali actress in Bollywood' },
      { word: 'Narayan Gopal',        hint: 'the voice of Nepal, Swor Samrat' },
      { word: 'Pasang Lhamu Sherpa',  hint: 'first Nepali woman on Everest' },
      { word: 'Tenzing Norgay',       hint: 'stood on Everest first in 1953' },
      { word: 'Sugam Pokhrel',        hint: 'modern Nepali pop singer' },
      { word: 'Buddha Basnet',        hint: 'melodic Nepali singer' },
      { word: 'Niruta Singh',         hint: 'popular Nepali actress' },
    ],
  },

  {
    id: 'nepali_food',
    name: 'Nepali Food',
    emoji: '🍛',
    language: 'nepali',
    words: [
      { word: 'Momo',       hint: 'steamed and wrapped in dough' },
      { word: 'Dal Bhat',   hint: 'the everyday complete meal' },
      { word: 'Sel Roti',   hint: 'ring-shaped crispy rice bread' },
      { word: 'Yomari',     hint: 'white rice flour filled with molasses' },
      { word: 'Gundruk',    hint: 'fermented dried leafy greens' },
      { word: 'Dhido',      hint: 'thick squishy flour dish, alternative to rice' },
      { word: 'Bara',       hint: 'lentil pancake from the Newari kitchen' },
      { word: 'Sukuti',     hint: 'sun-dried and spiced meat' },
      { word: 'Chatamari',  hint: 'thin rice crepe, called Nepali pizza' },
      { word: 'Kwati',      hint: 'nine-bean sprouted soup' },
      { word: 'Thukpa',     hint: 'hearty noodle soup from the mountains' },
      { word: 'Samay Baji', hint: 'ceremonial Newari platter of many items' },
      { word: 'Aloo Tama',  hint: 'potato and bamboo shoot curry' },
      { word: 'Juju Dhau',  hint: 'Bhaktapur curd, the king of yogurt' },
      { word: 'Sikarni',    hint: 'thick sweetened yogurt with nuts' },
    ],
  },

  {
    id: 'nepali_places',
    name: 'Nepali Places',
    emoji: '📍',
    language: 'nepali',
    words: [
      { word: 'Kathmandu',       hint: 'the capital valley city' },
      { word: 'Pokhara',         hint: 'city of lakes and paragliding' },
      { word: 'Chitwan',         hint: 'home of rhinos and tigers' },
      { word: 'Lumbini',         hint: 'birthplace of Lord Buddha' },
      { word: 'Janakpur',        hint: 'city of Sita and Ramayan' },
      { word: 'Dharan',          hint: 'eastern hill city near Sunsari' },
      { word: 'Ilam',            hint: 'green tea garden hill station' },
      { word: 'Mustang',         hint: 'the forbidden Himalayan kingdom' },
      { word: 'Rara Lake',       hint: 'remote turquoise jewel in Karnali' },
      { word: 'Pashupatinath',   hint: 'the most sacred Hindu temple in Nepal' },
      { word: 'Boudhanath',      hint: 'giant white stupa with Buddha eyes' },
      { word: 'Swayambhunath',   hint: 'the Monkey Temple on the hill' },
      { word: 'Namche Bazaar',   hint: 'the gateway market to Everest base camp' },
      { word: 'Phewa Lake',      hint: 'Pokhara lake that reflects the mountains' },
      { word: 'Tilicho Lake',    hint: 'one of the highest lakes in the world' },
    ],
  },

  {
    id: 'nepali_brands',
    name: 'Nepali Brands & Products',
    emoji: '🏷️',
    language: 'nepali',
    words: [
      { word: 'Wai Wai',         hint: 'red packet noodles, eaten raw or cooked' },
      { word: 'Goldstar',        hint: 'shoes made in Nepal' },
      { word: 'Current Noodles', hint: 'spicy blue packet instant noodles' },
      { word: 'Shikhar Shoes',   hint: 'local trekking footwear brand' },
      { word: 'Khukuri Rum',     hint: 'the curved blade is on the bottle label' },
      { word: 'Frooti',          hint: 'sweet mango drink in a yellow pack' },
      { word: 'Real Juice',      hint: 'fruit juice sold in a small carton' },
      { word: 'Himalayan Java',  hint: 'popular local coffee shop chain' },
      { word: 'CG Smart',        hint: 'Chaudhary Group smartphone brand' },
      { word: 'Tuborg',          hint: 'green can beer popular in Nepal' },
      { word: 'Star Beer',       hint: 'classic Nepali lager in green bottle' },
      { word: 'Dairy Development', hint: 'milk sold in a blue plastic packet' },
    ],
  },

  {
    id: 'only_nepalis',
    name: 'Only Nepalis Will Understand',
    emoji: '😄',
    language: 'nepali',
    words: [
      { word: 'Chiya',           hint: 'milk tea with sugar, Nepal runs on this' },
      { word: 'Bhatti',          hint: 'a roadside local bar and grill place' },
      { word: 'Khaja Ghar',      hint: 'the snack house with beaten rice and eggs' },
      { word: 'Local Bus',       hint: 'always overcrowded and always late' },
      { word: 'Loadshedding',    hint: 'scheduled power cut that ruined homework' },
      { word: 'Tuition',         hint: 'extra private class after school' },
      { word: 'Pathao',          hint: 'two-wheel bike taxi app' },
      { word: 'InDrive',         hint: 'app where you bargain the fare yourself' },
      { word: 'Tole',            hint: 'your neighbourhood lane or locality' },
      { word: 'Chautari',        hint: 'stone resting platform under a big tree' },
      { word: 'Khukuri',         hint: 'iconic curved Nepali knife or blade' },
      { word: 'Jagga',           hint: 'a piece of land or plot someone owns' },
      { word: 'Gharbeti',        hint: 'the landlord who knocks every 1st' },
      { word: 'Bajeko Sekuwa',   hint: 'famous Nepali BBQ meat chain' },
      { word: 'Dashain',         hint: 'the biggest festival, tika and tihar time' },
      { word: 'Tihar',           hint: 'festival of lights, dogs, and sisters' },
      { word: 'Dhaka Topi',      hint: 'the woven Nepali national cap' },
      { word: 'Kurta Suruwal',   hint: 'the traditional stitched outfit for men' },
      { word: 'Sasto Ramro',     hint: 'shopping website meaning cheap and good' },
      { word: 'Hatti',           hint: 'slang for an Elephant, means huge' },
    ],
  },

  {
    id: 'nepali_mountains',
    name: 'Nepali Mountains',
    emoji: '🏔️',
    language: 'nepali',
    words: [
      { word: 'Mount Everest',    hint: 'the tallest point on Earth' },
      { word: 'Annapurna',        hint: 'the goddess of the harvest' },
      { word: 'Manaslu',          hint: 'mountain of the spirit' },
      { word: 'Dhaulagiri',       hint: 'means the white and dazzling mountain' },
      { word: 'Kangchenjunga',    hint: 'five snow treasures, on the east border' },
      { word: 'Machhapuchhre',    hint: 'shaped like a fish tail, sacred summit' },
      { word: 'Ama Dablam',       hint: 'looks like a mother holding a locket' },
      { word: 'Lhotse',           hint: 'stands right next to Everest' },
      { word: 'Makalu',           hint: 'the fifth tallest, shaped like a pyramid' },
    ],
  },

  {
    id: 'nepali_festivals',
    name: 'Nepali Festivals & Culture',
    emoji: '🎉',
    language: 'nepali',
    words: [
      { word: 'Dashain',          hint: 'ten days, tika on the forehead' },
      { word: 'Tihar',            hint: 'five days of light and celebration' },
      { word: 'Teej',             hint: 'women wear red, fast for husband' },
      { word: 'Indra Jatra',      hint: 'Kathmandu festival with the Kumari' },
      { word: 'Bisket Jatra',     hint: 'Bhaktapur New Year, chariot pulled' },
      { word: 'Holi',             hint: 'throw colours on everyone you see' },
      { word: 'Buddha Jayanti',   hint: 'celebrates the birthday of Buddha' },
      { word: 'Maghe Sankranti',  hint: 'winter solstice, eat ghee and yams' },
      { word: 'Rato Machhendranath', hint: 'Patan chariot festival for rain' },
    ],
  },

  // ═══════════════════════════════════════════════════
  // ENGLISH / COMMON CATEGORIES
  // ═══════════════════════════════════════════════════

  {
    id: 'animals',
    name: 'Animals',
    emoji: '🦁',
    language: 'english',
    words: [
      { word: 'Dog',       hint: 'loyal, barks, loves its owner' },
      { word: 'Cat',       hint: 'purrs, knocks things off tables' },
      { word: 'Tiger',     hint: 'orange with black stripes, jungle predator' },
      { word: 'Elephant',  hint: 'never forgets, biggest land animal' },
      { word: 'Penguin',   hint: 'wears a tuxedo and cannot fly' },
      { word: 'Giraffe',   hint: 'has the longest neck of any animal' },
      { word: 'Dolphin',   hint: 'intelligent, ocean mammal, clicks and whistles' },
      { word: 'Eagle',     hint: 'soars high, sharp vision, national symbol' },
      { word: 'Snake',     hint: 'no legs, long body, silent slither' },
      { word: 'Lion',      hint: 'mane and a mighty roar, king of jungle' },
      { word: 'Rabbit',    hint: 'hops fast, long ears, loves carrots' },
      { word: 'Monkey',    hint: 'climbs trees and peels bananas' },
      { word: 'Crocodile', hint: 'ancient river ambush predator' },
      { word: 'Kangaroo',  hint: 'carries baby in a pouch, from Australia' },
      { word: 'Peacock',   hint: 'spreads a fan of colourful feathers' },
    ],
  },

  {
    id: 'sports',
    name: 'Sports',
    emoji: '⚽',
    language: 'english',
    words: [
      { word: 'Cricket',      hint: 'bat, wickets, 11 on each side' },
      { word: 'Football',     hint: 'round ball, kick it into the net' },
      { word: 'Basketball',   hint: 'tall hoops, orange ball, dribble' },
      { word: 'Swimming',     hint: 'stroke through water in a lane' },
      { word: 'Tennis',       hint: 'racket, net, deuce and match point' },
      { word: 'Volleyball',   hint: 'spike it over the net, 6 vs 6' },
      { word: 'Boxing',       hint: 'gloves, jab, and knockout' },
      { word: 'Cycling',      hint: 'two wheels, no motor, burn legs' },
      { word: 'Wrestling',    hint: 'hold and pin the opponent down' },
      { word: 'Archery',      hint: 'bow and arrow, hit the bullseye' },
      { word: 'Table Tennis', hint: 'tiny ball, tiny bat, very fast' },
      { word: 'Badminton',    hint: 'shuttlecock over a high net' },
      { word: 'Marathon',     hint: '42 kilometres of continuous running' },
      { word: 'Chess',        hint: 'a mind sport, kings and pawns on 64 squares' },
    ],
  },

  {
    id: 'jobs',
    name: 'Jobs & Professions',
    emoji: '👷',
    language: 'english',
    words: [
      { word: 'Doctor',      hint: 'stethoscope and a white coat' },
      { word: 'Teacher',     hint: 'whiteboard, chalk, and homework' },
      { word: 'Engineer',    hint: 'designs, builds, and solves problems' },
      { word: 'Chef',        hint: 'tall white hat, kitchen commander' },
      { word: 'Pilot',       hint: 'flies the plane high above clouds' },
      { word: 'Firefighter', hint: 'runs toward fire with a hose' },
      { word: 'Police',      hint: 'badge, uniform, keeps the peace' },
      { word: 'Lawyer',      hint: 'speaks in court defending the case' },
      { word: 'Farmer',      hint: 'wakes at dawn, tends the fields' },
      { word: 'Artist',      hint: 'brush, canvas, creates from imagination' },
      { word: 'Astronaut',   hint: 'spacesuit, zero gravity, beyond Earth' },
      { word: 'Journalist',  hint: 'notepad, microphone, chases the story' },
      { word: 'Dentist',     hint: 'opens your mouth and drills the teeth' },
      { word: 'Architect',   hint: 'draws buildings before they are built' },
    ],
  },

  {
    id: 'technology',
    name: 'Technology',
    emoji: '💻',
    language: 'english',
    words: [
      { word: 'Smartphone',    hint: 'glass rectangle everyone stares at' },
      { word: 'Laptop',        hint: 'a computer that folds and travels' },
      { word: 'Robot',         hint: 'metal, motors, and programmed logic' },
      { word: 'Drone',         hint: 'flies without a human on board' },
      { word: 'Camera',        hint: 'freezes a moment forever' },
      { word: 'Television',    hint: 'large screen mounted on the wall' },
      { word: 'Headphones',    hint: 'clamp on your ears for music' },
      { word: 'Printer',       hint: 'push a button, paper comes out' },
      { word: 'Keyboard',      hint: 'clickety-clack typing device' },
      { word: 'Wi-Fi Router',  hint: 'sends internet invisibly through the air' },
      { word: 'Charger',       hint: 'a dead phone begs for this' },
      { word: 'GPS',           hint: 'navigation satellite that never gets lost' },
      { word: 'Speaker',       hint: 'turns electricity into loud sound' },
    ],
  },

  {
    id: 'places_international',
    name: 'Places & Buildings',
    emoji: '🏛️',
    language: 'english',
    words: [
      { word: 'Airport',     hint: 'planes take off and land, long queues' },
      { word: 'Hospital',    hint: 'white coats, beds, and beeping machines' },
      { word: 'Library',     hint: 'rows of books, whisper only' },
      { word: 'Stadium',     hint: 'fifty thousand screaming fans' },
      { word: 'Cinema',      hint: 'dark hall, giant screen, eat popcorn' },
      { word: 'Supermarket', hint: 'trolley, aisles, barcode at checkout' },
      { word: 'Beach',       hint: 'sand, waves, sunscreen, and sunsets' },
      { word: 'Museum',      hint: 'old things displayed behind glass' },
      { word: 'Hotel',       hint: 'key card, lobby, room service' },
      { word: 'Bank',        hint: 'vault, teller, money goes in and out' },
      { word: 'Gym',         hint: 'lift heavy things until muscles hurt' },
      { word: 'Restaurant',  hint: 'menu, waiter, and a bill at the end' },
      { word: 'Fire Station', hint: 'red trucks parked ready to go' },
      { word: 'Prison',      hint: 'iron bars, cells, no leaving' },
    ],
  },

  {
    id: 'nature',
    name: 'Nature & Environment',
    emoji: '🌿',
    language: 'english',
    words: [
      { word: 'Volcano',     hint: 'mountain that spits lava and fire' },
      { word: 'Rainbow',     hint: 'seven colours appear after rain' },
      { word: 'Waterfall',   hint: 'water plunges from a cliff edge' },
      { word: 'Desert',      hint: 'endless sand, scorching heat, no water' },
      { word: 'Glacier',     hint: 'a slow-moving river made of ice' },
      { word: 'Tornado',     hint: 'spinning funnel of wind and destruction' },
      { word: 'Ocean',       hint: 'salty, deep blue, covers most of Earth' },
      { word: 'Forest',      hint: 'dense trees, bird songs, and shadows' },
      { word: 'Island',      hint: 'land entirely surrounded by water' },
      { word: 'Cave',        hint: 'a dark hollow deep inside rock' },
      { word: 'Coral Reef',  hint: 'colourful underwater garden alive with fish' },
      { word: 'Aurora',      hint: 'green and purple lights dancing in the night sky' },
    ],
  },

  {
    id: 'food_international',
    name: 'International Food',
    emoji: '🍕',
    language: 'english',
    words: [
      { word: 'Pizza',       hint: 'round, flat, baked with cheese on top' },
      { word: 'Burger',      hint: 'patty between two buns' },
      { word: 'Sushi',       hint: 'Japanese rice wrapped in seaweed' },
      { word: 'Pasta',       hint: 'Italian noodles swimming in sauce' },
      { word: 'Tacos',       hint: 'Mexican folded shell with filling' },
      { word: 'Ice Cream',   hint: 'cold, sweet, melts in the sun' },
      { word: 'Chocolate',   hint: 'brown sweet block from cacao beans' },
      { word: 'Pancake',     hint: 'flat fluffy circle, drown in syrup' },
      { word: 'Steak',       hint: 'thick slab of grilled or fried meat' },
      { word: 'Donut',       hint: 'ring of fried dough with frosting' },
      { word: 'Sandwich',    hint: 'filling pressed between two slices of bread' },
      { word: 'Ramen',       hint: 'Japanese broth noodle bowl with egg on top' },
    ],
  },

  {
    id: 'household',
    name: 'Household Objects',
    emoji: '🏠',
    language: 'english',
    words: [
      { word: 'Refrigerator',     hint: 'keeps food cold, hums at night' },
      { word: 'Washing Machine',  hint: 'spins clothes round and round' },
      { word: 'Umbrella',         hint: 'opens above you when it rains' },
      { word: 'Mirror',           hint: 'shows you exactly how you look' },
      { word: 'Candle',           hint: 'wax stick with a burning flame wick' },
      { word: 'Pillow',           hint: 'soft cushion your head rests on' },
      { word: 'Clock',            hint: 'ticks and shows you the time' },
      { word: 'Ladder',           hint: 'step by step to reach higher' },
      { word: 'Scissors',         hint: 'two blades that cut together' },
      { word: 'Broom',            hint: 'sweep the floor with this' },
      { word: 'Bucket',           hint: 'carry water from here to there' },
      { word: 'Sofa',             hint: 'soft seat for the whole family' },
    ],
  },
];

// ── Helper functions ─────────────────────────────────────────────────────────

export const getAllCategories = (): WordCategory[] => WORD_PACKS;

export const getNepaliCategories = (): WordCategory[] =>
  WORD_PACKS.filter(pack => pack.language === 'nepali');

export const getEnglishCategories = (): WordCategory[] =>
  WORD_PACKS.filter(pack => pack.language === 'english');

export const getCategoryById = (id: string): WordCategory | undefined =>
  WORD_PACKS.find(pack => pack.id === id);
``