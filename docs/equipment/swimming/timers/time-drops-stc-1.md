---
title: Time Drops STC-1 controller
description: >-
  The STC-1 is the battery-powered timing controller of the Time Drops wireless swim timing
  system, linking its buttons and adapters to a tablet over Wi-Fi.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: STC-1 controller
infobox:
  - label: Manufacturer
    value: '[Time Drops](vendors/time-drops.md)'
  - label: Part number
    value: '`STC-1`'
  - label: Type
    value: Wireless swim timing controller
---

<!--
Research notes, Time Drops STC-1. Stub created 2026-12-25 from vendors/time-drops.md.

Vendor specifications (time-drops.com, December 2026): two radios, 2.4 GHz frequency hopping for the
buttons and 802.11 b/g/n Wi-Fi for the tablet, with its own access point; 1,200 mAh Li-Poly cell
(the manual says Li-Ion), 10 hours; USB-C for charging only; IP65; temperature-compensated reference
clock under 3 ppm, or under 0.01 s an hour; 125 x 79 x 21 mm; 120 g; $250. Charging takes 3 hours in
the specifications and about 4 in the meet checklist.
User manual: Wi-Fi details are copied to it from the tablet, which needs Bluetooth 4.2. It works on
2.4 GHz only. It switches off 10 minutes after the app closes. Its settings live in the tablet, so a
second controller can be swapped in between heats, but two must never run at once.
LEDs: a single red flash means no network, a double flash means a network but no tablet, and rapid
flashing means normal running.
FCC IDs of modules inside: 2AC7Z-ESPC3MINI1, with X8WBT840X or SQGBL654PA. Two alternatives suggest
two hardware builds (inferred).
It shows and stores no results itself, so it is not a timing console in the usual sense; the tablet
app does that work.

Sources: time-drops.com; user_manual.pdf (pp. 4, 5, 10, 16, 43); troubleshooting.html; checklist.pdf;
tabletlist.pdf.
-->

This article is a stub. The `STC-1` is the battery-powered controller of the
[Time Drops](../../../vendors/time-drops.md) wireless timing system, which holds the reference clock
and relays button and start times to the [console app](../../../software/timing/time-drops-console.md)
on a tablet.

See the [timers overview](index.md) for the shared background that applies to every timing console.
