---
title: Swiss Timing e-gun
description: >-
  The e-gun is the Swiss Timing electronic start pistol for the StartTime IV and StartTime V start
  systems; its trigger sounds the start, fires a flash and sends the start pulse.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Swiss Timing e-gun
infobox:
  - label: Manufacturer
    value: '[Swiss Timing](vendors/swiss-timing.md)'
  - label: Part number
    value: '`3481.704` (StartTime V generation)'
  - label: Type
    value: Electronic start pistol
  - label: Connection
    value: 7 m cable to the E-GUN / MICRO input (UTS 10-pin on the StartTime V)
  - label: Dimensions
    value: 280 × 35 × 140 mm
  - label: Weight
    value: 820 g with cable (StartTime V generation)
  - label: Power
    value: 7–18 V DC from the start system
  - label: Used with
    value: '[StartTime V](equipment/swimming/starter/starttime-v.md); earlier generation with [StartTime IV](equipment/swimming/starter/starttime-iv.md)'
---

<!--
Research notes, Swiss Timing e-gun. Stub created 2026-12-11, surfaced from the part list on
equipment/swimming/starter/starttime-v.md, which also describes the e-gun in its own
"E-gun and microphone unit" subsection and specification table, as does starttime-iv.md.

Is a separate page warranted? The e-gun is a component of the StartTime IV and V packages, and
both start-system articles already carry its specifications. It gets its own page because it has
its own article number in the StartTime V manual (3481.704), its own launch datasheet
(EGUN_3434_1303), its own options (headsets, a 20 m extension), and spans two incompatible
generations. Both generations sit on this one page; the StartTime IV generation has no separate
article number in any source read, only the package numbers 3481.901 (e-gun version of the
StartTime IV).

Generations:
  - StartTime IV generation. e-GUN datasheet EGUN_3434_1303 (PDF of 22 May 2013; the wiki elsewhere
    dates it 09-2013) and StartTime IV datasheet 3481.0511-01: 350 g without cable, 1 kg with,
    7 m cable, 7-18 V DC input, at most 1.6 A at 12 V DC, 10 mA standby with the flash charged,
    0.1 s flash visible beyond 200 m in sunlight, 360 by 90 degree spread, 0 to +50 C working,
    -20 to +70 C storage, IP65. Package 3481.901 holds the e-gun, the StartTime IV, a charger and
    a headset. First used at the Vancouver 2010 Winter Games. The StartTime IV manual 3481.501.02
    v1.1 (August 2011, "E-GUN added") gives its connector on the main unit as UTG/UTS 8-pin, and
    adds a TEL mode (keypad pressed twice quickly) that routes the starter's voice to the Swiss
    Timing telephone line. Verified.
  - StartTime V generation, 3481.704. StartTime V manual 3481.560.02 v1.2 and datasheet
    10-2015: 280 x 35 x 140 mm, 820 g with cable, 7 m cable, 7-18 V DC, same flash figures,
    -10 to +50 C working, -20 to +70 C storage, IP64. Connector UTS 10-pin, shared with the start
    and microphone unit; the main unit detects which is plugged in. No TEL mode. Verified.
  - The StartTime V datasheet says the V's e-gun and microphone unit do not work with the
    StartTime IV. The change from an 8-pin to a 10-pin connector is a likely reason; inferred.
  - In both manuals the gun has READY 1 and READY 2 lights, a FLASH CHARGE light, a TALK light,
    a keypad that selects SPEAK or TEST, and EXTERNAL MICROPHONE and EXTERNAL HEADPHONE jacks at
    the base of the grip (page images). The two generations look the same in the photographs.

Discrepancies:
  - The e-GUN datasheet prints the gun's dimensions as 118 x 25 x 80 mm, which are the microphone
    unit's figures in every other source; the StartTime IV datasheet and both manuals give
    280 x 35 x 140 mm. Treated here as a misprint on the e-GUN sheet.
  - IP65 (StartTime IV generation) against IP64 (StartTime V generation), and 1 kg against 820 g
    with cable. These may be real differences between generations; not explained in any source.
  - The e-GUN datasheet offers the 1865.100 (100 m) cable on winder; the StartTime IV and V
    datasheets offer the 1865.050 (50 m). Both are covered on quantum-start-cable.md.

Options named for the e-gun: starter headset 3481.981 and starter telephone 3481.982 (StartTime
IV datasheet), starter headset 3431.921 and 20 m extension 1893.020 (e-GUN datasheet), headset
9051.8155 (StartTime V package). The Wireless Recaller 3481.705 shares the e-gun's 280 x 35 x 140
mm outline but is a separate radio handset.

Not established: who makes the housing, flash tube or LED type, sound storage on the gun or the
main unit, price, whether a 3481.704 can be bought on its own.

Sources:
  - Swiss Timing, e-GUN Electronic Starting System datasheet, EGUN_3434_1303 (held;
    https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_MS_EgunStartingSystem_0913_EN.pdf).
    Verified.
  - Swiss Timing, StartTime IV datasheet, 3481.0511-01 (held). Verified.
  - Swiss Timing, E-Gun / StartTime IV User's Manual, 3481.501.02, Version 1.1, August 2011,
    sections 1.4, 2.2, 4.2, 5.1 (held). Verified.
  - Swiss Timing, StartTime V User's Manual, 3481.560.02, Version 1.2, 12 March 2018, sections
    1.3, 1.9, 4.2, 5.2 (held;
    https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3481.560.02_STV_Egun_User_Manual.pdf).
    Verified.
  - Swiss Timing, StartTime V Electronic Starting Device datasheet, StartTime V/10-2015 (held).
    Verified.
-->

This article is a stub. The e-gun (`3481.704` in its StartTime V form) is the
[Swiss Timing](../../../vendors/swiss-timing.md) electronic start pistol whose trigger plays the
start sound, fires a built-in flash and sends the start pulse through a
[StartTime IV](../starter/starttime-iv.md) or [StartTime V](../starter/starttime-v.md) start
system, the two generations not being interchangeable.

See the [cables and accessories overview](index.md) for the shared background that applies to
every start-system accessory.
