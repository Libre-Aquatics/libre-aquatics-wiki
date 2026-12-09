---
title: ALGE SWT-DP swim terminal
description: >-
  The SWT-DP is an ALGE-Timing swim lane terminal for permanent installation in the pool deck, with banana sockets for the timing inputs and a built-in speaker amplifier, used with the TM-SWIM.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: SWT-DP
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`SWT-DP`'
  - label: Type
    value: 'Fixed swim lane terminal'
  - label: Used with
    value: '[TM-SWIM](equipment/swimming/timers/alge-tm-swim.md)'
  - label: Power
    value: '12 V from the TM-SWIM for timing; 9–24 V DC for audio'
  - label: Status
    value: 'Current'
---

<!--
Research notes, ALGE SWT-DP. Mentioned on alge-swt3.md (from the firmware and SwimTime logs) as
of unknown status; given a page 2026-12-08 while building out alge-swt.md.

What the sources say:
  - ALGE Installation Manual SWT-DP, Version E25-05-13 (cover also carries E190726), 12 pp., PDF
    made May 2025; Wayback capture March 2026 of downloads/userGuides/Swimming-SWT-DP-Installation-
    BE.pdf; filed as sources/vendors/alge-timing/accessories/alge-swt-dp-installation-manual-e25-05-13.
    Read in full. One per lane and side, one or both ends; 4 mm banana sockets for touchpad, start
    block and three hand buttons, plus a speaker output. Floor mounting in a 4 x 4 x 6 inch
    junction box (Cantex or Carlon types named) with 2 inch conduits and a mandatory drain. Timing
    side powered from the TM-SWIM; a separate 24 V supply only for the speaker amplifier, fed at the
    first and last lane, never joined to the timing supply. 7-pin digital bus soldered on site, in
    and out. A distributor box in the timing room by an electrician to IEC 60364-7 (only 12 V AC or
    30 V DC in zones 0 and 1). Test each lane, then seal every joint within a day against
    corrosion. Cleaning: damp cloth, rinse off mildew cleaner, no high-pressure cleaner, do not
    drive cleaning machines over it or stand on it; a poor banana contact is cured by turning the
    plug. Tech data: class D amplifier, 20 W at 4 ohm (SPP2) or 10 W at 8 ohm; contacts 5 V,
    normally open for pad and buttons, normally closed for the block; 4 to 16 per bus, tested to 12.
    Verified.
  - ALGE TMS firmware log V 24.C1 (December 2024) and SwimTime log (February 2025): touchpad failure
    pre-warning for SWT-DP (recorded on alge-swt3.md). Verified there.
Not established: price, dimensions, first release (E190726 suggests a 2019 first edition).
Maintenance: the cleaning advice has no interval; set when the stub is built out.

Sources:
  - ALGE-Timing, Installation Manual SWT-DP, Version E25-05-13 (https://web.archive.org/web/20260315232043/https://alge-timing.com/downloads/userGuides/Swimming-SWT-DP-Installation-BE.pdf)
-->

This article is a stub. The `SWT-DP` is an [ALGE-Timing](../../../vendors/alge-timing.md) swim lane
terminal fixed in the pool deck for permanent wiring, one per lane and end, with sockets for the
touchpad, push buttons and starting block and its own speaker amplifier, run from the
[TM-SWIM](../timers/alge-tm-swim.md).

See the [deck cabling overview](index.md) for the other on-deck wiring this wiki covers.
