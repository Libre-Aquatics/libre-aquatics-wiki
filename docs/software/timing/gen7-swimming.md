---
title: Gen7 Swimming
seoTitle: CTS Gen7 Swimming timing software
description: >-
  Gen7 Swimming is the Colorado Time Systems Windows program that operates the Gen7 Serial and
  Gen7 Legacy swim timers and exports their race results.
updated: 2027-01-01
tags:
  - Software
  - Timing
  - Swimming
infoboxTitle: Gen7 Swimming
infobox:
  - label: Developer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md)'
  - label: Part number
    value: '`R-470-117` (maintenance plan `R-470-118`)'
  - label: Type
    value: Swim timing operator software
  - label: Platform
    value: Windows 10 or later (v2026.0.5 installer)
  - label: Used with
    value: '[Gen7 Serial Timer](equipment/swimming/timers/gen7-serial.md) and [Gen7 Legacy Timer](equipment/swimming/timers/gen7-legacy.md)'
---

<!--
Research notes, CTS Gen7 Swimming software (R-470-117) and its maintenance plan (R-470-118).
Stub surfaced 2026-12-11 from the part-number lists on gen7-serial.md and gen7-legacy.md; built
out 2026-12-19.

Read in full for the build-out: F1034 Rev 202603 (Serial), F1058 Rev 202603 (Legacy, compared
with F1034 passage by passage), F1034 Rev 201807, F1049, F1044 and both datasheets.

Dates and versions, and what each rests on:
  - v1.3.0, June 2019: first release with the Network Config utility (both 2026 guides,
    Appendix B).
  - v1.6.0, 19 November 2020: heading of F1049. Read here as the software release the sheet was
    written for; the sheet does not say so.
  - v2022.0: the oldest release F1086 (AquaSync, Rev 202605) accepts. So year-based numbering
    was in use by v2022.0. When it replaced 1.x is not documented.
  - v2023: athlete names, with DL+ 4.6.0 (DL+ help file dates 4.6.0 to 3 August 2023).
  - v2026: team scores and event results, with DL+ 4.7.0 (help file: 16 December 2025). CTS's
    blog feed dates its post on the features to 29 April 2026; the post names no version number,
    so the match to v2026 is by feature list.
  - v2026.0.5, 20 July 2026: CTS software downloads page. No release notes are shown for it,
    although the same page prints them for Gen7 Diving. The separate release-notes page covers
    System 6 only.

Installer, from the public v2026.0.5 download (Gen7Swimming_2026.0.5.zip). Nothing was run; only
the setup package's file list and launch conditions were read. The zip holds one .exe, both 2026
user guides and the 2020 F1049. Setup refuses Windows below version 10.0, and bundles the
64-bit .NET 9.0.11 desktop runtime, the 64-bit Visual C++ runtime, the FTDI virtual COM port
driver 2.12.36.20 and the program's own MSI. The default folder is under Program Files in
Colorado Time Systems\Gen7 Swimming. F1049 describes running an MSI, so it predates this
packaging. The terms shown at setup describe a separate licence agreement between CTS and the
owner of the computer and name Delaware law; that agreement itself was not found.

Differences between the 2026 guides that concern the software:
  - Serial only: pool selection, timing hardware (course) selection at session setup, mapping of
    harness, scoreboard and wireless outputs to pools, speedlight end, input detection,
    speedlight test, Make Official Time, Remove RJP time.
  - Legacy only: printing a whole event or session from Race Data, saving settings as defaults
    for new events. F1058 calls the network menu UDP Scoreboard Names, F1034 UDP Scoreboard Data.
  - The program is the same, so a feature missing from one guide is not proof it is missing on
    that timer. The article says "the guide" for this reason.
  - The 2018 guide says a Legacy harness shares one input between relay platform and button A.

Not established: price, the terms or length of the R-470-118 plan, the text of the licence
agreement, processor and memory requirements, Windows on ARM, and whether the program opens a
meet with no timer connected. Looked for on CTS's site, its FAQ and its shop, and at a dealer
whose page for R-470-118 is gone.

Added January 2027: a screenshot of v2026.0.5 running on a computer with no timer attached. The
Available Timers list opens over the main window while the program scans, and the status bar
behind it reads Timer: Disconnected. Whether a meet can be opened from there was not tried.

