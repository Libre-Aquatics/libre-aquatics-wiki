---
title: Gen7 Swimming
description: >-
  Gen7 Swimming is the Colorado Time Systems Windows program that operates the Gen7 Serial and
  Gen7 Legacy swim timers from a laptop or tablet.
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
    value: Windows laptop or tablet
  - label: Used with
    value: '[Gen7 Serial Timer](equipment/swimming/timers/gen7-serial.md) and [Gen7 Legacy Timer](equipment/swimming/timers/gen7-legacy.md)'
---

<!--
Research notes, CTS Gen7 Swimming software (R-470-117) and its maintenance plan (R-470-118).

Surfaced 2026-12-11 while working through the part-number lists on gen7-serial.md and
gen7-legacy.md, which both name R-470-117 and R-470-118 without a page for the software.
The maintenance plan is recorded here rather than on a page of its own, because no held
document says anything about it beyond its name.

Existence check, 2026-12-11: no page under docs/software carried the name; the program was
mentioned only inside the two timer articles, the DisplayLink Plus and AquaSync pages, and
several cabling pages that cite the 2018 user guide.

What the held documents establish:
  - Part numbers. The Gen7 Serial Swimming datasheet (REV 10/24) and the Gen7 Legacy Swimming
    datasheet (REV 05/26) both list R-470-117 as the Gen7 Swimming software and R-470-118 as
    maintenance for it, next to the timer, power supply, R-600-302 interface laptop and USB2USB
    coupler. Neither datasheet gives a price, term or scope for the maintenance plan.
  - Platform. Both datasheets present a Windows laptop or tablet as the main interface, linked to
    the timer by Ethernet or wirelessly, and describe the interface as touch-friendly. The Serial
    sheet adds that the software checks for updates whenever it runs, prints to any printer the
    Windows machine can reach, and lets several Windows machines run separate courses at once
    from one timer. No held document states a minimum Windows version or hardware requirement.
  - Distribution. The Serial (F1034 Rev 202603) and Legacy (F1058 Rev 202603) user guides send a
    user without the program to the CTS software page (coloradotime.com/sware.htm), under its
    Gen7 tab. The Gen7 Software Updates sheet (F1049, headed v1.6.0, 19 November 2020) says it is
    an MSI package needing Administrator rights, and that after installing it the program pushes
    pending timer software, firmware and Serial node updates in batches.
  - Name of the guide. The 2018 edition of F1034 (Rev 201807) was titled Gen7 Swimming User Guide;
    by Rev 202603 the same form number is titled Serial Timer User Guide, with the Legacy timer
    moved to F1058. Both current guides document the same program.
  - Versions. F1058 says a Network Config utility arrived with v1.3.0 (June 2019) and installs with
    the main Gen7 Swimming package, in a Gen7 Swimming start-menu folder, as Gen7 NetworkConfig;
    it needs a USB link to the timer. Appendix C of both 2026 guides dates athlete-name display to
    v2023 (with DisplayLink Plus 4.6.0 or later over RS-485) and team scores plus full event
    results over UDP and RS-485 to v2026 (with DL+ 4.7.0). So the numbering moved from 1.x
    releases to year-named ones some time between 2020 and 2023; when, and why, is inferred from
    those two data points only.
  - Functions named in F1034/F1058: timer discovery (or a typed IP address), meet and session
    creation by governing body and course, race data and lane operations, diagnostics, settings,
    an About screen with version and open-source licence details and log gathering, an optional
    automatic export of .gen result files for meet-management programs, and on start-up a list of
    timers with serial number, firmware version and IP address. The firewall exceptions are added
    by the installer (F1058, F1066 Gen7 Networking Information 202201).
  - Related programs: F1022 (Diving Installation and User Guide) names Gen7 Diving and Gen7
    Artistic Swimming as separate sport programs for the same timer family.

Not established: price, licence model, what the R-470-118 plan covers or how long it runs,
release dates for v2023 and v2026, the current version number, system requirements, and whether
the program can run without a timer for practice or demonstration.

Sources:
  - Colorado Time Systems, Gen7 Serial Swim Timing datasheet, REV 10/24 (held as
    cts-gen7-serial-swim-timing-gen7). Supports both part numbers, Windows interface, update
    check, multi-course use. Verified.
  - Colorado Time Systems, Gen7 Legacy Swim Timing datasheet, REV 05/26 (held as
    cts-gen7-legacy-swim-timing-gen7). Supports both part numbers and the Windows interface.
    Verified.
  - Colorado Time Systems, Serial Timer User Guide, F1034 Rev 202603. Download location,
    functions, .gen export, Appendix C version history. Verified.
  - Colorado Time Systems, Legacy Timer User Guide, F1058 Rev 202603. Same, plus the v1.3.0
    Network Config date. Verified.
  - Colorado Time Systems, Gen7 Swimming User Guide, F1034 Rev 201807. Earlier title of the
    guide and the About screen. Verified.
  - Colorado Time Systems, Gen7 Software Updates, F1049, v1.6.0, 19 November 2020. MSI installer
    and update order. Verified; whether v1.6.0 is the software version or the sheet's own
    revision is not stated and is inferred to be the software release it was written for.
  - Colorado Time Systems, Gen7 Networking Information, F1066 Rev 202201. Firewall exceptions.
  - Colorado Time Systems, Diving Installation and User Guide, F1022 Rev 202510. Sibling programs.
-->

This article is a stub. Gen7 Swimming (`R-470-117`) is the
[Colorado Time Systems](../../vendors/colorado-time-systems.md) Windows program that runs the
[Gen7 Serial](../../equipment/swimming/timers/gen7-serial.md) and
[Gen7 Legacy](../../equipment/swimming/timers/gen7-legacy.md) timers from a laptop or tablet,
and CTS lists a software maintenance plan for it as `R-470-118`.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
