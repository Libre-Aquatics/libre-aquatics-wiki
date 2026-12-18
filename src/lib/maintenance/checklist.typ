// Layout of the checklist and sources PDFs, in the wiki's look (src/styles/wiki.css):
// light serif headings over a rule, sans text, grey table borders and header cells.
// The model built by checklist.mjs arrives as JSON through sys.inputs, so nothing the
// reader typed is ever parsed as Typst markup.
#let m = json(bytes(sys.inputs.at("model")))

// Light colours from the shared @libre-aquatics/style tokens, passed in by typst.mjs.
#let colors = json(bytes(sys.inputs.at("colors")))
#let fg = rgb(colors.fg)
#let muted = rgb(colors.muted)
#let border = rgb(colors.border)
#let panel = rgb(colors.panel)
#let titlebar = rgb(colors.titlebar)
#let link-blue = rgb(colors.link)

#let logo(height) = image(
  bytes(sys.inputs.at("logo")),
  format: "svg",
  height: height,
  alt: "Libre Aquatics Wiki logo",
)

#set document(title: m.title, author: "Libre Aquatics Wiki", date: none)
#set text(font: "Noto Sans", size: 9.5pt, lang: "en", fill: fg)
#set page(
  paper: m.paper,
  flipped: true,
  // As thin as common office printers allow; the footer stays 7 mm off the edge.
  margin: (x: 8mm, top: 8mm, bottom: 12mm),
  footer-descent: 1.5mm,
  footer: context {
    set text(size: 7.5pt, fill: muted)
    grid(
      columns: (auto, 1fr, auto),
      column-gutter: 4pt,
      align: horizon,
      logo(9pt),
      [Libre Aquatics Wiki#if m.date != "" [, #m.date]],
      [Page #counter(page).display() of #counter(page).final().first()],
    )
  },
)
#set par(leading: 0.55em)
#show link: set text(fill: link-blue)
#set table(
  stroke: 0.6pt + border,
  inset: (x: 5pt, y: 4.5pt),
  fill: (_, row) => if row == 0 { panel },
)

#show heading: set text(font: "Noto Serif", weight: "regular")
#show heading.where(level: 1): it => block(below: 5pt, text(size: 19pt, it.body))
#show heading.where(level: 2): it => block(
  width: 100%,
  above: 14pt,
  below: 8pt,
  stroke: (bottom: 0.6pt + border),
  inset: (bottom: 3pt),
  text(size: 14pt, it.body),
)

// Reports where a box or line landed, for forms.mjs to put a form field there.
#let form-field(kind, label, width, height) = place(top + left, context {
  let at = here().position()
  [#metadata((
    kind: kind,
    label: label,
    page: at.page,
    x: at.x.pt(),
    y: at.y.pt(),
    width: width.pt(),
    height: height.pt(),
  )) <form-field>]
})

#let tick(label) = box(width: 9pt, height: 9pt, stroke: 0.7pt + fg, form-field("check", label, 9pt, 9pt))
#let field(label) = {
  label
  [ ]
  box(
    width: 1fr,
    height: 12pt,
    stroke: (bottom: 0.6pt + muted),
    layout(size => form-field("text", label, size.width, size.height)),
  )
}

#let reference(label, url) = if url != "" { link(url, label) } else { label }

// A task, with the condition it applies under in grey beneath it.
#let task-cell(t) = if t.when != "" {
  t.text
  linebreak()
  text(size: 8pt, fill: muted, t.when)
} else { t.text }

// Source numbers, one to a line, each with its document's year in small type.
#let source-cell(t) = text(size: 8pt, fill: muted, t.cites.zip(t.years).map(((n, y)) => {
  str(n)
  if y != "" { text(size: 6pt)[ (#y)] }
}).join(linebreak()))

// One table per checklist. The product row is a header too, so it repeats with the
// column headings when a product's tasks run on to the next page.
#let section-table(s) = {
  let notes = s.products.any(p => p.tasks.any(t => t.note != ""))
  let columns = if notes { (38pt, 2fr, 1fr, 46pt) } else { (38pt, 1fr, 46pt) }
  table(
    columns: columns,
    align: (col, _) => if col == 0 { center + horizon } else { left + horizon },
    table.header([*Done*], [*Task*], ..if notes { ([*Note*],) }, [*Source*]),
    ..for p in s.products {
      (
        table.header(
          level: 2,
          table.cell(
            colspan: columns.len(),
            align: left + horizon,
            fill: titlebar,
            text(font: "Noto Serif", size: 10.5pt, p.title),
          ),
        ),
      )
      for t in p.tasks {
        (tick("Done: " + p.title + ": " + t.text), task-cell(t))
        if notes { (text(size: 8pt, fill: muted, t.note),) }
        (source-cell(t),)
      }
    },
  )
}

#grid(
  columns: (auto, 1fr, auto),
  gutter: 9pt,
  align: horizon,
  logo(32pt),
  [
    = #m.title
    #text(size: 8.5pt, style: "italic", fill: muted)[From Libre Aquatics Wiki, the free aquatics reference]
  ],
  // The code's own quiet border is part of the 15 mm.
  grid(
    columns: (auto, auto),
    align: horizon,
    column-gutter: 3pt,
    text(size: 7.5pt, fill: muted, m.qr.caption),
    link(
      m.qr.url,
      image(bytes(sys.inputs.at("qr")), format: "svg", height: 15mm, alt: "QR code: " + m.qr.caption + ", " + m.qr.url),
    ),
  ),
)
#block(above: 3pt, below: 8pt, line(length: 100%, stroke: 0.6pt + border))

#if m.kind == "sources" {
  if m.facility != "" { par(m.facility) }
  table(
    columns: (auto, 3fr, 2fr),
    table.header([*No.*], [*Source*], [*Used for*]),
    ..m.sources.enumerate().map(((i, s)) => (
      [#(i + 1)],
      {
        s.text
        if s.url != "" {
          linebreak()
          text(size: 8pt, link(s.url))
        }
      },
      s.products.join("; "),
    )).flatten(),
  )
  heading(level: 2)[Wiki articles]
  for p in m.pages {
    [#p.text: #link(p.url)]
    parbreak()
  }
} else if m.kind == "supplies" {
  if m.facility != "" { par(m.facility) }
  table(
    columns: (38pt, 1fr, 2fr),
    align: (col, _) => if col == 0 { center + horizon } else { left + horizon },
    table.header([*Have*], [*Item*], [*Used for*]),
    ..for r in m.rows {
      (
        tick("Have: " + r.label),
        reference(r.label, r.url),
        for u in r.uses {
          [#u.product #text(size: 8pt, fill: muted)[(#u.when)] \ ]
        },
      )
    },
  )
} else {
  grid(
    columns: if m.facility != "" { (1.2fr, 1fr, 1.2fr) } else { (1fr, 1fr) },
    gutter: 14pt,
    ..if m.facility != "" { ([Facility: #m.facility],) },
    field("Date"),
    field("Completed by"),
  )
  v(2pt)
  for (i, s) in m.sections.enumerate() {
    if i > 0 { pagebreak(weak: true) }
    if m.sections.len() > 1 { heading(level: 2, s.label) }
    section-table(s)
  }
}

#v(4pt)
#[
  #set text(size: 8pt, fill: muted)
  #for n in m.notices {
    n
    parbreak()
  }
]
