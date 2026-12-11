---
title: ALGE Install Manager
seoTitle: ALGE Install Manager firmware and driver tool
description: >-
  The ALGE Install Manager is an ALGE-Timing Windows program that installs Timy USB drivers and
  update software and loads new firmware into ALGE devices.
tags:
  - Software
  - Timing
---

<!--
Research notes, ALGE Install Manager. Stub created 2026-12-11.

Existence check, 2026-12-11: no page under docs/ covers it. Named (as Install-Manager) in the
research comments on software/meet-management/swimtime.md,
equipment/common/scoreboard-control/alge-wtn-db.md and
equipment/swimming/semi-automatic/pushbutton/alge-wtn-pb.md, and (as Install Manager, IM.exe) in
the comment on software/timing/alge-hy-tek-interface.md. Filed under software/timing with the
other ALGE utilities.

Name. "Install Manager" in the Timy and Timy2 general manuals and the Phoenix sheet;
"installation manager" in the Timy USB update instructions and the USB sections of the general
manuals; "Install-Manager" on the ALGE WTN-DB product page as recorded on alge-wtn-db.md. The
download is IM.exe.

What the sources say:
  - Timy General E101012 and Timy2 General E130522, update section (read): for a serial update,
    get the Install Manager from the ALGE downloads area (ALGE devices software, Flash
    Technology), connect the timer with cable 205-02, choose firmware RS232, and the program finds
    the timer once it is switched on; an internet update is recommended so the newest firmware is
    used. For USB, install the Timy USB driver, then pick TIMY USB (TIMY2 USB) in the Install
    Manager. Verified.
  - Timy USB update instructions (undated, held): on the ALGE CD the installation manager starts
    by autoplay; its Timy USB entry installs the update software and then updates the firmware
    from the CD or the internet. Windows XP needed the driver wizard; 98, ME and 2000 installed it
    on their own. Verified.
  - Timy3 General E25-03-10: the update section no longer uses it; it points to TimyUSB.exe
    directly. The USB section still lists updating with the installation manager. Verified;
    the two sections disagree on the route.
  - WTN-DB product page (as recorded on alge-wtn-db.md, read 2026-12-03): WTN family firmware
    can be loaded by Install-Manager over RS-232. Verified there.
  - Phoenix Sports Technology, Instructions for ALGE Timy, July 2023: step 1 of a Timy3 USB setup
    for Split Second software is to fetch the PC driver through the ALGE install manager,
    https://alge-timing.com/alge/download/software/IM.exe. Verified.
  - IM.exe, checked 2026-12-11 by HTTP header only: still served, about 3.3 MB, last modified
    24 January 2019. Not downloaded or run.

Discrepancy: swimtime.md says the Install-Manager was not found on ALGE's 2026 downloads page,
yet the IM.exe file is still served at the URL above. Both can be true (file online, no listing).

Not established: version history, which ALGE devices besides the Timy family and WTN units it
updates, Windows requirements.

Sources:
  - ALGE-Timing, Timy General E101012 and Timy2 General E130522 (held). Verified.
  - ALGE-Timing, Timy USB update instructions (held, timers-consoles/). Verified.
  - ALGE-Timing, Timy3 General E25-03-10 (held). Verified.
  - Phoenix Sports Technology, Instructions for ALGE Timy,
    https://www.splitsecond.com/hardware/TIMY3_quickstart_guide_with_Windows_7-23.pdf, read
    2026-12-11. Verified.
-->

This article is a stub. The ALGE Install Manager (`IM.exe`) is an
[ALGE-Timing](../../vendors/alge-timing.md) Windows program that installs the
[Timy](../../equipment/swimming/timers/alge-timy.md) [USB driver and update software](alge-timy-usb.md) and loads new
firmware into ALGE devices over RS-232 or USB.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
