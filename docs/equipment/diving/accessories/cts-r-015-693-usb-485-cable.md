---
title: Colorado Time Systems R-015-693 USB-485 cable
seoTitle: CTS R-015-693 USB-485 scoreboard cable
description: >-
  The R-015-693 is the Colorado Time Systems USB-485 cable, a USB to RS-485 lead that Gen7
  Diving can use for scoreboard output from version 1.5.8 in 2026.
tags:
  - Equipment
  - Diving
  - Scoring
infoboxTitle: R-015-693 USB-485 cable
infobox:
  - label: Manufacturer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md)'
  - label: Part number
    value: '`R-015-693`'
  - label: Type
    value: USB to RS-485 cable
  - label: Used with
    value: '[Gen7 Diving](software/diving-artistic-swimming/gen7-diving.md) scoreboard output; driver in the [CTS USB drivers](software/timing/cts-usb-drivers.md) package'
---

<!--
Research notes, CTS R-015-693 USB-485 cable. Stub created 2026-12-11.

Existence check: no page under docs/ covered it. Named without a page in the research comments
of software/diving-artistic-swimming/gen7-diving.md (as "CTS USB-485 cables, R-015-693") and
equipment/diving/gen7-wired-judging.md (as "CTS USB-485 cables", no number), and in the body or
comment of software/timing/cts-usb-drivers.md (as "the USB-485 cable").

Placement: filed with the diving accessories because Gen7 Diving is the only CTS product whose
release notes name it. The driver package lists it among products for every sport, so it may
not be diving-specific; move it to common/accessories/ if a later source shows wider use.

What the source shows: CTS software page https://www.coloradotime.com/sware.htm (read
2026-12-11; the bare coloradotime.com host returns 404):
  - Gen7 Diving v1.5.8, dated 6 April 2026: a new feature adds scoreboard output through CTS
    USB-485 cables, part R-015-693. The same release added Omega UNT4 output for Daktronics
    numeric boards.
  - Latest USB Drivers entry (Gen7 section and Other section): one FTDI-hosted driver package for
    CTS products, naming Gen7 timers, Gen7 Diving, WA-2/WA-3, WTTC, USB Connect and the USB-485
    cable. No version or date shown on the page.
  - The CTS Gen7 Diving product page (https://coloradotime.com/products/gen7-diving-equipment,
    read October 2026 for gen7-wired-judging.md) carries the same release notes.

Inferred, not stated:
  - The cable presumably contains an FTDI USB to RS-485 converter, since its driver is FTDI's
    combined driver package, and so appears to Windows as a COM port.
  - Its RS-485 end presumably feeds CTS LED scoreboards that have RS-485 inputs; the CTS wireless
    water polo horn guide F953 distinguishes LED numeric boards with and without RS-485 jacks.
    No source says which connector the R-015-693 ends in.
  - The R-015-xxx series is CTS's numbering for cables and cords (R-015-027, R-015-367,
    R-015-706, R-015-747, R-015-752, R-015-755, R-015-810 all have pages).
Not to be confused with the Gen7 wired judging RS-485 bus cables (R-015-674-xx) or the IH-01
interface hub, which converts USB to the judging bus, not to a scoreboard.

Dead ends: web search for R-015-693 and for a CTS USB-485 cable (2026-12-11) found no CTS shop or
dealer listing; dealers list RS-485 interconnect data cables for CTS pace clocks and scoreboards
under other numbers (R-DC4-150 and similar), which are not USB cables. No held manual (Gen7 Diving
F1022 Rev 202510 included) mentions it.

Not established: connector at the scoreboard end, length, chipset, price, and which scoreboards
it is meant for.

Sources:
  - Colorado Time Systems, software downloads page, https://www.coloradotime.com/sware.htm, Gen7
    Diving v1.5.8 notes and Latest USB Drivers entry (verified 2026-12-11).
  - Colorado Time Systems, Wireless Water Polo Horn user instructions F953 (verified; RS-485
    jacks on some LED boards, not about this cable).
-->

This article is a stub. The `R-015-693` is the
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) USB-485 cable, a USB to RS-485
lead that [Gen7 Diving](../../../software/diving-artistic-swimming/gen7-diving.md) supports for
scoreboard output from version 1.5.8 (April 2026).

See the [diving cables and accessories overview](index.md) for the shared background that
applies to every diving accessory.
