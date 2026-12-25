---
title: EV3 file format
seoTitle: EV3 file format (Hy-Tek meet events)
schemaType: none
description: >-
  EV3 is the event-list file Hy-Tek Meet Manager exports for Team Manager 4.0G and later.
  It carries a meet's details, sessions, events and qualifying times.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, EV3. Built out 24 December 2026 from the earlier stub, which had no layout.

How the fields were settled: exports from the Meet Manager 8.0, 5.0 and 4.0 demos with one setting
changed at a time; altered files read back in Team Manager 8.0 Lite; files clubs publish on their
own sites; and the pairs in the swimparse repository. swimlib's docs/formats/ev3.md names every
field in the same order, and was compared with the results here. Agreements and differences:
- It names the first limit of each pair dqt and the second qt, which matches the slower-than and
  faster-than reading.
- It calls event fields 23 and 24 the event's place in the session and the session's day of the
  meet. The files fit that. They were not tested by changing the settings.
- It calls meet field 6 a seeding type (alpha, circle, composite and so on). The exports show course
  letters, so that reading is not followed.
- It gives numeric codes for the session course; the files examined hold L, S and Y.
- It lists field 14 as unknown.
- Its check digit is computed without the final semicolon as (sum - 4) / 9 + 52. That is the same
  calculation as the one in the body: the semicolon adds 59, and (sum + 59) / 9 + 45 is equal to it.

Meet line lengths seen: 24 fields in 3.0Cm and 3.0Da, 32 in 3.0Ea, 33 in the 4.0 files, 35 from 5.0
on. The last is always the check code, so each step adds fields just before it. The deadline is dated
by Hy-Tek's note for 3.0Dj and the minimum-time option by the one for 5.0Cj. The note for the
entry-open date was not found again on the live pages in December 2026, so the body gives no date.

Field 14 is A up to the 4.0 files and 3 from 5.0. Team Manager 8.0 Lite imported A, 3 and 9 with the
same course. A format number is the likely reading.

ID format codes 1 to 8 were each seen in an export or matched to the set-up list.

Altitude, sanction number and the entry limits were each changed and found in the fields given.
The event-line entry limits belong to the session: flipturn's notes leave open whether they are per
day or per session, and the exports here settle it.

swimparse notes that SDIF also uses the .ev3 extension for a fixed-width meet-events file. That was
not checked against the SDIF document on this pass.

Meet field 6 with three letters, tested in the 8.0Gh demo on a yards meet with standards in all three
courses. With SLY as the course order in Seeding Preferences, the export window offered SLY and the
file had SLY. Picking YLS in the window alone changed the file to YLS and nothing else. Choosing yards
standards only, with conversion allowed, gave a single Y and dropped the other two courses' times.
While all three courses are included the window does not let conversion be chosen.

Bare O in field 6: the "districts" file in swimparse, written by 8.0Gf. A new meet in 8.0Gh starts with
no course chosen, and the set-up window will not close until one is picked. The same file has a zero
date (12/30/1899) for age-up and for entry eligibility, where a normal new meet has today's date and
01/01/1970, so its set-up may not have been filled in through that window. That is a guess.

Still to research: the bare O, meet field 14, and a file showing when EV3 first appeared. No Hy-Tek note
announcing the format was found.
-->

EV3 is the newer of the two event-list files that Hy-Tek's
[Meet Manager](../meet-management/hy-tek-meet-manager.md) exports for
[Team Manager](../team-management/hy-tek-team-manager.md). It describes a meet, its sessions and its
events, and holds no athletes or entries. Meet Manager places it in a zip file with the older
[HYV](hyv.md). Team Manager 4.0G and later read the EV3, and earlier versions read the
HYV.[^eventtm]

## What it carries

