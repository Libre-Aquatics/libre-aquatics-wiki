---
title: CTS USB drivers
seoTitle: Colorado Time Systems USB driver package
description: >-
  The CTS USB drivers are an FTDI Windows driver package that Colorado Time Systems lists for its
  USB-connected products, including Gen7 timers and Gen7 Diving.
tags:
  - Software
  - Timing
---

<!--
Research notes, the USB driver package on the Colorado Time Systems software page. Stub created
2026-12-11.

Existence check, 2026-12-11: no page under docs/ covers it. The FTDI vendor stub
(vendors/ftdi.md) mentions FTDI drivers only in the Superior Swim Timing context.

What the source shows. The CTS software page (https://www.coloradotime.com/sware.htm, read
2026-12-11; the bare coloradotime.com host returned 404 to the fetch) has an entry headed
Latest USB Drivers, with no version or date shown. It says the package serves all CTS products,
and names Gen7 timers, Gen7 Diving, the WA-2 and WA-3, the WTTC, USB Connect and the USB-485
cable. The download is CDM2123620_Setup.zip, hosted by FTDI rather than by CTS, in a folder
dated 2025/03.

Inferred, not stated by CTS:
  - CDM2123620 is FTDI's Combined Driver Model (CDM) package, version 2.12.36.20, which installs
    the Virtual COM Port and D2XX drivers for FTDI USB-to-serial chips. So the CTS products named
    presumably carry FTDI USB interfaces and appear to Windows as COM ports.
  - Date of 2.12.36.20: third-party driver listings give an INF date of 28 October 2024 and a
    public release in early March 2025, matching the 2025/03 folder. FTDI's own page was not
    read for the date.

Not found: any CTS manual that tells the user to install this package (no held CTS text mentions
USB drivers; F1022, F1034, F1058 and F1066 were checked), and whether Windows 10/11 installs the
driver on its own, which would make the package optional.

Sources:
  - Colorado Time Systems, software downloads page, https://www.coloradotime.com/sware.htm, read
    2026-12-11. Entry, product list, file name. Verified.
  - FTDI, Virtual COM Port Drivers page, https://ftdichip.com/drivers/vcp-drivers/. Not read;
    identification of the CDM package is inferred from the file name and from third-party driver
    listings (oemdrivers.com, driverscloud.com) found by search on 2026-12-11.
-->

This article is a stub. The CTS USB drivers are a Windows driver package, built by
[FTDI](../../vendors/ftdi.md) and listed on the
[Colorado Time Systems](../../vendors/colorado-time-systems.md) software page, for CTS products
that connect by USB, among them the Gen7 timers, [Gen7 Diving](../diving-artistic-swimming/gen7-diving.md) and the
[`R-015-693`](../../equipment/diving/accessories/cts-r-015-693-usb-485-cable.md) USB-485 cable.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
