// Lays form fields over a compiled PDF. Typst has no form fields of its own, so
// checklist.typ draws the boxes and lines and reports where each one landed, and
// pdf-lib puts an invisible field on top. Printed pages look the same either way.
import { PDFDocument, PDFHexString, PDFName } from '@cantoo/pdf-lib';

/**
 * @param {Uint8Array} pdf
 * @param {{ kind: 'check' | 'text', label: string, page: number, x: number, y: number, width: number, height: number }[]} fields
 *   in points from the top left corner of the page, pages from 1
 * @returns {Promise<Uint8Array>}
 */
export async function addFormFields(pdf, fields) {
  if (fields.length === 0) return pdf;
  // Infinity turns off pdf-lib's pauses for the event loop, which made a long file
  // take several times as long. This runs in a worker, so nothing is waiting.
  const doc = await PDFDocument.load(pdf, { updateMetadata: false, parseSpeed: Infinity });
  const form = doc.getForm();
  const pages = doc.getPages();
  // Both must be named as absent, or pdf-lib draws a black frame and a white fill.
  const bare = { borderWidth: 0, borderColor: undefined, backgroundColor: undefined };

  fields.forEach((f, i) => {
    const page = pages[f.page - 1];
    // Names grouped by page keep pdf-lib's check for duplicates short.
    const name = `page${f.page}.field${i + 1}`;
    const field = f.kind === 'check' ? form.createCheckBox(name) : form.createTextField(name);
    field.addToPage(page, {
      x: f.x,
      y: page.getHeight() - f.y - f.height,
      width: f.width,
      height: f.height,
      ...bare,
    });
    if (f.kind === 'text') field.setFontSize(9);
    // What a screen reader says for the field.
    field.acroField.dict.set(PDFName.of('TU'), PDFHexString.fromText(f.label));
  });
  return doc.save({ objectsPerTick: Infinity });
}
