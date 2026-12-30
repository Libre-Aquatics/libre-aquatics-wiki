---
title: Swiss Timing 1865 start cable
seoTitle: Swiss Timing 1865 start cable
description: >-
  The 1865 start cable is the Swiss Timing 4-pin Tuchel cable that carries the start and ready
  signals to a timer, or links a StartTime to a start light.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Swiss Timing 1865 start cable
infobox:
  - label: Manufacturer
    value: Swiss Timing
  - label: Part numbers
    value: '`1865.010` (10 m, inferred); `1865.025` (25 m, inferred); `1865.050` (50 m, on winder); `1865.100` (100 m, on winder)'
  - label: Type
    value: Start-signal cable
  - label: Connection
    value: Tuchel 4-pin (male to female on the winder versions)
  - label: Not to be confused with
    value: '[`1893.020`](equipment/swimming/accessories/swiss-timing-1893-020-extension-cable.md) e-gun extension cable'
  - label: Used with
    value: '[ODB10-SW](equipment/swimming/deck-cabling/odb10-sw.md) and [Quantum](equipment/swimming/timers/quantum.md); [StartTime IV](equipment/swimming/starter/starttime-iv.md) and [StartTime V](equipment/swimming/starter/starttime-v.md); [OMEGA Flash Start](equipment/swimming/accessories/omega-flash-start.md)'
---

<!--
Research notes, Swiss Timing 1865 start cable. Surfaced 2026-10-13 while building out
odb10-sw.md as the Quantum start cable (1865.010); widened on 2026-12-11 to the 1865 family after
the 50 m and 100 m winder versions turned up in the StartTime and e-GUN datasheets. The page path
keeps its old name.

Source: Swiss Timing, ODB10-SW User's Manual 3494.501.02 v1.7 (December 2018), held under
sources/vendors/swiss-timing/accessories/. Cable 1865.010 joins the ODB10-SW START socket to a
START input on the Quantum (START 1 for the finish box, START 2 for the 25/50 m box on a primary
Quantum); with harness cable 1892.010 it is one of the two standard box-to-timer cables; the
box-to-timer run is at most 200 m. START connector is a 4-pin male Tuchel with pins 1 Ready-,
2 Start+, 3 Start-, 4 Ready+. The manual's section 6.2 (added in v1.5, October 2013) shows the
cable's wiring as a drawing only.

The suffix .010 probably means 10 m, by analogy with harness cables 1892.025/.050/.075/.100
(25-100 m) listed on quantum-harness-cable.md; inferred, not stated.

Other lengths (added 2026-12-11):
  - StartTime IV datasheet 3481.0511-01, option E, and StartTime V datasheet (10-2015): 1865.050
    is a 50 m cable on a winder that links the start device to the timing device, 4-pin male
    Tuchel to 4-pin female Tuchel, 1 mm2 conductors. Verified.
  - e-GUN Electronic Starting System datasheet EGUN_3434_1303 (09-2013): 1865.100 is the 100 m
    version on a winder, for the StartTime IV. Verified.
  - The Australian distributor also lists 1865.050 (seen in wave-5 research; not re-checked).
  - Treated as one product in three lengths because they share the 1865 base number, the 4-pin
    Tuchel START wiring and the job of carrying the start signal to the timer. That the 1865.010
    has the same cross-section and connector genders as the winder versions is inferred; the
    ODB10-SW manual gives only the pinning and a drawing.
  - LED Flash manual 3481.502 v1.1 (July 2015, held; https://www.swisstiming.com/pdfs/3481.502.pdf), drawing on p. 4: 1865.025
    joins the FLASH output of a StartTime to the first flash. Verified. The Flash Start datasheet (April 2014) supplies a 25 m
    cable with the flash, so .025 is read as 25 m (inferred). Added 2026-12-29.
  - Not to be confused with 1893.020, a 20 m extension between the e-gun and the start device.

Still to research: whether other suffixes exist, and the cable type of 1865.010.
-->

This article is a stub. The 1865 start cable is the Swiss Timing 4-pin Tuchel cable that
carries the start and ready signals to a timer: `1865.010` joins an
[ODB10-SW](../deck-cabling/odb10-sw.md) distribution box to a [Quantum Aquatics](../timers/quantum.md)
timer, and the 50 m `1865.050` and 100 m `1865.100` on winders link a
[StartTime IV](../starter/starttime-iv.md) or [StartTime V](../starter/starttime-v.md) to the
timing device. The `1865.025` connects a StartTime to an [OMEGA Flash Start](omega-flash-start.md) light.

See the [deck cabling overview](../deck-cabling/index.md) for the shared background on fixed in-deck wiring.
