/*
 * Gives headerless Markdown tables proper row headers. A spec table written as
 *
 *   | | |
 *   |---|---|
 *   | Weight | 11.0 lb (5.0 kg) |
 *
 * renders with an empty <thead>, which screen readers announce as a header row
 * with no labels, and leaves each value with nothing to name it. For any table
 * whose header cells are all empty, this drops the <thead> and turns the first
 * cell of each body row into <th scope="row">, so "Weight" labels its value.
 * wiki.css keeps those cells looking like ordinary cells. Tables with any real
 * header text are left untouched.
 */

const isElement = (node, tagName) => node?.type === 'element' && node.tagName === tagName;

const hasText = (node) =>
  node.type === 'text' ? node.value.trim() !== '' : (node.children ?? []).some(hasText);

function fixTable(table) {
  const thead = table.children.find((c) => isElement(c, 'thead'));
  if (!thead || hasText(thead)) return;
  table.children = table.children.filter((c) => c !== thead);
  for (const section of table.children.filter((c) => isElement(c, 'tbody'))) {
    for (const row of section.children.filter((c) => isElement(c, 'tr'))) {
      const first = row.children.find((c) => c.type === 'element');
      if (isElement(first, 'td')) {
        first.tagName = 'th';
        first.properties = { ...first.properties, scope: 'row' };
      }
    }
  }
}

export default function rehypeHeaderlessTables() {
  return (tree) => {
    const walk = (node) => {
      if (isElement(node, 'table')) fixTable(node);
      for (const child of node.children ?? []) walk(child);
    };
    walk(tree);
  };
}
