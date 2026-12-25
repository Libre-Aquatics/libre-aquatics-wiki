---
title: HYV file format
seoTitle: HYV file format (Hy-Tek meet events)
schemaType: none
description: >-
  HYV is the older of two event-list files Hy-Tek Meet Manager exports for Team Manager.
  It holds a meet's dates, course, events, fees and qualifying times.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, HYV. Built out 24 December 2026; the earlier stub said ten event fields were
unknown and that the trailing digits were not a checksum. Both statements are superseded.

How the fields were settled:
- Exports made in the Meet Manager 8.0, 5.0 and 4.0 demos with one setting changed at a time, and
  exports from the Meet Manager 1.4Jg demo of December 2001.
- Altered files read back in Team Manager 8.0 Lite and Team Manager II Lite 2.1Ja, using only what
  the programs show on screen.
- Event files published by clubs between 2000 and 2008, read from the Internet Archive, for which
  layout letter goes with which program version and for the check code.
- The HYV and EV3 pairs in the swimparse repository, compared event by event, for the order of the
  three courses.

Limits (event fields 9 and 10), in 1.4Jg: a standard set to be met or beaten filled field 10 only;
the same standard set as a slower-than limit filled field 9 only; both together put the faster time
in 9. Archived files with both filled agree.

Layout letter: A is seen from 1.3Ca to 1.4Jf, B from 1.4Jg to 1.4Lg, C from 1.4Na. The notes for
1.4N date the three-course change 31 August 2003 inside a release dated 14 September 2003. In 1.4Jg
the export asks whether converted entries are allowed, and the answer is the only thing that changes
the second letter. Hy-Tek's notes do not say why B was introduced. The same release began judging
entries against the standard for the course they were swum in, so carrying the answer is the likely
reason, but that is an inference.

Reading the second letter: Team Manager 8.0 Lite shows a long course meet as LO for N and L for Y.
Team Manager II Lite 2.1Ja shows a plain Y course for A, BN and BY alike.

Meet field 7: blank in every file seen. A date, numbers, a letter and a word were each accepted by
Team Manager II Lite with nothing visible on the meet form; 1.4Jg blanked it on re-export; Team
Manager 8.0 Lite showed nothing on its Meet Setup tabs. WinSwim's public Visual Basic source also
writes it blank. A hidden use cannot be ruled out.

Dates: 1.2i corrected exports that followed the computer's regional date setting, so files older
than that may hold two-digit years. No such file has been seen.

DOS origin: the help file of the 1.4Jg demo describes the DOS program writing .hyv files. No
DOS-made file has been found.

Older community claims now settled: Mike Walsh took the trailing digits for a lookup value in 2010.
They are the check code described below, which Team Manager 8.0 Lite enforces. hytek-parser names ten
event fields unknown1 to unknown10; the table below covers them.

Bare O: the "districts" file in swimparse has a blank HYV course and a bare O in the EV3, although
its sessions are long course. In the 8.0Gh demo a new meet has no course chosen, but the set-up
window will not close until one is picked, so no ordinary setting was found that does it.

Still to research: meet field 7, the bare O course, and a DOS-made file.
-->

HYV is the older of the two event-list files that Hy-Tek's
[Meet Manager](../meet-management/hy-tek-meet-manager.md) exports for
[Team Manager](../team-management/hy-tek-team-manager.md). It describes a meet and its events and
contains no athletes or entries. A club imports it so that the meet does not have to be typed in
before entries are made. Current versions of Meet Manager put it in a zip file with the newer
[EV3](ev3.md); Team Manager versions before 4.0G read the HYV and later ones read the
EV3.[^eventtm]

## What it carries

An HYV file gives the meet's name, dates, age-up date, course and facility. Each event has a number,
sex, age range, distance and stroke, and may have an entry fee, qualifying times, a division and a
comment. The file does not say which session an event belongs to.

Hy-Tek has not published a layout. The field meanings below come from exports made in Meet Manager
with known settings and from files read back in Team Manager, except where another source is cited.

## Layout

HYV is plain text with fields separated by semicolons, unlike the fixed columns of
[HY3](hy3.md). The first line describes the meet and each later line describes one event. Lines end
with a carriage return and line feed. Dates are written month first, as `MM/DD/YYYY`.

This example is an invented short course yards meet in the current layout:

