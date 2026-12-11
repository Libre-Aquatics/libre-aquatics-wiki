---
title: Gen7 Diving
seoTitle: Gen7 Diving scoring software
description: >-
  Gen7 Diving is the Colorado Time Systems Windows scoring program that runs the Gen7 wired
  judging terminals and links diving meets to scoreboards and meet management.
tags:
  - Software
  - Diving
  - Scoring
---

<!--
Research notes, CTS Gen7 Diving (the software). Stub created 2026-12-11.

Existence check, 2026-12-11: no page under docs/ carried the program as its subject. The
hardware it drives has a full article, equipment/diving/gen7-wired-judging.md, which has a
"Gen7 Diving software" subsection (meets, events, divers, DD tables, dive order, overtake
figures, meet-management link, exports) and a research comment that already records the
release notes up to v1.5.9. The sibling program has a stub, gen7-artistic-swimming.md. This page
exists so the program can be linked as a thing in its own right, as Gen7 Swimming is on the
timing side; the hardware detail stays on the wired-judging article. JT-01 and IH-01 are not
stubbed separately: they are parts of the wired judging system and are covered on that page.

What the held documents establish:
  - F1022 Rev 202510 (Diving Installation and User Guide), read in full. The judging system is
    run from software organised around an event; the guide names Gen7 Diving and Gen7 Artistic
    Swimming as the sport programs and says on-screen help covers each sport. It documents
    only Gen7 Diving: a main screen of meets (with an archive toggle), a settings screen with
    five tabs (General, Scoreboard, Name Display, Judges Hardware, Printing), meet, event and
    diver editing, dive order options, exports (DisplayLink Plus names as XML, names as CSV,
    and a myIHSAA CSV for Indiana high schools), cut/scratch/DQ handling, the Run Event screen
    (judging-terminal control, overtake points, average time per dive over the last ten),
    keyboard or click entry of awards, a serial meet-management link (a pair of USB-to-9-pin
    adapters joined through a null modem and gender changer, or a CTS USB Connect with two USB cables, chosen as
    "Serial Extender" in the settings), and up to four simultaneous events, one computer and
    one IH-01 per event, with event ID 1 acting as bus coordinator. The Judges Hardware tab is
    only enabled when the software sees an IH-01. The degree of difficulty comes from the World
    Aquatics formula or, optionally per event, the NFHS table.
  - Gen7 Diving datasheet, REV 08/23 (held as software/cts-gen7-diving-lightning). Lists
    DiveMeets, ieDive and OmadaTrak as compatible meet-management programs; individual and
    synchronized scoring; works with the terminals or with flash cards typed in by hand;
    touch-screen layout; rule sets for NCAA, USA Diving, high school and World Aquatics (mixed
    synchro included). The software ships in every JSYS-3 to JSYS-15 package. Page 3 footer reads
    REV 04/41, evidently a typo.
  - DisplayLink Plus help (held, software/displaylink-plus-help/21 and 22): from Gen7 Diving
    v1.2.0 the scoreboard feed carries leaderboard data that DL+ can read.

Web, read 2026-12-11:
  - CTS software page, https://www.coloradotime.com/sware.htm (the bare coloradotime.com host
    returned 404 to the fetch; the www host served it). Gen7 Diving releases listed with dates:
    v1.5.0 (23 October 2025, a major release: combined events without meet-management software,
    high school features including dive-sheet rule checks, configurable semifinal and final
    cuts and NFHS-style dive sheets, keyboard award entry, myIHSAA import and export, sending
    the start list to the leaderboard); v1.5.1 (24 October 2025, firmware version labels
    corrected); v1.5.2 (2 December 2025, front and back lineup on Add Diver, myIHSAA sub-event
    export, default cast-outs of two high and two low for seven judges, a version query over the
    meet-management protocol); v1.5.3 (8 December 2025); v1.5.4 (9 December 2025); v1.5.5
    (11 December 2025, a log-collection feature for support); v1.5.8 (6 April 2026, Omega UNT4
    output for Daktronics numeric boards and scoreboard output through CTS USB-485 cables,
    R-015-693); v1.5.9 (10 April 2026, report fix; download InstallGen7Diving_v1.5.9.zip).
    v1.5.6 and v1.5.7 are not listed. Firmware listed alongside: IH-01 v2.1.4 and v2.1.5, JT-01
    v2.1.5; moving from a release older than v1.2.2 forces a firmware update of every terminal
    and hub.
  - CTS product page https://coloradotime.com/products/gen7-diving-equipment (read October 2026
    for gen7-wired-judging.md): same release notes and package table.
  - SwimSwam reprints of CTS releases (10 June 2015 preview, 25 May 2016 release), recorded on
    gen7-wired-judging.md and wireless-judging.md; the software and hardware launched together.

Discrepancies and gaps:
  - The F1022 overview names the software "Gen7 Diving and Artistic Swimming", which reads as one
    program, while the JT-01 section names two programs. See gen7-artistic-swimming.md.
  - F1022 calls it both GEN7 Diving and Gen7 Diving; the downloads page uses Gen7 Diving.
  - The release number of first issue (2016), the versions between v1.2.0 and v1.5.0, a part
    number, price, licence terms and Windows requirements were not found.
  - The troubleshooting table says events of more than eight divers will not run without an
    IH-01 connected; the reason is not given.

Sources:
  - Colorado Time Systems, Diving Installation and User Guide, F1022 Rev 202510. Verified.
  - Colorado Time Systems, Gen7 Diving datasheet, REV 08/23. Verified.
  - Colorado Time Systems, DisplayLink Plus help, release notes and diving template pages.
    Verified (v1.2.0 leaderboard data).
  - Colorado Time Systems, software downloads page, https://www.coloradotime.com/sware.htm, read
    2026-12-11. Release list and firmware notes. Verified.
  - Colorado Time Systems, Gen7 Diving Equipment product page, read October 2026. Verified at the
    time (recorded on gen7-wired-judging.md).
-->

This article is a stub. Gen7 Diving is the
[Colorado Time Systems](../../vendors/colorado-time-systems.md) Windows program that collects
judges' awards from [Gen7 wired judging](../../equipment/diving/gen7-wired-judging.md) terminals,
scores diving events and sends results to scoreboards and meet-management software, with
v1.5.9 (April 2026) the latest release CTS lists.

See the [software overview](../index.md) for what this section covers.
