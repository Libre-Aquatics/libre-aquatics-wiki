---
title: ALGE Time.NET Connector
seoTitle: ALGE Time.NET Connector for MT1 timing
description: >-
  Time.NET Connector is a free ALGE-Timing Windows program that links the alge-results.com
  server to local timing software, passing on times recorded by MT1 devices.
tags:
  - Software
  - Timing
---

<!--
Research notes, ALGE Time.NET Connector. Stub created 2026-12-11. Named without a page in the
research comment on software/meet-management/alge-time-net.md, which lists "Time.NET Connector"
and "MT1 Time.NET Connector" as two related downloads.

Merge: one page for both names. On ALGE's downloads page the software entry is called
"Time.NET Connector" but its installer is MT1TimeNetConnectorSetup.exe and its change log is
headed "Changes for MT1 TimeNetConnector"; "MT1 Time.NET Connector" is the name ALGE gives the
manual in its user-guide list. Only one program is offered, so the two names are taken as one
product. Split if a second, non-MT1 program ever turns up.

What the sources say (all read 2026-12-11):
  - ALGE downloads page, software entry: a PC program that joins the alge-results.com server to
    an evaluation program; competitor data can be loaded from Excel files and uploaded. Version
    2.4.6.1, English only, Windows 8, 10 and 11. Verified.
  - Time.NET Connector manual, Version E23-11-14 (8 pp., PDF created 14 November 2023), read in
    full. Verified:
      - The user logs in with an alge-results.com account; a "Testsystem" box is for ALGE's own
        development and should stay unticked.
      - Two COM ports can be chosen in the main window: one for trigger output and one for
        display board control. Settings mainly set how long finish and intermediate times stay
        on the board.
      - Events on the account are listed, 15 to a page; opening one shows the triggers from the
        devices assigned to it. A trigger with no bib from either the MT1 or automatic numbering
        appears as a StartNumberTrigger. Heats can be replayed and exported to Excel; a simple
        competitor editor handles import, export and editing.
      - The device list shows each registered MT1 and its system state; marked devices' triggers
        can be sent out the trigger COM port. The manual's example is a start impulse from an MT1
        at the start passed to a Timy3 at the finish, which needs current Timy2/3 firmware and
        cable 205-02 into the Timy's RS232 port.
      - When the Connector and the evaluation program share one PC, a null-modem cable or the
        com0com virtual port driver links them. A TCP server on port 4448 carries the same data
        as the COM port, for programs such as OPTIc3, Time.NET and IDCam.
      - Impulses from devices other than the MT1 are not passed up to alge-results.com.
  - Change_MT1TimeNetConnector.txt (last modified 7 June 2024), read in full. Verified: first
    version 2.0.1.1 of 27 January 2020; software self-update from February 2020; Excel competitor
    import from May 2020; display board ("GAZ") handling from May 2022, renamed Display Board in
    April 2023; TLS 1.2 for websockets March 2023; "STN" feature April 2023; latest 2.4.6.1 of
    7 June 2024 (websocket reconnect and ASCII trigger output fixes).
  - ALGE-Results platform manual E25-01-27, section 6.2, and MT1 manual E25-04-10: both describe
    the Connector as the route from the platform to local evaluation software. Verified.
  - MT1 and Timing Points product pages list the Connector under software. Verified.

Not established: whether the program works with any device other than the MT1 (the manual says
non-MT1 impulses are not uploaded, which implies they can at least be received); who wrote it.
The Time.NET 2 and Excel Writer change logs point to dbnetsoft as their developer, and dbnetsoft
sells an "ALGE-Timing MT1 Exchange" middleware of its own (now dbnetsoft-mt1-exchange.md; it also
outputs the REI2 protocol and takes its data from the ALGE Results platform); whether that is the
same code is unknown.

Sources:
  - ALGE-Timing, downloads page, https://alge-timing.com/en/service-and-contact/downloads.
    Verified.
  - ALGE-Timing, Time.NET Connector manual, Version E23-11-14,
    https://alge-timing.com/downloads/userGuides/Time.NET%20Connector-BE.pdf. Verified.
  - ALGE-Timing, MT1 Time.NET Connector change history,
    https://alge-timing.com/alge/download/software/Change_MT1TimeNetConnector.txt. Verified.
  - ALGE-Timing, ALGE-Results platform manual, Version E25-01-27,
    https://alge-timing.com/downloads/userGuides/ALGE-Results-BE.pdf. Verified.
  - ALGE-Timing, MT1 product page, https://alge-timing.com/en/product/2192/mt1. Verified.
-->

This article is a stub. Time.NET Connector (`MT1TimeNetConnectorSetup.exe`) is a free
[ALGE-Timing](../../vendors/alge-timing.md) Windows program that fetches the times recorded by
[MT1](../../equipment/swimming/timers/alge-mt1.md) devices from the
[ALGE-Results](../meet-management/alge-results.md) server and passes them to a local timer, display
board or evaluation program such as [Time.NET 2](../meet-management/alge-time-net.md), over a COM
port (with [com0com](com0com.md) when both run on one PC) or TCP.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
