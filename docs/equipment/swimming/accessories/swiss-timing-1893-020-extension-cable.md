---
title: Swiss Timing 1893.020 e-gun extension cable
description: >-
  The 1893.020 is a Swiss Timing 20 m extension cable that lengthens the lead between the e-gun and
  the StartTime IV start system.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: 1893.020 extension cable
infobox:
  - label: Manufacturer
    value: '[Swiss Timing](vendors/swiss-timing.md)'
  - label: Part number
    value: '`1893.020`'
  - label: Type
    value: E-gun extension cable
  - label: Connection
    value: Between the e-gun lead and the StartTime IV GUN/MICRO socket
  - label: Used with
    value: '[e-gun](equipment/swimming/accessories/swiss-timing-e-gun.md), [StartTime IV](equipment/swimming/starter/starttime-iv.md)'
---

<!--
Research notes, Swiss Timing 1893.020 extension cable. Stub created 2026-12-11. The number is
mentioned in passing in the research comment of quantum-start-cable.md, as a cable not to be
confused with the 1865 start cables.

What the source says: the e-GUN Electronic Starting System datasheet EGUN_3434_1303 (PDF dated
22 May 2013) lists, among the e-gun options, 1893.020 as a 20 m extension between the e-gun and
the StartTime IV. Verified; checked on the page with PyMuPDF. That is the only mention found.

Context (verified from the StartTime IV manual 3481.501.02 v1.1):
  - The e-gun comes on a fixed 7 m lead, so the extension would give about 27 m in all; that sum
    is arithmetic, not a stated figure.
  - The main unit's GUN/MICRO socket is UTG/UTS 8-pin, carrying an RS485 pair, 12 V power, flash
    control and a balanced audio pair. The extension presumably carries all of these. Inferred.
  - The manual's extension-cable section allows the microphone cable to reach 30 m before noise
    and hum appear. Whether that limit is meant to cover the e-gun lead plus this extension is not
    stated.

Not listed: the StartTime IV datasheet 3481.0511-01, the StartTime V datasheet 10-2015 and the
StartTime V manual 3481.560.02 do not list it. Since the StartTime V uses a UTS 10-pin socket, an
8-pin StartTime IV extension would not fit it; inferred. The ASC3
datasheet (July 2015) lists a 20 m extension, 1929.020, with the 3481.704 gun; see
swiss-timing-1929-020-extension-cable.md.

The 1893 prefix sits next to the 1892 Quantum harness cables (1892.025 and others) and the 1865
start cables; whether Swiss Timing uses 18xx as a cable series is inferred.

Not established: connector types, wire gauge, weight, whether it is on a winder, price.

Sources:
  - Swiss Timing, e-GUN Electronic Starting System datasheet, EGUN_3434_1303 (held;
    https://www.swisstiming.com/pdfs/DOCM_MS_EgunStartingSystem_0913_EN.pdf).
    Verified.
  - Swiss Timing, E-Gun / StartTime IV User's Manual, 3481.501.02, Version 1.1, August 2011,
    sections 2.1.3 and 4.2 (held). Verified for context only.
  - Web search for the number, 2026-12-11: nothing found.
-->

This article is a stub. The `1893.020` is a [Swiss Timing](../../../vendors/swiss-timing.md)
20 m extension cable, listed as an option on the e-GUN datasheet, that lengthens the lead between
the [e-gun](swiss-timing-e-gun.md) and the [StartTime IV](../starter/starttime-iv.md) start
system.

See the [cables and accessories overview](index.md) for the shared background that applies to
every start-system accessory.
