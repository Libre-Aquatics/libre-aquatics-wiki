---
title: ALGE Excel Writer
seoTitle: ALGE Excel Writer timer-to-Excel utility
description: >-
  Excel Writer is a free ALGE-Timing Windows utility that takes times from a Timy, TdC, Comet or
  similar timer over RS232 or USB and writes them into a Microsoft Excel workbook.
tags:
  - Software
  - Timing
---

<!--
Research notes, ALGE Excel Writer. Stub created 2026-12-11. Named without a page in the research
comment on software/timing/alge-com-to-file.md (Timy manuals' USB section).

Name: "Excel Writer" in the Timy, Timy2 and Timy3 general manuals and the manual title;
"ExcelWriter" as one word on ALGE's downloads page, the installer (Setup_ExcelWriter.exe) and the
change log.

What the sources say:
  - Timy General E101012, Timy2 General E130522, Timy3 General E25-03-10, USB interface section:
    evaluation with Excel Writer is one listed use of the USB port. Verified.
  - ALGE Excel Writer manual, Version E23-11-14 (8 pp., PDF created 14 November 2023), read in
    full. Verified:
      - Freeware, no warranty. Built for customers who already keep their analysis in Excel.
      - Devices: Timy, TdC 4000/8000/8001, S3, S4, Comet.
      - Needs Windows 8 or 10 and an installed MS Office; LibreOffice does not work. The annex
        still says it was tested with Office 2000 to 2007, an older line left in.
      - Cables by device: a Timy on USB uses a USB-AB cable (its Backup and Stopwatch programs);
        a Timy on serial uses 205-02 when no TIDO is fitted, and 067-02 or 904-02 when it is.
        The same 067-02 or 904-02 pair also serves the Comet, the S4 (both its split/sequential
        and 18-channel modes) and the TdC 8000 and 8001. The TdC 4000 and S3 take 068-02, the S3
        only on its printer port at 2400 baud. TdC and Timy default to 9600 baud.
      - The Timy USB driver is a separate install.
      - The user maps channels (C0 start, C1 finish, RT, TT, MT, speed) to workbook columns and
        picks how rows advance: a new row per time, the row matching a bib already in the sheet,
        or the selected row. A choice of two templates sets up a 10-channel or a single-timing layout.
      - Excel resolves only to 1/1000 s, so a 1/10,000 s timer setting can give rounding
        differences; the manual advises setting the timer to 1/1000.
      - Time requests work only with the TdC 8000/8001 and Timy; other devices must send or print.
  - ALGE downloads page (alge-timing.com/en/service-and-contact/downloads, read 2026-12-11):
    ExcelWriter 2.6.10.1, Windows 10 and 11, about twenty interface languages; described as
    exporting timer data into an Excel table with a free choice of format. Verified.
  - HistoryExcelWriter.txt (ALGE server, last modified 15 October 2026), read in full. Verified:
    earliest entry 1.0.3472 of 5 July 2009; Timy USB on x64 from October 2009; Comet Memotimer
    2010; TdC 800x show jumping 2011; MT1 December 2020; .NET 4.8 and ALGE version numbering from
    2.0.9.1 (September 2020); TED2 June 2023; ASC3 start-time import July 2023; Microgate REI2
    protocol March 2024; ARM64 and the new Timy USB driver in 2.6.10.1 (October 2026).
  - Developer: the change log's merge lines point to a dbnetsoft source repository, as does
    Time.NET 2's. That a third party (dbnetsoft) writes the program for ALGE is inferred from
    those lines only; ALGE's pages name no developer.

Discrepancy: the manual lists Windows 8 and 10; the downloads page lists Windows 10 and 11.
The manual's device list predates the change-log additions (MT1, TED2, ASC3, Microgate).

Dead end: a third-party download listing (freedownloadmanager.org) under the name "ALGE
Time.NET" quotes text that matches this program's manual rather than Time.NET's; not used.

Sources:
  - ALGE-Timing, Excel Writer manual, Version E23-11-14,
    https://alge-timing.com/downloads/userGuides/ExcelWriter-BE.pdf, read 2026-12-11. Verified.
  - ALGE-Timing, downloads page, https://alge-timing.com/en/service-and-contact/downloads, read
    2026-12-11. Verified.
  - ALGE-Timing, ExcelWriter change history,
    https://alge-timing.com/alge/download/software/HistoryExcelWriter.txt, read 2026-12-11.
    Verified.
  - ALGE-Timing, Timy General E101012; Timy2 General E130522; Timy3 General E25-03-10 (held).
    Verified.
-->

This article is a stub. Excel Writer (`Setup_ExcelWriter.exe`) is a free
[ALGE-Timing](../../vendors/alge-timing.md) Windows utility that receives times from a
[Timy](../../equipment/swimming/timers/alge-timy.md), TdC, Comet or similar timer over RS232 or USB
and writes them into chosen columns of a Microsoft Excel workbook.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
