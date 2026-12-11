---
title: Thesycon USBIO driver
description: >-
  USBIO is a licensed generic Windows USB kernel driver from Thesycon of Ilmenau, Germany, which
  ALGE-Timing ships, renamed, as the x86 and x64 driver for its Timy timers.
tags:
  - Software
  - Timing
infoboxTitle: USBIO
infobox:
  - label: Developer
    value: 'Thesycon, Ilmenau, Germany'
  - label: Type
    value: Generic USB kernel driver and development kit
  - label: Platform
    value: Windows (32- and 64-bit)
  - label: Latest version
    value: 3.68 (development ended 30 June 2024)
  - label: Used by
    value: '[ALGE Timy USB driver](software/timing/alge-timy-usb.md) (x86 and x64)'
---

<!--
Research notes, Thesycon USBIO. Stub created 2026-12-11. Named without a page in the research
comment on software/timing/alge-timy-usb-net.md, which recorded "USBIO" from the library's
description and left open whether it was the commercial toolkit of that name. It is.

What the sources say:
  - AlgeTimyUsb.zip from ALGE's downloads page (ALGE-Timy-USB.NET 2026.10.1; archive dated
    8 October 2026), read 2026-12-11. Verified:
      - The XML documentation of AlgeTimyUsb.dll states that one connection class talks to a Timy
        bound to the Thesycon USBIO kernel driver, whose driver files are named TimyUSB.sys and
        Timyx64.sys, through USBIO's IOCTL interface (usbio_i.h); USBIO is used on x86 and x64 and
        an ALGE WinUSB driver on ARM64.
      - The DLL carries USBIO IOCTL names (bind pipe, get descriptor, get driver info, set
        configuration, unconfigure) and a USBIO API version check.
      - The documentation notes that the ALGE 2.80 driver packages register their own interface
        GUID, while earlier library versions used USBIO's built-in default GUID.
  - Thesycon USB device driver licences page (read 2026-12-11). Verified: "USBIO Universal USB
    Development Kit for Windows 10 and Windows 11"; Thesycon stopped developing and maintaining it
    on 30 June 2024, no longer recommends it for new designs, and keeps existing licences valid;
    last version 3.68.
  - Thesycon imprint (read 2026-12-11). Verified: Thesycon Software Solutions GmbH & Co. KG,
    Ilmenau, Germany. Its home page says its custom engineering division was sold to Konzept
    Informationssysteme GmbH of Meersburg in July 2024 and that the audio driver business
    continues.
  - Search summaries only (not opened): USBIO is a generic driver that has to be customized for a
    given device before it can be shipped; it supports control, interrupt, bulk and isochronous
    transfers; a 2003 reference manual (version 2.0) exists online; other makers' devices
    (Bematech, for example) ship renamed USBIO drivers. Inferred.

Context (inferred): ALGE's change logs record a new Timy USB driver and ARM64 support in October
2026, after Thesycon's end of maintenance, and the library now prefers WinUSB on ARM64. Whether
ALGE plans to replace USBIO on x86 and x64 too is not stated.

Not established: which USBIO version ALGE's TimyUSB.sys is built from; when ALGE first licensed it
(the Timy driver dates from the early 2000s; see alge-timy-usb.md); whether CTS or other aquatics
vendors use USBIO.

Sources:
  - ALGE-Timing, AlgeTimyUsb.zip, https://alge-timing.com/alge/download/software/AlgeTimyUsb.zip
    (AlgeTimyUsb.xml and AlgeTimyUsb.dll). Verified.
  - Thesycon, USB device driver licences, https://www.thesycon.de/eng/usb_driver.shtml. Verified.
  - Thesycon, imprint, https://www.thesycon.de/eng/impr.shtml. Verified.
-->

This article is a stub. USBIO is a licensed generic Windows USB kernel driver from Thesycon of
Ilmenau, Germany, which ALGE-Timing ships under its own file names (`TimyUSB.sys`, `Timyx64.sys`)
as the x86 and x64 driver behind its [Timy USB](alge-timy-usb.md) software and
[ALGE-Timy-USB.NET](alge-timy-usb-net.md) library, and whose maker stopped developing it in 2024.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
