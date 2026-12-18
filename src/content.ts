// ─────────────────────────────────────────────────────────────
//  All Nocta site copy and data lives here. Swap anything in this file
//  and the layout follows. Images live in public/img/. Any `ph` without `src`
//  falls back to a placeholder plate.
// ─────────────────────────────────────────────────────────────

export type Tone = 'night' | 'dusk' | 'desert' | 'snow' | 'sea' | 'people' | 'red' | 'city'
/** an image: `src` is the picture, `tone` + `label` the placeholder used when there is no `src` */
export interface PhSpec { tone: Tone; label: string; src?: string }
export type StatementToken = string | { img: PhSpec } | { count: number; unit: string }
export interface Sky {
  id: string; name: string; country: string; coords: string
  bortle: number; sqm: number; alt: number; nights: number
  season: string; text: string; ph: PhSpec; seed: number
}
export interface KitItem { n: string; label: string; text: string }
export interface Step { n: string; time: string; title: string; ph: PhSpec; text: string }
export interface Note { q: string; who: string; from: string; site: string; month: string; year: string }
export interface Departure { start: string; end: string; site: string; seats: number; price: string }

export const brand = {
  name: 'Nocta',
  mark: '◐',
  email: 'hello@nocta.example',
  cta: 'Hold a place',
}

export const nav = [
  { label: 'Premise', href: '#why' },
  { label: 'Reserves', href: '#skies' },
  { label: 'The week', href: '#week' },
  { label: 'Dates', href: '#departures' },
]

export const loader = {
  from: 9,
  to: 1,
  caption: 'Bortle class',
  line: 'Lights out',
}

export const hero = {
  readout: ['Field residencies', '5 reserves', '2027 season'],
  titleTop: 'Go where',
  titleBottom: "it's dark",
  body: 'Week-long field residencies inside certified dark-sky reserves. Twelve people, two astronomers and a hundred kilometres without a streetlight.',
  scrollHint: 'Scroll to descend',
}

export const why: { statement: StatementToken[]; scatterIntro: string; scatterBody: string; photos: PhSpec[] } = {
  // strings are words, {img} drops an inline picture, {count} rolls a number
  statement: [
    'Most of the world sleeps under a sky too bright to show the Milky Way.',
    { img: { tone: 'city', label: 'City glow', src: 'img/city-glow.webp' } },
    'So we leave the last town behind and drive',
    { count: 640, unit: 'km' },
    'past the final streetlight.',
  ],
  scatterIntro: 'Every guest gets one film camera and a single roll. ',
  scatterBody: 'Nobody wastes it on stars. They shoot each other under a red torch at three in the morning. Here are a few of those frames.',
  photos: [
    { tone: 'red', label: 'Red torch inside a tent', src: 'img/frame-red-torch.webp' },
    { tone: 'dusk', label: 'Last light on the ridge', src: 'img/frame-ridge.webp' },
    { tone: 'people', label: 'Tea at 3 a.m.', src: 'img/frame-tea.webp' },
    { tone: 'night', label: 'A row of tripods', src: 'img/frame-tripods.webp' },
    { tone: 'desert', label: 'Salt flat', src: 'img/frame-salt-flat.webp' },
    { tone: 'people', label: 'Wrapped in blankets', src: 'img/frame-blankets.webp' },
    { tone: 'dusk', label: 'Van at blue hour', src: 'img/frame-van.webp' },
    { tone: 'red', label: 'The field logbook', src: 'img/frame-logbook.webp' },
    { tone: 'night', label: 'Dome open', src: 'img/frame-dome.webp' },
    { tone: 'snow', label: 'Frost on the lens', src: 'img/frame-frost.webp' },
  ],
}

