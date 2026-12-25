---
title: GEN file format
seoTitle: GEN file format (swim race results)
schemaType: none
description: >-
  A GEN file holds the results of one swimming race, written by a timing program for Hy-Tek Meet
  Manager as plain text with splits, backup times and reactions.
tags:
  - Software
  - Timing
  - Meet management
---

<!--
Research notes, GEN. First written as a stub 11 December 2026, built out 24 December 2026.

Where the layout comes from: Hy-Tek's own one-page sheet, revised 10 October 2011 and headed as version 2.
Active's support site offers it as a Word file. The wahoo-results project keeps a PDF copy, and
the wording of the two was compared and is the same. The Word file names Charlie Hodgson as author.

Checked against real files: two Gen7 Swimming 2024.0.1 results from a meet on 15 February 2025, kept in the
test data of wahoo-results, each with the race report Gen7 printed. Every place, final time, split, backup and
reaction agreed with the report. What that comparison showed:
- the last split is the official time, not the pad time. In heat 6 of event 102 lane 2 has 2:45.05 in the file
  and as its official time, while the pad gave 2:44.84.
- the backup in the file is the report's Button A
- the reaction is the start reaction
- the race number at the end of the file name is the one on the report
- a 200 m race with pads at one end of a 50 m pool has two splits
- Gen7 writes file version 100, line feeds without carriage returns, and twelve lane lines for a ten-lane pool

.gen and .ge2: the sheet names its files .ge2, and every other source and both real files say .gen. ALGE's
SwimTime help has a standard format and a format version 2, and says to use the second above 10 lanes. With the
sheet headed version 2, .ge2 is probably that second form. Inferred. No .ge2 file has been seen, and no
description of version 1 has been found. The Gen7 files have the .gen ending and the version 2 layout.
Meet Manager 8.0Fe (19 May 2025) says generic network file sharing was raised to 12 lanes, and may be when
Meet Manager itself began to use all twelve lines. Also inferred.

Not tested: how Meet Manager treats a file. The timing interface is a paid option, and the evaluation
editions of Meet Manager 4.0Cf, 5.0Ca and 8.0Gh all list it as not included, so nothing could be imported. Open
questions for someone with a licence: whether .ge2 is read, what a Q does, what happens with a wrong number of
splits or lines, and whether the file version matters.

Writers, each from its own documents:
- Colorado Time Systems, Gen7 Swimming: setting 11 on the settings screen. In F1034 Rev 202603 (p. 35) and
  F1058 Rev 202603 (p. 33), not in F1034 Rev 201807. The two sample files show it existed by version 2024.0.1.
- ALGE-Timing: the Hy-Tek interface for the Timy, and SwimTime (File menu and automatic at End Heat).
- International Sports Timing (TIMEWARE3) and Take Your Mark: named in the Meet Manager 8 manual with the
  extension. An IST tips sheet, seen only as a search summary, shows the name with underscores.
- Superior Swim Timing: its manual describes a results file per race without giving the extension. A 2017 FAQ
  mentions the .gen file.
- Swiss Timing Quantum is a relative and not a writer: its Hy-Tek link uses quantum.sch and .qaq result files.

Meet Manager release notes: 8.0Cd (11 May 2020) fixed reactions imported wrongly because of an extra
semicolon, and wrong times from ALGE. 7.0Gb (25 March 2020) also fixed a generic timing import.
-->

A GEN file holds the results of one swimming race. A timing program writes it, usually with the extension
`.gen`, into a folder it shares with Hy-Tek's [Meet Manager](../meet-management/hy-tek-meet-manager.md),
which reads the times for the heat from it. It is plain text with semicolons between the fields, and Hy-Tek
has published the layout.[^spec]

## What it is for

The file is one half of [generic network file sharing](generic-network-file-sharing.md), the Meet Manager option for timing
systems that exchange files and need no connection of their own. The other half is the
[SCH](sch.md) schedule, which goes from Meet Manager to the timer.

