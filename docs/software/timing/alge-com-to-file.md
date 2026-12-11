---
title: ALGE Com to File
seoTitle: ALGE Com to File timer data logger
description: >-
  Com to File is an ALGE-Timing Windows utility that records the data a timer such as the Timy or
  Comet sends over its serial or USB interface into a text file on the PC.
tags:
  - Software
  - Timing
---

<!--
Research notes, ALGE Com to File. Stub created 2026-12-11.

Existence check, 2026-12-11: no page under docs/ covers it. Named in the research comment on
equipment/swimming/timers/alge-comet.md (Comet Training manual) and in the research comment on
software/timing/alge-hy-tek-interface.md (Phoenix setup sheet). Filed under software/timing with
the other small utilities that sit between a timer and a PC.

Name. Spelled ComToFile in the Comet Training manual (executable ComToFile.exe), ComtoFile in the
Timy, Timy2 and Timy3 general manuals, and "COM to File" / "Com to File" in the Phoenix sheet.
The download is comf.exe; a third-party uninstall listing names the installed executable
COMtoFile.exe.

What the sources say:
  - ALGE, Comet Training manual, version E-01-07-18, section 8 (read in full): ALGE's own program
    for taking the Comet's interface output onto a PC, over cable 067-02. The user picks a preset
    on the right of the window (a ski-test preset is the example), sets the target file (factory
    default Tabelle.txt) and presses Record; the Comet is told to send its data, the incoming
    lines show on screen, and Stop record closes the file. ALGE supplied Excel templates that
    read Tabelle.txt. The program came on the ALGE CD and as a download. Verified.
  - ALGE, Timy General E101012, Timy2 General E130522 and Timy3 General E25-03-10, USB interface
    section: recording times with ComtoFile is one of the listed uses of the USB port, next to
    firmware updates, settings, Time.NET and Excel Writer. Verified.
  - Phoenix Sports Technology (US ALGE distributor), Instructions for ALGE Timy, July 2023 (PDF
    metadata 24 July 2023), written for Split Second ski-timing software: install the driver
    through the Install Manager, then install Com to File from
    https://alge-timing.com/alge/download/software/comf.exe, set its language to English (it
    opens showing question marks), pick USB as the data source, confirm the Timy3 heartbeat, and
    close it before starting Split Second. The sheet says running it is still needed to open the
    Timy USB link for the other program, even on Windows 10 and 11. Verified as the sheet's
    claim; why this works is not explained anywhere read.
  - comf.exe, checked 2026-12-11 by HTTP header only: still served, about 6.1 MB, last modified
    4 June 2020. Not downloaded or run.
  - advanceduninstaller.com listing: ComToFile 2.0.6.1. Inferred version only; third-party.

Discrepancy: the Comet manual (2001) describes a serial cable link, the Phoenix sheet (2023) a
USB link. Both are probably true for different program generations; no version history was
found.

Dead ends: no ALGE product or downloads page for the program was found (the alge-timing.com
downloads URL returned 404 on 2026-12-11; a site search returned nothing). Not established:
first release, current version from ALGE, Windows requirements, output format beyond a text
file, and any link to the ALGE HY-TEK Interface (none should be assumed).

Sources:
  - ALGE-Timing, Comet Training, E-01-07-18 (held, timers-consoles/). Verified.
  - ALGE-Timing, Timy General E101012; Timy2 General E130522; Timy3 General E25-03-10 (held).
    Verified.
  - Phoenix Sports Technology, Instructions for ALGE Timy,
    https://www.splitsecond.com/hardware/TIMY3_quickstart_guide_with_Windows_7-23.pdf, read
    2026-12-11. Verified.
  - Advanced Uninstaller PRO, Alge-Timing ComToFile 2.0.6.1,
    https://www.advanceduninstaller.com/Alge-Timing-ComToFile-2_0_6_1-884b55e1acc2870652b24d0c849e6bbd-application.htm
    (search snippet only, not opened). Inferred.
-->

This article is a stub. Com to File (`comf.exe`) is an
[ALGE-Timing](../../vendors/alge-timing.md) Windows utility that records the output of a timer
such as the [Timy](../../equipment/swimming/timers/alge-timy.md) or
[Comet](../../equipment/swimming/timers/alge-comet.md) into a text file on the PC.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
