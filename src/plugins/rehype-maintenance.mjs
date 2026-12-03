/*
 * Puts a small checklist bar at the end of an article's "Care and maintenance"
 * section when its front matter has `maintenance:` tasks: a download button, a menu of
 * the checklists, supplies and sources sheets, a switch that puts the product on the reader's
 * equipment list, and a link to the tool. It stays one line however many intervals there are. The bar is hidden until MaintenancePanel.astro's script makes it work, so a reader
 * without JavaScript sees the section as written. scripts/check-links.mjs fails a page
 * that has tasks and no such section.
 */
import path from 'node:path';
import { availableIntervals } from '../lib/maintenance/checklist.mjs';
import { hasSupplies } from '../lib/maintenance/supplies.mjs';

const el = (tagName, properties, ...children) => ({
  type: 'element',
  tagName,
  properties,
  children: children.map((c) => (typeof c === 'string' ? { type: 'text', value: c } : c)),
});

const textOf = (node) =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');

const option = (value, label) => el('option', { value }, label);

function bar(id, tasks, toolHref) {
  return el(
    'div',
    {
      className: ['maint-bar'],
      role: 'group',
      ariaLabel: 'Maintenance checklist',
      dataPagefindIgnore: '',
      dataMaintenancePanel: id,
      hidden: true,
    },
    el('button', { type: 'button', className: ['maint-button'], dataDownload: '' }, 'Download PDF'),
    el(
      'select',
      { ariaLabel: 'Checklist to download', dataChoice: '' },
      ...availableIntervals([{ tasks }]).map((i) => option(i.id, i.short)),
      ...(hasSupplies(tasks) ? [option('supplies', 'Supplies')] : []),
      option('sources', 'Sources'),
    ),
    el(
      'button',
      { type: 'button', className: ['maint-switch'], role: 'switch', ariaChecked: 'false', dataToggle: '' },
      el('span', { className: ['maint-switch__track'], ariaHidden: 'true' }),
      'In my equipment',
    ),
    el('a', { className: ['maint-button', 'maint-bar__tool'], href: toolHref }, 'Open the checklist tool'),
    el('p', { className: ['maint-error'], role: 'alert', dataError: '' }),
  );
}

/** The `version` option astro.config.mjs passes is not read here; it keeps Astro's cache honest. */
export default function rehypeMaintenance({ docsDir, base }) {
  const docsRoot = path.resolve(docsDir);
  const toolHref = `${base.replace(/\/$/, '')}/tools/maintenance-checklists/`;

  return function transform(tree, file) {
    const tasks = file.data.astro?.frontmatter?.maintenance;
    if (!Array.isArray(tasks)) return;
    const start = tree.children.findIndex(
      (n) => n.tagName === 'h2' && textOf(n).trim() === 'Care and maintenance',
    );
    if (start < 0) return;
    let end = start + 1;
    while (end < tree.children.length && !['h2', 'section'].includes(tree.children[end].tagName)) end++;
    const id = path
      .relative(docsRoot, file.history[0] ?? file.path)
      .split(path.sep)
      .join('/')
      .replace(/\.md$/, '');
    tree.children.splice(end, 0, bar(id, tasks, toolHref));
  };
}
