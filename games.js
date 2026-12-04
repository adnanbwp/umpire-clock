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
  // 2026-11-28 Fairfield v Royal Park Reds (Kelly R7, day 1) and 2026-11-29 North Eltham v North Balwyn (women's Div 1 R9)
  // removed: abandoned by the NMCA Board for rain. Day 1 washed out, so 5 Dec is a One Day match (by-law 3.12.5).
  {
    date: '2026-12-05', format: 'oneday', grade: 'quick', gradeName: 'Jack Kelly Shield', round: 7,
    home: 'Fairfield 1st XI', away: 'Royal Park Reds 3rd XI',
    venue: 'Fairfield Park, Yarra Bend Rd, Fairfield', ground: 'Fairfield Park',
    fee: '$180 (not yet approved)',
    weather: {
      asOf: 'Sat 5 Dec, morning', icon: '☀️', summary: 'Dry and warm. Breezier after 3 pm', temp: '21–24°', rain: '0%', gusts: '19–35', uv: '9',
      hours: [['12 pm', 21, 0, 21], ['1 pm', 22, 0, 19], ['2 pm', 23, 0, 25], ['3 pm', 24, 0, 31], ['4 pm', 24, 0, 35], ['5 pm', 23, 0, 35]],
      bom: 'https://www.bom.gov.au/places/vic/fairfield/',
    },
    alerts: [
      { icon: '1️⃣', text: 'Was a two-day; day 1 (28 Nov) washed out, so this is a One Day match, 35 overs a side (by-law 3.12.5)', level: 'warn' },
      { icon: '🧴', text: 'UV 9 forecast: sunscreen and hat', level: 'info' },
    ],
  },
  {
    date: '2026-12-06', format: 'wt20', grade: 'women', gradeName: 'Div 2 · Lenore Smith Shield', round: 10,
    home: 'Pascoe Vale Central', away: 'Cameronettes',
    venue: 'Oak Park, Edgecombe St, Oak Park', ground: 'South Oval',
    fee: '$100 (last season\'s T20 rate, not yet approved)',
    weather: {
      asOf: 'Sat 5 Dec', icon: '☀️', summary: 'Dry and heating up fast. Gusty by noon', temp: '24–31°', rain: '0%', gusts: '22–33', uv: '3→8',
      hours: [['9 am', 24, 0, 22], ['10 am', 27, 0, 26], ['11 am', 29, 0, 27], ['12 pm', 31, 0, 33]],
      bom: 'https://www.bom.gov.au/places/vic/oak-park/',
    },
    alerts: [
      { icon: '🏏', text: 'T20 per the PlayHQ fixture, not 30 overs: batters retire at 35 in Lenore Smith (5.14.11); batting side supplies square leg (5.14.13)', level: 'warn' },
      { icon: '🥵', text: 'Hot by the finish (~29° at 11 am): drinks and shade at breaks; UV 8 by noon', level: 'info' },
    ],
  },
];

// Today's game, else the next one, else the most recent. `today` is 'YYYY-MM-DD'.
export function pickGame(games, today) {
  const sorted = [...games].sort((a, b) => a.date.localeCompare(b.date));
  return sorted.find(g => g.date >= today) ?? sorted.at(-1) ?? null;
}
