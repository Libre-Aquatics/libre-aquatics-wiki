---
title: Swiss Timing 3418.910 DC adapter
description: >-
  The 3418.910 is the external DC power adapter that Swiss Timing names for its INT131 USB to
  RS232 and RS422 converter when the USB bus cannot power it.
tags:
  - Equipment
  - Timing
infoboxTitle: 3418.910 adapter
infobox:
  - label: Manufacturer
    value: '[Swiss Timing](vendors/swiss-timing.md)'
  - label: Part number
    value: '`3418.910`'
  - label: Type
    value: External DC power adapter
  - label: Connection
    value: 4-pin Tuchel DC IN on the INT131 (10–30 V DC)
  - label: Used with
    value: '[INT131](equipment/common/accessories/swiss-timing-int131.md)'
---

<!--
Research notes, Swiss Timing 3418.910 DC adapter. Stub created 2026-12-11. Named without a page
in the infobox, body and parts table of equipment/common/accessories/swiss-timing-int131.md, and in
the comment on equipment/swimming/accessories/swiss-timing-3418-753-charger.md.

What the source says (INT131 User's Manual 3434.502.02, Version 1.2; verified):
  - Section 1.2 specification list: the external supply is a standard external DC adapter,
    item number 3418.910; external consumption 1.5 W; USB-bus consumption 220 mA.
  - Section 2.5.2: the external input is a four-pin connector that accepts 10-30 V DC at 500 mA;
    the PWR LED lights when power is present. The manual warns against the power jack, which is the
    jack on the Trycom TRP-C08H body inside the INT131, not the Swiss Timing input.
  - Section 2.7: a DIP switch picks USB power (up) or external power (down).
  - Section 2.8: DC IN is a metallic 4-pin male Tuchel; pin 1 takes 10-30 V DC, pin 2 is ground,
    pins 3 and 4 are unused. The panel drawing labels the socket 9-30 V DC; the text says 10-30 V
    (already flagged on swiss-timing-int131.md).
  - Section 2.10: the two Tuchel 7-pin RS422 sockets pass the 10-30 V supply out on pins 1 and 2,
    which is presumably why an external adapter is offered at all: powered RS422 peripherals.
    Inferred.
  - The Trycom TRP-C08H manual (Rev 1.0, 2005) at the same point says only screw terminal or a
    standard external DC adapter, with no part number; the 3418.910 number is Swiss Timing's
    addition. Verified.

Numbering: the 3418 series also holds the StartTime V charger 3418.753, so 3418 looks like Swiss
Timing's power-supply range. Inferred.

Not established: output voltage and current, mains input range, plug types, maker, dimensions,
whether it is still sold. No datasheet or dealer listing found (a web search on 2026-12-11 for the
number returned nothing useful).

Sources:
  - Swiss Timing, INT131 User's Manual, 3434.502.02, Version 1.2, sections 1.2, 2.5, 2.7, 2.8,
    2.10 (held; https://www.swisstiming.com/pdfs/3434.502.02.pdf). Verified.
  - Trycom Technology, TRP-C08H User's Manual, Rev 1.0, December 2005 (held). Verified for the
    absence of a part number.
-->

This article is a stub. The `3418.910` is the [Swiss Timing](../../../vendors/swiss-timing.md)
external DC adapter named in the [INT131](swiss-timing-int131.md) converter manual for times when
the converter cannot run from the PC's USB bus, feeding its 4-pin Tuchel input, which accepts
10–30 V DC.

See the [common equipment accessories overview](index.md) for the other cables and accessories
this wiki covers.
