---
title: STD file format
seoTitle: STD and ST2 file format (Hy-Tek)
schemaType: none
description: >-
  STD and ST2 are the binary files Hy-Tek's Meet Manager and Team Manager use for swimming time
  standards. They hold 10 or 12 sets of times in three courses.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, STD, ST2 and STB. Written 24 December 2026.

How the layout was settled: files holding a different invented time in every slot were imported into the
Meet Manager 8.0Gh demo, compared with what its Time Standards screen showed, and exported again.
The TUSS.STD supplied with Team Manager 8.0 in 2026 was compared with the USA Swimming 2024-2028
motivational standards PDF (https://www.usaswimming.org/docs/default-source/timesdocuments/time-standards/2025/2028-motivational-standards-age-group.pdf,
created 10 October 2025). Every event and course in the file matched. The September 2024 edition of the file
had the 400 IM times under the 200 IM for boys 11-12 long course (event code 15200); the 2026 edition is right.

Results of the tests:
- A 260-byte file offers ten tags to choose from, so ten is the real capacity. swimlib's docs/formats/std.md
  gives eight labels in 32 bytes and an 8-byte pad, with the times packed eight to a group. In Hy-Tek's own files
  the second group starts ten slots after the first, and only that spacing agrees with the published times.
- A 320-byte file offers twelve. Team Manager's import window also lists ten tags for the 260-byte file.
- Groups four, five and six showed as short course metres, long course metres and yards.
- Times placed in groups one to three were not shown anywhere in Meet Manager and were exported as zeros.
- Team Manager 8.0Gf Lite, given the same file, showed them: groups one, two and three appear as Slower SCM,
  Slower LCM and Slower SCY, and groups four to six as Faster SCM, LCM and SCY, each under its own tag. The Lite
  edition does not export standards, so what Team Manager writes was not seen.
- Its import window took 2027 as the year and Tag number 01 as the description from a first description of
  2027 Tag number 01. Every file Hy-Tek supplies starts its descriptions with a year.
- Its form for a standard offers male and female only, and a mixed event (sex 0) was listed as female.
- A file whose header count said 3 but which held six events imported all six. A count that included the
  header and one that did not both worked.
- Meet Manager 8.0Gh writes .st2, counts the header, repeats the tag in the description slot even when a
  description was typed, and ends the file with the five bytes 08 00 01 00 1A. The same five came at the end of
  .st2 and .stb files.
- .stb has the .st2 blocks with the division code (O8, S1) in the age positions.

Counts in supplied files: most from 1999 on give the number of events without the header. Files from
1998 and early 1999 include it. swimlib treats the count as authoritative and as including the header, so by its own
description it would leave out the last event of the first kind.

First three groups in a real file: UKASA.STD, British age group standards dated March 2005. It has tags AAA, AA, A and
B, and slower-than times in slots two to five. Nearly all of those end one hundredth past a tenth, and most are
a little slower than the standard of the tag before, as if AA were meant to start where AAA stops. They were
probably worked out from an earlier edition of the standards, since they do not equal the present ones plus a hundredth.
Slot five has no tag and holds the times beyond B. In a few events the two limits of a tag contradict each other.

1999 TUSS.STD: the I or R is blank, there is a null at byte 13, and unused slots hold leftover bytes
with a zero exponent. These read as no time.

The number of standards per year in the zips on Hy-Tek's downloads page was not recorded.
-->

STD is the file Hy-Tek's [Team Manager](../team-management/hy-tek-team-manager.md) and
[Meet Manager](../meet-management/hy-tek-meet-manager.md) use for time standards, such as the USA Swimming
motivational times. ST2 is a larger form of the same file. Both give, for each event, the time needed to
reach each standard in each course.

## What it carries

A standard is known in the programs by a tag of up to four characters, such as `AAAA` or `BB`, and a
description of up to 20.[^import] An STD holds as many as 10 tags and an ST2 as many as 12. All of them
share one list of events. Each event has an age group and, for every tag, a time in short course metres,
long course metres and yards.

Meet Manager imports either form, one tag at a time, and lets the operator rename the tag.[^import] It
exports the tags that are ticked, up to 12, as an ST2.[^export] Hy-Tek's guide for Team Manager 8 says
that its standards files always have the extension `.STD`.[^tm]

Hy-Tek supplies the USA Swimming motivational standards as `TUSS.STD`, and offers sets for several
periods on its downloads page.[^downloads]

Hy-Tek has not published a layout. The tables below come from files made with known times and passed through
Meet Manager 8.0, and from comparing Hy-Tek's own `TUSS.STD` with the times published by USA
Swimming.[^usas] The notes of the open-source library swimlib describe the same design and
differ on two points given below.[^swimlibstd]

## Layout

Both forms are binary files made of blocks of equal size: 260 bytes in an STD and 320 in an ST2. The first
block is a header and each later one is an event. Text uses the Windows-1252 character set, and positions
are counted from 0.

### Header

| STD position | ST2 position | Holds |
|---|---|---|
| 0–2 | 0–2 | The letters `STD`, in both forms |
| 3–6 | 3–6 | Count of events or blocks, described below |
| 7–12 | 7–12 | Date the file was made, `MMDDYY` |
| 13–19 | 13–19 | Spaces |
| 20–59 | 20–67 | Tags, four characters each |
| 60–259 | 68–307 | Descriptions, 20 characters each, in the order of the tags; the first four characters are a year |
| | 308–319 | Spaces |

### Event

| Position | Length | Holds |
|---|---|---|
| 0 | 1 | Sex: `1` men and boys, `2` women and girls, `0` mixed |
| 1 | 1 | Stroke: `1` freestyle, `2` backstroke, `3` breaststroke, `4` butterfly, `5` medley |
| 2 | 4 | Distance; for a relay, the whole relay |
| 6 | 2 | Lowest age, blank for none |
| 8 | 2 | Highest age, blank for none |
| 10 | 1 | `I` for an individual event, `R` for a relay |
| 11 | 9 | Spaces |
| 20 | 240 or 288 | Times, four bytes each |