Several programs write GEN files:

- [Gen7 Swimming](../timing/gen7-swimming.md) from Colorado Time Systems, once its file export is switched on[^f1034]
- the [ALGE HY-TEK Interface](../timing/alge-hy-tek-interface.md) for the Timy[^timy], and ALGE's [SwimTime](../meet-management/swimtime.md)[^swimtime]
- the systems of [International Sports Timing](../../vendors/international-sports-timing.md) and [Take Your Mark](../../vendors/take-your-mark.md)[^mm8]

The [Quantum](../../equipment/swimming/timers/quantum.md) from Swiss Timing exchanges files with Meet Manager in a similar way, but its results have the
extension `.qaq`.[^quantum]

A GEN file names no swimmers and does not state the distance or the stroke. Meet Manager matches it to its own
event by number.

## File name

The name says which race the file belongs to. In `003-014-02P0021.gen`:

| Part | Means |
|---|---|
| `003` | Data set, `001` to `999`. Each session is meant to have one of its own |
| `014` | Event number |
| `-` | A dash, or a letter for an event such as `14A`: `003-014A02P0021.gen` |
| `02` | Heat |
| `P` | Round |
| `0021` | Race number, which starts again at 1 in each data set |

The race number keeps names apart when a heat is saved again after a correction.[^spec] Meet Manager uses it
as well, because an operator can ask for a race by number if the event or heat was entered wrongly at the
timer.[^gnet]

## Layout

The first line describes the race. Twelve lines follow, one for each lane.

### First line

| Field | Holds |
|---|---|
| 1 | Event number |
| 2 | Heat |
| 3 | Number of splits, counting the finish |
| 4 | Round: `P` prelims, `S` semifinals, `F` finals |
| 5 | File version, such as `110` |
| 6 | Program that wrote the file |
| 7 | Version of that program |

### Lane lines

| Fields | Holds |
|---|---|
| 1 | Place. `0` marks a lane that was not used, and `Q` can mark a disqualification |
| One for each split | Running time at each touch. The last one is the final time |
| 3 | Backup times |
| 4 | Reaction times: the start, then three relay exchanges |

Each line therefore has eight more fields than the race has splits. The backups and reactions are optional, but their
semicolons are not, even in an individual event.[^spec]

Times are in seconds throughout, so 2:03.58 is written `123.58`. A reaction has a sign, as in `+0.71`. A
plus sign alone, or an empty field, means that none was recorded.[^spec]

### Lane numbers

The lines are in lane order and carry no lane number. In a pool numbered 0 to 9 the first line is lane 0 and
the tenth is lane 9.[^spec] Nothing in the file says which numbering applies, so a program that reads it has to be told.

## Example

This invented heat of a 200 has six swimmers and a touch every 50. Lane 7 was disqualified.

```text
14;2;4;P;110;Lakeside Timer;1.0
0;;;;;;;;;;;
5;31.42;65.90;101.37;136.21;136.30;136.18;;+0.74;;;
3;30.18;63.05;96.84;129.77;129.81;129.70;;+0.69;;;
1;28.96;60.41;92.73;123.58;123.66;123.52;;+0.71;;;
2;29.33;61.77;94.20;125.90;125.94;;;+0.66;;;
4;30.75;64.12;97.40;131.06;131.11;131.02;;+0.78;;;
Q;31.08;65.33;99.90;134.47;134.52;134.40;;+0.52;;;
0;;;;;;;;;;;
0;;;;;;;;;;;
0;;;;;;;;;;;
0;;;;;;;;;;;
0;;;;;;;;;;;
```

In lane 4 the fields are first place, splits of 28.96, 60.41 and 92.73, a final time of 123.58, two
backups, an empty third backup, a start reaction of 0.71 and three empty exchanges.

## GEN and GE2

