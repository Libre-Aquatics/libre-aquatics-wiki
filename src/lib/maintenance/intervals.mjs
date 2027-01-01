// The intervals a maintenance task can fall due at, in the order they are listed.
// A task uses only the intervals its cited source states; nothing is inferred to
// fill a gap. Adding one here is all it takes to make it usable in front matter.
// `short` is the label on an article's checklist bar.
export const INTERVALS = [
  { id: 'before-use', label: 'Before each use or meet', short: 'Before use' },
  { id: 'after-use', label: 'After each use or meet', short: 'After use' },
  { id: 'weekly', label: 'Weekly', short: 'Weekly' },
  { id: 'monthly', label: 'Monthly', short: 'Monthly' },
  { id: 'several-times-a-year', label: 'Several times a year', short: 'Several times a year' },
  { id: 'six-monthly', label: 'Every six months', short: 'Six-monthly' },
  { id: 'start-of-season', label: 'Start of season or when needed', short: 'Start of season' },
  { id: 'end-of-season', label: 'End of season or extended storage', short: 'End of season' },
  { id: 'yearly', label: 'Yearly', short: 'Yearly' },

  // Product-specific intervals. When a cited source states a period that none of the
  // standard intervals above matches, add it here, with a `productOnly` flag, rather than
  // rounding it to the nearest one. The tool offers an interval only when a product on
  // the reader's list has a task at it (availableIntervals), so these appear only for
  // the products whose sources state them. Give each one a REPEATS rule in reminders.mjs.
  { id: 'daily', label: 'Daily', short: 'Daily', productOnly: true },
  { id: 'three-monthly', label: 'Every three months', short: 'Three-monthly', productOnly: true },
  { id: 'three-to-six-monthly', label: 'Every three to six months', short: 'Three-to-six-monthly', productOnly: true },
  { id: 'monthly-to-yearly', label: 'Every month to every year', short: 'Monthly-to-yearly', productOnly: true },
  { id: 'three-to-five-yearly', label: 'Every three to five years', short: 'Three-to-five-yearly', productOnly: true },
  { id: 'four-yearly', label: 'Every four years', short: 'Four-yearly', productOnly: true },
  { id: 'five-to-seven-yearly', label: 'Every five to seven years', short: 'Five-to-seven-yearly', productOnly: true },
];

export const INTERVAL_IDS = INTERVALS.map((i) => i.id);
