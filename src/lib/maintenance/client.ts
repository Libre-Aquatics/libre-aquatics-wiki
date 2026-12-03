// Browser side of the maintenance checklists: the product data, the PDF worker and
// saving a file. Shared by the article panel and the tool page.
import { buildChecklist, buildSources, buildSupplies, fileStem } from './checklist.mjs';
import { buildCalendar } from './ics.mjs';
import { toTex } from './tex.mjs';

export interface Task {
  task: string;
  intervals: string[];
  cite: string[];
  note?: string;
  supplies?: string[];
}
export interface Product {
  id: string;
  /** Short code used in share links. */
  code: string;
  /** Ids the article had before it moved. */
  former: string[];
  title: string;
  /** The title without the maker's name. */
  name: string;
  manufacturer: string;
  /** Equipment class, as the navigation names it. */
  category: string;
  route: string;
  tasks: Task[];
  sources: Record<string, { text: string; url: string }>;
}
/** Intervals for a checklist, or one of the two other sheets. */
export type Sheet = string[] | 'sources' | 'supplies';

export interface Options {
  facility: string;
  paper: string;
}

let products: Promise<Product[]> | undefined;

export function loadProducts(): Promise<Product[]> {
  products ??= fetch(`${import.meta.env.BASE_URL.replace(/\/$/, '')}/maintenance.json`)
    .then((r) => {
      if (!r.ok) throw new Error(`The equipment data could not be loaded (${r.status}).`);
      return r.json() as Promise<Product[]>;
    })
    .catch((error) => {
      products = undefined;
      throw error;
    });
  return products;
}

let worker: Worker | undefined;
let nextId = 1;

function compilePdf(model: object): Promise<Uint8Array<ArrayBuffer>> {
  worker ??= new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
  const target = worker;
  const id = nextId++;
  return new Promise((resolve, reject) => {
    const done = () => {
      target.removeEventListener('message', onMessage);
      target.removeEventListener('error', onError);
    };
    const onMessage = (event: MessageEvent) => {
      if (event.data.id !== id) return;
      done();
      if (event.data.error) reject(new Error(event.data.error));
      else resolve(event.data.pdf);
    };
    const onError = () => {
      done();
      worker = undefined;
      reject(new Error('The PDF engine could not start in this browser.'));
    };
    target.addEventListener('message', onMessage);
    target.addEventListener('error', onError);
    target.postMessage({ id, model });
  });
}

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

/** Saves reminders for every dated interval that has a date. */
export function downloadCalendar(
  selected: Product[],
  dates: Record<string, string>,
  facility: string,
): void {
  const calendar = buildCalendar(selected, { dates, facility, site: import.meta.env.SITE, stamp: new Date() });
  if (calendar) save(new Blob([calendar], { type: 'text/calendar;charset=utf-8' }), 'maintenance-reminders.ics');
}

/** Builds a checklist or another sheet and saves it. */
export async function download(
  selected: Product[],
  what: Sheet,
  options: Options,
  format: 'pdf' | 'tex',
): Promise<void> {
  const now = new Date();
  const date = [now.getFullYear(), now.getMonth() + 1, now.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('-');
  const settings = { ...options, date, site: import.meta.env.SITE };
  const model =
    what === 'sources'
      ? buildSources(selected, settings)
      : what === 'supplies'
        ? buildSupplies(selected, settings)
        : buildChecklist(selected, { ...settings, intervals: what });
  const blob =
    format === 'pdf'
      ? new Blob([await compilePdf(model)], { type: 'application/pdf' })
      : new Blob([toTex(model)], { type: 'application/x-tex' });
  save(blob, `${fileStem(model)}.${format}`);
}