Hy-Tek's description is dated 10 October 2011, calls itself version 2, and gives the files the extension
`.ge2`.[^spec] Its own guides for the timing systems say `.gen`.[^timy] ALGE's help for SwimTime suggests why: it
offers a standard format, and a version 2 that is needed for pools with more than 10
lanes.[^swimtime] No description of the earlier version has been found.

The extension does not settle which layout a file has. Gen7 Swimming 2024 writes `.gen` files with the twelve
lane lines of version 2, and numbers its file version `100`.[^samples] Hy-Tek's release notes for Meet Manager 8.0Fe, from May 2025,
announce support for 12 lanes over generic network file sharing.[^rn8]

## What Gen7 Swimming puts in it

Two Gen7 files from a 2025 meet have been published with the race reports printed at the same time.[^samples] They
show which of the timer's figures are used:

- The final time is the official time on the report, which can differ from the pad. One lane has 2:45.05 in the
  file where the pad recorded 2:44.84.
- The first backup is the time from button A.
- The first reaction is the one at the start.
- A 200 metre race timed at one end of a 50 metre pool has two splits, not four.

## How Meet Manager uses it

The operator picks a data set on the Run screen, then fetches each heat. Get Times (F3) looks for a file with the
right event, heat and round. Race # (F2) goes by race number.[^gnet] Meet Manager checks the file against the heat it
expects, including the number of splits, the swimmers and their lanes, and asks the operator to accept or reject a file that does not
agree. A swimmer whose lane has no time becomes a no-show.[^timy]

An extra semicolon shifts every field after it. Hy-Tek corrected one such fault in Meet Manager 8.0Cd, in May
2020, where it had put wrong reaction times into every event.[^rn8]

## Other programs that read it

[Wahoo! Results](../display/wahoo-results.md), a free scoreboard program, has read these files since version 1.3.0 in March
2025.[^wahoo] The [GEN file reader](../../tools/gen-reader.md) on this wiki shows one in the browser.

## See also

- [GEN file reader](../../tools/gen-reader.md): opens a GEN in the browser and checks it
- [SCH](sch.md): the event schedule that goes the other way
- [Generic network file sharing](generic-network-file-sharing.md): the interface that uses both files
- [HY3](hy3.md) and [CL2](cl2.md): the files that carry the results of a whole meet
- [File formats](index.md): the file-formats overview

## References

[^spec]: [HY-TEK, Format for File Sharing of Results, Version 2](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Format-for-Generic-File-Sharing-of-Results-Swimming) (Word attachment, revised 10 October 2011).
[^gnet]: [Active Network, Interface Using Generic Network File Sharing](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Interface-Using-Generic-Network-File-Sharing).
[^timy]: [HY-TEK, ALGE Timy](https://hytek.active.com/user_guides_html/swmm8/algetimy.htm) (Meet Manager 8 user guide).
[^mm8]: HY-TEK, MEET MANAGER for Swimming 8.0 user guide (PDF installed with the program, November 2019), pp. 386 and 393.
[^f1034]: [Colorado Time Systems, Gen7 Serial Timer User Guide (F1034)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7SerialTimerUserGuide_F1034.pdf) (Rev 202603), p. 35.
[^swimtime]: ALGE-Timing, SwimTime help (English help file installed with version 2.5.4.1, April 2025).
[^quantum]: Swiss Timing, AQU Quantum software user manual (3480.509.02, version 1.4), p. 14.
[^samples]: [wahoo-results, Generic file sharing test data](https://github.com/JohnStrunk/wahoo-results/tree/main/raceinfo/testdata-generic) (Gen7 Swimming 2024.0.1 files and reports, 15 February 2025).
[^rn8]: HY-TEK, Meet Manager 8.0 release notes (help file installed with version 8.0Gh), entries for 8.0Cd and 8.0Fe.
[^wahoo]: [wahoo-results, Changelog](https://github.com/JohnStrunk/wahoo-results/blob/main/Changelog.md), version 1.3.0.
