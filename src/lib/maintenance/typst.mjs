// Compiles a checklist model to PDF bytes, with form fields on its boxes and lines. Used by the Web Worker in the browser
// and by scripts/test-maintenance.mjs in Node; the caller supplies the files.
import { createTypstCompiler } from '@myriaddreamin/typst.ts/compiler';
import { renderSVG } from 'uqr';
import { addFormFields } from './forms.mjs';
import { disableDefaultFontAssets, loadFonts } from '@myriaddreamin/typst.ts/options.init';
import { light } from '../colors.mjs';

/**
 * @param {{ wasm: BufferSource, fonts: Uint8Array[], template: string, logo: string }} files
 * @returns {Promise<(model: object) => Promise<Uint8Array>>}
 */
export async function createPdfCompiler({ wasm, fonts, template, logo }) {
  const compiler = createTypstCompiler();
  await compiler.init({
    getModule: () => wasm,
    // Without this typst.ts downloads its default fonts from a CDN.
    beforeBuild: [disableDefaultFontAssets(), loadFonts(fonts, { assets: false })],
  });
  compiler.addSource('/main.typ', template);
  return async (model) => {
    const inputs = {
      model: JSON.stringify(model),
      colors: JSON.stringify(light),
      logo,
      qr: renderSVG(model.qr.url, { ecc: 'L', border: 2 }),
    };
    const { pdf, fields } = await compiler.runWithWorld({ mainFilePath: '/main.typ', inputs }, async (world) => {
      const { hasError, diagnostics } = await world.compile({ diagnostics: 'full' });
      if (hasError) {
        throw new Error(diagnostics?.map((d) => d.message).join('; ') || 'The PDF could not be compiled.');
      }
      return {
        fields: await world.query({ selector: '<form-field>', field: 'value' }),
        pdf: (await world.pdf({ diagnostics: 'full' })).result,
      };
    });
    return addFormFields(pdf, fields);
  };
}
