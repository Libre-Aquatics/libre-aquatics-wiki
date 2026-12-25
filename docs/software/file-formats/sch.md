---
title: SCH file format
seoTitle: SCH file format (generic.sch schedule)
schemaType: none
description: >-
  An SCH file is the event schedule Hy-Tek Meet Manager writes for a timing system, normally as
  generic.sch, so that events need not be typed in at the timer.
tags:
  - Software
  - Timing
  - Meet management
---

<!--
Research notes, SCH. Written 24 December 2026.

The layout is not known. No description of it was found in Hy-Tek's guides, Active's support site, vendor
manuals, public code or forums, and no .sch file is held. The article therefore covers what the file is for.

What was tried: exporting one from Meet Manager. Download Events to GNET belongs to the Timing Console
Interface, a paid option. The evaluation editions of 4.0Cf, 5.0Ca and 8.0Gh list that option as not
included. In 8.0Gh generic network file sharing can be chosen under Set-up, but the timer entry on the Run
screen stays greyed out.

What would settle it: a generic.sch from a licensed Meet Manager, best of all several from a made-up meet with one
setting changed at a time (event number with a letter, sex, ages, distance, stroke, relay, rounds, sessions,
course). SST's Event Manager also saves .SCH files, and a schedule built there would show how SST writes each of its
seven settings.

Facts about the contents, by source:
- the names of the events, covering those the Run screen is showing: Hy-Tek's guide
- no competitor names and no number of heats: ALGE SwimTime help
- event numbers can have letters: ALGE's history file (events with characters are converted inside SwimTime)
- relay events needed their distance corrected on import in SwimTime 1.3.7.1 (July 2013), which may mean the
  file gives a leg or a total that ALGE first read the other way. Inferred.
- an error with files whose event numbers do not start at 1, fixed in SwimTime 1.8.2.1 (February 2018)
- SST's knowledge base blames wrong splits on a schedule whose pad setting disagrees with SST, so the schedule or the split
  count that follows from it seems to depend on pads at one or both ends. Inferred.

Names: generic.sch for most systems, quantum.sch for the Swiss Timing Quantum. The Meet Manager 8 manual
(2019) shows that menu as Timer (QAQF). Windows and other programs use .sch for unrelated files.
-->

An SCH file is a schedule of swimming events that Hy-Tek's
[Meet Manager](../meet-management/hy-tek-meet-manager.md) writes for a timing system to load. It is normally
called `generic.sch`. With it, the operator at the timer does not have to type in the event list.[^ist]

## What it is for

The schedule is one half of [generic network file sharing](generic-network-file-sharing.md), in which Meet
Manager and a timing program exchange files through a shared folder. Meet Manager writes the schedule before the session. The timing
program then returns a [GEN](gen.md) file for each race.

Both need Hy-Tek's Timing Console Interface, a paid option.[^ist] The evaluation edition of Meet Manager 8.0
does not include it, and leaves the timer menu greyed out.

## What it contains

Hy-Tek says that the file has the events and their names, and covers whichever events are listed on the Run
screen at the time.[^ist] ALGE-Timing adds that swimmers' names and the number of heats are not in it.[^swimtime] A timing program that
shows names takes them from another file, `startlist.slx`, or from the scoreboard files Meet Manager exports for Colorado
displays.[^sst]

An event number can include a letter. ALGE's [SwimTime](../meet-management/swimtime.md) accepts such events, and turns
the number into one of its own.[^history]

Hy-Tek has not published the layout, and no description of it by anyone else has been found. The wiki
would welcome a sample at info@libreaquatics.org. The file has no swimmers in it, and one from an invented meet would do.

## Making one

In Meet Manager 8.0:

1. Under Set-up, Timing Console Interface, choose Generic Network File Sharing.
2. On the Run screen, select a session if the meet has more than one.
3. Open Interfaces, Timer (GNET), and choose Download Events to GNET.

The file goes into the folder that holds the meet database.[^ist] Since Meet Manager 4.0Ea, of January 2013, the
operator can choose another folder.[^rn4] Its name is always the
same. A meet with several sessions therefore needs a new one for each, and SST advises a separate folder
for every meet.[^sst]

The file does not follow later changes. If events are added or the order changes, it has to be made
and loaded again.

## Programs that use it

| Program | Use |
|---|---|
| [TIMEWARE3](../timing/timeware3.md) (IST) | Imports it as an event list under Utilities[^ist] |
| [SST](../timing/sst-timing-software.md) | Opens it from the File menu, and can save schedules in `.SCH` files of its own[^sst] |
| [Gen7 Swimming](../timing/gen7-swimming.md) | Imports it into the event sequence[^f1034] |
| [SwimTime](../meet-management/swimtime.md) (ALGE) | Imports it as the race structure of a session[^swimtime] |
| [Quantum](../../equipment/swimming/timers/quantum.md) (Swiss Timing) | Reads a schedule named `quantum.sch`[^quantum] |

Colorado Time Systems suggests the import for meet programs that cannot reach a Gen7 timer over
USB.[^f1034] [Take Your Mark](../../vendors/take-your-mark.md) can also be sent a
`generic.sch`.[^mm8]

In SST's Event Manager, each event has a number with an optional letter, a type (individual or relay), a gender, an age
group, a distance, a stroke and a round.[^sst] Those are the settings SST can save. Whether Meet Manager writes the same
ones is not known.

## Problems

The splits a timer expects have to match the ones Meet Manager expects. SST's manual describes errors when far-end splits
are in use and the meet program has not been set for pads at both ends. The remedy is to correct the meet
program, make the schedule again and restart SST with it.[^sst]

Until version 1.8.2.1, in February 2018, SwimTime had a fault with the event numbers in some
schedules.[^history]

## See also

- [GEN](gen.md): the results file that comes back for each race
- [Generic network file sharing](generic-network-file-sharing.md): the interface that uses both files
- [EV3](ev3.md) and [HYV](hyv.md): Hy-Tek's event lists for team programs, which are different files
- [File formats](index.md): the file-formats overview

## References

[^ist]: [HY-TEK, Download Event Setups to the IST](https://hytek.active.com/user_guides_html/swmm8/dleventstoist.htm) (Meet Manager 8 user guide).
[^rn4]: HY-TEK, Meet Manager 4.0 release notes, entry for 4.0Ea (14 January 2013).
[^mm8]: HY-TEK, MEET MANAGER for Swimming 8.0 user guide (PDF installed with the program, November 2019), p. 394.
[^swimtime]: ALGE-Timing, SwimTime help (English help file installed with version 2.5.4.1, April 2025).
[^history]: [ALGE-Timing, History file for SwimTime](https://alge-timing.com/alge/download/software/Change_SwimTime.txt).
[^sst]: [Superior Swim Timing, SST Operation Manual](https://superiorswimtiming.com/wp-content/uploads/2026/09/SUPERIOR-SWIM-TIMING-v2.pdf) (current edition, undated).
[^f1034]: [Colorado Time Systems, Gen7 Serial Timer User Guide (F1034)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7SerialTimerUserGuide_F1034.pdf) (Rev 202603), p. 51.
[^quantum]: Swiss Timing, AQU Quantum software user manual (3480.509.02, version 1.4), p. 14.
