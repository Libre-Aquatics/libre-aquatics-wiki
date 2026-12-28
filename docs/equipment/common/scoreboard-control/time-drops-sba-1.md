---
title: Time Drops SBA-1 scoreboard adapter
description: >-
  The SBA-1 is a Wi-Fi to serial adapter from Time Drops that drives a numeric swimming scoreboard
  from its wireless timing system.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: SBA-1 scoreboard adapter
infobox:
  - label: Manufacturer
    value: '[Time Drops](vendors/time-drops.md)'
  - label: Part number
    value: '`SBA-1`'
  - label: Type
    value: Wireless scoreboard adapter
---

<!--
Research notes, Time Drops SBA-1. Stub created 2026-12-25 from vendors/time-drops.md.

Vendor specifications (time-drops.com, December 2026): RS-232 out on a 1/4 in TS connector; 2.4 GHz
Wi-Fi; 5 to 12 V DC, 200 mA, 2.1 mm barrel; up to 12 lanes, event and heat, team scores, laps or
distance; 115 x 65 x 35 mm; 85 g; $150. Named boards: CTS LED-R and Otter. Others by inquiry. Lane
limit was 10 in 2023.
User manual (pp. 17-18): 5 V supply included; needs a 1/4 in cable of up to 200 ft, not included;
set up through a web page on the adapter's own network, ScoreboardAdapter; has a lane delay
setting, for boards that cycle through lanes. FCC ID of the module inside: 2AHMR-ESP12S.
A newer page, /scoreboard-setup (July 2026), describes a different setup by Bluetooth with
Espressif's ESP BLE Provisioning app, falling back to a network called Scoreboard-Setup, and
different status lights. That points to a second hardware or firmware version (inferred; neither
document says so). The quickstart calls the unit a legacy scoreboard adapter.

Still to check: the serial protocol; whether Daktronics boards work.

Sources: time-drops.com; user_manual.pdf; time-drops.com/scoreboard-setup; quickstart.pdf.
-->

This article is a stub. The `SBA-1` is a Wi-Fi adapter from
[Time Drops](../../../vendors/time-drops.md) that drives serial numeric scoreboards such as the
[Colorado Time Systems LED-R](../scoreboard/led-r.md) and [Otter](../scoreboard/otter.md).

See the [scoreboard control overview](index.md) for the shared background on driving a board.
