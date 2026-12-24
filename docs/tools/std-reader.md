---
title: STD file reader
seoTitle: STD and ST2 file reader (time standards)
schemaType: none
noindex: false
description: >-
  This free in-browser reader opens Hy-Tek STD, ST2 and STB time standards files. It shows the
  standards for each course in a table and exports them to CSV.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Notes on the STD file reader.

Built 24 December 2026 with the REC reader; the notes on docs/tools/rec-reader.md cover the code, tests
and samples for both. The layout is on docs/software/file-formats/std.md.

Points that belong to STD alone:
- 260 or 320 bytes is decided by which size puts an event code at the start of every block. The length is
  not enough: the sample is 4160 bytes, which is a whole number of blocks at either size.
- The five bytes Meet Manager 8.0 leaves after an ST2 are allowed for, and any other remainder is
  reported.
- The order check compares neighbouring tags. It learns the direction from the file, because a pair of tags
  need not run from fast to slow, and it stays silent where the pair has no clear direction.
- The comparison of short and long course times allows a quarter either way. It was added after the
  September 2024 TUSS2024.STD was found to have 400 IM times against a 200 IM.
- Groups 1 to 3 are the slower-than side of a standard, seen on Team Manager 8.0's own screen.
-->

The STD file reader opens a Hy-Tek [STD](../software/file-formats/std.md) time standards file and shows
it as a table, with the events down the side and the standards across. It takes both sizes of file: the
`.std`, with room for 10 standards, and the `.st2`, with room for 12. Meet Manager and Team Manager load these
files so that they can compare swimmers' times with a set such as the USA Swimming motivational
standards.[^import]

The file is read inside your browser. It is not uploaded, sent anywhere or saved, and closing the
page discards it.

<div class="sdif-reader" data-sdif-reader="full" data-format="std" data-sample-href="/assets/std-sample.std">
<p><em>The reader needs JavaScript. With it turned off, the format itself is described on the <a href="/software/file-formats/std/">STD</a> page.</em></p>
</div>

## Using it

Drop an `.std` or `.st2` file on the box above or choose one from your computer. The `.stb` files of the
British Columbia summer league and a `.zip` with any of these inside can be opened too. The sample file
is an invented set of five standards, with one time that is faster than the harder standard beside it.

The reader has four views:

- Standards shows one course at a time, chosen from a menu, with the age groups in order. Each column is a
  standard, headed by its tag and description. Selecting an event opens its block in the file.
- Raw data shows each block field by field, with its position, the bytes stored there and what they mean.
  Empty slots are left out.
- Validation lists errors, warnings and notes, each linked to its block.
- Export writes a CSV file with one row for each event and course and one column for each standard.

## Two sizes of file

An `.std` is made of blocks of 260 bytes and an `.st2` of 320, but both begin with the letters `STD`. A
program that assumes the wrong size shows times under the wrong event. The reader goes by the contents and
not by the extension, so a renamed file still opens correctly, and the summary says which size was
found.

The count in the header is not reliable either. Some files include the header block in it and others count
the events alone. The reader reads to the end of the file and mentions the difference in a note.

## What it checks

- the count in the header against the number of blocks
- a last block that is incomplete, as in a file cut short
- times that cannot be read, and codes that are not known
- tags used twice, and times stored under a slot with no tag
- events listed twice, and age ranges that run backwards
- tags that no swim could earn, because the slower-than time is beyond the standard
- a time out of order between two standards that otherwise run from fast to slow, or slow to fast
- short course and long course metre times too far apart to be for the same event

The last two of these are signs of a typing mistake and are given as warnings. A version of the USA Swimming
standards that Hy-Tek supplied in 2024 has a fault of this kind: for boys aged 11–12, the long course times
for the 400 individual medley are stored under the 200. The format has no checksum, so the reader cannot tell whether a file was
changed after it was made.

## Slower-than times

A standard in Team Manager can have a slower-than time as well as the usual one, so that a tag covers a band of
swims.[^tmstd] Few files use them. Where one does, the reader lists the slower-than times under
the main table for the same course, and the CSV file gives them rows of their own. Meet Manager 8.0 leaves them out when it
imports the file.

## When a file holds something new

An unknown code, or data in a part of the block that is normally empty, brings up a note that
asks for an email to info@libreaquatics.org. The link opens a message in your own mail program that names
the positions and leaves out the file name and tags. Nothing is sent until you send it.

## Limits

Hy-Tek has published no STD specification, so the reader relies on the layout worked out in the
[STD](../software/file-formats/std.md) article. It does not write, convert or repair files, and it does not
check the standards against those a governing body has published.

## See also

- [STD](../software/file-formats/std.md): the format, field by field
- [REC file reader](rec-reader.md): the reader for record files
- [EV3 file reader](ev3-reader.md): the reader for a meet's events and its own qualifying times
- [Meet Manager](../software/meet-management/hy-tek-meet-manager.md): the program that writes ST2
- [Tools](index.md): the tools overview

## References

[^import]: [HY-TEK, Import time standards](https://hytek.active.com/user_guides_html/swmm8/importtimestandards.htm) (Meet Manager 8 user guide).
[^tmstd]: [HY-TEK, Time standards](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/timestandards.htm) (Team Manager 8 user guide).
