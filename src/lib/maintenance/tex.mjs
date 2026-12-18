// The checklist as a self-contained LaTeX document. Written for pdfLaTeX, XeLaTeX
// or LuaLaTeX; every package is in a standard TeX Live.

import { latexHex, light } from '../colors.mjs';

const SPECIAL = {
  '\\': '\\textbackslash{}',
  '{': '\\{',
  '}': '\\}',
  '$': '\\$',
  '&': '\\&',
  '#': '\\#',
  '%': '\\%',
  '_': '\\_',
  '~': '\\textasciitilde{}',
  '^': '\\textasciicircum{}',
  '<': '\\textless{}',
  '>': '\\textgreater{}',
  '|': '\\textbar{}',
  '"': '\\textquotedbl{}',
  '[': '{[}',
  ']': '{]}',
  '–': '--',
  '“': '\\textquotedblleft{}',
  '”': '\\textquotedblright{}',
  '‘': '\\textquoteleft{}',
  '’': '\\textquoteright{}',
  '°': '\\textdegree{}',
  'Ω': '\\textohm{}',
  'µ': '\\textmu{}',
  '×': '\\texttimes{}',
  '½': '\\textonehalf{}',
};

/** Plain text made safe to place anywhere in a LaTeX document. */
export function escapeTex(text) {
  return String(text)
    .replace(/[\u0000-\u001f\u007f]+/g, ' ')
    .replace(/[\s\S]/gu, (c) => SPECIAL[c] ?? c);
}

