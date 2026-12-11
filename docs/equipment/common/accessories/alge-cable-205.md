---
title: ALGE cable 205-02
description: >-
  Cable 205-02 is the ALGE-Timing 2 m RS232 data cable, D-sub at both ends, that links a Timy,
  Timy2, Timy3, ASC2 or ASC3 to a PC's serial port.
tags:
  - Equipment
  - Timing
infoboxTitle: Cable 205-02
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`205-02`'
  - label: Type
    value: RS232 data cable
  - label: Connection
    value: D-sub female and D-sub male, 2 m
  - label: Weight
    value: 147 g
  - label: Used with
    value: '[Timy](equipment/swimming/timers/alge-timy.md), [ASC3](equipment/swimming/starter/alge-asc3.md)'
---

<!--
Research notes, ALGE cable 205-02. Stub created 2026-12-11. Named without a page in the research
comment on software/timing/alge-install-manager.md.

What the sources say:
  - ALGE product page (alge-timing.com/en/product/2075/205-02, read 2026-12-11): "Data cable", for
    a serial RS232 link between a PC and a Timy, Timy2, Timy3, ASC2 or ASC3; 2 m; D-SUB female and D-SUB
    male; 147 g; category Connection cables. Verified.
  - ALGE Timy General E101012 section 6.1 and Timy2 General E130522 section 6.1 (held): a serial
    firmware update connects the timer to the PC with 205-02 and runs the Install Manager's
    RS232 firmware entry. Verified. The Timy3 General E25-03-10 update section covers USB only
    and does not name the cable.
  - ALGE Excel Writer manual E23-11-14, section 3.1.1: 205-02 is the RS232 cable for the Timy's
    Backup and Stopwatch programs used without a TIDO; the TdC 8000-series, Comet and Timy with
    TIDO use 067-02 or 904-02. Verified.
  - ALGE Time.NET manual E-2010-12-09, devices table: Timy on a COM port at 9600 baud with the
    Backup or Stopwatch program uses 205-02. Verified.
Connector pin counts are not given anywhere read. The Timy end must be the 25-pin multiport
(RS232 TX, RX, RTS and CTS on pins 10, 11, 19 and 22, ground on 12 and 24, per the Timy General
manual), so a 25-pin D-sub at the timer and a 9-pin at the PC is likely but inferred.

Not established: pinout, which end is male, whether handshake lines are wired, introduction date.

Sources:
  - ALGE-Timing, 205-02 product page (https://alge-timing.com/en/product/2075/205-02). Verified.
  - ALGE-Timing, Timy General, E101012; Timy2 General, E130522 (held). Verified.
  - ALGE-Timing, Excel Writer manual, Version E23-11-14
    (https://alge-timing.com/downloads/userGuides/ExcelWriter-BE.pdf), read 2026-12-11. Verified.
  - ALGE-Timing, Time.NET operating manual, E-2010-12-09
    (https://alge-timing.com/downloads/userGuides/TimeNET-BE.pdf), read 2026-12-11. Verified.
-->

This article is a stub. `205-02` is an [ALGE-Timing](../../../vendors/alge-timing.md) 2 m RS232
data cable, D-sub at both ends, that links a [Timy](../../swimming/timers/alge-timy.md)-family
timer or an [ASC3](../../swimming/starter/alge-asc3.md) start clock to a PC's serial port for
firmware updates and for programs such as [Excel Writer](../../../software/timing/alge-excel-writer.md).

See the [common equipment accessories overview](index.md) for the other cables and accessories
this wiki covers.
