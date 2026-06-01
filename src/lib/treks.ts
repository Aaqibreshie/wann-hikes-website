import { IMAGES } from "./images";

export interface TrekDay {
  day: number;
  title: string;
  distance?: string;
}

export interface TrekData {
  id: string;
  name: string;
  altitude: string;
  duration: string;
  start: string;
  difficulty: string;
  distance: string;
  bestTime: string;
  image: string;
  itinerary: TrekDay[];
}

export const ALL_TREKS: TrekData[] = [
  {
    id: "kgl",
    name: "Kashmir Great Lakes",
    altitude: "13,750 ft",
    duration: "7 Days",
    start: "Sonamarg",
    difficulty: "Moderate–Difficult",
    distance: "72 km",
    bestTime: "July – September",
    image: IMAGES.kgl,
    itinerary: [
      { day: 1, title: "Srinagar to Sonamarg, acclimatization & base camp" },
      { day: 2, title: "Sonamarg to Nichnai via pine forests & meadows", distance: "11 km" },
      { day: 3, title: "Nichnai to Vishansar Lake via Nichnai Pass", distance: "12 km" },
      { day: 4, title: "Vishansar to Gadsar via Gadsar Pass (13,750 ft)", distance: "15 km" },
      { day: 5, title: "Gadsar to Satsar — seven interconnected lakes", distance: "10 km" },
      { day: 6, title: "Satsar to Gangabal & Nundkol twin lakes via Zaj Pass", distance: "11 km" },
      { day: 7, title: "Gangabal to Naranag, descent & drive to Srinagar", distance: "13 km" },
    ],
  },
  {
    id: "tarsar",
    name: "Tarsar Marsar Trek",
    altitude: "13,500 ft",
    duration: "7 Days",
    start: "Aru Valley",
    difficulty: "Moderate",
    distance: "48 km",
    bestTime: "July – September",
    image: IMAGES.tarsar,
    itinerary: [
      { day: 1, title: "Srinagar to Aru Valley, base camp setup" },
      { day: 2, title: "Aru to Lidderwat through pine forests along Lidder River", distance: "10 km" },
      { day: 3, title: "Lidderwat to Shekwas through alpine meadows", distance: "7 km" },
      { day: 4, title: "Shekwas to Tarsar Lake (12,450 ft)", distance: "6 km" },
      { day: 5, title: "Tarsar to Sundersar via high pass", distance: "8 km" },
      { day: 6, title: "Visit Marsar Lake viewpoint, descend to Homwas", distance: "10 km" },
      { day: 7, title: "Homwas to Aru Valley, drive to Srinagar", distance: "7 km" },
    ],
  },
  {
    id: "kolahoi",
    name: "Kolahoi Glacier Trek",
    altitude: "12,500 ft",
    duration: "6 Days",
    start: "Aru Valley",
    difficulty: "Moderate",
    distance: "42 km",
    bestTime: "June – September",
    image: IMAGES.kolahoi,
    itinerary: [
      { day: 1, title: "Arrival in Srinagar, acclimatization" },
      { day: 2, title: "Srinagar to Aru Valley via Pahalgam", distance: "112 km drive" },
      { day: 3, title: "Aru to Lidderwat through pine forests & meadows", distance: "12 km" },
      { day: 4, title: "Lidderwat to Kolahoi Glacier viewpoint & return", distance: "16 km" },
      { day: 5, title: "Lidderwat to Aru Valley, drive to Srinagar", distance: "12 km" },
      { day: 6, title: "Departure from Srinagar" },
    ],
  },
  {
    id: "naranag",
    name: "Naranag Gangabal Trek",
    altitude: "12,000 ft",
    duration: "4 Days",
    start: "Naranag",
    difficulty: "Moderate",
    distance: "28 km",
    bestTime: "May – September",
    image: IMAGES.gallery1,
    itinerary: [
      { day: 1, title: "Srinagar to Naranag, trek to Trunkhol through pine forests", distance: "8 km" },
      { day: 2, title: "Trunkhol to Gangabal & Nundkol Lakes via alpine meadows", distance: "6 km" },
      { day: 3, title: "Exploration day — Kolesar Lake or Harmukh Glacier base" },
      { day: 4, title: "Gangabal to Naranag descent, drive to Srinagar", distance: "14 km" },
    ],
  },
  {
    id: "mawarnag",
    name: "Mawarnag Trek",
    altitude: "13,500 ft",
    duration: "5 Days",
    start: "Sonamarg",
    difficulty: "Moderate",
    distance: "38 km",
    bestTime: "July – August",
    image: IMAGES.mawarnag,
    itinerary: [
      { day: 1, title: "Srinagar to Sonamarg, acclimatization" },
      { day: 2, title: "Sonamarg to Mawarnag meadow through alpine trails", distance: "10 km" },
      { day: 3, title: "Mawarnag meadow exploration & high ridge viewpoints", distance: "8 km" },
      { day: 4, title: "Mawarnag to Sonamarg return trek", distance: "10 km" },
      { day: 5, title: "Sonamarg to Srinagar departure" },
    ],
  },
  {
    id: "shilsar",
    name: "Shilsar Lakes Trek",
    altitude: "14,000 ft",
    duration: "8 Days",
    start: "Srinagar",
    difficulty: "Moderate–Difficult",
    distance: "55 km",
    bestTime: "July – September",
    image: IMAGES.shilsar,
    itinerary: [
      { day: 1, title: "Arrival in Srinagar, acclimatization" },
      { day: 2, title: "Srinagar to base village, first camp setup", distance: "Drive" },
      { day: 3, title: "Base to forest camp via dense pine trails", distance: "10 km" },
      { day: 4, title: "Forest camp to Shilsar Lake (14,000 ft)", distance: "8 km" },
      { day: 5, title: "Shilsar Lake exploration & photography day" },
      { day: 6, title: "Shilsar to high meadow camp", distance: "9 km" },
      { day: 7, title: "Meadow camp descent to base village", distance: "12 km" },
      { day: 8, title: "Drive back to Srinagar, departure" },
    ],
  },
  {
    id: "gurez",
    name: "Gurez Valley Trek",
    altitude: "11,500 ft",
    duration: "5 Days",
    start: "Bandipora",
    difficulty: "Easy–Moderate",
    distance: "32 km",
    bestTime: "June – September",
    image: IMAGES.gurez,
    itinerary: [
      { day: 1, title: "Srinagar to Dawar (Gurez) via Razdan Pass", distance: "Drive" },
      { day: 2, title: "Dawar to Chakwali through Habba Khatoon meadows", distance: "8 km" },
      { day: 3, title: "Chakwali to Tulail Valley — riverside & meadow trails", distance: "10 km" },
      { day: 4, title: "Tulail exploration, return to Chakwali", distance: "10 km" },
      { day: 5, title: "Chakwali to Dawar, drive to Srinagar", distance: "Drive" },
    ],
  },
  {
    id: "sonmarg-thajiwas",
    name: "Thajiwas Glacier",
    altitude: "10,000 ft",
    duration: "2 Days",
    start: "Sonamarg",
    difficulty: "Easy",
    distance: "6 km",
    bestTime: "May – October",
    image: IMAGES.community1,
    itinerary: [
      { day: 1, title: "Srinagar to Sonamarg, short trek to Thajiwas Glacier", distance: "3 km" },
      { day: 2, title: "Glacier exploration, return to Srinagar" },
    ],
  },
  {
    id: "gangabal",
    name: "Gangabal Lake Trek",
    altitude: "11,700 ft",
    duration: "5 Days",
    start: "Naranag",
    difficulty: "Moderate",
    distance: "34 km",
    bestTime: "June – September",
    image: IMAGES.community2,
    itinerary: [
      { day: 1, title: "Srinagar to Naranag via Kangan", distance: "Drive" },
      { day: 2, title: "Naranag to Trunkhol camp via Butsheri meadow", distance: "8 km" },
      { day: 3, title: "Trunkhol to Gangabal Lake at foot of Mt. Harmukh", distance: "6 km" },
      { day: 4, title: "Gangabal to Nundkol Lake loop & exploration" },
      { day: 5, title: "Gangabal to Naranag descent, drive to Srinagar", distance: "14 km" },
    ],
  },
  {
    id: "vishansar",
    name: "Vishansar Lake Trek",
    altitude: "12,000 ft",
    duration: "4 Days",
    start: "Sonamarg",
    difficulty: "Moderate",
    distance: "30 km",
    bestTime: "July – September",
    image: IMAGES.gallery2,
    itinerary: [
      { day: 1, title: "Srinagar to Sonamarg, acclimatization" },
      { day: 2, title: "Sonamarg to Nichnai campsite through meadows", distance: "11 km" },
      { day: 3, title: "Nichnai to Vishansar Lake via Nichnai Pass (13,500 ft)", distance: "12 km" },
      { day: 4, title: "Vishansar to Sonamarg descent, drive to Srinagar", distance: "11 km" },
    ],
  },
];

export function getTrekById(id: string): TrekData | undefined {
  return ALL_TREKS.find((t) => t.id === id);
}