Other sources found: F1022 (Gen7 Diving) names the sibling sport programs. CTS has tutorial
videos on timing, general, printing and scoreboard settings on its YouTube channel, not viewed.
Swimcloud publishes a Gen7 connection guide that could not be opened (bot check).
-->

Gen7 Swimming is a Windows program from
[Colorado Time Systems](../../vendors/colorado-time-systems.md) (CTS) that operates the
[Gen7 Serial](../../equipment/swimming/timers/gen7-serial.md) and
[Gen7 Legacy](../../equipment/swimming/timers/gen7-legacy.md) swim timers. The
laptop, desktop or tablet that runs it is the timer's user interface: the operator sets up the
meet there, runs and corrects races, and sends on the results.[^f1034][^legacyds] CTS lists
the software as part `R-470-117` and a maintenance plan for it as `R-470-118`.[^legacyds]

## Role in the timing system

This section separates the program's work from the timer's. The timer receives the start signal
and the touchpad, button and relay platform inputs, keeps the time, and logs the raw
data.[^legacyds] The program displays that data and sends the operator's commands back over a
network connection. If the computer fails or loses its connection during a race, the timer
carries on to the finish without it, and the operator can reconnect
afterwards.[^f1034][^legacyds]

The same program serves both timers. On a Serial timer, up to four courses can run at once,
each from its own Windows computer.[^datasheet] Judged events have their own CTS programs,
[Gen7 Diving](../diving-artistic-swimming/gen7-diving.md) and
[Gen7 Artistic Swimming](../diving-artistic-swimming/gen7-artistic-swimming.md).[^f1022]

## Versions

Early releases were numbered 1.x. Version 1.3.0, of June 2019, introduced the
[Gen7 NetworkConfig](gen7-networkconfig.md) utility, and CTS's update sheet of November 2020 is
headed v1.6.0.[^f1034][^f1049] Later releases are numbered by year. The sources used here do not
say when the change was made, but [AquaSync](../display/cts-aquasync.md) accepts v2022.0 as its
oldest supported release.[^f1086]

Version 2023 added swimmers' names. Version 2026 extended the data passed to a
video board with team scores and the full results of an event.[^f1034] CTS announced the second group of features in April
2026 together with the Event 0 test race, the even, odd and single-gender heat options, and
firmware updates for [Otter](../../equipment/common/scoreboard/otter.md) scoreboards sent
through the timer.[^release] The release listed as current in December 2026 was v2026.0.5, dated
20 July 2026.[^downloads]

## Installation and updates

The program is a download from the Gen7 section of CTS's software page.[^downloads] The v2026.0.5
installer requires Windows 10 or later. It also installs the 64-bit .NET 9 desktop runtime, the
Visual C++ runtime and a driver for USB serial ports.[^installer] CTS's guides give no processor
or memory requirement.[^f1034][^f1058] Installation needs Administrator rights, adds the
program's exceptions to the Windows firewall, and places NetworkConfig in the same Start menu
folder.[^f1049][^f1034]

The installer presents terms of use for the person at the computer. These refer to a separate
software licence agreement between CTS and the computer's owner.[^installer] CTS does not
publish a price for the program or describe what the maintenance plan covers on its product
pages.[^serialpage][^legacypage]