/** A URL for \qrcode, whose argument takes \# \% and so on for the special characters. */
const escapeQr = (url) => url.replace(/[%#&_$]/g, (c) => `\\${c}`);

/** A URL for \href: percent-encode what is not URL-safe, then escape what TeX acts on. */
function escapeUrl(url) {
  return url
    .replace(/[^A-Za-z0-9\-._:/?#@!$&'()*+,;=%]/gu, (c) => (c === '~' ? '%7E' : encodeURIComponent(c)))
    .replace(/[%#&_$]/g, (c) => `\\${c}`);
}

function sectionTable(section) {
  const notes = section.products.some((p) => p.tasks.some((t) => t.note));
  const width = notes ? 4 : 3;
  const rows = section.products.flatMap((p) => [
    `\\rowcolor{titlebar}\\multicolumn{${width}}{|l|}{\\rmfamily ${escapeTex(p.title)}} \\\\* \\hline`,
    ...p.tasks.map((t) => {
      const note = notes ? ` & {\\footnotesize\\color{muted} ${escapeTex(t.note)}}` : '';
      const when = t.when ? ` \\newline {\\footnotesize\\color{muted} ${escapeTex(t.when)}}` : '';
      const cites = t.cites
        .map((n, i) => (t.years[i] ? `${n} {\\scriptsize (${t.years[i]})}` : `${n}`))
        .join(' \\newline ');
      return `$\\square$ & ${escapeTex(t.text)}${when}${note} & {\\footnotesize\\color{muted} ${cites}} \\\\ \\hline`;
    }),
  ]);
  return [
    `\\begin{xltabular}{\\linewidth}{|c|X|${notes ? 'p{8cm}|' : ''}p{1.5cm}|}`,
    '\\hline',
    `\\rowcolor{panel}\\textbf{Done} & \\textbf{Task} & ${notes ? '\\textbf{Note} & ' : ''}\\textbf{Source} \\\\ \\hline`,
    '\\endhead',
    ...rows,
    '\\end{xltabular}',
  ].join('\n');
}

const reference = ({ text, url }) =>
  url ? `\\href{${escapeUrl(url)}}{${escapeTex(text)}}` : escapeTex(text);

export function toTex(model) {
  const body = { sources: sourcesBody, supplies: suppliesBody, checklist: checklistBody }[model.kind](model);
  const notices = model.notices.map((n) => `${escapeTex(n)}\\par`).join('\n');
  return page(model, `${body}\n\\medskip\n{\\footnotesize\\color{muted}\n${notices}\n}`);
}

function sourcesBody(model) {
  const rows = model.sources.map((s, i) => {
    const url = s.url ? ` \\newline {\\footnotesize\\href{${escapeUrl(s.url)}}{\\nolinkurl{${escapeUrl(s.url)}}}}` : '';
    return `${i + 1} & ${escapeTex(s.text)}${url} & ${escapeTex(s.products.join('; '))} \\\\ \\hline`;
  });
  return [
    model.facility ? `${escapeTex(model.facility)}\\par\\medskip` : '',
    '\\begin{xltabular}{\\linewidth}{|l|X|p{8cm}|}',
    '\\hline',
    '\\rowcolor{panel}\\textbf{No.} & \\textbf{Source} & \\textbf{Used for} \\\\ \\hline',
    '\\endhead',
    ...rows,
    '\\end{xltabular}',
    '\\section*{Wiki articles}',
    ...model.pages.map((p) => `${reference(p)}\\par`),
  ].join('\n');
}

function suppliesBody(model) {
  const rows = model.rows.map((r) => {
    const uses = r.uses.map((u) => `${escapeTex(u.product)} {\\footnotesize\\color{muted}(${escapeTex(u.when)})}`);
    return `$\\square$ & ${reference({ text: r.label, url: r.url })} & ${uses.join(' \\newline ')} \\\\ \\hline`;
  });
  return [
    model.facility ? `${escapeTex(model.facility)}\\par\\medskip` : '',
    '\\begin{xltabular}{\\linewidth}{|c|p{8cm}|X|}',
    '\\hline',
    '\\rowcolor{panel}\\textbf{Have} & \\textbf{Item} & \\textbf{Used for} \\\\ \\hline',
    '\\endhead',
    ...rows,
    '\\end{xltabular}',
  ].join('\n');
}

function checklistBody(model) {
  const body = [
    `${model.facility ? `Facility: ${escapeTex(model.facility)}\\hfill ` : ''}Date \\rule{4.5cm}{0.4pt}\\hfill Completed by \\rule{6cm}{0.4pt}\\par`,
  ];
  model.sections.forEach((s, i) => {
    if (i > 0) body.push('\\clearpage');
    if (model.sections.length > 1) body.push(`\\section*{${escapeTex(s.label)}}`);
    body.push(sectionTable(s));
  });
  return body.join('\n');
}

// public/assets/logo.svg redrawn, so the file needs no image beside it: a disc and
// three waves on the SVG's 32-unit square, with y pointing up.
const LOGO = [
  '\\begin{tikzpicture}[x=0.035cm,y=0.035cm]',
  '\\fill[logo] (16,16) circle (16);',
  ...['20.75', '15.25', '9.75'].map(
    (y) =>
      `\\draw[white,line width=2.2pt,line cap=round] (7.75,${y}) .. controls +(1.833,2) and +(-1.833,2) .. ++(5.5,0) .. controls +(1.833,-2) and +(-1.833,-2) .. ++(5.5,0) .. controls +(1.833,2) and +(-1.833,2) .. ++(5.5,0);`,
  ),
  '\\end{tikzpicture}',
].join('\n');

function page(model, body) {
  return `% Maintenance checklist from Libre Aquatics Wiki (CC BY-SA 4.0).
% Compile with pdfLaTeX, XeLaTeX or LuaLaTeX.
\\documentclass[10pt,${model.paper === 'a4' ? 'a4paper' : 'letterpaper'}]{article}
\\usepackage{iftex}
\\ifPDFTeX
  \\usepackage[utf8]{inputenc}
  \\usepackage[T1]{fontenc}
\\fi
\\usepackage{textcomp}
\\usepackage[landscape,hmargin=8mm,top=8mm,bottom=12mm,footskip=5mm]{geometry}
\\usepackage{amssymb}
\\usepackage[table]{xcolor}
\\usepackage{titlesec}
\\usepackage{xltabular}
\\usepackage{tikz}
\\usepackage{fancyhdr}
\\usepackage{qrcode}
\\usepackage[hidelinks]{hyperref}
\\definecolor{border}{HTML}{${latexHex(light.border)}}
\\definecolor{panel}{HTML}{${latexHex(light.panel)}}
\\definecolor{titlebar}{HTML}{${latexHex(light.titlebar)}}
\\definecolor{logo}{HTML}{3F51B5}
\\definecolor{muted}{HTML}{${latexHex(light.muted)}}
\\arrayrulecolor{border}
\\renewcommand{\\familydefault}{\\sfdefault}
\\titleformat*{\\section}{\\rmfamily\\Large}
\\titleformat*{\\subsection}{\\rmfamily\\large}
\\setlength{\\tabcolsep}{3pt}
\\setlength{\\parindent}{0pt}
\\renewcommand{\\arraystretch}{1.4}
\\newcommand{\\wikilogo}{${LOGO}}
\\pagestyle{fancy}
\\fancyhf{}
\\renewcommand{\\headrulewidth}{0pt}
\\fancyfoot[L]{\\footnotesize\\color{muted}\\raisebox{-2pt}{\\scalebox{0.28}{\\wikilogo}} Libre Aquatics Wiki${model.date ? `, ${escapeTex(model.date)}` : ''}}
\\fancyfoot[R]{\\footnotesize\\color{muted}Page \\thepage}
\\begin{document}
\\begin{minipage}[c]{1.4cm}\\wikilogo\\end{minipage}%
\\begin{minipage}[c]{\\dimexpr\\linewidth-5.6cm}
{\\rmfamily\\LARGE ${escapeTex(model.title)}\\par}
{\\small\\itshape\\color{muted} From Libre Aquatics Wiki, the free aquatics reference\\par}
\\end{minipage}%
\\begin{minipage}[c]{4.2cm}\\raggedleft
{\\footnotesize\\color{muted}${escapeTex(model.qr.caption)}}\\ \\href{${escapeUrl(model.qr.url)}}{\\raisebox{-0.5\\height}{\\qrcode[nolink,level=L,height=13mm]{${escapeQr(model.qr.url)}}}}
\\end{minipage}\\par
{\\color{border}\\rule{\\linewidth}{0.6pt}\\par}
\\medskip
${body}
\\end{document}
`;
}
