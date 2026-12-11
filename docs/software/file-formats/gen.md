---
title: GEN file format
schemaType: none
description: >-
  A .gen file holds one race's results, written by a swim timing program into a shared folder
  for Hy-Tek Meet Manager's generic network file sharing interface.
tags:
  - Software
  - Timing
  - Meet management
---

<!--
Research notes, the .gen results file.

Surfaced 2026-12-11. The Gen7 Swimming stub (gen7-swimming.md, research comment) records that
Gen7 Swimming can export .gen result files, and the ALGE Timy article (alge-timy.md, research
comment) records that ALGE's Hy-Tek interface program writes one .gen per race. Checked whether
those are the same thing: they are. The extension belongs to the per-race results file of
Hy-Tek Meet Manager's generic network file sharing timing interface, which several timing
vendors write to. It is not a Colorado Time Systems format, even though CTS's guides describe it
only in terms of their own software. Hence the neutral title rather than "Gen7 .gen file".

Who writes it (each from its own documentation):
  - Colorado Time Systems, Gen7 Swimming. Setting 11 on the settings screen, Enable Meet
    Management File Export, makes the program save a .gen automatically to a folder the operator
    chooses. CTS says the file carries the full race result, splits, backup button times and
    relay exchange times included, and offers it for meet-management programs that cannot use
    the USB link to the timer, or that work by network share. Present in F1034 Rev 202603 and
    F1058 Rev 202603; absent from the 2018 F1034 Rev 201807, so the export arrived later, date
    not found.
  - ALGE-Timing, the ALGE HY-TEK interface used with the Timy. Hy-Tek's Meet Manager 6 guide
    page on the ALGE Timy (hytek.active.com/user_guides_html/swmm6/algetimy.htm, read
    2026-12-11) says the interface drops a .gen into the shared data folder whenever a race finishes
    and the Timy saves it, and clears or replaces an older file for the same session,
    event and heat.
  - ALGE-Timing, SwimTime. Its help file (v2.5.4.1) has a File menu item, Hy-Tek Result, that
    writes a .gen holding the current heat's results.
  - Superior Swim Timing. The 2017 SST website FAQ tells users to keep SCB name files beside the
    .gen file, which implies SST's software writes .gen too; inferred,
    not stated.

File naming (Hy-Tek Timy page): the first three characters are the Data Set number, 001 to 999,
standing for a meet or one session of it; the name ends in an automatic four-digit sequence.
A search-engine summary of the same page claimed the first three digits were a race number;
the page itself says Data Set. Prefer the page. Whether Gen7 Swimming names its files the same
way is not stated by CTS.

How Meet Manager reads it: the operator picks the Data Set under Run, Interfaces, Timer, then
pulls a race either by event and heat (F3, Get Times, the method Hy-Tek recommends) or by race
number (F2). Meet Manager compares event, heat, round, splits, swimmer count and lanes against
the race and lets the operator accept or reject a mismatch. Lanes with no time come in as NS.
See generic-network-file-sharing.md for the interface itself.

Layout: not documented in anything read. Hy-Tek keeps a support article, Format for Generic
File Sharing of Results (Swimming), whose content is only an attached Word file, "Swim File
Sharing of Results format.doc"; the attachment was not obtained. One indirect clue: Meet
Manager 8.0Cd release notes (11 May 2020) fix wrongly imported reaction times caused by a stray
semicolon in the Gen file, which suggests the format is semicolon-delimited. Inferred, not
verified against a sample. Meet Manager 8.0Fe (19 May 2025) raised generic network file sharing
to 12 lanes, so older readers may cap at 10; inferred. Meet Manager 7.0Gb (25 March 2020) and
8.0Cd also fixed generic-timing import errors, one naming ALGE.

To do: obtain the Hy-Tek .doc and a real .gen sample (from Gen7 Swimming or an ALGE interface)
before describing fields.

Sources:
  - Colorado Time Systems, Serial Timer User Guide, F1034 Rev 202603, settings item 11 (p. 35).
    Gen7 export and contents. Verified.
  - Colorado Time Systems, Legacy Timer User Guide, F1058 Rev 202603, settings item 11 (p. 33).
    Same. Verified.
  - Colorado Time Systems, Gen7 Swimming User Guide, F1034 Rev 201807. No export setting.
    Verified absence.
  - Hy-Tek, Meet Manager 6 user guide, ALGE Timy page, hytek.active.com, read 2026-12-11.
    ALGE interface, naming, Meet Manager import. Verified.
  - ALGE-Timing, SwimTime help, v2.5.4.1, Export menu. Verified.
  - Superior Swim Timing, website FAQ, 2017 archive. Inferred SST use.
  - Hy-Tek, Meet Manager 7 and 8 update notes (held under sources/samples/hytek-ghidra-2026-11/
    historical/pages/rn/). Semicolon clue and 12-lane change. Verified as stated; delimiter
    inferred.
  - Active Network support, Format for Generic File Sharing of Results (Swimming), read
    2026-12-11. Exists; attachment not read.
-->

This article is a stub. A `.gen` file holds the results of one race, left in a shared folder
by a timing program such as [Gen7 Swimming](../timing/gen7-swimming.md) or ALGE's interface
for the [Timy](../../equipment/swimming/timers/alge-timy.md) for
[Hy-Tek Meet Manager](../meet-management/hy-tek-meet-manager.md) to import through
[generic network file sharing](generic-network-file-sharing.md).

See the [file formats overview](index.md) for the other interchange formats this wiki covers.
