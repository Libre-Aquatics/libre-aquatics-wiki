---
title: DiveRecorder
seoTitle: DiveRecorder diving meet software
description: >-
  DiveRecorder is Windows software for springboard and platform diving meets. It imports dive sheets, records judges' awards and publishes event results.
tags:
  - Software
  - Diving
  - Meet management
  - Scoring
---

<!--
Research notes, DiveRecorder. Surfaced while researching DiveMeets in December 2026.

- The live version history lists V1.0 from January 2003. Earlier notes described the
  start of the project as the late 1990s. No primary record of a public release in
  that decade was found. The 2006 copyright start shown in site footers is later
  than the recorded first version.
- The current changelog dates 7.0.7.6 to November 9, 2025. The stub recorded the
  same date from the January 2026 archive at
  https://web.archive.org/web/20260113025522/https://diverecorder.co.uk/dive/index.php. Earlier research noted May 25, 2025 beside that version on an
  older DiveRecorderNG page. The current handover page does not give that date.
  Version 7.1.1.7, dated April 2, 2026, is the first release by the new team in
  the changelog. The April build fixes a registration field in simple XML synchro
  exports and adds a meet-data export dialog for a planned website feature.
- Version history and archived keypad page document wireless MTE support in
  2010 and wired support in 2014. The April 2024 release disabled it. The August
  2024 notes confirm that code remained at that point and refer users to the
  developer. Neither the November 2025 nor April 2026 entry describes an MTE
  input change. The test programs remain listed separately on Downloads.
- Swedish independent guide by Mickey Missler (2012) is based on practical use.
  The cover identifies the Swedish federation diving section's autumn 2011
  decision to use the program where possible. Treat screenshots and paths in
  the old guide as historical. The Scottish and Aquatics GB examples are from
  organizer packs for 2026. The packs describe entry and results procedures,
  not the keypad or scoreboard hardware used.
- The publisher's documentation was indexed with the April 2026 release.
  Direct requests during this research returned the site's maintenance page.
  The published feature descriptions therefore do not establish that the
  installer, online entries or live results were operational on the review date.
-->

DiveRecorder runs springboard and platform competitions on Windows. The recording team uses it to prepare the start order, manage dive sheets and turn the judges' awards into results. Malcolm Taylor created it, and [DiveRecorder Next Generation](../../vendors/diverecorder-next-generation.md) took over the software and website when he retired from the project at the end of 2025. The project distributes the desktop program as freeware.[^home][^about][^author][^handover][^support]

## History

The release history dates version 1.0 to January 2003. Mickey Missler's 2012 Swedish guide records that the Swedish Swimming Federation's diving section had decided in 2011 to use DiveRecorder where possible. The guide documents both standard event templates and custom competition conditions.[^versions][^swedish]

The changelog identifies version 7.0.7.6, dated November 9, 2025, as Taylor's final update. The volunteer team planned to keep the existing desktop program in use while moving the website. Its first recorded release, version 7.1.1.7 on April 2, 2026, added a meet-data export dialog and changed how users submit support requests. The last 2025 release removed [DR2ASA](../live-results/dr2asa.md) and [WPad](diverecorder-wpad.md), the latter used during the [DiveAtHome](diveathome.md) project.[^versions][^handover]

## Meet setup and dive sheets

The recorder defines the events and prepares the start order. An event can use a saved template or custom conditions, and a dive-sheet template can specify required dives in advance. The operator can enter sheets locally or import submissions. Before competition, DiveRecorder can flag repeats and check the entered dives against limits on difficulty and the number of dive groups. It can print a running order for the announcer and a recording sheet for a second official.[^features][^swedish]

Coaches can download meet conditions into [DiveSheets](divesheets.md) and submit sheets for several divers together. Individual divers can use the [Online Divesheets](diverecorder-online-divesheets.md) form or the Android app [ADiveSheets](adivesheets.md). In Scotland's 2026 national age-group and Thistle Trophy meet pack, individual entry forms and electronic dive sheets were separate steps. Aquatics GB's 2026 Next Gen pack asked for electronic sheets where possible, allowed paper ones otherwise, and told divers to sign printed copies at the venue.[^utilities][^online][^android][^scotland][^aquaticsgb]

## Recording and judging

A single computer can run an event with manual award entry. During a round the recorder can enter penalties, mark a dive as failed or update an award. The software recalculates the running results as awards are entered.[^equipment][^features]

DiveRecorder can take electronic awards from [MazingTree JPads](../../equipment/diving/jpad.md) or the Android keypad app [APad](diverecorder-apad.md). A JPad panel can have up to 11 judges. Up to three simultaneous events can use JPads with additional base stations. The [JPad Utility](diverecorder-jpad-utility.md) is used to test and configure the handsets. [ARef](diverecorder-aref.md) gives the referee a view of the submitted awards and can send a failed-dive instruction or flag a penalty for the recording operator.[^equipment][^keypads][^downloads][^android]

Support for [Swiss Timing MTE keypads](../../equipment/diving/omega-mte-keypads.md) depends on the release. The changelog records the addition of wireless MTEs in 2010 and wired MTEs in 2014. Version 7.0.7.3 disabled MTE award entry in April 2024. The August 2024 notes confirm the code was retained at that point. The April 2026 download list still includes [MTETest](diverecorder-mtetest.md) and [XBeeConfig](diverecorder-xbeeconfig.md) for the keypad system. The 2026 changelog gives no change to the default for MTE award entry.[^versions][^downloads]

