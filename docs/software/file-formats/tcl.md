---
title: TCL file format
schemaType: none
description: >-
  TCL is the fixed-width results and entries format of Hy-Tek's track and field programs, a
  relative of the swimming HY3 format with its own record layout.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, TCL.

Surfaced 2026-11-07 while checking HY3 E2/F2 columns 17-20 against Track & Field Meet Manager. Kept a
stub: it is a track format, here because it shares record names with HY3 and shows where the two
differ.

Verified from four exports made with the 6.0Fb evaluation edition and 28 real results exports from
Track Meet Manager 1.2Ji to 2.0Dh, 2004 to 2010. Lines are fixed width and end in two digits that look
like HY3's checksum, not verified, and the A1 header gives a file type: 05 results for Team Manager, 04 merge results. Record
names seen: A1, B1, B2, C1 to C6, D1, E1, E2, E3, E6, F1 to F3. The file is named TCLxx-01.TCL and
Meet Manager can zip it.

Record shapes differ from HY3 despite the shared names. In E2 the result is at columns 4-11, and a
wind reading sits at 15-18. In a combined event the parent E2 holds the event total as its result,
and each sub-event has an E3 record with its points at 63-67 and sub-event number at 68-69. Hy-Tek's
semicolon format page gives the same pair as Pts if Multi-Evt and Sub-Event #. E2/F2 columns 17-20
hold no points in any TCL seen, which is worth stating because those columns are the open round
points field in HY3.

Sources: Hy-Tek, Export Results in HY-TEK's Semicolon Delimited Format,
https://hytek.active.com/User_Guides_HTML/TFMM6/exportresultsinsemi.htm (field names and widths);
Hy-Tek, Export Results to TEAM MANAGER,
https://hytek.active.com/User_Guides_HTML/TFMM6/howtoexportresultstotm.htm (file naming, zipping).
Column positions are read from the exports above, not from a published layout. No published TCL
layout was found, and a real combined-event file has not been seen.
-->

This article is a stub. TCL is the fixed-width file format of Hy-Tek's
[Track & Field Meet Manager](../meet-management/hy-tek-track-meet-manager.md), which shares record names with the
swimming [HY3](hy3.md) format but not its column layout.

See the [software overview](../index.md) for the other programs and interchange methods this wiki
covers.
