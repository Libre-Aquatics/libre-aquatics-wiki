---
title: Gen7 Diving
seoTitle: CTS Gen7 Diving scoring software
description: >-
  Gen7 Diving is the Colorado Time Systems Windows program that scores diving events, with marks
  taken from wired judging terminals or typed in by hand.
updated: 2026-12-19
tags:
  - Software
  - Diving
  - Scoring
infoboxTitle: Gen7 Diving
infobox:
  - label: Developer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md)'
  - label: Type
    value: Diving scoring software
  - label: Platform
    value: Windows 10 or later (v1.5.9 installer)
  - label: Current release
    value: v1.5.9 (10 April 2026)
  - label: Used with
    value: '[Gen7 wired judging](equipment/diving/gen7-wired-judging.md)'
---

<!--
Research notes, CTS Gen7 Diving (the software). Stub created 2026-12-11; built out 2026-12-19.
The terminals, hub, cabling and power are covered on equipment/diving/gen7-wired-judging.md.

Held documents, read in full:
  - F1022 Rev 202510, Diving Installation and User Guide. Its printed page numbers repeat after the
    settings pages (two pages 15 to 19), so footnotes name sections instead of pages. Software
    chapters run from the main screen to troubleshooting.
  - Gen7 Diving datasheet, REV 08/23 (third page misprinted REV 04/41). Rule sets, compatible
    programs, JSYS packages.
  - DisplayLink Plus help: the leaderboard page asks for Gen7 Diving v1.2.0 or greater; the release
    notes give a 63-diver leaderboard limit.

Version dates, from the CTS download page and archived copies of it:
  - v1.1.10, 12 October 2017: the release still offered on 29 March 2023.
  - v1.2.2, 22 August 2023: offered 28 November 2023 to 21 May 2024; forces a firmware update.
  - v1.3.9, 3 September 2024; v1.4.0, 6 January 2025; v1.4.1, 25 February 2025 (still current on
    5 October 2025).
  - v1.5.0, 23 October 2025; v1.5.1, 24 October; v1.5.2, 2 December; v1.5.3, 8 December; v1.5.4,
    9 December; v1.5.5, 11 December; v1.5.8, 6 April 2026; v1.5.9, 10 April 2026. No notes are
    listed for v1.5.6 or v1.5.7.
  - Firmware listed beside v1.5.9: IH-01 v2.1.5 and JT-01 v2.1.5.

Installer, v1.5.9, downloaded from CTS 2026-12-19 and inspected without being run: a WiX bundle whose
launch condition is Windows version 10.0 or higher. It carries the 64-bit .NET 9.0.10 desktop
runtime, the Visual C++ runtime and FTDI virtual COM port driver 2.12.36.20. The terms of use name
Everlast Climbing Industries doing business as CTS, and point to a separate licence agreement with
the computer's owner.

Artistic swimming: F1022 names Gen7 Artistic Swimming once as a sport program (JT-01 section), but its
product overview can be read as one program for both sports. The CTS download page has no Gen7
artistic swimming entry; its only synchro download is Synchro 1.106 of 15 April 2009, filed with the
System 6. A separate program is therefore named but not shown to have been released.

Dive Live Connect: setup guide dated 1 September 2025, and the Dive Live page on CTS. It recommends
two computers but says one will do.

Not found: the number and date of the first release (the 2016 launch coverage gives neither), the
versions between launch and v1.1.10, a part number or price for the software alone, processor or
memory requirements, and why events over eight divers need a hub.
-->

Gen7 Diving is a Windows program from
[Colorado Time Systems](../../vendors/colorado-time-systems.md) (CTS) for scoring diving events. It
holds the divers and their dive lists, collects the judges' awards, works out each result, and
passes scores to scoreboards and meet management software.[^f1022] Awards usually come from
[Gen7 wired judging](../../equipment/diving/gen7-wired-judging.md) terminals, but the operator can
also enter them by hand from flash cards.[^gen7ds] The software is included in every `JSYS`
wired judging package.[^gen7ds]

## Role in the scoring system

The program runs on an ordinary computer and needs no timing console.[^arch] An `IH-01` interface hub
connects that computer to the judges' terminals and the scoreboard, as described in the
[wired judging article](../../equipment/diving/gen7-wired-judging.md). The software decides what the
terminals do: they accept marks, show judges where to sit, or ask them to wait.[^f1022]

