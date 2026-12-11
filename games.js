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
  // 2026-11-28 / 12-05 Fairfield v Royal Park Reds (Kelly R7) removed: day 1 abandoned; day 2 played as One Day, report approved 6 Dec.
  // 2026-11-29 North Eltham v North Balwyn (women's Div 1 R9) removed: abandoned for rain.
  // 2026-12-06 Pascoe Vale Central v Cameronettes (women's Div 2 R10) removed: played.
  // Quick R8 / women's Div 1 R11 allocations, OfficialsHQ emails 8 and 9 Dec. Formats from PlayHQ (kb/nmca-fixtures-2026-27-all-grades.md).
  // Weather: Open-Meteo best-match hours at approximate suburb coordinates (Lalor, Thornbury), not PlayHQ's; BOM day forecasts issued Fri 11 Dec 9.49 am.
  {
    date: '2026-12-12', format: 'oneday', grade: 'quick', gradeName: 'Jack Quick Shield', round: 8,
    home: 'Lalor Warriors 2nd XI', away: 'Reservoir Cobras 1st XI',
    venue: 'Lalor Reserve, Gordon St, Lalor', ground: 'Lalor Reserve',
    fee: '$180 (not yet approved)',
    weather: {
      asOf: 'Fri 11 Dec (1 day out)', icon: '☀️', summary: 'Hot, dry and gusty. BOM max 37° at Watsonia, 36° at Tullamarine', temp: '30–37°', rain: '0–5%', gusts: '37–47', uv: '9+',
      hours: [['12 pm', 30, 0, 37], ['1 pm', 31, 0, 43], ['2 pm', 32, 0, 45], ['3 pm', 33, 0, 47], ['4 pm', 34, 0, 46], ['5 pm', 35, 0, 40]],
      bom: 'https://www.bom.gov.au/places/vic/lalor/',
    },
    alerts: [
      { icon: '🥵', text: 'BOM says 37° at Watsonia, 1° under the 38° heat rule (3.23.2). GM could call it off before play, or stop it for 20 min if Viewbank hits 38°', level: 'warn' },
      { icon: '🧴', text: 'UV 9 or higher: sunscreen and hat', level: 'info' },
    ],
  },
  {
    date: '2026-12-13', format: 'wt20', grade: 'women', gradeName: 'Div 1 · Lorraine Ireland Shield', round: 11,
    home: 'Holy Trinity 1st XI', away: 'Heidelberg 1st XI',
    venue: 'Hayes Park, Flinders St, Thornbury', ground: 'Oval #1 West',
    fee: '$100 (last season\'s T20 rate, not yet approved)',
    weather: {
      asOf: 'Fri 11 Dec (2 days out)', icon: '🌦️', summary: 'Warm and cloudy, light shower possible late morning. Storm chance after play', temp: '26–29°', rain: '5–28%', gusts: '20–34', uv: '3→5',
      hours: [['9 am', 26, 5, 31], ['10 am', 27, 12, 24], ['11 am', 26, 20, 34], ['12 pm', 29, 28, 20]],
      bom: 'https://www.bom.gov.au/places/vic/thornbury/',
    },
    alerts: [
      { icon: '🏏', text: 'Div 1: batters retire at 50, not 35 (5.14.11); batting side supplies square leg (5.14.13)', level: 'warn' },
      { icon: '🌦️', text: 'BOM: 70% chance of rain across the day (0–4 mm), storms possible in the afternoon. Any thunderstorm nearby: stop at once (5.13.1)', level: 'warn' },
    ],
  },
];

// Today's game, else the next one, else the most recent. `today` is 'YYYY-MM-DD'.
export function pickGame(games, today) {
  const sorted = [...games].sort((a, b) => a.date.localeCompare(b.date));
  return sorted.find(g => g.date >= today) ?? sorted.at(-1) ?? null;
}