An EV3 file holds the events of a meet with their ages, fees and qualifying times, as an HYV does. It
adds the schedule and the conditions of entry. Hy-Tek's guide names the sessions with their courses,
limits on entries for the meet and for each session, the lowest age for an open event, the date from
which entry times count, and the meet's altitude and sanction number.[^eventtm] The two files are set
side by side in the [HYV article](hyv.md#compared-with-ev3).

Hy-Tek has not published a layout. The meanings below come from exports made in Meet Manager with
known settings and agree with the field list in the open-source library swimlib, except where the
text says otherwise.[^swimlibev3]

## Layout

EV3 is plain text with semicolons between the fields. The first line describes the meet and each
later line one event. Every line ends in `*>` followed by a carriage return and line feed. Dates are
written `MM/DD/YYYY`.

This example shows the same invented yards meet as the HYV article:

```text
Riverside Winter Open;Riverside Aquatic Center;01/16/2027;01/17/2027;01/16/2027;YLS;0;5;0;Created by Hy-Tek's MEET MANAGER;Riverside Swim Club;8.0Gh;12/24/2026;3;RV-27-01;520;09/01/2026;8;0;6;2;1;A;01/08/2027;1 Pool Lane;;Riverside;NE;00000;USA;NE;N;N;12/01/2026;9211v*>
1;1A;F;1;I;G;11;12;100;A;0;;;N;6.5;;1:24.50;;1:22.00;;1:15.00;1;1;1;09:00AM;Y;4;3;1;0*>
2;2;P;2;I;B;13;109;200;E;0;;;N;6.5;2:20.00;2:48.00;2:17.00;2:44.00;2:05.00;2:30.00;1;2;1;09:00AM;Y;4;3;1;0*>
3;3;F;1;R;X;0;109;200;E;0;;;N;12;;;;;;;2;1;2;09:00AM;Y;4;3;1;4*>
```

## The meet line

The first line has 35 fields in Meet Manager 5.0 and later.

| Field | Holds |
|---|---|
| 1 | Meet name |
| 2 | Facility |
| 3–5 | Dates: start, end and age-up |
| 6 | Course, as described below |
| 7–9 | Team, athlete and facility surcharges |
| 10 | The text `Created by Hy-Tek's MEET MANAGER` |
| 11 | Licensee |
| 12 | Meet Manager version |
| 13 | Date the file was made |
| 14 | Probably a format mark: `A` up to version 4.0, `3` from 5.0 |
| 15 | Sanction number |
| 16 | Altitude |
| 17 | Entry eligibility date: the earliest date an entry time may come from |
| 18 | Lowest age for open events |
| 19–21 | Most entries per athlete for the meet: total, individual, relay |
| 22 | ID format |
| 23 | Meet class |
| 24 | Entry deadline |
| 25–26 | Address |
| 27–30 | City, state, postcode and country |
| 31 | LSC |
| 32 | `Y` if entries without a time are excluded |
| 33 | `Y` if an entry that qualifies in another course is entered at the meet course's minimum time |
| 34 | Date entries open |
| 35 | Check code |

Field 6 uses `L` for long course metres, `S` for short course metres and `Y` for yards. A single
letter is the meet's course and means that times converted from another course are accepted. A letter
followed by `O` means that only that course is accepted. Three letters, such as `YLS`, mean that the
file holds qualifying times for all three courses and that times are not converted.

The order of the three letters is a choice made in the export window, under the name Multi-Cut Course
order. The window starts with the course order from the seeding preferences, which Meet Manager uses to
seed entry times from other courses, and the operator can pick another. The first letter is
therefore not always the meet's own course: a yards meet exports `SLY` if that order is chosen. The
HYV exported beside the file gives the meet's course.

An unset eligibility date is written `01/01/1970`.

The ID format in field 22 is `1` for USA Swimming, `2` New Zealand, `3` South Africa, `4` Australia,
`5` British Swimming, `6` other, `7` the British Columbia summer league (BCSSA) and `8` US Masters.
The class in field 23 is `A` for an age group meet, `O` for an open or senior one, `C` college, `H`
high school, `M` masters, `Y` YMCA or `D` para.

## Event lines

Each event line has 30 fields.

| Field | Holds |
|---|---|
| 1 | Event number without its letter |
| 2 | Event number with its letter (`12A`) |
| 3 | `P` for prelims and finals, `F` for timed finals |
| 4 | Number of rounds |
| 5 | `I` for an individual event, `R` for a relay |
| 6 | Sex: `B` boys, `G` girls, `M` men, `W` women, `X` mixed |
| 7–8 | Lowest and highest age; `109` means no upper limit |
| 9 | Distance, or `0` for diving |
| 10 | Stroke or diving board |
| 11 | Number of dives |
| 12–13 | Division code and name |
| 14 | Event type |
| 15 | Entry fee |
| 16–17 | Slower-than and faster-than limits, long course metres |
| 18–19 | Slower-than and faster-than limits, short course metres |
| 20–21 | Slower-than and faster-than limits, yards |
| 22 | Session number |
| 23 | Place of the event in the session |
| 24 | Day of the meet |
| 25 | Session start time |
| 26 | Session course |
| 27–29 | Most entries per athlete for the session: total, individual, relay |
| 30 | Swimmers in a relay team, or `0` |

The strokes are `A` freestyle, `B` backstroke, `C` breaststroke, `D` butterfly and `E` medley. Diving
is `F` from the one-metre board, `G` from the three-metre board and `H` from the platform. The event
type is `N` for a standard event, `T` time trial, `S` swim-off, `O` open water and `D` multi-class.

Fields 23 and 24 follow swimlib's names, which fit the files examined.[^swimlibev3]

An event with several age groups is written as one line per group. The lines share the number in field
1 and are told apart by the letter in field 2, and each has its own qualifying times.[^eventtm]

An entry must be slower than the first time of a pair and equal to or faster than the second. Most
events use only the second. The order of the courses is fixed, whatever the course of the meet.

## The check code

The last field of the meet line is a check code covering that line. It uses the same steps as the
[HYV code](hyv.md#the-check-code) with different numbers:

1. Add the byte values of the line up to and including the semicolon before the code.
2. Divide by 9, discard the remainder, and add 45.
3. Move the last of the four digits to the front.
4. Add the third character of the line.

In the example the bytes add up to 18,670. Dividing by 9 gives 2,074 and adding 45 gives 2,119. With
the last digit moved to the front that is `9211`, and the third character of the meet name is `v`,
which gives `9211v`. The `*>` after it is not part of the sum. swimlib publishes the same calculation
in a different form.[^swimlibev3]

Team Manager 8.0 Lite refuses a file whose code is wrong and reports a failed integrity test. The event
lines have no check of their own. As with the HYV code, dividing the sum means that a small change to the
meet line can go unnoticed.

## Versions

The meet line has grown, with each group of new fields added just before the check code.

| Meet Manager version | Fields | Added |
|---|---|---|
| 3.0, early releases | 24 | |
| 3.0Ea | 32 | Entry deadline, address and LSC |
| 4.0 | 33 | Exclusion of entries without a time |
| 5.0 and later | 35 | Minimum-time option and the date entries open |

Hy-Tek's release notes date the entry deadline to version 3.0Dj of July 2010.[^rn3] The minimum-time
option was added to Meet Manager's seeding preferences in version 5.0Cj of July 2014.[^rn5] A program
reading the file should therefore take the check code from the end of the line and not from a fixed
position.

## Reading and writing

[swimlib](../data-tools/swimlib.md), a TypeScript library, both reads and writes EV3 and computes the
check code.[^swimlib] [swimparse](../data-tools/swimparse.md) and
[flipturn](../data-tools/flipturn.md) read it.[^swimparse][^flipturn] Swimparse's documentation warns
that the `.ev3` extension is also used by an SDIF event file, which has fixed columns and is unrelated
to this one.[^swimparse]

Hy-Tek describes the export as a way to send events to Team Manager. To reuse events in another Meet
Manager database, the company recommends saving a copy of the old database and clearing out what is
not wanted.[^eventtm]

## Gaps

One published file has only an `O` in meet field 6, with no course before it.[^swimparse] Meet Manager
8.0 does not save a meet set-up without a course, so how that file was made is not known.

The purpose of meet field 14 is not confirmed. Team Manager 8.0 Lite imported files with `A`, `3` and `9`
there and showed the same course for each. swimlib also lists the field as unknown.[^swimlib]

## See also

- [EV3 file reader](../../tools/ev3-reader.md): opens an EV3 in the browser and shows its sessions and events
- [HYV](hyv.md): the older event-list file exported beside it
- [HY3](hy3.md) and [CL2](cl2.md): the Hy-Tek entry and result files
- [File formats](index.md): the file-formats overview
- [Meet Manager](../meet-management/hy-tek-meet-manager.md): the program that writes EV3
- [Hy-Tek](../../vendors/hy-tek.md): the developer

## References

[^eventtm]: [HY-TEK, Export events for TEAM MANAGER](https://hytek.active.com/user_guides_html/swmm8/exporteventfortm.htm) (Meet Manager 8 user guide).
[^swimlibev3]: [dmanusrex, Hy-Tek .EV3 event files](https://github.com/dmanusrex/swimlib/blob/main/docs/formats/ev3.md) (swimlib documentation; field names and check digit).
[^swimlib]: [dmanusrex, swimlib](https://github.com/dmanusrex/swimlib) (TypeScript; reads and writes EV3).
[^rn3]: [HY-TEK, MEET MANAGER 3.0 release notes](https://hytek.active.com/swim/mm/MM3ReleaseNotes/currentupdates.htm) (3.0Dj, July 2010).
[^rn5]: [HY-TEK, MEET MANAGER 5.0 release notes](https://hytek.active.com/swim/mm/MM5ReleaseNotes/currentupdates.htm) (5.0Cj, July 2014).
[^swimparse]: [g0rgonus, swimparse](https://github.com/g0rgonus/swimparse) (JavaScript; reads EV3 and HYV).
[^flipturn]: [enagon-athletics, flipturn](https://github.com/enagon-athletics/flipturn) (TypeScript; reads EV3 and HYV).
