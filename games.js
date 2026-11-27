// games.js — this week's appointments, updated each week from the OfficialsHQ allocation email.
// Public on GitHub Pages by the owner's choice (2026-09-30), while he works out what a card needs.
// hours: [label, temp °C, rain chance %, gusts km/h]. Weather is a snapshot: asOf says when.
export const GAMES = [
  // 2026-10-03 Fiji v Lalor (Quick Shield R1) removed: abandoned by the NMCA Board for rain, by-law 3.23. No fee (run sheet §5).
  // 2026-10-04 Banyule v Olympic Fillies (women's Div 2 R1) removed: played, report approved 5 Oct.
  // 2026-10-10 Strathewen v Fiji (Quick Shield R2) removed: played, Umpires Match Report submitted in OfficialsHQ 10 Oct.
  // 2026-10-11 Laurimar v North Eltham Wanderers (women's Div 2 R2) removed: played 11 Oct.
  // 2026-10-17 Northern Socials v Fairfield (Kelly R3, day 1) replaced by its day 2, 24 Oct; day 2 removed: past.
  // 2026-10-18 South Morang Lions v Heidelberg (women's Div 2 R3) removed: date passed.
  // R7 / women's R9 allocations, OfficialsHQ emails 23 and 24 Nov. Formats from PlayHQ (kb/nmca-fixtures-2026-27-all-grades.md).
  // Weather: Open-Meteo best-match at approximate suburb coordinates (Fairfield, Wattle Glen), not PlayHQ's.
  {
    date: '2026-11-28', format: 'twoday', grade: 'quick', gradeName: 'Jack Kelly Shield', round: 7,
    home: 'Fairfield 1st XI', away: 'Royal Park Reds 3rd XI',
    venue: 'Fairfield Park, Yarra Bend Rd, Fairfield', ground: 'Fairfield Park',
    fee: '$180 a day (not yet approved)',
    weather: {
      asOf: 'Fri 27 Nov', icon: '🌦️', summary: 'Showers likely all afternoon, gusty. Mild', temp: '22–23°', rain: '70–88%', gusts: '40–50', uv: '1→6',
      hours: [['12 pm', 22, 88, 40], ['1 pm', 22, 78, 47], ['2 pm', 23, 71, 42], ['3 pm', 23, 70, 44], ['4 pm', 23, 73, 50], ['5 pm', 22, 73, 50]],
      bom: 'https://www.bom.gov.au/places/vic/fairfield/',
    },
    alerts: [
      { icon: '2️⃣', text: 'Two-day, day 1. Day 2 is Sat 5 Dec, also allocated to you', level: 'info' },
      { icon: '🌧️', text: 'Showers forecast from the start: log every minute lost for the over reduction', level: 'warn' },
    ],
  },
  {
    date: '2026-11-29', format: 'wod', grade: 'women', gradeName: 'Div 1 · Lorraine Ireland Shield', round: 9,
    home: 'North Eltham Wanderers 1st XI', away: 'North Balwyn Bulls 1st XI',
    venue: 'Wattle Glen Park War Memorial Park, 137 Wilson Rd, Wattle Glen', ground: 'Wattle Glen Park War Memorial Park',
    fee: '$140 from each club, per Potts 24 Nov',
    weather: {
      asOf: 'Fri 27 Nov', icon: '🌧️', summary: 'Cool with showers likely through the morning. Gusty from 10 am', temp: '15–18°', rain: '62–82%', gusts: '33–45', uv: '3→6',
      hours: [['9 am', 15, 62, 33], ['10 am', 16, 75, 38], ['11 am', 17, 82, 38], ['12 pm', 18, 81, 43], ['1 pm', 17, 75, 45]],
      bom: 'https://www.bom.gov.au/places/vic/wattle-glen/',
    },
    alerts: [
      { icon: '👥', text: 'Two-umpire trial: both of you are in charge, not a traineeship (Potts 24 Nov). He may re-assign you if others pull out', level: 'warn' },
      { icon: '🌧️', text: 'Wet morning: one over off per 7 minutes lost (5.15.2.1); 15 overs is a game; not started by 11 am = abandoned, a draw (5.15.2.4)', level: 'warn' },
    ],
  },
  {
    date: '2026-12-05', day: 2, format: 'twoday', grade: 'quick', gradeName: 'Jack Kelly Shield', round: 7,
    home: 'Fairfield 1st XI', away: 'Royal Park Reds 3rd XI',
    venue: 'Fairfield Park, Yarra Bend Rd, Fairfield', ground: 'Fairfield Park',
    fee: '$180 a day (not yet approved)',
    weather: {
      asOf: 'Fri 27 Nov (8 days out, low confidence)', icon: '⛅', summary: 'Dry and cool, partly cloudy. Breezy', temp: '17–18°', rain: '7–8%', gusts: '29–31', uv: '9',
      hours: [['12 pm', 17, 7, 29], ['1 pm', 17, 7, 30], ['2 pm', 18, 7, 30], ['3 pm', 18, 7, 30], ['4 pm', 17, 8, 31], ['5 pm', 17, 8, 31]],
      bom: 'https://www.bom.gov.au/places/vic/fairfield/',
    },
    alerts: [
      { icon: '2️⃣', text: 'Two-day, day 2. Day 1 was Sat 28 Nov', level: 'info' },
      { icon: '🧴', text: 'UV 9 forecast: sunscreen and hat even though it is cool', level: 'info' },
    ],
  },
];

// Today's game, else the next one, else the most recent. `today` is 'YYYY-MM-DD'.
export function pickGame(games, today) {
  const sorted = [...games].sort((a, b) => a.date.localeCompare(b.date));
  return sorted.find(g => g.date >= today) ?? sorted.at(-1) ?? null;
}
