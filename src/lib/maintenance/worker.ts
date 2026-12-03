// Web Worker that compiles checklists, so the page stays responsive. The engine is
// fetched from this site the first time a PDF is asked for, and not before.
import wasmUrl from '@myriaddreamin/typst-ts-web-compiler/wasm?url';
import regularUrl from './fonts/NotoSans-Regular.ttf?url';
import boldUrl from './fonts/NotoSans-Bold.ttf?url';
import italicUrl from './fonts/NotoSans-Italic.ttf?url';
import serifUrl from './fonts/NotoSerif-Regular.ttf?url';
import template from './checklist.typ?raw';
import { createPdfCompiler } from './typst.mjs';

// The site's own logo file (public/assets/), so the PDFs follow it if it changes.
const logoUrl = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/assets/logo.svg`;

async function bytes(url: string): Promise<Uint8Array<ArrayBuffer>> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`The PDF engine could not be downloaded (${response.status}).`);
  return new Uint8Array(await response.arrayBuffer());
}

let compilerPromise: ReturnType<typeof createPdfCompiler> | undefined;

function compiler() {
  compilerPromise ??= Promise.all([wasmUrl, logoUrl, regularUrl, boldUrl, italicUrl, serifUrl].map(bytes))
    .then(([wasm, logo, ...fonts]) =>
      createPdfCompiler({ wasm, fonts, template, logo: new TextDecoder().decode(logo) }),
    )
    .catch((error) => {
      compilerPromise = undefined; // a failed download can be retried
      throw error;
    });
  return compilerPromise;
}

self.addEventListener('message', async (event: MessageEvent<{ id: number; model: object }>) => {
  const { id, model } = event.data;
  try {
    const compile = await compiler();
    self.postMessage({ id, pdf: await compile(model) });
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : String(error) });
  }
});
