// games.js — this week's appointments, updated each week from the OfficialsHQ allocation email.
// Public on GitHub Pages by the owner's choice (2026-09-30), while he works out what a card needs.
// hours: [label, temp °C, rain chance %, gusts km/h]. Weather is a snapshot: asOf says when.
export const GAMES = [
  // 2026-10-03 Fiji v Lalor (Quick Shield R1) removed: abandoned by the NMCA Board for rain, by-law 3.23. No fee (run sheet §5).
  // 2026-10-04 Banyule v Olympic Fillies (women's Div 2 R1) removed: played, report approved 5 Oct.
  // 2026-10-10 Strathewen v Fiji (Quick Shield R2) removed: played, Umpires Match Report submitted in OfficialsHQ 10 Oct.
  // 2026-10-11 Laurimar v North Eltham Wanderers (women's Div 2 R2) removed: played 11 Oct.
  // 2026-10-17 Northern Socials v Fairfield (Kelly R3, day 1) replaced by its day 2 below.
  // 2026-10-18 South Morang Lions v Heidelberg (women's Div 2 R3) removed: date passed.
  // Day 1 (per the umpire, 17 Oct): Fairfield 281 declared at 55 overs; Northern Socials 6/47 off 15 at stumps,
  // 70 bowled in the day. Entitlement 70 + 15 unused day-1 overs = 85 (3.16.6); 15 batted, 70 left = the day cap (3.16.2.2.3).
  // No forecast snapshot: Open-Meteo is not reachable from where this week's card was built, and the
  // outlooks found disagree on showers. weather is omitted, so the card shows no forecast tiles.
  {
    date: '2026-10-24', day: 2, format: 'twoday', grade: 'quick', gradeName: 'Jack Kelly Shield', round: 3,
    home: 'Northern Socials 1st XI', away: 'Fairfield 1st XI',
    venue: 'W Ruthven VC Reserve, Donald St, Preston', ground: 'W Ruthven VC Reserve',
    fee: '$180 a day (not yet approved)',
    alerts: [
      { icon: '2️⃣', text: 'Day 2. Fairfield 281 dec (55 ov); Northern Socials 6/47 (15 ov). Northern Socials have up to 70 overs today: 85 entitlement less 15 batted (3.16.6), and 70 is the day cap (3.16.2.2.3). Tell both captains at the start', level: 'warn' },
      { icon: '🏏', text: 'Northern Socials need 282 to win the first innings, 281 ties it. If they get the 70 overs and fall short, they lose the first innings (3.16.2.2.4). If time is lost, the day quota drops at 1 over per 3.5 min (3.16.2.2.2)', level: 'warn' },
      { icon: '↩️', text: 'Follow-on: Fairfield may enforce it if they lead by 100 or more, i.e. Northern Socials all out for 181 or fewer (3.16.9). The 70-over day cap covers both innings', level: 'info' },
      { icon: '🔴', text: 'New ball: the fielding captain may take one at the start of any second innings (3.2.7). Fairfield bowl today and must have the balls; if not, play on with a substitute ball and report to the GM (3.2.6)', level: 'info' },
      { icon: '🌦️', text: 'No forecast snapshot this week. Outlooks disagree on Saturday showers: check BoM Preston before you leave. Weather has play off at 5.00 pm = day ends (3.16.2.2.5)', level: 'warn' },
      { icon: '🗳️', text: 'Kelly is a Shield grade: medal votes on the NMCA website form after today, by 12 pm Sun 25 Oct (2025-26 reg 2.22.3)', level: 'info' },
    ],
  },
];

// Today's game, else the next one, else the most recent. `today` is 'YYYY-MM-DD'.
export function pickGame(games, today) {
  const sorted = [...games].sort((a, b) => a.date.localeCompare(b.date));
  return sorted.find(g => g.date >= today) ?? sorted.at(-1) ?? null;
}
