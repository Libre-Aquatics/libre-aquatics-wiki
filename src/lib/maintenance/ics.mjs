// Repeating all-day calendar events for the dated intervals of an equipment list, as
// an iCalendar (RFC 5545) file. Before-use and after-use have no date, so no event.
import { availableIntervals } from './checklist.mjs';
import { REPEATS, validDate } from './reminders.mjs';
import { listUrl, productCode } from './share.mjs';

/** The intervals these products have tasks at that can have a reminder. */
export function reminderIntervals(products) {
  return availableIntervals(products)
    .filter((i) => i.id in REPEATS)
    .map((i) => ({ ...i, every: REPEATS[i.id].every }));
}

const compact = (date) => date.replaceAll('-', '');

function nextDay(date) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

function lastDayOfMonth(date) {
  const [year, month] = date.split('-').map(Number);
  return new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10);
}

// A monthly event on the 29th to 31st skips the months without one, and a yearly one
// on 29 February skips three years in four, so those fall on the month's last day.
function schedule(rule, date) {
  if (Number(date.slice(8)) <= 28 || rule === 'FREQ=DAILY' || rule === 'FREQ=WEEKLY') return { rule, date };
  // Every rule that repeats by years, with or without an INTERVAL, counts as yearly here.
  if (rule.startsWith('FREQ=YEARLY')) {
    return date.slice(5) === '02-29' ? { rule: `${rule};BYMONTH=2;BYMONTHDAY=-1`, date } : { rule, date };
  }
  return { rule: `${rule};BYMONTHDAY=-1`, date: lastDayOfMonth(date) };
}

const escapeText = (text) =>
  text.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, '\\n').replace(/[\u0000-\u001f]/g, ' ');

// Lines are at most 75 octets; a continuation starts with a space that counts.
function fold(line) {
  const encoder = new TextEncoder();
  const out = [];
  let current = '';
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 75) {
      out.push(current);
      current = ' ';
      size = 1;
    }
    current += char;
    size += bytes;
  }
  return [...out, current].join('\r\n');
}

/**
 * @param {any[]} products from selectProducts()
 * @param {{ dates: Record<string, string>, facility?: string, site: string, stamp: Date }} options
 *   dates: the first date of each reminder wanted, by interval id
 * @returns {string} '' when no interval has a date
 */
export function buildCalendar(products, { dates, facility = '', site, stamp }) {
  // The same list and interval keep the same id, so importing again can update the
  // event instead of adding another.
  const listId = productCode(`${facility.trim()}\n${products.map((p) => p.code).sort().join()}`);
  const stampText = stamp.toISOString().replace(/[-:]|\.\d+/g, '');
  const events = reminderIntervals(products).flatMap((interval) => {
    const from = validDate(dates[interval.id]);
    if (!from) return [];
    const { rule, date } = schedule(REPEATS[interval.id].rule, from);
    const due = products.filter((p) => p.tasks.some((t) => t.intervals.includes(interval.id)));
    const name = facility.trim() ? ` (${facility.trim()})` : '';
    const url = listUrl(products, site);
    return [
      'BEGIN:VEVENT',
      `UID:${interval.id}-${listId}@wiki.libreaquatics.org`,
      `DTSTAMP:${stampText}`,
      `DTSTART;VALUE=DATE:${compact(date)}`,
      `DTEND;VALUE=DATE:${compact(nextDay(date))}`,
      `RRULE:${rule}`,
      `SUMMARY:${escapeText(`Equipment maintenance: ${interval.label.toLowerCase()}${name}`)}`,
      `DESCRIPTION:${escapeText(`${due.map((p) => p.title).join('\n')}\n\nChecklists: ${url}`)}`,
      `URL:${url}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    ];
  });
  if (events.length === 0) return '';
  return (
    [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Libre Aquatics Wiki//Maintenance checklists//EN',
      'CALSCALE:GREGORIAN',
      ...events,
      'END:VCALENDAR',
    ]
      .map(fold)
      .join('\r\n') + '\r\n'
  );
}
