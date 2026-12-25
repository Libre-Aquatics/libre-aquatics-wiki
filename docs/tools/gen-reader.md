---
title: GEN file reader
seoTitle: GEN file reader (swim race results)
schemaType: none
noindex: false
description: >-
  This free in-browser reader opens the GEN race files that swim timing systems write for Hy-Tek
  Meet Manager. It shows places, splits, backups and reactions.
tags:
  - Software
  - Timing
  - Reference
---

<!--
Notes on the GEN file reader.

Built 24 December 2026. src/lib/timing/gen.mjs parses, validates and writes the CSV, src/components/TimingViews.tsx
draws the Race and Export tabs, and SdifReader.tsx runs them with format="gen". Tests: node --test
scripts/test-timing.mjs. Sample: scripts/timing-make-sample.mjs, an invented race. The code was written from
Hy-Tek's sheet, not from any other program that reads the format.

Points met while building this:
- The file has no distance, so a split cannot be labelled 50 or 100. They are numbered.
- The file does not say if lanes start at 0 or 1. The person chooses.
- Ten lane lines draw a note and not an error, because ALGE describes an older form for up to 10 lanes and its layout
  has not been seen.
- Places are compared with the final times. A lane with a time and no place may have been counted or left
  out, so either order passes.

An SCH file dropped here gets a message, because its layout is not known. See docs/software/file-formats/sch.md.
-->

The GEN file reader opens the [GEN](../software/file-formats/gen.md) file that a swim timing program writes for
each race, and shows the places, times, splits, backups and reaction times by lane. Hy-Tek's Meet Manager
collects these files from a shared folder, and an operator can use the reader to see what is in one
before or after it is imported.

The file is read inside your browser. It is not uploaded, sent anywhere or saved, and closing the page
discards it.

<div class="sdif-reader" data-sdif-reader="full" data-format="gen" data-sample-href="/assets/003-014-02P0021.gen">
<p><em>The reader needs JavaScript. With it turned off, the format itself is described on the <a href="/software/file-formats/gen/">GEN</a> page.</em></p>
</div>

## Using it

Drop a `.gen` or `.ge2` file on the box above or choose one from your computer. A `.zip` of a whole session
also works, and lists its races to pick from. The sample file is an invented heat in which one split has been
altered.

The reader has four views:

- Race lists the lanes in use, by lane or by place. Splits are running times, each with the interval
  since the one before. Selecting a lane opens its line in the file.
- Raw data shows each line field by field, with the characters stored there and what they mean.
- Validation lists errors, warnings and notes, each linked to its line.
- Export writes one row per lane to a CSV file for a spreadsheet, with the final time also given in seconds.

The data set and race number are taken from the file name, so a file that has been renamed shows neither.

## Lane numbers

A GEN file lists its lanes in order without numbering them. The reader starts at 1. For a pool numbered 0 to 9,
change the Lane numbers menu to start at 0, and the export will use the same numbers. The menu is fixed when line 11 or 12 is in
use, since such a pool cannot be numbered 0 to 9.

## What it checks

- the number of lines, and of fields in each line, so that a missing or extra semicolon shows
- times that cannot be read, including any written with minutes
- splits that do not increase
- a place or a split with no final time, and a final time with no place
- places that do not agree with the order of the times
- a file name whose event, heat or round differs from the first line
- backup times more than 0.30 seconds from the final time, given as a note

A split that is blank is only a note, because a missed touch leaves one. The format has no checksum, so a
time changed after the race cannot be detected.

Hy-Tek does not say how strictly Meet Manager applies its own layout. A file with an error here might still import,
and one without might be refused if it does not match the heat.

## When a file holds something new

If a file has more fields than the layout, a round letter the reader does not know, or a file version other than
`100` and `110`, a note above the race asks for an email to info@libreaquatics.org. The link opens a message
in your own mail program that says which fields they are, and nothing is sent until you send it.

## Limits

The file does not hold swimmers' names, the distance or the stroke, so the reader cannot show them. It does not
write or repair files. It also does not open the [SCH](../software/file-formats/sch.md) schedule that Meet
Manager writes for the timer, because no description of that format has been found.

## See also

- [GEN](../software/file-formats/gen.md): the format, field by field
- [Generic network file sharing](../software/file-formats/generic-network-file-sharing.md): the Meet Manager
  interface that uses these files
- [HY3 file reader](hy3-reader.md) and [CL2 file reader](cl2-reader.md): the readers for the results of a whole meet
- [Tools](index.md): the tools overview
