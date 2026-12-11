---
title: ALGE-Timy-USB.NET
seoTitle: ALGE-Timy-USB.NET developer library
description: >-
  ALGE-Timy-USB.NET is ALGE-Timing's free .NET library, with C# and Visual Basic samples, for
  programs that read times from a Timy timer over its USB port.
tags:
  - Software
  - Timing
infoboxTitle: ALGE-Timy-USB.NET
infobox:
  - label: Developer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: USB driver
    value: '[Thesycon USBIO](software/timing/thesycon-usbio.md)'
---

<!--
Research notes, ALGE-Timy-USB.NET. Stub created 2026-12-11. Named without a page in the research
comment on software/timing/alge-timy-usb.md, which lists it among ALGE's downloads and says it is
not covered there.

Why not merged into alge-timy-usb.md: that page covers the end-user driver and the firmware
update program (TimyUSB.exe); this is a separate download for programmers, a class library with
sample projects, with its own version line. It depends on the driver.

What the sources say (read 2026-12-11):
  - ALGE downloads page: "ALGE-Timy-USB.NET", a .NET library for controlling the Timy's USB
    interface on x86 and x64; distribution needs the Microsoft Visual C++ 2015-2022
    redistributable; English; Windows 10 and 11; version 2026.10.1; file AlgeTimyUsb.zip (no
    change log linked). Verified.
  - AlgeTimyUsb.zip (about 0.9 MB, last modified 17 November 2026), contents listed and the
    text files read. Verified:
      - AlgeTimyUsb.dll in two builds, .NET Framework 4.8 and .NET 8 (Windows), each with an XML
        documentation file; a C# and a Visual Basic sample Windows Forms project in one solution;
        a short Word quick-start on referencing the DLL and unblocking the downloaded ZIP.
      - The XML documentation describes one class, Alge.TimyUsb, that finds Timy units on USB,
        connects to them and raises events for received bytes, complete lines, a once-a-second
        heartbeat carrying the synchronized time when the Timy is otherwise silent, disconnection
        and errors. Constructors either marshal events to a form's thread or leave them on a
        worker thread. It reports attached and connected device counts.
      - The DLL's version resource: file version 2.0.0.0; company and copyright "[db]netsoft",
        copyright years 2014-2026; description says it talks to the Timy through ALGE's USBIO
        driver on x86 and x64 and a WinUSB driver on ARM64. The USB vendor ID string 0C4A
        appears in the binary.
      - The sample projects' assembly information still carries a 2011 Microsoft template
        copyright; one resource file is dated 2017. So the library likely dates from well
        before the current 2026 build. Inferred.
  - The ARM64/WinUSB support matches the October 2026 entries in the Excel Writer and Time.NET 2
    change logs (new Timy USB driver, ARM64). Verified there.

Discrepancy: the downloads page says x86 and x64 only; the DLL's own description adds ARM64
through WinUSB. The page text probably predates the 2026 build.

Not established: first release date; whether ALGE supports it beyond the download; the meaning
of "USBIO". Since confirmed as the Thesycon USBIO kernel driver (TimyUSB.sys / Timyx64.sys); see
thesycon-usbio.md.

Sources:
  - ALGE-Timing, downloads page, https://alge-timing.com/en/service-and-contact/downloads.
    Verified.
  - ALGE-Timing, AlgeTimyUsb.zip, https://alge-timing.com/alge/download/software/AlgeTimyUsb.zip
    (library, XML documentation and samples read). Verified.
-->

This article is a stub. ALGE-Timy-USB.NET (`AlgeTimyUsb.zip`) is a free
[ALGE-Timing](../../vendors/alge-timing.md) .NET library, written by
[dbnetsoft](../../vendors/dbnetsoft.md), that lets a Windows program detect a
[Timy](../../equipment/swimming/timers/alge-timy.md) on USB and receive its times as events,
through the driver installed by the [Timy USB software](alge-timy-usb.md).

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
