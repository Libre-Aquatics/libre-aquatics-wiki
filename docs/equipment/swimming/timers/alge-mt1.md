---
title: ALGE MT1 mobile timing
seoTitle: ALGE MT1 mobile timing device
description: >-
  The MT1 is ALGE-Timing's small two-channel GPS-synchronized timer with a built-in cellular modem
  that uploads each impulse to the ALGE-Results web platform.
tags:
  - Equipment
  - Timing
infoboxTitle: MT1
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`MT1-F`'
  - label: Type
    value: Mobile timing device with cellular upload
  - label: Channels
    value: '2 (C0, C1), 1/100,000 s'
  - label: Connection
    value: 'Banana sockets, USB-C'
  - label: Accessories
    value: '[USB-AC cable](equipment/common/accessories/alge-usb-ac.md), [PS-USB power supply](equipment/common/accessories/alge-ps-usb.md)'
  - label: Dimensions
    value: '74 × 34 × 22 mm'
  - label: Weight
    value: 235 g
  - label: Power
    value: 'Internal Li-ion battery, 3.7 V, 2.9 Ah; USB-C'
  - label: Manual
    value: MT1 manual, Version E25-04-10
    href: 'https://alge-timing.com/downloads/userGuides/MT1-BE.pdf'
---

<!--
Research notes, ALGE MT1. Stub created 2026-12-11. Named without a page in the research comments
on equipment/swimming/timers/alge-tm-swim.md (listed as not stubbed), equipment/swimming/
semi-automatic/pushbutton/alge-023-02.md (023-02 is an MT1 accessory) and
software/timing/alge-excel-writer.md (MT1 support from December 2020).

Scope note: ALGE lists the MT1 for alpine skiing, snowboarding, road cycling, hill climbs, rally,
mountain biking, rowing and flatwater canoeing; swimming is not among them. It is here because
ALGE sells the swimming push button 023-02 as its accessory and because the Time.NET Connector
and ALGE-Results pages depend on it. Filed with the ALGE timers.

What the sources say (read 2026-12-11):
  - MT1 manual, Version E25-04-10 (20 pp., PDF created 10 April 2025), read in full. Verified:
      - A timer that sets itself to time of day by GPS, with two channels at 1/100,000 s, which
        sends every impulse over the mobile network to alge-results.com, so no impulse cable or
        printer is needed; bibs can be added in backup or memo mode.
      - Sync states GPS, GSM (server, less accurate) or EXT; no time stamps until synchronized.
        Once synced the GPS goes to standby and the TCXO is corrected for temperature and age.
        A sync pulse can be sent out on C0 to other devices.
      - Over USB-C a PC sees a virtual serial port carrying the Timy and TdC 800x data protocol.
      - Two hardware designs: the original uses 2G and 3G; Design2, from serial number 230499xxx,
        uses 2G, LTE-M and NB-IoT. A network search can take about 12 minutes, up to 45 in poor
        reception.
      - Device name, time zone, delay and pulse-hold time are normally set from the website.
  - MT1 leaflet, V D-230727 (8 pp., PDF created 27 July 2023). Verified: range 23:59:59.9999;
    7000 times with bibs stored; 12-key membrane keypad; 24 h at +25 C or 14 h at -20 C at one
    impulse a minute; about 2.5 h to charge; worldwide roaming not tied to one provider;
    splash-proof case with removable silicone cover; 74 x 34 x 22 mm; 235 g; modes for large bib
    display, scrolling, memo entry, sync output and USB.
  - ALGE product page (alge-timing.com/en/product/2192/mt1). Verified: Li-ion 3.7 V 2.9 Ah;
    memory 6700 times; GSM module with 2G (EGPRS), LTE-M and NB-IoT; FIS homologated; delivered
    with a USB-AC cable, MT1-F device and PS-USB supply; the FAQ warns that the original design
    will stop working as 2G and 3G networks close and advises asking a dealer for replacement
    hardware.
  - Change_MT1.txt (last modified 22 September 2026): first customer version V20.32 of 2 March
    2020; current V26.92 of 22 September 2026. Verified.
  - ALGE downloads page: MT1 USB driver 1.4.0 (MT1Win8.exe), not strictly needed on Windows 10
    and 11. Verified.

Discrepancy: stored times are 7000 in the leaflet and 6700 on the product page.

Not established: price of the device; how many Timing Points a season of use consumes in
practice; exact Design2 launch date (the serial threshold suggests 2023; inferred).

Sources:
  - ALGE-Timing, Mobile Timing MT1 manual, Version E25-04-10,
    https://alge-timing.com/downloads/userGuides/MT1-BE.pdf. Verified.
  - ALGE-Timing, MT1 leaflet, V D-230727, https://alge-timing.com/downloads/leaflets/MT1_PE.pdf.
    Verified.
  - ALGE-Timing, MT1 product page, https://alge-timing.com/en/product/2192/mt1. Verified.
  - ALGE-Timing, MT1 firmware change history,
    https://alge-timing.com/alge/download/uC/Change_MT1.txt. Verified.
-->

This article is a stub. The MT1 (`MT1-F`) is an [ALGE-Timing](../../../vendors/alge-timing.md)
two-channel, GPS-synchronized timer, 74 × 34 × 22 mm, whose built-in cellular modem
uploads every impulse to the [ALGE-Results](../../../software/meet-management/alge-results.md)
platform, from which the [Time.NET Connector](../../../software/timing/alge-time-net-connector.md)
can pass the times to local software.

See the [timers overview](index.md) for the shared background that applies to every timer.