DiveRecorder can share a meet database across several computers for concurrent events. It can also combine events during competition and separate their results afterward. The 2017 release numbered 7.0.1.0 replaced shared-file database access with a client-server arrangement. The product identifies [ElevateDB](../file-formats/elevatedb.md) as its database engine.[^about][^versions][^equipment]

## Displays and results

The [DiveRecorder Utilities](diverecorder-utilities.md) pack adds separate programs for display and web output. [ScoreBoard](../display/diverecorder-scoreboard.md) sends a display to a projector or monitor from a computer. [DR2Omega](../display/dr2omega.md) and [DR2Calypso](../display/dr2calypso.md) are interfaces for supported Swiss Timing systems. The documentation shows DR2Omega running on the computer that controls [Galactica](../../equipment/common/scoreboard/galactica.md). It also lists [Calypso](../../equipment/common/scoreboard/calypso.md) and [Piccolo](../../equipment/common/scoreboard/piccolo.md), with a narrower range of information on those numeric displays. For matrix displays it lists [Nova](../../equipment/common/scoreboard/swiss-timing-nova.md) and [Sirius](../../equipment/common/scoreboard/swiss-timing-sirius.md) with the [Swiss Timing Data Handling Interface](../display/swiss-timing-dhi.md).[^utilities][^scoreboards][^equipment]

The desktop program can print final standings, individual dive sheets and judging analysis. For a public scoreboard over the internet, the recording team can publish dive-by-dive updates through [DR2Web](../live-results/dr2web.md) to [DiveRecorder Live Results](../live-results/diverecorder-live-results.md). This needs an internet connection at the venue and access to the publishing service. [Meet Explorer](../live-results/diverecorder-meet-explorer.md) is the archive for submitted meets, with searches by competition or diver. The April 2026 release notes say that direct uploads to the archive are planned. The Meet Explorer page directs recorders to send completed meet databases to support in the meantime.[^features][^utilities][^internet][^explorer][^versions]

## Specifications

The requirements below are the project's published minimums for the desktop program.[^features][^downloads]

| Item | Published detail |
| --- | --- |
| Operating system | Windows 7 Service Pack 1 or later [^downloads] |
| Screen resolution | 1024 × 768 minimum [^features] |
| Free disk space before installation | 50 MB [^features] |
| Distribution | Freeware [^support] |
| First DiveRecorder Next Generation release | 7.1.1.7, April 2, 2026 [^versions] |

## See also

- [DiveMeets](divemeets.md): a diving registration and scoring service
- [eDive](edive.md): a Windows scoring program for diving
- [Diving and artistic swimming software](index.md): the software overview

## References

[^home]: [DiveRecorder, project home page](https://diverecorder.co.uk/).
[^about]: [DiveRecorder, product overview](https://diverecorder.co.uk/dive/index.php).
[^author]: [DiveRecorder, About the Author](https://diverecorder.co.uk/author.php).
[^handover]: [DiveRecorder Next Generation, handover announcement](https://www.diverecorderng.co.uk/).
[^support]: [DiveRecorder, Support](https://diverecorder.co.uk/dive/support.php).
[^versions]: [DiveRecorder, Version History](https://diverecorder.co.uk/dive/versions.php).
[^swedish]: [Mickey Missler, DiveRecorder Manual v.1](https://www.svensksimhoppning.se/DiveRecorderManual_v1.pdf), 2012, pp. 1, 7–9.
[^features]: [DiveRecorder, Features](https://diverecorder.co.uk/dive/specs.php).
[^utilities]: [DiveRecorder, Utilities](https://diverecorder.co.uk/dive/drutils.php).
[^online]: [DiveRecorder, Online Divesheets](https://diverecorder.co.uk/onlinesheets/index.php).
[^android]: [DiveRecorder, Android apps](https://diverecorder.co.uk/dive/android.php).
[^scotland]: [Scottish Swimming, National Age Group and Thistle Trophy meet information](https://ocs-sport.ams3.digitaloceanspaces.com/scotswim-full/2026/02/11170533/SNAGS-Thistle-Info-26.pdf), 2026, p. 7.
[^aquaticsgb]: [Aquatics GB, Next Gen Diving Championships confirmation pack](https://www.aquaticsgb.com/media/documents/Aquatics_GB_Next_Gen_Diving_Championships_Confirmation_Pack_2026.pdf), 2026, p. 8.
[^equipment]: [DiveRecorder, Equipment Required](https://diverecorder.co.uk/dive/equipment.php).
[^keypads]: [DiveRecorder, Judge award input devices](https://diverecorder.co.uk/dive/JKeypads.php).
[^downloads]: [DiveRecorder, Downloads](https://diverecorder.co.uk/dive/download.php).
[^scoreboards]: [DiveRecorder, Electronic scoreboards](https://diverecorder.co.uk/dive/Scoreboards.php).
[^internet]: [DiveRecorder, Internet Connections](https://diverecorder.co.uk/dive/Internet.php).
[^explorer]: [DiveRecorder, Meet Explorer](https://diverecorder.co.uk/meetexplorer/index.php).
