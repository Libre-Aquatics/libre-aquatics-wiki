---
title: ALGE HY-TEK Interface
seoTitle: ALGE HY-TEK Interface Timy link program
description: >-
  The ALGE HY-TEK Interface is an ALGE-Timing PC utility that reads a Timy over RS-232 and writes
  one .gen result file per race for Hy-Tek Meet Manager.
tags:
  - Software
  - Timing
  - Swimming
---

<!--
Research notes, the ALGE HY-TEK Interface. Stub created 2026-12-11.

Surfaced from the research comment on equipment/swimming/timers/alge-timy.md (Meet Manager 8
guide notes) and from software/file-formats/gen.md, which lists it as one of the programs that
write .gen files. Existence check, 2026-12-11: no page under docs/ covers it. The only ALGE
software pages are SwimTime and ALGE Swim Manager (meet-management folder) and DisplayStudio and
GAZ4Test (display folder). It is not SwimTime: SwimTime runs the TM-SWIM console and has its own
Hy-Tek file exchange (File menu, Hy-Tek Result, which also writes a .gen), and the Hy-Tek pages
describe a separate small utility for the Timy.

Name: the Hy-Tek guide calls it "the ALGE HY-TEK Interface"; that spelling is used here. ALGE's
own name for it, if different, was not found.

What the Hy-Tek pages say (Meet Manager 6 and 8 guides, page "ALGE Timy", read 2026-12-11):
  - It comes from the ALGE dealer; Hy-Tek does not supply it.
  - The Timy runs its TRACKTIMER program and is cabled with an ALGE RS-232 serial cable to an unused
    COM port on the Meet Manager computer. The pages also call the device TYM in places.
  - The interface must stay open for the whole meet. At the start of each meet it offers to
    clear old files from the shared folder.
  - Before each race the operator keys a four-digit race number into the Timy, event in the
    first two digits and heat in the last two (1506 is event 15, heat 6). The result file is
    written once the next race number is entered.
  - Files carry the .gen extension, a three-digit Data Set number (001 to 999) at the front and a
    four-digit automatic sequence at the end. An earlier file for the same session, event and
    heat is removed.
  - Meet Manager side: Set-Up, Timing Console Interface, Generic Network File Sharing; then Run,
    Interfaces, Timer to choose the Data Set; Get Times (F3) by event and heat or Race# (F2).
    Mismatches can be accepted or rejected; empty lanes come in as NS.

Discrepancies and gaps:
  - The MM6 page says results come straight from the Timy over RS-232, while the same page sets
    Meet Manager to file sharing. Both are true in sequence (serial into the interface, file into
    Meet Manager); the wording is loose rather than contradictory.
  - Version, release date, Windows requirements, whether it accepts the Timy over USB, and
    whether ALGE still distributes it: all unknown. No held ALGE document (Timy, Timy2, Timy3,
    PC-Timer, TrackTimer, swim trainer manuals, SwimTime help and change log) mentions it.
  - Dead end: an ALGE distributor's Timy3 setup sheet (Phoenix Sports Technology for Split
    Second, PDF created July 2023) points to ALGE's Com to File (comf.exe) and Install Manager
    (IM.exe) downloads, but for Split Second software, not Hy-Tek. Whether Com to File is related
    to the HY-TEK Interface is not established; do not assume it.
  - Web searches for the program on alge-timing.com returned nothing.

Sources:
  - Hy-Tek, Meet Manager 6 user guide, ALGE Timy, https://hytek.active.com/user_guides_html/swmm6/algetimy.htm,
    read 2026-12-11. Name, dealer supply, RS-232, TRACKTIMER, file naming and handling. Verified.
  - Hy-Tek, Meet Manager 8 user guide, ALGE Timy, https://hytek.active.com/user_guides_html/swmm8/algetimy.htm,
    read 2026-12-11. Same content. Verified.
  - Phoenix Sports Technology, Instructions for ALGE Timy (Split Second),
    https://www.splitsecond.com/hardware/TIMY3_quickstart_guide_with_Windows_7-23.pdf. Checked;
    no mention of Hy-Tek. Verified absence.
-->

This article is a stub. The ALGE HY-TEK Interface is an
[ALGE-Timing](../../vendors/alge-timing.md) PC utility, supplied through ALGE dealers, that reads
race results from a [Timy](../../equipment/swimming/timers/alge-timy.md) over RS-232 and writes them
as [.gen files](../file-formats/gen.md) for
[Hy-Tek Meet Manager](../meet-management/hy-tek-meet-manager.md) to import.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