CTS's guide also names [Gen7 Artistic Swimming](gen7-artistic-swimming.md) as a program for the same
terminals.[^f1022] Its relationship to Gen7 Diving is unclear. The guide's overview can be read as
describing one program for both sports, and CTS's download page offers no Gen7 release for
artistic swimming.[^f1022][^downloads]

## Versions

CTS released the wired judging system in May 2016.[^ss2016] The earliest version of the software with
a known date is v1.1.10, of 12 October 2017, which was still the one offered in March
2023.[^dl2023] Later releases came more often:

| Version | Date | Main changes |
|---|---|---|
| v1.2.2 | 22 August 2023 | Compulsory firmware update for terminals and hubs[^dl2023b] |
| v1.3.9 | 3 September 2024 | Blank dive sheets, custom age group tags, diver and round totals on the running screen[^dl2025] |
| v1.4.0 | 6 January 2025 | Degree of difficulty calculated for armstand inward dives[^dl2025] |
| v1.5.0 | 23 October 2025 | Combined events created in the program, high school rule checks, keyboard entry of awards, myIHSAA import and export[^downloads] |
| v1.5.2 | 2 December 2025 | Seven-judge events drop two high and two low awards by default[^downloads] |
| v1.5.8 | 6 April 2026 | Output for Daktronics numeric boards and through CTS USB-485 cables[^downloads] |
| v1.5.9 | 10 April 2026 | Correction to a fault in producing reports[^downloads] |

A system moving from anything older than v1.2.2 must have the firmware of all its terminals and
hubs updated.[^downloads] Version 1.5.9 was the current release in December 2026.[^downloads]

## Installation

The software is downloaded from CTS's website.[^downloads] The v1.5.9 installer
requires Windows 10 or later and adds the 64-bit .NET 9 desktop runtime, the Visual C++ runtime and a
driver for USB serial ports.[^installer] Its terms of use refer to a separate licence agreement with
the owner of the computer.[^installer] CTS publishes no processor or memory requirement, and no price
or part number for the software on its own.[^f1022][^product]

## Meets and events

Work is organised as meets, the events within them, and the divers in each event. Old meets can be
archived, and an event structure can be copied from one meet to another without its
divers.[^f1022]

For each event the operator chooses the board, individual or synchronized diving, the number of
dives and judges, and how many awards are discarded. Gender, round and age group can also be
recorded.[^f1022] Some of these settings lock once the event has started, because a change would
alter the scoring.[^f1022] A combined event runs several event types together, such as girls and
boys at a mixed high school meet, with each diver assigned to a sub-event.[^f1022]

According to CTS, the program supports high school and NCAA rules as well as those of USA Diving and
World Aquatics, including mixed synchronized events.[^gen7ds]

## Divers and dive lists

Each entry holds the diver's name, team, place in the order, any points carried in, and a list of
dive numbers. Platform dives also take a tower height.[^f1022] The program fills in the degree of
difficulty from the World Aquatics formula or the table published by the National Federation of
State High School Associations (NFHS), as chosen for the event.[^f1022] In high school events, each
dive is marked voluntary or optional so that the program can check the NFHS limits on
difficulty and dive groups.[^f1022]

The dive order can follow the order of entry, be drawn at random, or follow the standings from the
previous round in either direction.[^f1022] A diver who is scratched or cut keeps a place in the order
but is passed over. A disqualified diver drops to the bottom of the rankings. The same
change has to be made separately in the meet management software.[^f1022]

## Running an event

The running screen shows the current diver, the next diver and the result of the last dive, with
each judge's award as it arrives.[^f1022] The operator can:

- correct a dive, or restart the judging of it;
- enter or override an award with the mouse or keyboard;
- apply a penalty or record a failed dive, both of which can be reversed;
- call the judges to their seats, or tell them to wait.[^f1022]

The screen gives the points the diver needs to reach first, second and third place. The second and
third of these targets can be set to other places.[^f1022] An estimated finishing time is worked out
from the average length of the last ten dives.[^f1022] A question mark in place of an award means that
the hub cannot find that judge's terminal.[^f1022]

The guide's troubleshooting table indicates that an event of more than eight divers will not run
unless a hub is connected to the computer. It gives no reason.[^f1022]

## Scoreboard output

The scoreboard receives each score once the last award is in. In Hold mode it waits for the
operator, which suits meets where a referee approves scores first.[^f1022] Items can be moved to
different positions on a numeric board from within the program, and brightness is set there
too.[^f1022] The hub's RS-485 output is always on. Its RS-232 output for older boards depends on a
licence.[^f1022]

