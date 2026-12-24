---
title: REC file reader
seoTitle: REC file reader (Hy-Tek swim records)
schemaType: none
noindex: false
description: >-
  This free in-browser reader opens Hy-Tek REC and BCS record files. It lists swimming records
  by age group and event, and exports them to a spreadsheet.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Notes on the REC file reader.

Built 24 December 2026 together with the STD reader (docs/tools/std-reader.md), which uses the same
code. src/lib/blocks/blocks.mjs holds the field tables, parses, validates and writes the CSV,
src/components/BlockViews.tsx draws the Records, Standards and Export tabs, and SdifReader.tsx runs
both with format="rec" and format="std". Tests: node --test scripts/test-blocks.mjs. Samples:
scripts/blocks-make-sample.mjs, with invented swimmers and times.

The layout and how it was worked out are on docs/software/file-formats/rec.md. Points met while
building this:
- The entries with no holder in the oldest set, whose time bytes looked undecodable, have an exponent
  of 0. They are empty slots with leftover digits, and the reader shows no record for them.
- Some supplied sets name two holders in one run of text that goes past the team. Splitting it at the
  team column would cut a name, so the reader shows the 80 characters whole.
- The century rule: a date later than the file's own date by more than two years, or a blank century
  that would give a later date, is moved back a hundred years. The Raw data tab marks those dates.
- A repeated event with the same time is taken as a tie and only noted.

scripts/validate-corpus.mjs and the last test in test-blocks.mjs run the reader over real files kept
out of the repo in sources/samples/.

Not opened: the comma-separated masters files (.lcm, .scm, .scy), which get a message of their own.
-->

The REC file reader opens a Hy-Tek [REC](../software/file-formats/rec.md) file and lists the swimming
records in it, with their holders, teams and dates. Meet Manager and Team Manager use these files to
load a club's, league's or country's records.[^import] REC is a binary format, so a text editor
shows the names and none of the times.

The file is read inside your browser. It is not uploaded, sent anywhere or saved, and closing the
page discards it.

<div class="sdif-reader" data-sdif-reader="full" data-format="rec" data-sample-href="/assets/rec-sample.rec">
<p><em>The reader needs JavaScript. With it turned off, the format itself is described on the <a href="/software/file-formats/rec/">REC</a> page.</em></p>
</div>

## Using it

Drop a `.rec` file on the box above or choose one from your computer. The reader also takes the `.bcs`
files of the British Columbia summer league, and a `.zip` with either kind inside. The sample file is an
invented pool record set in which one date does not exist.

The reader has four views:

- Records has a table for each age group, youngest first, with the time, holder, team and date of
  every event. A menu narrows it to one age group. Selecting an event opens its block in the file.
- Raw data shows each block of 120 bytes field by field, with the position, the characters stored there
  and what they mean. Times are shown as their four bytes and as a time.
- Validation lists errors, warnings and notes, each linked to its block.
- Export writes the records to a CSV file for a spreadsheet, with each time also given in seconds.

## Dates in old files

A record's date is stored with a two-digit year and a separate field for the century. Files from around
1999 often leave the century blank or give 20 for every date, which would put a record from 1989 in 2089.
Where the date would fall after the file itself was made, the reader takes it as a
hundred years earlier. The Raw data view marks a date worked out in this way, and Validation says how
many there are.

## What it checks

- the count of blocks in the header against the number in the file
- a last block that is incomplete, as in a file cut short
- dates and times that cannot be read, and records dated after the file was made
- codes for sex, stroke, event and type of time that are not known
- age ranges that run backwards
- a file name that Team Manager would refuse, because it does not end in the course letter
- events listed twice, with a second holder of the same time noted as a tie

A difference in the count is only a warning, and every complete block is read whatever the header says. The
format has no checksum. The reader therefore cannot tell whether a time or a name was changed after the
file was made.

## When a file holds something new

If a file has data in a part of the block that is normally empty, a code the reader does not know, or a
time it cannot decode, a note above the records asks for an email to info@libreaquatics.org. The link
opens a message in your own mail program that names the positions and the version of the program. It leaves
out the holders and the file name, and nothing is sent until you send it.

## Limits

Hy-Tek has published no REC specification, so the reader relies on the layout worked out in the
[REC](../software/file-formats/rec.md) article. It does not write, convert or repair files. The
[record files used for masters meets](../software/file-formats/masters-record-files.md) are
comma-separated text, which a spreadsheet program can open, and the reader turns them away.

## See also

- [REC](../software/file-formats/rec.md): the format, field by field
- [STD file reader](std-reader.md): the reader for time standards files
- [HY3 file reader](hy3-reader.md): the reader for Hy-Tek results and entries
- [Meet Manager](../software/meet-management/hy-tek-meet-manager.md): one of the programs that write REC
- [Tools](index.md): the tools overview

## References

[^import]: [HY-TEK, Import records](https://hytek.active.com/user_guides_html/swmm8/importrecords.htm) (Meet Manager 8 user guide).