Timer firmware is also updated from the program. After a new version is installed, it compares
the timer's components with the versions it carries and offers to update any that are
behind.[^f1049] The [Serial timer article](../../equipment/swimming/timers/gen7-serial.md#updating-the-software-and-firmware)
gives the procedure.

## Connecting to a timer

The timer is switched on first and takes about 30 seconds to become ready. The program then
searches the network and lists the timers it finds by serial number, firmware version and IP
address.[^f1034] A timer with a fixed address can be entered by hand, through the Manual
button under the list.[^timerwin] Where several are listed,
the operator can give a timer's case lights a different colour to see which unit is
selected.[^f1034]

<figure class="wiki-figure">
  <a href="/assets/gen7-swimming-2026-available-timers.webp">
    <img src="/assets/gen7-swimming-2026-available-timers.webp" loading="lazy" decoding="async" width="622" height="352" alt="The Available Timers panel. An empty list has columns for serial number, version, IP address and case lights, and a note above it reads Scanning for Timers. Below are Manual and Cancel Scan buttons, an unticked Auto Connect box, a dimmed OK button and an Exit button." />
  </a>
  <figcaption>The Available Timers list in v2026.0.5, scanning with no timer connected. The interface belongs to Colorado Time Systems and is not covered by this wiki's licence.</figcaption>
</figure>

An automatic connection option skips the list and joins the first timer found. CTS advises
against it where one network holds two or more timers, such as a building with two
pools.[^f1034] The status bar shows the timer's address and connection, and turns red when the
timer is running on its battery.[^f1034] Cabling, addresses and network ports are covered in the
[Serial timer article](../../equipment/swimming/timers/gen7-serial.md#software-and-operation).

## Meets, sessions and events

Work is stored by meet, and each meet is divided into sessions. A meet has a name, dates and a
governing body. A session has a number, a start time, a pool length of 25 yards, 25 metres or 50
metres, and an optional label such as "Friday Prelims".[^f1034] The Serial guide adds a choice of
timing hardware, which selects one of the course layouts CTS configured when the system was
installed.[^f1034] The Legacy guide has no such step.[^f1058]

The list of events can be built in four ways:[^f1034]

- downloaded to the timer by meet management software
- imported from a `.sch` file exported by that software, as part of
  [file sharing over a network](../file-formats/generic-network-file-sharing.md)
- generated from a default list for a high school (NFHS) meet, for girls, boys or both
- typed in, event by event

Each event has a distance, stroke, gender, age group, round and starting end, and can be marked
as a relay. Records and time standards are attached to events under two-letter tags, such as PR
for a pool record.[^f1034] Session settings also hold the lanes in use, whether numbering begins
at 0 or 1, and lane mapping, which can reverse the lanes or shift them when a meet uses only part
of the pool.[^f1034]

## Running a race

The main screen has a row for each lane with its splits, relay exchange times, backup times, final time and
place.[^f1034] The clock starts on the signal from the start system, and a button on the screen
can start it if that signal does not arrive.[^f1034] Each touchpad stays inactive for a set delay after
a touch and is then shown as armed, with a letter for the near or far end. When every lane has
finished, saving the race stores the result and readies the timer for the next start.[^f1034]

The guides describe several corrections:[^f1034][^f1058]

- A missed touch is added by hand, which corrects the length count but leaves the split blank. A
  finish cannot be entered this way.
- An accidental touch is removed, and the pad can be armed again at once.
- A lane can be armed for its finish early when its count is behind.
- A lane can be marked as a no-show, disqualified or exhibition. A lane that is switched off or
  marked as a no-show comes back on if it records enough touches to complete the race.

Up to three backup buttons per lane are supported. The program averages two button times and
takes the middle one of three.[^f1034] A lane turns red when its pad and backup times differ by
more than the comparison interval, usually 0.30 seconds, and the operator can then replace the
pad time with the backup.[^f1034] The Serial guide describes two further edits that the Legacy
guide does not mention: using a split as the final time, and deleting a relay platform time
recorded by mistake.[^f1034][^f1058]

Completed races stay available on a separate screen, where times can be edited, a race can be
marked as a false start, and the log of every input can be opened. The log includes touches the
program ignored, so a time lost to a setting can be recovered from it, and it exports to
Excel.[^f1034]

### Two pools and test races

Event 0 is a one-length test race added to every event list, and its data is not saved.[^f1034]
Where a meet is split between two pools, the next and previous buttons can be set to step through
odd heats alone, even heats alone, or the events of one gender.[^f1034] For time trials, individual
lanes can be given a shorter distance than the rest of the heat. That setting can only be
changed during the race itself.[^f1034]

## Timing settings

Touchpads or buttons can be the primary finish, chosen separately for each end of the pool.
Times are recorded to whole seconds, tenths, hundredths or thousandths, and CTS notes that most
governing bodies require hundredths.[^f1034] Other settings cover the pad delay, the window for
start reactions, the interval within which a relay exchange counts, and which events take splits at
the far end. CTS recommends turning off backstroke reaction times when a
[backstroke start device](../../equipment/swimming/backstroke-start/index.md) is in use, because the
pad may register extra touches at the start.[^f1034]

## Results and meet management

Race results become available to meet management software once the race is saved. There are two
main routes.[^f1034] Over USB, the software reads them from the timer or through a
[USB Connect](../../equipment/common/accessories/cts-usb-connect.md) coupler on the operator's
computer. Over a shared folder, Gen7 Swimming writes a [`.gen` file](../file-formats/gen.md) for
each race with splits, button times and relay exchanges. The file export is off until it is
enabled and given a folder.[^f1034] The
[Serial timer article](../../equipment/swimming/timers/gen7-serial.md#meet-management-software)
compares the connections in detail.

Printed results go to any printer Windows can use or to a PDF, and can be printed
automatically after each race.[^f1034] The Legacy guide also describes printing a whole event or
session at once.[^f1058]

## Scoreboard output

The program controls what the timer sends to scoreboards. Settings include how long
splits stay up, lane or place order, how missed finishes and disqualifications appear,
brightness, and which line of the board carries each item.[^f1034] Boards with fewer lines than
lanes can show the lanes in groups. On a one-line board the program can run through finish times
in order.[^f1034]

Swimmers' names can be loaded from scoreboard (SCB) files or received over the network from meet
management software. They appear on the operator's screen and pass to
[DisplayLink Plus](../display/displaylink-plus.md), which must be version 4.6.0 or later and
connected by RS-485. Team scores and event results need version 4.7.0.[^f1034] The guides name
[Hy-Tek Meet Manager](../meet-management/hy-tek-meet-manager.md) as the only program that
supported the network method when they were written.[^f1034][^f1058]

## Diagnostics

The diagnostics screen tests the wiring without a race being run. Each touchpad, button and relay
platform input is reported as open, closed, shorted or corroded.[^f1034] A real-time test is run first
with the pool empty, when every input should read open. In the pre-meet test that follows, someone
walks the deck and triggers each input in turn. The scoreboard can show the results to the person
on deck.[^f1034] Two further functions, identifying what is plugged into each deckplate and testing
the starting lights, appear only in the Serial guide and rely on its deckplates.[^f1034][^f1058]

## See also

- [Gen7 NetworkConfig](gen7-networkconfig.md): the utility that sets a timer's network address
- [OmniSport Pro Swimming](omnisport-pro-swimming.md): a Daktronics program for its own console
- [Gen7 Serial Timer](../../equipment/swimming/timers/gen7-serial.md) and
  [Gen7 Legacy Timer](../../equipment/swimming/timers/gen7-legacy.md): the timers it operates
- [Timing software](index.md): the other timing programs
- [Colorado Time Systems](../../vendors/colorado-time-systems.md): the developer

## References

[^f1034]: [Colorado Time Systems, Gen7 Serial Timer User Guide (F1034)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7SerialTimerUserGuide_F1034.pdf) (Rev 202603).
[^f1058]: [Colorado Time Systems, Gen7 Legacy Timer User Guide (F1058)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7LegacyTimerUserGuide_F1058.pdf) (Rev 202603).
[^f1049]: [Colorado Time Systems, Gen7 Software Updates (F1049)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7_Software_Updates_F1049.pdf), v1.6.0, November 2020.
[^f1086]: Colorado Time Systems, AquaSync User Instructions (F1086, Rev 202605), System Requirements.
[^f1022]: [Colorado Time Systems, Gen7 Diving Installation and User Guide (F1022)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Diving%20and%20Synchro/Gen7%20Diving/Gen7Diving_F1022.pdf) (Rev 202510).
[^datasheet]: [Colorado Time Systems, Gen7 Serial Swimming datasheet](https://web.archive.org/web/20260409172128/https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Gen7_Serial_Swimming.pdf), archived; feature comparison.
[^legacyds]: [Colorado Time Systems, Gen7 Legacy Swimming datasheet](https://coloradotime.com/hubfs/PDFs/data%20sheets/Gen7_Legacy_Swimming.pdf) (Rev 05/26).
[^downloads]: [Colorado Time Systems, Software Downloads](https://coloradotime.com/support/software-downloads), Gen7.
[^installer]: [Colorado Time Systems, Gen7 Swimming v2026.0.5 installer](https://coloradotime.com/support/software-downloads), setup package contents and terms of use.
[^timerwin]: Colorado Time Systems, Gen7 Swimming v2026.0.5, Select Timer Connection window.
[^release]: [Colorado Time Systems, Gen7 Swim Timing Software Release](https://coloradotime.com/blog/gen7-swim-timing-software-release) (April 2026).
[^serialpage]: [Colorado Time Systems, Gen7 Swim Timing (Serial)](https://coloradotime.com/products/gen7-swim-timing-serial).
[^legacypage]: [Colorado Time Systems, Gen7 Swim Timing (Legacy)](https://coloradotime.com/products/gen7-swim-timing-legacy).