[DisplayLink Plus](../display/displaylink-plus.md) reads the same data for video boards. Since v1.2.0 that
data has included the leaderboard.[^dlhelp] The starting order can be shown there before the first
dive, and names can be formatted separately for the operator's screen, scoreboard, leaderboard and
reports.[^f1022]

## Meet management

Gen7 Diving receives events from meet management software and returns the awards for each dive. The two
computers are joined by a [USB Connect](../../equipment/common/accessories/cts-usb-connect.md) coupler,
or by two USB serial adapters joined through a gender changer and a null modem.[^f1022] CTS lists
[DiveMeets](divemeets.md), [ieDive](iedive.md) and [OmadaTrak](omadatrak.md) as compatible.[^gen7ds]
[Dive Live](dive-live.md) connects through a program of its own, Dive Live Connect. Its publisher
recommends a second computer but says both programs can share one.[^divelive]

Depending on the sending program, the number of judges and the synchronized setting may have to be
corrected after an import.[^f1022] Awards return automatically, or when the operator releases
them in Hold mode. If a judge changes an award after that, CTS tells operators to enter the new
one in the meet management software by hand.[^f1022]

Diver names can be exported as XML for DisplayLink Plus or as CSV. Another CSV format serves
[myIHSAA](../meet-management/myihsaa.md), the Indiana high school association's reporting
system.[^f1022]

## Simultaneous events

Up to four events can share one set of cabling. Each needs its own computer, hub and event number,
and one computer must be number 1, because it coordinates the rest.[^f1022] CTS's datasheet lists
simultaneous events only for the 15-judge `JSYS-15` package.[^gen7ds] The
[wired judging article](../../equipment/diving/gen7-wired-judging.md#split-panels-and-simultaneous-events)
covers the panel layouts.

## See also

- [Gen7 wired judging](../../equipment/diving/gen7-wired-judging.md): the terminals and hub it works with
- [Gen7 Swimming](../timing/gen7-swimming.md): the CTS program for swim timing
- [OmniSport Pro Diving](omnisport-pro-diving.md): a Daktronics diving program, no longer sold
- [Diving and artistic swimming software](index.md): the other scoring programs
- [Colorado Time Systems](../../vendors/colorado-time-systems.md): the developer

## References

[^f1022]: [Colorado Time Systems, Diving Installation and User Guide (F1022)](https://www.coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Diving%20and%20Synchro/Gen7%20Diving/Gen7Diving_F1022.pdf) (Rev 202510).
[^gen7ds]: [Colorado Time Systems, Gen7 Diving datasheet](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Gen7_Diving.pdf) (Rev 08/23).
[^product]: [Colorado Time Systems, Gen7 Diving Equipment](https://coloradotime.com/products/gen7-diving-equipment).
[^downloads]: [Colorado Time Systems, Software Downloads](https://coloradotime.com/support/software-downloads), Gen7 Diving release notes.
[^dl2023]: [Colorado Time Systems, Software Downloads](https://web.archive.org/web/20230329122425/https://coloradotime.com/support/software-downloads), archived 29 March 2023.
[^dl2023b]: [Colorado Time Systems, Software Downloads](https://web.archive.org/web/20231128184357/https://coloradotime.com/support/software-downloads), archived 28 November 2023.
[^dl2025]: [Colorado Time Systems, Software Downloads](https://web.archive.org/web/20250815095550/https://coloradotime.com/support/software-downloads), archived 15 August 2025.
[^installer]: [Colorado Time Systems, Gen7 Diving v1.5.9 installer](https://coloradotime.com/support/software-downloads), setup package contents and terms of use.
[^arch]: Colorado Time Systems, Gen7 Legacy Architectural Guidelines, Gen7 Diving.
[^dlhelp]: Colorado Time Systems, DisplayLink Plus help, How to Set up a Diving Leader Board.
[^divelive]: [Dive Live, Dive Live Connect Setup](https://scoresandmore.live/wp-content/uploads/2025/09/Dive-Live-Connect-Setup.pdf) (1 September 2025).
[^ss2016]: [SwimSwam, Colorado Time Systems Releases Next Generation Diving Equipment](https://swimswam.com/colorado-time-systems-releases-next-generation-diving-equipment/) (CTS release, May 2016).