```text
Riverside Winter Open;01/16/2027;01/17/2027;01/16/2027;Y;Riverside Aquatic Center;;Hy-Tek Sports Software;8.0Gh;CN;0142v
1A;F;F;I;11;12;100;1;;1:15.00;;6.5;;1:24.50;;1:22.00;;
2;P;M;I;13;0;200;5;2:05.00;2:30.00;;6.5;2:20.00;2:48.00;2:17.00;2:44.00;;
3;F;X;R;0;0;200;5;;;;12;;;;;;
```

Event 1A is a girls' 11–12 100 freestyle with a qualifying time of 1:15.00. Event 2, a 200
individual medley for boys 13 and over, has both a faster and a slower limit. Event 3 is a mixed
medley relay with no limits.

## The meet line

The first line has 11 fields.

| Field | Holds | Example |
|---|---|---|
| 1 | Meet name | `Riverside Winter Open` |
| 2 | Start date | `01/16/2027` |
| 3 | End date | `01/17/2027` |
| 4 | Age-up date | `01/16/2027` |
| 5 | Course: `L` long course metres, `S` short course metres, `Y` yards | `Y` |
| 6 | Facility | `Riverside Aquatic Center` |
| 7 | Purpose unknown; always blank | |
| 8 | Software maker | `Hy-Tek Sports Software` |
| 9 | Meet Manager version | `8.0Gh` |
| 10 | Layout letter, then whether converted entries are allowed | `CN` |
| 11 | Check code | `0142v` |

The first letter of field 10 is `A`, `B` or `C` and identifies the layout of the event lines. The
second is `Y` if the meet accepts entry times converted from another course and `N` if it does not.
Meet Manager asks the operator this question during the export.[^eventtm] Team Manager 8.0 Lite acts on
the answer, but Team Manager II 2.1Ja shows the same course setting for either letter.

## Event lines

Event lines have 18 fields in the current layout. The two older layouts stop after field 12.

| Field | Holds |
|---|---|
| 1 | Event number, with a letter where an event is split by age group (`12A`) |
| 2 | `P` for prelims and finals, `F` for timed finals |
| 3 | Sex: `M`, `F` or `X` for mixed |
| 4 | `I` for an individual event, `R` for a relay |
| 5 | Lowest age, or `0` for no lower limit |
| 6 | Highest age, or `0` for no upper limit |
| 7 | Distance; in diving, the board |
| 8 | Stroke |
| 9 | Slower-than limit, meet course |
| 10 | Faster-than limit, meet course |
| 11 | First event comment |
| 12 | Entry fee |
| 13–14 | Slower-than and faster-than limits, second course |
| 15–16 | Slower-than and faster-than limits, third course |
| 17 | Division code |
| 18 | Division name |

Strokes are numbered `1` freestyle, `2` backstroke, `3` breaststroke, `4` butterfly, `5` medley and
`6` diving. For diving, field 7 is `1` for the one-metre board, `3` for the three-metre board and
`2` for platform.

The comment in field 11 is the first of the event comments in Meet Manager, which prints it as the
event's sponsor.

### Qualifying times

Each course has a pair of limits. An entry must be slower than the first time and equal to or faster
than the second. Most meets set only a standard to be met, so the first field of the pair is usually
blank. Where both are filled, the first is the faster time. In the example, entries for event 2 must
be slower than 2:05.00 and no slower than 2:30.00.

The pairs begin with the course in field 5 of the meet line and then follow a fixed cycle of yards,
long course and short course metres.[^swimparse] A yards meet therefore gives yards, long course, short course, and a
long course meet gives long course, short course, yards.

## The check code

The last field of the meet line is a check code that covers that line only. It is worked out in four
steps:

1. Add the byte values of the line, in the Windows-1252 character set, up to and including the
   semicolon before the code.
2. Divide by 7, discard the remainder, and add 121.
3. Take the result as four digits, with a leading space if it has only three, and move the last digit
   to the front.
4. Add the third character of the line.

In the example the bytes add up to 9,095. Dividing by 7 gives 1,299 and adding 121 gives 1,420. With
the last digit moved to the front that is `0142`, and the third character of "Riverside" is `v`, so
the code is `0142v`.