export const skies: { title: [string, string]; list: Sky[] } = {
  title: ['Five places', 'the night kept'],
  list: [
    {
      id: 'atacama',
      name: 'Atacama',
      country: 'Chile',
      coords: '22.91° S · 68.20° W',
      bortle: 1, sqm: 22.0, alt: 2400, nights: 7,
      season: 'April — September',
      text: 'A high desert with almost no moisture overhead. The Magellanic Clouds are up before midnight, and the zodiacal glow is strong enough to shade the sand.',
      ph: { tone: 'desert', label: 'Night sky over the Atacama plateau', src: 'img/sky-atacama.webp' },
      seed: 11,
    },
    {
      id: 'namibrand',
      name: 'NamibRand',
      country: 'Namibia',
      coords: '24.95° S · 16.00° E',
      bortle: 1, sqm: 22.0, alt: 1000, nights: 7,
      season: 'May — September',
      text: 'Red dunes, fairy circles and some of the darkest readings ever taken. The silence is so complete you can hear the sand contract as it cools.',
      ph: { tone: 'dusk', label: 'Star trails above the Namib dunes', src: 'img/sky-namibrand.webp' },
      seed: 23,
    },
    {
      id: 'aoraki',
      name: 'Aoraki Mackenzie',
      country: 'New Zealand',
      coords: '44.00° S · 170.48° E',
      bortle: 2, sqm: 21.7, alt: 710, nights: 6,
      season: 'May — August',
      text: 'Winter nights above glacial lakes. Southern aurora on lucky evenings, the galactic core straight overhead on every clear one.',
      ph: { tone: 'snow', label: 'Glacial lake and peaks after dark', src: 'img/sky-aoraki.webp' },
      seed: 37,
    },
    {
      id: 'lapalma',
      name: 'La Palma',
      country: 'Canary Islands',
      coords: '28.76° N · 17.89° W',
      bortle: 2, sqm: 21.8, alt: 2396, nights: 5,
      season: 'June — September',
      text: 'Above the sea of clouds and beside working research telescopes. The island has had a law protecting its night sky since 1988.',
      ph: { tone: 'sea', label: 'Observatory domes above the cloud sea', src: 'img/sky-lapalma.webp' },
      seed: 41,
    },
    {
      id: 'jasper',
      name: 'Jasper',
      country: 'Canada',
      coords: '52.87° N · 118.08° W',
      bortle: 2, sqm: 21.6, alt: 1060, nights: 6,
      season: 'October — March',
      text: 'Long northern nights, frozen lakes and the best odds of aurora on our list. Pack proper boots.',
      ph: { tone: 'night', label: 'Aurora over a frozen mountain lake', src: 'img/sky-jasper.webp' },
      seed: 53,
    },
  ],
}

export const kit: { title: string; items: KitItem[] } = {
  title: 'What we carry',
  items: [
    { n: '01', label: 'Telescope', text: 'A 16-inch dobsonian under a hand-turned dome.' },
    { n: '02', label: 'Light', text: 'Red torches only. White light stays in the vehicles.' },
    { n: '03', label: 'Warmth', text: 'Thermal blankets, folding chairs and a hot drink at every hour.' },
    { n: '04', label: 'Film', text: 'One camera and one roll each; developed and mailed to you.' },
    { n: '05', label: 'People', text: 'Two astronomers, one cook, twelve guests, no one else.' },
  ],
}

export const week: { title: string; titleEm: string; steps: Step[] } = {
  title: 'Hour by hour,',
  titleEm: 'dusk to dawn',
  steps: [
    { n: '01', time: '17:40', title: 'Last daylight', ph: { tone: 'dusk', label: 'Van on a dirt road at dusk', src: 'img/week-01.webp' }, text: 'We meet at the nearest airport and drive out while there is still sun. You see the site once in daylight, then not again until your final morning.' },
    { n: '02', time: '19:30', title: 'Let your eyes go', ph: { tone: 'red', label: 'An eye adjusting to the dark', src: 'img/week-02.webp' }, text: 'No screens, no torches. Your eyes need about twenty minutes to adapt. Afterwards it looks like a different sky.' },
    { n: '03', time: '22:15', title: 'The dome opens', ph: { tone: 'night', label: 'Dome open, telescope', src: 'img/week-03.webp' }, text: 'On night two the dome slides open. Our astronomers put you on the 16-inch telescope until you can find things alone.' },
    { n: '04', time: '01:00', title: 'Bring some home', ph: { tone: 'people', label: 'Camera on a star tracker', src: 'img/week-04.webp' }, text: 'Long exposures, star trackers, stacking. You leave with your own photographs of the night, not ours.' },
    { n: '05', time: '05:50', title: 'Stay till sunrise', ph: { tone: 'desert', label: 'Star trails over the ridge at dawn', src: 'img/week-05.webp' }, text: 'The last night runs until dawn. One single exposure from sunset to sunrise; we print it and post it to you.' },
  ],
}

