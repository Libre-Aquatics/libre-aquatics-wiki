---
title: ALGE Timy USB software
seoTitle: ALGE Timy USB update program and driver
description: >-
  The ALGE Timy USB software is ALGE-Timing's Windows driver and update program, TimyUSB.exe, for
  connecting a Timy, Timy2 or Timy3 timer to a PC over USB.
tags:
  - Software
  - Timing
---

<!--
Research notes, ALGE Timy USB driver and update program (TimyUSB.exe). Stub created 2026-12-11.

Merge: one page for the driver and the update program. They were installed together from the
ALGE CD as "Timy USB" and the manuals treat them as one step; ALGE now lists them as two
downloads (below). Split them if either is built out. Named without a page in the comments on
software/timing/alge-install-manager.md (TimyUSB.exe, Timy USB driver) and
software/timing/alge-com-to-file.md, and in the body of equipment/swimming/timers/alge-timy.md
("a USB update program").

What the sources say:
  - ALGE, Timy USB update instructions (undated, 7 pp., held, timers-consoles/), read in full:
    from the ALGE CD's installation manager, the Timy USB entry installs the update software,
    which must be in place before the Timy is first plugged in. Windows XP then needs the driver
    wizard; 98, ME and 2000 install the driver themselves. A different USB port means repeating
    the driver steps. Firmware is then updated from the CD or the internet, taking at least
    2 minutes. ALGE published the update program's source code so third parties could add Timy
    USB support. Verified.
  - Timy General E101012 6.2 and Timy2 General E130522: install the Timy USB driver (then under
    Download, PC-Software, TIMY USB Update) and pick TIMY USB in the Install Manager. Verified.
  - Timy3 General E25-03-10 6.1: the update program is downloaded from
    https://alge-timing.com/alge/download/software/TimyUSB.exe and the timer is then connected by USB; the update takes
    about a minute, the Timy restarts, and updating the built-in WTN radio module may
    add as much as 20 minutes. Verified.
  - ALGE, Timy driver installation (Windows 7 and Windows 8), PDF created 7 January 2013: manual
    driver install through Device Manager, needing administrator rights, from the ALGE USB stick
    or a download; Windows asks to trust Alge-Timing GmbH as publisher. Verified.
  - ALGE downloads page (read 2026-12-11), verified:
      - "TIMY Series USB Update": the Timy family's firmware updater, version 2.4.5.1, Windows 7
        to 11, file TimyUSB.exe (about 6.0 MB, last modified 16 May 2024 by HTTP header).
      - "TIMY USB": a Microsoft-certified driver, version 2.80, Windows 7 to 11, file
        TimyUSB_Driver_Setup_2.80.0.exe (about 2.5 MB, last modified 13 October 2026).
      - Also listed: "ALGE-Timy-USB.NET", a .NET library for the Timy USB interface (x86/x64,
        2026.10.1, AlgeTimyUsb.zip), and "TIMY USB for Linux", a Python/pyusb script
        (timy_hello.zip). Each now has its own page (alge-timy-usb-net.md, alge-timy-usb-linux.md).
  - Change_TimyUSBDemo.txt (the update program's history, read in full): starts at 1.3.2.2 of
    7 February 2013 (Timy3 support, updated signed driver); automatic driver setup from 1.4.2.1
    (February 2014); sync commands 2015; curl used as downloader from 2.3.4.1 (April 2023);
    2.4.5.1 of 16 May 2024 fixes a USB command error. The file name suggests the program began as
    a USB demo. Verified.
  - The ExcelWriter and Time.NET 2 change logs both record support for a new ALGE Timy USB driver
    in October 2026, and Time.NET 2's setup stopped installing the driver then. Verified.
  - SwimTime change log v2.5.4.1: first Timy USB support in 1.8.9.2 (27 September 2018). Verified
    there.

Discrepancies:
  - The Timy and Time.NET manuals point to https://alge-timing.com/alge/download/driver/TimyUSBDriver.exe;
    that URL returned 404 on 2026-12-11. The current driver file name is different.
  - Timy3 General says the update can be done with the installation manager or the Timy USB
    program in its USB section, but its update section uses TimyUSB.exe only (also noted on
    alge-install-manager.md).

Not established: first release date of the driver, driver chip or vendor (no FTDI or other
chip vendor is named for the Timy), whether TimyUSB.exe also reads times.

Sources:
  - ALGE-Timing, Timy USB update instructions (held, sources/vendors/alge-timing/timers-consoles/).
    Verified.
  - ALGE-Timing, Timy General E101012; Timy2 General E130522; Timy3 General E25-03-10 (held).
    Verified.
  - ALGE-Timing, Timy driver installation (Windows 7 and Windows 8),
    https://alge-timing.com/downloads/userGuides/Timy%20Driver%20installation%20Win7-E.pdf, read
    2026-12-11. Verified.
  - ALGE-Timing, downloads page, https://alge-timing.com/en/service-and-contact/downloads, read
    2026-12-11. Verified.
  - ALGE-Timing, TimyUSBDemo history,
    https://alge-timing.com/alge/download/software/Change_TimyUSBDemo.txt, read 2026-12-11.
    Verified.
-->

This article is a stub. The ALGE Timy USB software is the
[ALGE-Timing](../../vendors/alge-timing.md) Windows driver and update program (`TimyUSB.exe`) that
lets a PC talk to a [Timy](../../equipment/swimming/timers/alge-timy.md), Timy2 or Timy3 over USB
and load new firmware into it.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
