// The wiki's colours from the shared @libre-aquatics/style tokens, for the places CSS can't
// reach: the checklist PDF and LaTeX files, the share-card images and the theme-color tags.
// Change a colour in the package, not here.
import tokens from '@libre-aquatics/style/tokens.json' with { type: 'json' };

export const light = tokens.color.light;
export const dark = tokens.color.dark;

/**
 * '#1b1c1d' -> [27, 28, 29]
 * @param {string} hex
 * @returns {[number, number, number]}
 */
export const rgb = (hex) => {
  const channel = (i) => parseInt(hex.slice(i, i + 2), 16);
  return [channel(1), channel(3), channel(5)];
};

/** '#a2a9b1' -> 'A2A9B1', for LaTeX's \definecolor{name}{HTML}{...} */
export const latexHex = (hex) => hex.slice(1).toUpperCase();
