---
title: ALGE GPS-A receiver
seoTitle: ALGE GPS-A GPS time receiver
description: >-
  The GPS-A is ALGE-Timing's GPS receiver for synchronizing a Timy3 timer or an ASC3 start clock
  to time of day, the successor to the GPS-TY.
tags:
  - Equipment
  - Timing
infoboxTitle: GPS-A
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`GPS-A` (product 2318)'
  - label: Type
    value: GPS time receiver
  - label: Dimensions
    value: 130 × 55 × 55 mm
  - label: Weight
    value: 196 g
  - label: Used with
    value: '[Timy](equipment/swimming/timers/alge-timy.md) (Timy3), [ASC3](equipment/swimming/starter/alge-asc3.md)'
---

<!--
Research notes, ALGE GPS-A receiver. Stub created 2026-12-11. Named without a page in the
research comment on equipment/swimming/starter/alge-asc3.md (2017 catalogue p. 30).

What the sources say (read 2026-12-11):
  - ALGE product page (alge-timing.com/en/product/2318/gps-a), category GPS Receiver: a GPS
    receiver for the Timy3 and ASC3; successor to the GPS-TY; not suitable for the ASC2;
    130 x 55 x 55 mm; 196 g; delivered with the cabling to connect it. Verified.
  - Timy3 product pages (Timy3 WP-S and others) list it as an accessory. Verified.
  - ALGE general catalogue 2017, p. 30: a GPS receiver for precise synchronisation of timing
    devices, for example the Timy3 or the ASC3. Verified.
  - Timy3 General manual E25-03-10, chapter 4: the Timy3 can be synchronised to time of day by
    the GPS-A. Its section 4.2, however, still describes the GPS-TY mouse (pictured as a GPS
    18LVC, which needs no separate power), with the Timy3's RS232 at 9600 baud and the TED-RX
    channel setting switched off; accuracy given as 1/10,000 s. Verified.
  - ASC3 manual Version-E26-12-09, sections 2.2.2, 3.1.9, 3.1.10 and 4.3: the ASC3 scans its
    multiport for a GPS device for 10 s at switch-on at 9600 baud; the receiver needs a clear view
    of the sky and four satellites, which can take minutes; GPS gives UTC, so a time-zone offset
    and a leap-second value (18 s as of January 2017) are set; connected for over half an hour,
    the receiver updates the leap seconds. With it the ASC3 reaches 1/1000 s. The text sections
    still name the receiver as "GPS-TY"; the multiport pin 2 is shared between channel 0 start and
    GPS sync. Verified.
  - ALGE's 2017 catalogue also lists a D-SAT250 display board variant ending "-GPS-A". Verified;
    not followed up.

Discrepancy: the current Timy3 and ASC3 manuals name GPS-A in their introductions but GPS-TY in
the detailed sections, presumably text left from the older receiver. The GPS 18LVC name in the
Timy3 manual is the model of the GPS-TY mouse in its picture, not necessarily of the GPS-A.
Inferred.

Scope note: the GPS-A is not listed for swimming; the Timy3 and ASC3 that use it have aquatics
uses on this wiki.

Not established: the GNSS module inside, output protocol (NMEA and a PPS line are likely given
the 1/10,000 s claim; inferred), power source, cable length, introduction date.

Sources:
  - ALGE-Timing, GPS-A product page, https://alge-timing.com/en/product/2318/gps-a. Verified.
  - ALGE-Timing, Timy3 General manual, E25-03-10 (held). Verified.
  - ALGE-Timing, Startclock ASC3 manual, Version-E26-12-09,
    https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf. Verified.
  - ALGE-Timing, general catalogue 2017, p. 30 (held). Verified.
-->

This article is a stub. The `GPS-A` is an [ALGE-Timing](../../../vendors/alge-timing.md) GPS
receiver, the successor to the `GPS-TY`, that sets a Timy3 [Timy](../timers/alge-timy.md) or an
[ASC3](../starter/alge-asc3.md) start clock to UTC-based time of day so that devices at separate
points of a course agree without a cable between them.

See the [swimming accessories overview](index.md) for the other accessories this wiki covers.
