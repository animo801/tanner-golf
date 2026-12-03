// The 2026 field in seed order, shared by Player Bios and Results.
// Total +/- is from the scoring workbook (Home tab, "Total +/-" column).

export const teamNames = { team1: 'Seastrand', team2: 'Ostler' } as const

type Entry = { name: string; plusMinus: number; captain?: boolean }

export const seastrand: Entry[] = [
  { name: 'Tanner Eldredge', plusMinus: 3 },
  { name: 'Taylor Swenson', plusMinus: 2.5 },
  { name: 'Ben Seastrand', plusMinus: 0.5, captain: true },
  { name: 'Tim Stephens', plusMinus: 0 },
  { name: 'Ryan Simmons', plusMinus: 3.5 },
  { name: 'Preston McNeil', plusMinus: 1 },
  { name: 'Mark Johnson', plusMinus: -3 },
  { name: 'Jaxon Keller', plusMinus: 0.5 },
  { name: 'Jordan Davidson', plusMinus: -1 },
  { name: 'Parker Pinkalla', plusMinus: 2.5 },
  { name: 'Michael Kron', plusMinus: 2.5 },
  { name: 'Dick Anderson', plusMinus: -1 },
]

// Who to show first in the home testimonials, most important
// first. Anyone not listed follows, in seed order.
export const featured = [
  'Dick Anderson',
  'Brad Andrus',
  'Michael Kron',
  'Mark Johnson',
  'Andy Thomas',
  'Alex Lowe',
  'Corey Johnson',
  'Michael Woodfield',
  'Glenn Gonzales',
  'J.D. Lewis',
  'Tyce Parkinson',
  'Ben Seastrand',
  'Adam Ostler',
  'Taylor Swenson',
  'Tim Stephens',
  'Jaxon Keller',
  'Jordan Davidson',
  'Tanner Eldredge',
]

const rank = (name: string) => {
  const i = featured.indexOf(name)
  return i === -1 ? featured.length : i
}
export const byFeatured = <T extends { name: string }>(list: T[]) =>
  [...list].sort((a, b) => rank(a.name) - rank(b.name))

export const ostler: Entry[] = [
  { name: 'Rashid Salem', plusMinus: 0.5 },
  { name: 'Michael Woodfield', plusMinus: -6.5 },
  { name: 'J.D. Lewis', plusMinus: -1 },
  { name: 'Tyce Parkinson', plusMinus: 1 },
  { name: 'Conor Andrus', plusMinus: -3.5 },
  { name: 'Adam Ostler', plusMinus: 1, captain: true },
  { name: 'Corey Johnson', plusMinus: -4 },
  { name: 'Brad Andrus', plusMinus: 3.5 },
  { name: 'Alex Lowe', plusMinus: -2.5 },
  { name: 'Adam Siegman', plusMinus: -2 },
  { name: 'Andy Thomas', plusMinus: 4 },
  { name: 'Glenn Gonzales', plusMinus: -1.5 },
]
