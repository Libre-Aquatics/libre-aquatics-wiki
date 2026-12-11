---
title: Colorado Time Systems R-015-706 starter cable
description: >-
  The R-015-706 is the Colorado Time Systems starter cable that connects a Championship Elite start
  system to a Gen7 Serial starter node in the deck or a wall plate.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: R-015-706 starter cable
infobox:
  - label: Manufacturer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md)'
  - label: Part number
    value: '`R-015-706-xx`'
  - label: Type
    value: Start system to Gen7 Serial starter node cable
  - label: Used with
    value: '[Championship Elite](equipment/swimming/starter/championship-elite-start-system.md) start system; [Gen7 Serial](equipment/swimming/timers/gen7-serial.md) `TDPI-S2` and `WPI-S2` nodes'
  - label: Connection
    value: Elite WALLPLATE connector to a Gen7 starter node; green keyway at the node end
---

<!--
Research notes, CTS R-015-706-xx starter cable.

Surfaced 2026-12-11 while turning the part numbers in the Championship Elite parts list into
pages; it was already named without a page of its own on championship-elite-start-system.md,
gen7-serial-connect-hubs.md, cts-wall-plate.md and cts-cmp-wp-cable.md.

What the held documents say:
  - Championship Elite User Instructions F1064 Rev 202606 (sources/vendors/colorado-time-systems/
    start-systems/): the cable plugs into the Elite's WALLPLATE connector, the same socket that
    takes a CMP-WPxx to a legacy wall plate. Its other end goes to a Gen7 starter node, either a
    TDPI-S2 in the deck or a WPI-S2 in a wall plate. Two lengths are given, 8 m and 15 m. The
    guide says in three places that the cable carries the audio for the lane speakers as well as
    the start signal, so one run replaces the separate start jumper and speaker cable. The guide
    prints the number both as R-015-706-x and R-015-706-xx.
  - Gen7 Serial Timer User Guide F1034 Rev 202603 (timers-consoles/): of the two ways to join a
    start system to a Gen7 Serial, one runs R-015-706-xx to a starter node set in the deck or
    a wall plate, described as colour coded with a green keyway. The other is direct to the timer
    over an R-LSI-xx speaker cable plus an R-INF-SJxx start jumper. The timer cable R-015-715-xx,
    by contrast, has a red keyway at its node end.
  - Gen7 Swimming User Guide F1034 Rev 201807: same green-keyway wording but no part number.
  - Elite datasheet (Rev 05/24): does not list this cable.
Inferred, not stated: that the green keyway sits at the node end (by analogy with the red-keyed
timer cable, whose keyed end is the node end); that the suffix is the length in metres.
Not established: connector type and pin count at either end, whether an Infinity Pro or older
Championship Start can use it, price, introduction date, and any length beyond 8 m and 15 m.

Sources:
  - Colorado Time Systems, Championship Elite Start System User Instructions, F1064 Rev 202606:
    connection to the node, lengths, signals carried (verified).
  - Colorado Time Systems, Gen7 Serial Timer User Guide, F1034 Rev 202603, connecting the start
    system: green keyway, role in the Gen7 Serial system (verified).
  - Colorado Time Systems, Gen7 Swimming User Guide, F1034 Rev 201807: green keyway (verified).
  - Colorado Time Systems, Elite Start System datasheet, Rev 05/24: checked, cable absent.
-->

This article is a stub. The `R-015-706-xx` is the [Colorado Time Systems](../../../vendors/colorado-time-systems.md)
starter cable, 8 m or 15 m long, that runs from the WALLPLATE connector of a
[Championship Elite](../starter/championship-elite-start-system.md) start system to a Gen7 Serial
[TDPI-S2 or WPI-S2 starter node](../deck-cabling/gen7-serial-connect-hubs.md), carrying both the
start signal and the lane-speaker audio.

See the [cables and accessories overview](index.md) for the shared background that applies to
every timing accessory.
