---
title: REC file format
seoTitle: REC file format (Hy-Tek swim records)
schemaType: none
description: >-
  REC is the binary file Hy-Tek's Meet Manager and Team Manager use to pass sets of swimming
  records between databases, with one 120-byte block per record.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, REC. Written 24 December 2026.

How the layout was settled: record files made with invented holders were imported into the Meet Manager
8.0Gh demo, compared with what its Records screen showed, and exported again. Files that Hy-Tek supplies
with its programs, dated 1999 to 2004, were read against the same table. swimlib's docs/formats/rec.md
gives the same offsets.

Results of the tests:
- Name, team, relay names, date, century and time came back as written for men, women and mixed events,
  open and single-limit ages, and yards and long course.
- Mixed is sex code 0. A file using 3 for a mixed relay imported everything except that record. A mixed
  record typed on screen was exported with 0. swimlib lists only 1 and 2.
- The time type was always exported as A, whatever letter had been imported (A, R, S or a space).
- A blank LSC and club stayed blank. When both were given, Meet Manager joined them into the
  affiliation (RIVR-NE) and then exported that text cut to the five club characters (RIVR-) with the
  LSC blank.
- Team Manager 8.0Gf Lite listed type S as Split and R as Relay LO, and left A and a blank unmarked. It read the name
  from a Meet Manager export without the 20 at bytes 35-36, so those two are a field of their own.
- Bytes 35-36 are the century of the file date. AMER-Y.REC, supplied with Meet Manager, is dated 042299 and has 19
  there; exports made in December 2026 have 20. They kept the 20 when most records were marked 19 and when the set
  had no year, so the value follows neither. No file was made with the computer's clock changed to test it. Team
  Manager files and the national age group files of December 1999 leave it blank.
- Length of the set name, checked again 24 December 2026: swimlib lists it as 18 bytes, with the sample name
  Canadian Age Group and the sample signature WIN-TM028.0Fd. An earlier version of this page gave 16 for every
  file. None of the Team Manager files looked at here has a name over 16 characters, so the 18 rests on swimlib.
  Not tested: what Meet Manager does with a longer name on import or export.
- Century 19 with year 26 was shown as 1926. Year 99 marked 20 was shown and exported as 1999. A blank
  century gave 2026 for 26 and 1999 for 99.
- A record is matched to an event of the open meet; the others are dropped without a message.
- With the wrong course selected, the program refuses the file and names the course in the header.
- The set label on screen joins the year and name and keeps 12 characters.
- A .bcs from a BCSSA meet has the same blocks, with the division code (S1) and a space or two where the
  ages go. Only one of the three events tested carried a division, on a relay.

Oldest files: the American yards file of 1999 writes ages as "0 0 ", has null bytes where the LSC, club and type
go, marks every date as century 20 including ones from the 1980s, and holds a few entries with no holder and
no date whose time bytes do not decode to a sensible time. The national age group files of the same
year leave the century blank.

Not settled: whether Team Manager writes R and S when it exports, since the Lite edition does not export records. Meet Manager
8.0Ca added the checking of split results for records (14 February 2020 notes), which did not add
anything seen here.
-->

REC is the file Hy-Tek's [Meet Manager](../meet-management/hy-tek-meet-manager.md) and
[Team Manager](../team-management/hy-tek-team-manager.md) use to move a set of swimming records from
one database to another. Each file holds one set, such as pool or national age group records, for one
course.

## What it carries

For each record the file gives the event, the age group, the holder, the date and the time. A relay
record can also name its swimmers. Meet Manager exports one set at a time, chosen by its tag, so that
a club can reuse its records without typing them again.[^export] Version 8.0 adds the course to the
file name, as in `POOL-y.rec`.

Hy-Tek supplies record files with Meet Manager, among them the national age group records in
`NAG-L.rec` and `NAG-Y.rec`.[^import]

Hy-Tek has not published a layout, although its guide describes the holder field. The tables below come
from files made with known contents and passed through Meet Manager 8.0. They agree with the notes of the
open-source library swimlib except where the text says otherwise.[^swimlibrec]

## Layout

REC is a binary file made of blocks of 120 bytes. The first block is a header and each later one is a
record. There are no line endings, and text uses the Windows-1252 character set. Positions are counted
from 0.

### Header

| Position | Length | Holds |
|---|---|---|
| 0 | 3 | The letters `REC` |
| 3 | 4 | Number of blocks, including the header |
| 7 | 6 | Date the file was made, `MMDDYY` |
| 14 | 1 | Course: `L` long course metres, `S` short course metres, `Y` yards |
| 15 | 4 | Year of the record set |
| 19 | 18 | Name of the record set. Meet Manager uses the first 16 bytes for the name and the last two, from position 35, for the century of the date the file was made (`19` or `20`) |
| 37 | 13 | Program and version, such as `WIN-MM038.0Gh`; blank in files from the 1990s |

The rest of the header is spaces.

Team Manager does not write the century. The swimlib notes give a set name from a Team Manager 8.0 file,
`Canadian Age Group`, that fills all 18 bytes.[^swimlibrec] A program reading the file should therefore
treat the last two bytes as a century only when they hold `19` or `20` and the file did not come from
Team Manager.

On import, Meet Manager joins the year and the name to make the tag for
the set and keeps the first 12 characters.

### Record

