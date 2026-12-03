---
title: ALGE PS-KP battery pack
description: >-
  The PS-KP is an ALGE-Timing 18 Ah battery pack with a 12 VDC output and two USB outputs, used to
  run a D-LINE display board away from mains power.
tags:
  - Equipment
  - Scoring
infoboxTitle: PS-KP
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`PS-KP`'
  - label: Type
    value: 'Battery pack'
  - label: Capacity
    value: '18 Ah, 66.6 Wh'
  - label: Outputs
    value: '12 VDC; two USB'
  - label: Dimensions
    value: '230 × 87 × 27 mm'
  - label: Weight
    value: '0.6 kg'
  - label: Status
    value: 'Current'
---

<!--
Research notes, ALGE PS-KP. Surfaced 2026-12-03 while building out
equipment/common/scoreboard-control/alge-wtn-db.md (it was already named in the research notes
of alge-d-line.md, which found no description beyond "battery backup").

What the sources say:
  - ALGE product page (alge-timing.com/en/product/3534/ps-kp, read 2026-12-03): called a battery
    backup device; 18 Ah battery, 66.6 Wh, 12 VDC output and two USB outputs; 230 x 87 x 27 mm,
    0.6 kg; carries a "New" tag. Accessories are four PS-KP cables: 323-1.5 (to D-LINE), 324-1.5
    (to D-LINE plus WTN-WS, WTN-DB or D-RAD), 325-1.5 (to WTN-WS), 326-1.5 (to RLS3c). The image
    alt text mentions a battery terminal adapter and interchangeable power adapters; not in the
    page body, unverified. A user guide is listed (PS-KP_BE.pdf, German PS-KP_BD.pdf); not
    obtained or read.
  - D-LINE/D-SAT manual, Version E240226 (held), 4.2.2: the PS-KP connects to a D-LINE on cable
    323-1.5, or on 324-1.5 when a further device shares the Amphenol socket. D-LINE draws up to
    700, 900 or 1800 mA (about half that on average) for the 80, 150 and 250 mm models. Verified.
  - The D-LINE product page lists the PS-KP as an accessory (battery backup). Verified.
Not established: chemistry, run time with a given board (not stated; do not compute one from the
capacity without the user guide), introduction date. Read PS-KP_BE.pdf before building this out.

Sources:
  - ALGE-Timing, PS-KP product page (https://alge-timing.com/en/product/3534/ps-kp)
  - ALGE-Timing, Manual D-LINE / D-SAT, Version E240226 (https://alge-timing.com/downloads/userGuides/D-LINE-BE.pdf)
  - ALGE-Timing, D-LINE product page (https://alge-timing.com/en/product/1150/d-line)
-->

This article is a stub. The `PS-KP` is an [ALGE-Timing](../../../vendors/alge-timing.md) battery
pack of 18 Ah with a 12 VDC output and two USB outputs, sold to run a
[D-LINE](../scoreboard/alge-d-line.md) display board, and a radio unit beside it on cable
[`324-1.5`](alge-cable-324.md), without mains power.

See the [common equipment accessories overview](index.md) for the other cables and accessories this wiki covers.
