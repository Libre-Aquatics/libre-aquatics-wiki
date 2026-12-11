---
title: ALGE ASC3 start clock
description: >-
  The ASC3 is an ALGE-Timing LED start clock showing time of day, bib number and a countdown,
  listed by ALGE for interval starts in open water swimming.
tags:
  - Equipment
  - Timing
  - Swimming
  - Open water
infoboxTitle: ASC3 start clock
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`ASC3`'
  - label: Type
    value: 'LED start clock'
  - label: Accessories
    value: '[ASC3-RCU remote control](equipment/swimming/accessories/alge-asc3-rcu.md), [KL-ASC3 case](equipment/common/accessories/alge-kl-asc3.md), [GPS-A receiver](equipment/swimming/accessories/alge-gps-a.md)'
  - label: Dimensions
    value: '445 × 280 × 115 mm'
  - label: Weight
    value: '8.4 kg'
  - label: Power
    value: 'Internal 12 V, 12 Ah battery; external 12–16 VDC or 85–264 VAC'
  - label: Status
    value: 'Current'
---

<!--
Research notes, ALGE ASC3. Surfaced 2026-12-08 while building out
equipment/common/accessories/alge-usb-wtn.md; already named without a page on the MC9, STB1,
WTN and TM-SWIM pages (the STB1 page notes it as "not stubbed").

What the sources say:
  - ALGE general catalogue 2017 (held), p. 14, start devices: an LED start clock for skiing,
    biathlon, rally and similar. Data: 1/1000 s resolution, range to 23:59:59.9999, accuracy
    +/-0.3 ppm, temperature-compensated real-time clock; 8-digit 55 mm time-of-day display (green),
    3-digit 70 mm bib display (yellow), 3-digit 70 mm countdown (red), red/yellow/green start light
    clusters 35 mm; -25 to +65 C; internal 12 V 12 Ah lead battery with charger, or external
    12-16 VDC, or mains 85-264 VAC; about 20 h at 30 s intervals and 20 C; anodized aluminium case,
    hanging brackets, 3/8 inch tripod thread; 445 x 280 x 115 mm without brackets and handle;
    8.4 kg. Features: speaker with volume control, RS232 to PC or printer, start list loadable,
    banana inputs for start and sync/countdown start, potential-free impulse output, external
    speaker output 4-8 ohm, flash update, ASC3-RC remote control on 10 m cable. Pp. 30 (GPS-A
    receiver for syncing the ASC3) and alpine/cross-country pages also mention it. Verified.
  - ALGE Aquatic Sports catalogue June 2026 (held), p. 23: used for interval starts in open water
    swimming; its three displays are the countdown (settable), the competitor number and the clock
    time; p. 16 in the system
    list of a swimming installation (Timy3 WP, MC9, E-Start, SU3, BANG2, ASC3). Verified.
  - ALGE USB-WTN manual E200228 (held), 5.5, and USB-WTN product page: the ASC3 reaches a PC
    through a WTN on cable 280-xx and a USB-WTN. Verified.
Second pass (2026-12-11), three newer sources, all read in full and now held under
sources/vendors/alge-timing/start-systems/:
  - ASC3 manual, Version E26-12-09 (57 pp.). Technical data (section 5): range to 23:59:59.999,
    1/1000 s, TCXO time base, drift about 0.0002 s/h at 20 C and 0.009 s/h over -15 to 50 C;
    six 55 mm time-of-day digits, three 80 mm bib digits, three 80 mm countdown digits, a
    three-cluster start light; 4 ohm external speaker; -25 to 60 C; about 2000 start times in
    memory; RS232 at 2400 baud for PC and printer on a 25-pin multiport; 12 V 12 Ah battery;
    external 85-264 VAC or 12-16 VDC; 445 x 280 x 115 mm without handle, 445 x 316 x 115 mm with;
    8.4 kg. Section 1.3 gives about 18 h of running at 20 C and 5 h at -20 C, about 12 h to charge
    an empty battery, and says to replace the internal battery if the charge LED stays on past
    12 h. The countdown programs are numbered for alpine and cross-country skiing, car racing and
    rally (programs 1-9 and 51-64); none is named for swimming. Remote: ASC3-RC (cable) or ASC3-RCU
    (section 4.2); GPS receiver sync (section 4.3). Cleaning with a dry soft cloth only, no hose;
    no service interval is given. Verified.
  - ASC3 leaflet (undated, one page): repeats the 2017 catalogue figures, including 70 mm bib
    and countdown digits, -25 to +65 C and about 20 h at 30 s intervals. Verified.
  - Product page https://alge-timing.com/en/product/2314/asc3 (read 2026-12-11): 445 x 316 x 115 mm,
    8.4 kg, -25 to +65 C, one channel; delivered with the KL-ASC3 case, the ASC3-RCU remote, an
    ALGE-STICK flash drive and a K-NETZ 4 power cable. Its sport list is alpine and cross-country
    skiing, mountain biking, road cycling, hill climb and rally, with no aquatic sport; open water
    swimming comes only from the June 2026 Aquatic Sports catalogue. Verified.
Discrepancies: bib and countdown digits 80 mm (manual) vs 70 mm (leaflet, 2017 catalogue);
operating range -25 to 60 C (manual) vs -25 to +65 C (leaflet, catalogue, product page); running
time 18 h at 20 C (manual) vs about 20 h at 30 s intervals (leaflet); the manual's section 1.3
gives the DC input as 12-15 V where its own technical data and the leaflet say 12-16 V; the
leaflet calls the time-of-day field 8-digit where the manual counts six figures. The leaflet
still lists the cable ASC3-RC; the product page now ships the ASC3-RCU.
Placed with ALGE's other start devices (ALGE's own catalogue grouping), as the STB1 is.
Not established: introduction date; predecessor ASC2, now on its own page alge-asc2.md (the 2017 catalogue's p. 32 TED radio-link
page lists a "startclock ASC2/3" as both impulse source and receiver, with no further detail); whether it has built-in WTN radio.

Sources:
  - ALGE-Timing, The Sports Timing Experts, general catalogue 2017 (https://www.alge-timing.fi/images/ALGE-yleisesite_eng.compressed.pdf)
  - ALGE-Timing, Aquatic Sports catalogue, June 2026 (https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf)
  - ALGE-Timing, USB-WTN manual, Version E200228 (https://alge-timing.com/downloads/userGuides/USB-WTN-BE.pdf)
  - ALGE-Timing, Manual Startclock ASC3, Version E26-12-09 (https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf)
  - ALGE-Timing, ASC3 leaflet (https://alge-timing.com/downloads/leaflets/ASC3_PE.pdf)
  - ALGE-Timing, ASC3 product page (https://alge-timing.com/en/product/2314/asc3)
-->

This article is a stub. The `ASC3` is an [ALGE-Timing](../../../vendors/alge-timing.md)
battery-powered LED start clock that shows the time of day, a bib number and a countdown, which
ALGE lists for interval starts in open water swimming.

See the [start-systems overview](index.md) for the shared background on start equipment.
