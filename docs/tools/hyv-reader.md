---
title: HYV file reader
seoTitle: HYV file reader (Hy-Tek meet events)
schemaType: none
noindex: false
description: >-
  This free in-browser reader opens Hy-Tek HYV event files, old and new. It lists a meet's
  events, fees and qualifying times, and tests the check code.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Notes on the HYV file reader.

Built 24 December 2026 with the EV3 reader; the notes on docs/tools/ev3-reader.md cover the code,
tests, samples and checks for both. The layout is on docs/software/file-formats/hyv.md.

Points that belong to HYV alone:
- Layouts A and B stop after field 12 and C runs to 18. The reader goes by the length of each line
  and warns where that disagrees with the letter.
- The three pairs of limits follow the meet's course round the cycle yards, long course, short course
  metres. With the course blank there is no way to name them, so they are left unnamed.
- Meet field 7 has never held anything in a real file, so any content there raises the "something
  new" note. The note gives the place only, since the content could be anything.
- An event comment is shown under the event. Meet Manager prints it as the sponsor.
-->

The HYV file reader opens a Hy-Tek [HYV](../software/file-formats/hyv.md) file and lists the events of
the meet it describes, with their ages, fees and qualifying times. HYV is the older of the two event
files that Meet Manager exports for Team Manager,[^eventtm] and archived meets from before the
[EV3](../software/file-formats/ev3.md) have only this one. It holds no swimmers or results.

The file is read inside your browser. It is not uploaded, sent anywhere or saved, and closing the
page discards it.

<div class="sdif-reader" data-sdif-reader="full" data-format="hyv" data-sample-href="/assets/hyv-sample.hyv">
<p><em>The reader needs JavaScript. With it turned off, the format itself is described on the <a href="/software/file-formats/hyv/">HYV</a> page.</em></p>
</div>

## Using it

Drop an `.hyv` file on the box above, or the `.zip` it came in. The sample file is the same invented
meet as the [EV3 file reader](ev3-reader.md)'s, and its meet name was altered after the check code was
written.

The Events view gives the age-up date and the file's layout, then every event in one table, because an
HYV does not say which session an event is in. Where the meet's zip also holds an EV3, that file has
the sessions, the entry limits and the deadline. Selecting an event number opens its line in the
Records view, which shows each field with its number, raw characters and meaning. Validation lists
problems, and Export writes a CSV file with one row for each event line.

## Old and new layouts

Three layouts of event line are in use, marked by a letter in the meet line. The first two, `A` and
`B`, give qualifying times in the meet's own course only. Layout `C` adds times for the other two
courses and a division. The reader opens all three and shows which one a file uses.

The file does not label the courses of its qualifying times. They start with the meet's course and
follow a fixed order, so the reader works out each one and names it.[^swimparse] If the meet line has no
course, the times are shown as "Course not stated".

Each limit is put in words. An entry has to be at the time or faster where the table says "or faster",
and slower than the time where it says "slower than".

## What it checks

- the check code at the end of the meet line
- the number of fields in each event line, against the layout letter
- dates, times, ages and codes that cannot be read or are not known
- a missing meet course
- pairs of limits that no entry could meet
- age ranges that run backwards, and event numbers used twice

The check code protects the meet line and none of the events. It can also miss a small change, such as
one digit of a date, because the sum behind it is divided and rounded down.

## When a file holds something new

Field 7 of the meet line has no known use and is blank in every file seen. If a file has anything
there, or uses a layout letter or a code the reader does not know, a note above the events asks for
an email to info@libreaquatics.org. The message it prepares names the field, not its contents where
the purpose is unknown, and leaves out the meet and the file name. Nothing is sent until you send it.

## Limits

Hy-Tek has published no HYV specification. The reader follows the layout in the
[HYV](../software/file-formats/hyv.md) article, which says how each field was worked out. It reads
files only, and does not convert an HYV to an EV3 or correct a wrong check code.

## See also

- [HYV](../software/file-formats/hyv.md): the format, field by field
- [EV3 file reader](ev3-reader.md): the reader for the newer file in the same export
- [CL2 file reader](cl2-reader.md): the reader for Hy-Tek CL2 results and entries
- [Team Manager](../software/team-management/hy-tek-team-manager.md): the program that imports HYV
- [Tools](index.md): the tools overview

## References

[^eventtm]: [HY-TEK, Export events for TEAM MANAGER](https://hytek.active.com/user_guides_html/swmm8/exporteventfortm.htm) (Meet Manager 8 user guide).
[^swimparse]: [g0rgonus, swimparse](https://github.com/g0rgonus/swimparse) (JavaScript; notes on course order in src/setup.js).
