---
title: ALGE Time.NET
seoTitle: ALGE Time.NET results software
description: >-
  Time.NET is a free ALGE-Timing Windows program for running a timed competition from entries to
  result lists, with Time.NET 2 as its current generation.
tags:
  - Software
  - Meet management
---

<!--
Research notes, ALGE Time.NET and Time.NET 2. Stub created 2026-12-11. Named without a page in
the research comment on software/timing/alge-com-to-file.md (Timy manuals) and, as TimeNET2, in
the comment on equipment/common/scoreboard/alge-gaz5.md.

One page for both generations: ALGE describes Time.NET 2 as the next generation of the same
program, holding all of Time.NET's functions, and lists the first as "OLD: Time.NET". Split if
built out and the two prove to need separate treatment.

Filed under meet management because it handles competitions, entries, start lists and results.
None of the sources read mentions swimming; its manual's worked example is alpine skiing.

What the sources say:
  - Timy General E101012, Timy2 General E130522, Timy3 General E25-03-10, USB section: evaluation
    with Time.NET is one listed use of the Timy's USB port. Verified.
  - ALGE GAZ5 display board manual E120911, section 9: a ranking board of 2 to 10 lines is driven
    by a TdC and a PC running ALGE-TimeNET2. Verified.
  - Time.NET operating manual, E-2010-12-09 (17 pp., PDF created 9 December 2010), read in full.
    Verified:
      - Freeware evaluation software; devices Timy, TdC 8000/8001, S3, S4, Comet; German,
        English, Norwegian, Russian and Italian.
      - Windows 2000 to 7, .NET 2.0 and MDAC 2.8 needed; installer Setup_TimeNET.exe; the Timy
        USB driver installed separately.
      - Each competition is its own database file; two modes, Runs and Multisport. Sets up
        classifications, classes, teams, clubs, random bib draw, competitor entry and Excel
        import of competitors; start times by bib, range or class; online and offline (Runs
        only) timing; start and result lists to screen, PDF or Excel; can drive an ALGE display
        board from the PC (2400 baud default).
      - Devices table: Timy over USB (USB-AB cable, no test mode) or COM at 9600 with 205-02;
        TdC 8000/8001 at 9600 and S3, S4, Comet over 067-02 or 904-02; TdC 4000 at 2400 over
        068-02.
      - Limitations then: no interim times, no speaker module, no points-based sports, no help.
  - Time.NET 2 installation guide, V2.0.4106, dated 2 August 2011 (12 pp.): freeware licence
    terms (free private and professional use, no resale or bundling without ALGE's approval);
    requirements Windows XP SP3 to 10, 1 GHz, 512 MB RAM, .NET Framework 4 and SQL Server Compact
    4.0. Verified for the pages read; the later pages are installer screens.
  - ALGE downloads page (read 2026-12-11), verified: "Time.NET 2", described as evaluation
    software for various sports, version 2.6.10.4, Windows 10 and 11, nine interface languages,
    MS SQL Server prerequisite, Setup_TimeNet2.exe (about 17 MB). Related listings: Time.NET 2
    Infomonitor (a speaker information screen), Time.NET Connector and MT1 Time.NET Connector
    (upload to the alge-results.com server). The original Time.NET installer
    (Setup_TimeNET.exe) returned 404.
  - HistoryTimeNET2.txt (read in full; last modified 27 October 2026), verified: entries run from
    2.0.3725 of 14 March 2010 to 2.6.10.4 of 23 October 2026. Notable: Infomonitor and RTNM board
    control in 2010; Microgate REI2 protocol support in 2.4.3.3 (19 March 2024), with fixes and offline import in 2.5.12.1 (December 2025); ARM64, new ALGE look and the new
    Timy USB driver, with the setup no longer installing the driver, October 2026; live results
    moved to timenet.liveresults.info. Merge lines name a dbnetsoft repository and one entry
    changes a link to the dbnetsoft website, so dbnetsoft is probably the developer. Inferred.

Discrepancy: the Time.NET 2 history begins in March 2010, before the original Time.NET manual's
December 2010 date, so the two generations overlapped rather than one replacing the other.

Dead end: a freedownloadmanager.org listing titled "ALGE Time.NET" (version 2.0.4442, TimeNET.exe)
quotes Excel Writer's manual text; not relied on.

Sources:
  - ALGE-Timing, Time.NET operating manual, E-2010-12-09,
    https://alge-timing.com/downloads/userGuides/TimeNET-BE.pdf, read 2026-12-11. Verified.
  - ALGE-Timing, Time.NET 2 V2.0.4106 Installation, 2 August 2011,
    https://alge-timing.com/downloads/userGuides/Time.NET2Installation-BE.pdf, read 2026-12-11.
    Verified.
  - ALGE-Timing, downloads page, https://alge-timing.com/en/service-and-contact/downloads, read
    2026-12-11. Verified.
  - ALGE-Timing, Time.NET 2 change history,
    https://alge-timing.com/alge/download/software/HistoryTimeNET2.txt, read 2026-12-11. Verified.
  - ALGE-Timing, GAZ5 manual E120911 (held, scoreboards-displays/). Verified.
  - ALGE-Timing, Timy General E101012; Timy2 General E130522; Timy3 General E25-03-10 (held).
    Verified.
-->

This article is a stub. Time.NET is a free [ALGE-Timing](../../vendors/alge-timing.md) Windows
program that takes times from a [Timy](../../equipment/swimming/timers/alge-timy.md), TdC or other
ALGE timer and manages a competition's entries, start lists and result lists, with Time.NET 2
(`Setup_TimeNet2.exe`) as its current generation.

See the [meet management overview](index.md) for the shared background that applies to every
meet-management program.
