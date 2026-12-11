---
title: dbnetsoft ALGE-Timing MT1 Exchange
description: >-
  MT1 Exchange is a dbnetsoft program that takes ALGE MT1 times from the ALGE-Results platform
  and passes them to local timing software in ALGE, TAG Heuer or REI2 format.
tags:
  - Software
  - Timing
infoboxTitle: ALGE-Timing MT1 Exchange
infobox:
  - label: Developer
    value: '[dbnetsoft](vendors/dbnetsoft.md)'
  - label: Platform
    value: Windows (inferred from the installer)
  - label: Released
    value: 'January 2021 (version 1.0.1)'
  - label: Latest version
    value: '26.11.1 (17 November 2026)'
  - label: Output
    value: 'ALGE, TAG Heuer or Microgate REI2 protocol over RS-232 or TCP'
  - label: Website
    value: dbnetsoft.com
    href: 'https://www.dbnetsoft.com/software/alge-mt1-exchange/'
---

<!--
Research notes, dbnetsoft ALGE-Timing MT1 Exchange. Stub created 2026-12-11. Named without a page
in the research comments on vendors/dbnetsoft.md and software/timing/alge-time-net-connector.md
(which asked whether the two share code).

Not merged with alge-time-net-connector.md: the Connector is ALGE's free program with its own
version line (2.0.1.1 of January 2020 to 2.4.6.1 of June 2024); MT1 Exchange is sold by dbnetsoft,
starts at 1.0.1 in January 2021 and is licensed per ALGE-Results account. They do the same job.
Whether they share code is still unknown.

No swimming source; the page names no sport.

What the sources say (dbnetsoft MT1 Exchange page and change log, read 2026-12-11). Verified:
  - Middleware for ALGE MT1 devices: impulses and keyed-in bibs travel from the MT1 by mobile data
    to the ALGE Results platform (alge-results.com) and from there over the internet to MT1
    Exchange on the timing PC, so existing software can use them without the event being set up
    on ALGE Results.
  - Each MT1 input can be mapped to an output channel; live status per device (last contact,
    battery, signal).
  - Output in ALGE or TAG Heuer protocol over RS-232 or a TCP socket; Microgate REI2 protocol added
    in 1.0.17. Named receiving programs: Time.NET 2, SplitSecond, VOLA.
  - Licence: one year, 150 euros, tied to one ALGE Results account.
  - History: 1.0.1 on 19 January 2021 (first); 1.0.9 on 18 October 2021 (.NET 6, TAG Heuer output);
    1.0.11 on 10 November 2021 (Timy USB and serial support, triggers to a local Timy); 1.0.19 on
    19 February 2024; 26.10.1 on 17 October 2026 (Timy USB on ARM64, new Timy USB driver, new UI);
    26.11.1 on 17 November 2026.

Discrepancy: the change log lists 1.0.17 twice, dated 18 April 2023 and 6 January 2024. Not
resolved.

Not established: operating system stated in words (the installer is a Windows .exe); which version
added the REI2 output in date terms (follows from the 1.0.17 ambiguity).

Sources:
  - dbnetsoft, ALGE-Timing MT1 Exchange, https://www.dbnetsoft.com/software/alge-mt1-exchange/.
    Verified.
  - ALGE-Timing, MT1 Time.NET Connector change history,
    https://alge-timing.com/alge/download/software/Change_MT1TimeNetConnector.txt (cited on
    alge-time-net-connector.md). Verified there.
-->

This article is a stub. ALGE-Timing MT1 Exchange is a paid [dbnetsoft](../../vendors/dbnetsoft.md)
program, first released in 2021, that collects times from ALGE's [MT1](../../equipment/swimming/timers/alge-mt1.md)
devices through the [ALGE-Results](../meet-management/alge-results.md) platform and feeds them to
local software such as [Time.NET 2](../meet-management/alge-time-net.md) in ALGE, TAG Heuer or
Microgate REI2 format, the same job ALGE's free [Time.NET Connector](alge-time-net-connector.md) does.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