An ST2 event ends with 12 spaces. The event codes and ages are the ones used in a [REC](rec.md) file.

### Order of the times

The times form six groups. Each group has one slot for every tag the file can hold, in the order of
the tags in the header, whether or not all the tags are in use.

| Group | STD starts at | ST2 starts at | Holds |
|---|---|---|---|
| 1 | 20 | 20 | Slower-than limit, short course metres |
| 2 | 60 | 68 | Slower-than limit, long course metres |
| 3 | 100 | 116 | Slower-than limit, yards |
| 4 | 140 | 164 | Standard, short course metres |
| 5 | 180 | 212 | Standard, long course metres |
| 6 | 220 | 260 | Standard, yards |

A tag can therefore cover a band of times. In Team Manager each standard has a "Slower than" and a "Faster
than" side, and most sets fill in only the second.[^tmstd] A tag with only a slower-than time marks every swim
beyond that time, which is how a novice level can be set up. With both, a swim has to be slower than one
and at least as fast as the other.

Meet Manager 8.0 does not use the first three groups from an imported file. It shows only the
standards, and writes zeros in the other groups when it exports them again.

The times are numbers in Microsoft Binary Format, which is explained with an example in the
[REC article](rec.md#stored-times). An empty slot holds four spaces or four zero bytes, and any slot whose
last byte is 0 has no time.

## Differences from swimlib's description

swimlib's notes give an STD eight tags, with eight times in each group.[^swimlibstd] Meet Manager 8.0 offers
ten tags from a 260-byte file, and Hy-Tek's `TUSS.STD` agrees with the published USA Swimming times only
when each group is read as ten slots. A program that uses eight takes most of its times from the wrong
standard or course.

The second difference is the count in the header. swimlib takes it as the number of blocks including the
header, and reads only that many. ST2 files written by Meet Manager 8.0 count in that way. Many of the STD
files Hy-Tek supplies give the number of events without the header, and for these the rule
leaves out the last event. Meet Manager does not rely on the count: it loaded every event from a test file
whose header claimed fewer. Reading to the end of the file avoids the problem.

## Reading and writing

An ST2 written by Meet Manager 8.0 has five extra bytes after the last block, `08 00 01 00 1A`, so its
length is not an exact multiple of 320. Both forms start with the same three letters, and the size
of the blocks has to be worked out from the extension or from the length of the file.

Team Manager 8.0 takes the year and the description of the whole set from the first tag's description. Meet
Manager 8.0 writes no year when it exports a set, because it repeats the tag there instead. Team Manager has standards for
men and women only, and lists a mixed event as a women's one.

There is no checksum, so an altered time cannot be detected from the file.

The guide limits file names to eight characters when a file is meant for Team Manager.[^export]
[swimlib](../data-tools/swimlib.md) reads and writes both forms.[^swimlib]

## The BCSSA form

A meet set up for the British Columbia summer league (BCSSA) uses the extension `.stb`. Hy-Tek says that only
Meet Manager can create one properly, and that the standards must first be typed in.[^import] The blocks
are those of an ST2, with the league's division code, such as `O8` or `S1`, in place of the ages.

## Versions

STD and ST2 files both exist from 1998, and the positions have not changed since. The earliest leave
position 10 blank, so that relays are not marked, and can hold leftover bytes in unused slots. These have a
last byte of 0 and read as no time.

## An example with both limits

Hy-Tek supplies few files that use the slower-than times. One is `UKASA.STD`, a set of British age group standards
from 2005 that comes with Team Manager 8.0. For girls aged 11 in the long course 50 freestyle, its `AA` tag covers
swims slower than 32.91 and up to 34.20, while `AAA` needs 32.00 or faster. The two sets of times do not meet
exactly, and in a few events the slower-than time is beyond the standard, so that no swim could earn
the tag.

## See also

- [STD file reader](../../tools/std-reader.md): opens an STD, ST2 or STB in the browser as a table for each course
- [REC](rec.md): the records format, with the same event codes and stored times
- [EV3](ev3.md): the event-list file, which carries a meet's own qualifying times
- [File formats](index.md): the file-formats overview
- [Meet Manager](../meet-management/hy-tek-meet-manager.md): the program that writes ST2
- [Hy-Tek](../../vendors/hy-tek.md): the developer

## References

[^import]: [HY-TEK, Import time standards](https://hytek.active.com/user_guides_html/swmm8/importtimestandards.htm) (Meet Manager 8 user guide).
[^export]: [HY-TEK, Export time standards](https://hytek.active.com/user_guides_html/swmm8/exporttimestandards.htm) (Meet Manager 8 user guide).
[^tm]: [HY-TEK, Import time standards](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/importtimestandards.htm) (Team Manager 8 user guide).
[^tmstd]: [HY-TEK, Time standards](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/timestandards.htm) (Team Manager 8 user guide).
[^downloads]: [HY-TEK, Downloads](https://hytek.active.com/downloads.html).
[^usas]: [USA Swimming, 2024–2028 motivational standards](https://www.usaswimming.org/docs/default-source/timesdocuments/time-standards/2025/2028-motivational-standards-age-group.pdf) (October 2025).
[^swimlibstd]: [dmanusrex, Hy-Tek time standard files](https://github.com/dmanusrex/swimlib/blob/main/docs/formats/std.md) (swimlib documentation).
[^swimlib]: [dmanusrex, swimlib](https://github.com/dmanusrex/swimlib) (TypeScript; reads and writes STD and ST2).
