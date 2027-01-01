---
title: ARES Diving
description: >-
  ARES Diving is the Swiss Timing program for scoring diving and synchronized diving on the
  ARES 21 system, part number 3330.633.
tags:
  - Software
  - Diving
  - Scoring
---

<!--
Research notes, ARES Diving. Surfaced while building out ares-21.md (October 2026).

  - Swiss Timing, ARES 21 Timing Device datasheet (3330.525.02.RA) and UK edition (3300.525.02C):
    the option list has separate sport programs at 3330.633 (diving, with synchronized diving),
    3330.634 (synchronized swimming) and 3330.635 (water polo), and 3330.636 for all of them
    together. The datasheets say the ARES-SW configuration covers all five aquatic disciplines,
    and that keeping the sport software on the laptop lets rule changes reach users as updates. The LINE 1/2/3 connectors are serial inputs for
    diving and synchronized swimming, and the OMT connector is a channel for an Omega judging
    console (MTL in the .RA edition, MTS or MTO in the UK edition), drawing 100 mA per console.
  - Swiss Timing, Concept ARES 21 Swimming User's Manual (3330.560.02, v3.30, April 2008): the PC
    loads a sport "module" into the IF-ARES; module updates were free downloads.
  - Swiss Timing, MTE user manual (3474.500.02, v1.2, January 2010, held), pp. 3 and 7: works with the MTE judge's keypad
    (omega-mte-keypads.md), addressed 1 up to the number of judges. The program had a "Diving 2009" folder.

No manual for ARES Diving found. Its successor is presumably Swiss Timing's DIV Scoring
Manager (div-scoring-manager.md), but no source says so. Still to research: the manual
and dates.
-->

This article is a stub. ARES Diving, part number `3330.633`, is the Swiss Timing program for
scoring diving and synchronized diving on the [ARES 21](../../equipment/swimming/timers/ares-21.md)
system, taking judges' awards through the interface box's serial and judging-console inputs.

See the [software overview](../index.md) for the other programs the wiki covers.
