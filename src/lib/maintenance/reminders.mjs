// What the stored settings need to know about reminders, apart from ics.mjs so that
// article pages, which read the settings, do not load the calendar code.

/** How each interval's reminder repeats. Those not here have no reminder. */
export const REPEATS = {
  daily: { rule: 'FREQ=DAILY', every: 'every day' },
  weekly: { rule: 'FREQ=WEEKLY', every: 'every week' },
  monthly: { rule: 'FREQ=MONTHLY', every: 'every month' },
  'six-monthly': { rule: 'FREQ=MONTHLY;INTERVAL=6', every: 'every six months' },
  'start-of-season': { rule: 'FREQ=YEARLY', every: 'every year' },
  'end-of-season': { rule: 'FREQ=YEARLY', every: 'every year' },
  yearly: { rule: 'FREQ=YEARLY', every: 'every year' },
  'three-monthly': { rule: 'FREQ=MONTHLY;INTERVAL=3', every: 'every three months' },
  // A range: the reminder falls at its earliest point.
  'three-to-six-monthly': { rule: 'FREQ=MONTHLY;INTERVAL=3', every: 'every three months (the source gives three to six)' },
  // A range: the reminder falls at its earliest point.
  'monthly-to-yearly': { rule: 'FREQ=MONTHLY', every: 'every month (the source gives monthly to yearly)' },
  // A range: the reminder falls at its earliest point.
  'three-to-five-yearly': { rule: 'FREQ=YEARLY;INTERVAL=3', every: 'every three years (the source gives three to five)' },
  'four-yearly': { rule: 'FREQ=YEARLY;INTERVAL=4', every: 'every four years' },
  // A range: the reminder falls at its earliest point.
  'five-to-seven-yearly': { rule: 'FREQ=YEARLY;INTERVAL=5', every: 'every five years (the source gives five to seven)' },
};

export const REMINDER_IDS = Object.keys(REPEATS);

/** A YYYY-MM-DD string naming a real day, or ''. */
export function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : '';
}
