import { REMINDER_IDS, validDate } from './reminders.mjs';

// The reader's equipment list, kept in this browser's localStorage and nowhere else.
const KEY = 'wiki-equipment';
/** Fired on window after a change in this tab; other tabs get the native 'storage' event. */
export const CHANGE_EVENT = 'wiki-equipment-change';

/** @returns {{ facility: string, paper: string, format: 'pdf' | 'tex', dates: Record<string, string>, items: string[] }} items are article ids */
export function emptyList() {
  return { facility: '', paper: 'us-letter', format: 'pdf', dates: {}, items: [] };
}

/** Parses a stored value, dropping anything that is not the expected shape. */
export function parseList(raw) {
  const list = emptyList();
  let data;
  try {
    data = JSON.parse(raw ?? 'null');
  } catch {
    return list;
  }
  if (!data || typeof data !== 'object') return list;
  if (typeof data.facility === 'string') list.facility = data.facility.slice(0, 120);
  if (data.paper === 'a4') list.paper = 'a4';
  if (data.format === 'tex') list.format = 'tex';
  for (const id of REMINDER_IDS) {
    const date = validDate(data.dates?.[id]);
    if (date) list.dates[id] = date;
  }
  if (Array.isArray(data.items)) {
    list.items = [...new Set(data.items.filter((id) => typeof id === 'string'))];
  }
  return list;
}

export function loadList() {
  try {
    return parseList(localStorage.getItem(KEY));
  } catch {
    return emptyList(); // storage blocked
  }
}

/** False when the browser refused to store it. */
export function saveList(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return true;
}

/** The list with one product added or removed. */
export function withItem(list, id, on) {
  const items = list.items.filter((item) => item !== id);
  return { ...list, items: on ? [...items, id] : items };
}