| Position | Length | Holds |
|---|---|---|
| 0 | 1 | Sex: `1` men and boys, `2` women and girls, `0` mixed |
| 1 | 1 | Stroke: `1` freestyle, `2` backstroke, `3` breaststroke, `4` butterfly, `5` medley |
| 2 | 4 | Distance; for a relay, the whole relay |
| 6 | 2 | Lowest age, blank for none |
| 8 | 2 | Highest age, blank for none |
| 10 | 1 | `I` for an individual event, `R` for a relay |
| 11 | 80 | Holder, as described below |
| 91 | 6 | Date of the record, `MMDDYY` |
| 97 | 4 | Time |
| 101 | 2 | LSC |
| 103 | 5 | Club code |
| 108 | 1 | Type of time |
| 109 | 2 | Century of the date, `19` or `20` |
| 111 | 9 | Spaces |

An open event has four spaces for its ages. `1112` is ages 11–12, two spaces and `10` are 10 and under,
and `15` and two spaces are 15 and over. swimlib lists codes only for men and women. The `0` for mixed
events is what Meet Manager 8.0 writes, and it accepts the same code on import.

The 80 bytes for the holder are divided according to the kind of event. An individual record has 30
characters for the name and 16 for the team, and leaves the rest unused. A relay has 30 characters
for the team and 50 for the swimmers' names.[^import] The world record sets that Hy-Tek supplies sometimes
name joint holders in one line of text that runs through the team's space and beyond.

The type of time is `A` for an actual time, `R` for a relay lead-off and `S` for a split. Team
Manager asks for one of the three when a record is entered, and marks the last two in its list of
records.[^tmrec] Meet Manager 8.0 imports all three but writes `A` when it exports them again, so the
distinction is lost.

## Stored times

A time is held in seconds as a four-byte number in Microsoft Binary Format, which Microsoft's BASIC
languages used before they adopted the IEEE standard. The [STD](std.md) format stores times in the same
way. The bytes are read in reverse order:

- The last byte is an exponent. If it is 0 there is no time.
- The other three bytes, highest first, form a 24-bit number whose top bit is always taken as 1.
- The time is that number multiplied by 2 to the power of the exponent minus 152.

For example, the bytes `66 66 3C 85` give an exponent of 133 and the digits `3C6666`. With the top bit
set, the digits become `BC6666`, or 12,346,982. Multiplying by 2 to the power of −19, which is the same as
dividing by 524,288, gives 23.55 seconds. The result needs rounding to hundredths.

A time field can also hold four spaces. Read as a number, they would give a value close to zero, so a
program has to test for them first.

## Reading and writing

Meet Manager imports only the records that match an event in the open meet, and gives no message about
the others. The course letter has to agree with the course chosen on the Records screen; if it does not,
the program refuses the file and names the course that is needed.

Team Manager 8.0 checks the name of the file. It has to end in a dash and the letter of the course, as in
`POOL-Y.rec`, or the file is refused. It then takes the set's name from the file name and offers the
name in the header as a description.

The format has no checksum. A changed time or name can therefore not be detected from the file itself,
unlike in an [HY3](hy3.md) or [EV3](ev3.md).

Version 8.0Dc of Meet Manager, released in July 2021, corrected a fault that gave imported records the
wrong dates.[^rn8]

[swimlib](../data-tools/swimlib.md) reads and writes REC files.[^swimlib]

## Related record files

A meet set up for the British Columbia summer league (BCSSA) uses the extension `.bcs`, and Hy-Tek says that
only Meet Manager can create such a file properly.[^import] It has the same blocks, with the league's
division code, such as `S1`, in place of the ages.

Meets for masters swimmers use [comma-separated record files](masters-record-files.md) that are unrelated
to REC.

## Versions

The positions have stayed the same since at least 1999. Files of that period leave the program and version
blank, and some leave the century of a record blank or give it as `20` for every date. The year of an old
record may therefore need checking against another source.

## See also

- [REC file reader](../../tools/rec-reader.md): opens a REC in the browser and lists its records
- [STD](std.md): the time standards format, which stores its times in the same way
- [Masters record files](masters-record-files.md): the comma-separated files used for masters meets
- [File formats](index.md): the file-formats overview
- [Meet Manager](../meet-management/hy-tek-meet-manager.md): one of the two programs that write REC
- [Hy-Tek](../../vendors/hy-tek.md): the developer

## References

[^export]: [HY-TEK, Export records](https://hytek.active.com/user_guides_html/swmm8/exportrecords.htm) (Meet Manager 8 user guide).
[^import]: [HY-TEK, Import records](https://hytek.active.com/user_guides_html/swmm8/importrecords.htm) (Meet Manager 8 user guide).
[^swimlibrec]: [dmanusrex, Hy-Tek .REC record files](https://github.com/dmanusrex/swimlib/blob/main/docs/formats/rec.md) (swimlib documentation).
[^tmrec]: [HY-TEK, Add or edit records](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/addrecord.htm) (Team Manager 8 user guide).
[^swimlib]: [dmanusrex, swimlib](https://github.com/dmanusrex/swimlib) (TypeScript; reads and writes REC).
[^rn8]: [HY-TEK, MEET MANAGER 8.0 release notes](https://hytek.active.com/swim/mm/MM8ReleaseNotes/currentupdates.htm) (8.0Dc, July 2021).