export const notes: { title: string; hint: string; caption: string; list: Note[] } = {
  title: 'Field notebook',
  hint: 'Scroll, drag or use ← →',
  caption: 'On the last night every guest draws the sky they saw. These are a few of those pages.',
  list: [
    { q: 'I cried at the Milky Way and nobody looked away.', who: 'Inês', from: 'Lisbon', site: 'Atacama', month: 'Mar', year: '2026' },
    { q: 'The sky has a grain to it, like chalk dust on black felt.', who: 'Tom', from: 'Leeds', site: 'La Palma', month: 'Aug', year: '2025' },
    { q: 'The first twenty minutes were an hour long. After that, time stopped counting.', who: 'Aiko', from: 'Osaka', site: 'NamibRand', month: 'May', year: '2026' },
    { q: 'My kids are convinced I went to space. I haven’t corrected them.', who: 'Marcus', from: 'Chicago', site: 'Jasper', month: 'Jan', year: '2026' },
    { q: 'I came for photographs and left with a sketchbook.', who: 'Lena', from: 'Berlin', site: 'Aoraki Mackenzie', month: 'Jun', year: '2025' },
    { q: 'You can hear the dunes cool down. I still can’t explain it.', who: 'Kofi', from: 'Accra', site: 'NamibRand', month: 'Sep', year: '2025' },
    { q: 'The all-night exposure hangs on my wall: the whole week in one frame.', who: 'Sara', from: 'Madrid', site: 'Atacama', month: 'Jul', year: '2024' },
    { q: 'Saturn through the telescope. I said something I can’t print.', who: 'Dev', from: 'Pune', site: 'La Palma', month: 'Jul', year: '2025' },
    { q: 'Twelve strangers under red light become friends quickly.', who: 'Noor', from: 'Amman', site: 'Atacama', month: 'Apr', year: '2026' },
    { q: 'Back home, the city sky looked like a lid.', who: 'Elliot', from: 'London', site: 'Jasper', month: 'Feb', year: '2025' },
    { q: 'A meteor left a trail I could watch fade for whole seconds.', who: 'Yara', from: 'São Paulo', site: 'Aoraki Mackenzie', month: 'Jun', year: '2026' },
    { q: 'I rebooked before I had unpacked.', who: 'Jonas', from: 'Oslo', site: 'NamibRand', month: 'Aug', year: '2024' },
  ],
}

export const departures: { title: string; titleEm: string; rows: Departure[]; capacity: number } = {
  title: 'Dates picked',
  titleEm: 'for no moon',
  rows: [
    { start: '2027-01-04', end: '2027-01-10', site: 'jasper', seats: 3, price: '€3,200' },
    { start: '2027-02-03', end: '2027-02-09', site: 'jasper', seats: 7, price: '€3,200' },
    { start: '2027-04-03', end: '2027-04-10', site: 'atacama', seats: 0, price: '€3,900' },
    { start: '2027-05-03', end: '2027-05-10', site: 'namibrand', seats: 5, price: '€4,100' },
    { start: '2027-06-01', end: '2027-06-07', site: 'aoraki', seats: 9, price: '€3,600' },
    { start: '2027-07-01', end: '2027-07-08', site: 'atacama', seats: 2, price: '€3,900' },
    { start: '2027-07-30', end: '2027-08-04', site: 'lapalma', seats: 10, price: '€2,800' },
    { start: '2027-08-29', end: '2027-09-05', site: 'namibrand', seats: 6, price: '€4,100' },
  ],
  capacity: 12,
}

export const closing: {
  word: string; phonetic: string; kind: string; definition: string
  title: string[]; clocks: { name: string; tz: string }[]
} = {
  word: 'noctilucent',
  phonetic: '/nok-tih-LOO-sent/',
  kind: 'adjective',
  definition: 'Glowing at night; said of the highest clouds, lit by a sun that has already set.',
  title: ['Turn the', 'lights off'],
  clocks: [
    { name: 'Atacama', tz: 'America/Santiago' },
    { name: 'NamibRand', tz: 'Africa/Windhoek' },
    { name: 'Aoraki', tz: 'Pacific/Auckland' },
    { name: 'La Palma', tz: 'Atlantic/Canary' },
  ],
}
