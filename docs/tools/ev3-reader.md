---
title: EV3 file reader
seoTitle: EV3 file reader (Hy-Tek meet events)
schemaType: none
noindex: false
description: >-
  This free in-browser reader opens Hy-Tek EV3 event files. It shows a meet's sessions, events,
  fees and qualifying times, and tests the check code.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Notes on the EV3 file reader.

Built 24 December 2026 together with the HYV reader (docs/tools/hyv-reader.md), which uses the
same code. src/lib/events/fields.mjs holds the field tables, src/lib/events/events.mjs parses,
validates and writes the CSV, src/components/EventViews.tsx draws the Events and Export tabs, and
SdifReader.tsx runs both with format="ev3" and format="hyv". Tests: node --test
scripts/test-events.mjs. Samples: scripts/events-make-sample.mjs, one invented meet in both formats.

The layout and how each field was worked out are on docs/software/file-formats/ev3.md. Two things
came up while building this:
- The check code is a byte sum divided by 9 (7 in an HYV), so altering one digit of a date often
  leaves it the same. The first sample had a date altered by two days and still passed. The samples
  now alter the meet name.
- A diving limit is written in the form of a time (4:25.09). It is probably a score, but that has
  not been tested, so the reader shows it as written.

The reader was run over real files kept out of the repo in sources/samples/, and an EV3 and the HYV
from the same export gave the same events, fees and limits. scripts/validate-corpus.mjs and the
last test in test-events.mjs repeat that.

Not opened: SDIF's own fixed-width .ev3, and the .ev1 that Hy-Tek's track and field program writes,
whose line looks alike and has other fields. Both get a message naming what they are.
-->

The EV3 file reader opens a Hy-Tek [EV3](../software/file-formats/ev3.md) file and shows the meet it
describes: the sessions, the events with their fees and qualifying times, and the conditions of
entry. Meet Manager exports the file so that clubs can load a meet into Team Manager.[^eventtm] An EV3
lists events and holds no swimmers or results.

The file is read inside your browser. It is not uploaded, sent anywhere or saved, and closing the
page discards it.

<div class="sdif-reader" data-sdif-reader="full" data-format="ev3" data-sample-href="/assets/ev3-sample.ev3">
<p><em>The reader needs JavaScript. With it turned off, the format itself is described on the <a href="/software/file-formats/ev3/">EV3</a> page.</em></p>
</div>

## Using it

Drop an `.ev3` file on the box above or choose one from your computer. Meet Manager
puts the EV3 in a `.zip` with an [HYV](../software/file-formats/hyv.md), and the zip can be opened as it
is. The sample file is an invented two-day meet whose name was altered after its check code was
written.

The reader has four views:

- Events gives the meet's dates, deadline, entry limits and surcharges, then a table of events for
  each session. Selecting an event number opens its line in the file.
- Records shows every line, with each field's number, its raw characters and what they mean. A
  meaning that is not confirmed has a remark beside it.
- Validation lists errors, warnings and notes, each linked to its line.
- Export writes the events to a CSV file for a spreadsheet, one row for each event line.

## Reading the qualifying times

An EV3 has room for two times in each course. The reader puts them in words: "1:15.00 or faster" is a
standard to be met, and "slower than 1:15.00" keeps faster swimmers out. An event can have both, one
or neither.

The course line in the summary says how entry times from other courses are treated. The meet may take
only its own course, accept converted times, or set separate standards for all three courses. In the
last case the file does not say which course the meet is swum in, though each session shows its
own. Limits for diving events are shown as the file writes them, in the form of a time.

## What it checks

- the check code at the end of the meet line
- the number of fields in every line, allowing for the shorter meet lines of older versions
- dates, times, ages and codes that cannot be read or are not known
- pairs of limits that no entry could meet
- age ranges that run backwards, and event numbers used twice

Team Manager 8.0 Lite refuses a file whose check code is wrong. The code covers the meet line only, and it is
coarse: changing one digit of a date can leave it the same. A right code is therefore not proof that
the file is unaltered.

## When a file holds something new

A few parts of the format are still unexplained. If a file has a new value in meet field 14, a course
written as a lone `O`, a code the reader does not know or an unfamiliar number of fields, a note above
the events asks for an email to info@libreaquatics.org. The link opens a message in your own mail
program that names the fields and the version of the program. It leaves out the meet and the file
name, and nothing is sent until you send it.

## Limits

Hy-Tek has published no EV3 specification, so the reader relies on the layout worked out in the
[EV3](../software/file-formats/ev3.md) article. It does not write, convert or repair files. Two other
kinds of file are recognised and turned away: the fixed-width SDIF event file that shares the `.ev3`
extension,[^swimparse] and the event file of Hy-Tek's track and field program.

## See also

- [EV3](../software/file-formats/ev3.md): the format, field by field
- [HYV file reader](hyv-reader.md): the reader for the older file in the same export
- [HY3 file reader](hy3-reader.md): the reader for Hy-Tek results and entries
- [Meet Manager](../software/meet-management/hy-tek-meet-manager.md): the program that writes EV3
- [Tools](index.md): the tools overview

## References

[^eventtm]: [HY-TEK, Export events for TEAM MANAGER](https://hytek.active.com/user_guides_html/swmm8/exporteventfortm.htm) (Meet Manager 8 user guide).
[^swimparse]: [g0rgonus, swimparse](https://github.com/g0rgonus/swimparse) (JavaScript; notes on the two uses of .ev3).