Team Manager 8.0 Lite refuses a file whose code is wrong, reporting a failed integrity test. The code does
not cover the event lines, so a change there goes undetected. Dividing the sum also makes it coarse:
altering one digit of a date in the meet line can leave the code the same. The calculation differs from those used
by [HY3 and CL2](hy3.md#the-checksum).

## Versions

The format predates the Windows program. Hy-Tek's instructions for customers moving from DOS had them
export events from DOS Meet Manager 8.2 as an `.hyv` file and import that into Meet Manager for
Windows.[^mm14help]

| Layout | Meet Manager versions seen | Event lines |
|---|---|---|
| `A` | 1.3Ca to 1.4Jf | 12 fields |
| `B` with `Y` or `N` | 1.4Jg to 1.4Lg | 12 fields |
| `C` with `Y` or `N` | 1.4Na onward | 18 fields |

Layout `B` appears with a release of December 2001. Hy-Tek's notes do not explain it, but the
converted-entries letter is the only difference found between `A` and `B`. Layout `C` matches a
revision of August 2003, which added the limits for the second and third courses and the division code
and name.[^rn2003] A change the month before split an event with several age groups into lettered lines,
each with its own qualifying time.[^rn2003]

Team Manager 8.0 Lite uses the letter when it reads a file. If the letter is `A` or `B` it ignores
anything after field 12.

## Compared with EV3

EV3 carries nearly everything in an HYV and adds the sessions, the entry limits and more about the
meet, including its altitude and sanction number.[^eventtm]

| | HYV | EV3 |
|---|---|---|
| Team Manager versions | Before 4.0G | 4.0G and later |
| Meet line | 11 fields | 35 fields in current versions |
| Event line | 18 fields | 30 fields |
| End of line | No marker | `*>` |
| Strokes | Numbers | Letters |
| Open upper age | `0` | `109` |
| Order of limits | Meet course first | Always long course, short course, yards |
| Sessions | None | Number, day, start time, course and entry limits |
| Event comment | First comment | None |
| Check code | Divides by 7, adds 121 | Divides by 9, adds 45 |

## Reading and writing

Three open-source libraries read HYV: [hytek-parser](../data-tools/hytek-parser.md) in Python,
[swimparse](../data-tools/swimparse.md) in JavaScript and [flipturn](../data-tools/flipturn.md) in
TypeScript, whose HYV reader is adapted from swimparse.[^parser][^swimparse][^flipturn] None of them
writes the format. Hy-Tek warns that the event export is meant for Team Manager and is not a way to
copy events between Meet Manager databases.[^eventtm]

Importing an HYV into Meet Manager 1.4Jg keeps the events, fees and comments but drops the qualifying
times.

## Gaps

Field 7 of the meet line has no known purpose. It is blank in every file examined, and values placed
there had no visible effect in either Team Manager II 2.1Ja or Team Manager 8.0 Lite. The course can also
be blank: one published file leaves it empty although the matching EV3 shows long course
sessions.[^swimparse] Meet Manager 8.0 does not save a meet set-up without a course, so how that file
was made is not known.

## See also

- [HYV file reader](../../tools/hyv-reader.md): opens an HYV in the browser and names the course of each time
- [EV3](ev3.md): the newer event-list file exported beside it
- [HY3](hy3.md) and [CL2](cl2.md): the Hy-Tek entry and result files
- [File formats](index.md): the file-formats overview
- [Meet Manager](../meet-management/hy-tek-meet-manager.md): the program that writes HYV
- [Hy-Tek](../../vendors/hy-tek.md): the developer

## References

[^eventtm]: [HY-TEK, Export events for TEAM MANAGER](https://hytek.active.com/user_guides_html/swmm8/exporteventfortm.htm) (Meet Manager 8 user guide).
[^mm14help]: HY-TEK, MEET MANAGER for Windows help file (release 1.4Jg, December 2001), bringing over events from DOS Meet Manager.
[^rn2003]: [HY-TEK, MEET MANAGER release notes for 2003](https://hytek.active.com/swim/mm/MMReleaseNotes/2003updates.htm) (1.4N; entries of 13 July and 31 August 2003).
[^swimparse]: [g0rgonus, swimparse](https://github.com/g0rgonus/swimparse) (JavaScript; notes in src/setup.js and sample files in test/fixtures).
[^parser]: [SwimComm, hytek-parser](https://github.com/SwimComm/hytek-parser) (Python; reads HY3 and HYV).
[^flipturn]: [enagon-athletics, flipturn](https://github.com/enagon-athletics/flipturn) (TypeScript; reads EV3 and HYV).
