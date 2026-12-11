---
title: Colorado Time Systems EVI External Visual Indicator
description: >-
  The EVI (External Visual Indicator) is a multi-colour LED light made by Colorado Time Systems
  that serves as a lane indicator or extra strobe on its start systems.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: EVI External Visual Indicator
infobox:
  - label: Manufacturer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md)'
  - label: Part number
    value: '`EVI`'
  - label: Type
    value: LED lane indicator and external strobe
  - label: Used with
    value: '[Championship Elite Start System](equipment/swimming/starter/championship-elite-start-system.md); one as a second strobe on the [Infinity Pro](equipment/swimming/starter/infinity-pro-start-system.md)'
  - label: Connection
    value: '`R-015-747-xx` cable, daisy-chained, up to 13 per start system'
---

<!--
Research notes, CTS EVI (External Visual Indicator).

Surfaced 2026-12-11 while writing stubs for the CTS start-system accessories named in the
Championship Elite article. Checked first that no page already covers it: "External Visual
Indicator" appears in docs/ only in championship-elite-start-system.md, with no page of its own.

What the held documents say:
  - Elite Start System datasheet Rev 05/24: the Elite drives up to 13 EVIs. An EVI works either
    as a strobe or as a lane indicator, has variable intensity for indoor and outdoor use, and
    is sold separately. Visual start signalling (VSS) runs on the EVIs' multi-colour LEDs and
    needs a separately sold pendant. Accessory line: EVI, EVI-FPM and the R-015-747-xx
    connection cable in 15, 33, 125 or 165 ft.
  - Championship Elite User Instructions F1064 Rev 202606: EVIs and EXTSTROBE+ units are
    daisy-chained from the Elite's EVI/Speedlight port, up to 13. Only two may act as strobes at
    once; by default the last unit on the chain is the strobe and the rest are lane indicators
    at reduced brightness. Strobe and lane-indicator intensities are each set from 1 to 8 (0 is
    off) in the Start Settings menu, which only appears if the EVIs were connected before power
    on. During setup a unit shows green for lane indicator, white for strobe and red for off.
    Lane indicators go where athletes on the blocks and in the water for backstroke can see
    them; strobes go away from athletes and in view of officials. The LEDs shut off if they
    overheat, which the guide says can happen outdoors in heat; it suggests shading the unit
    with the starting block. More EVIs, longer VSS use and higher intensity shorten battery
    life. The port can be shared with an R-SL-xx speedlight harness through the R-015-752 Y-splitter.
    The VSS sequence (blinking red, steady red, yellow, then white or green at the start) is
    driven through the EVIs.
  - Infinity Pro User Instructions F1063 Rev 202508: a single EVI may serve as the Infinity Pro's
    second strobe; the electrical specifications allow one EVI on the strobe port, though the
    panel label names the EXTSTROBE+.
  - Gen7 Legacy Architectural Guidelines: an EVI, or an EVI package, is the way to add strobes
    beyond the built-in one (no package part number given).

Discrepancy: R-015-747 lengths are 15, 33, 125 or 165 ft on the datasheet and 15 ft, 125 ft,
10 m or 50 m in F1063 and F1064. 33 ft and 165 ft are close to 10 m and 50 m, so this is probably
the same four cables stated in different units (inferred).

Not established: dimensions, housing, how it attaches to a starting block apart from the EVI-FPM,
power draw per unit, launch date.

Sources:
  - Colorado Time Systems, Elite Start System datasheet, Rev 05/24 (verified).
  - Colorado Time Systems, Championship Elite Start System User Instructions, F1064 Rev 202606
    (verified).
  - Colorado Time Systems, Infinity Pro Start System User Instructions, F1063 Rev 202508
    (verified).
  - Colorado Time Systems, Gen7 Legacy Architectural Guidelines (verified for the EVI package
    mention).
-->

This article is a stub. The `EVI` (External Visual Indicator) is a multi-colour LED light made by
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) that is daisy-chained from the
[Championship Elite Start System](../starter/championship-elite-start-system.md) to act as a lane
indicator or an extra strobe, and that carries the Elite's visual start signal sequence.

See the [cables and accessories overview](index.md) for the shared background that applies to
every timing accessory.
