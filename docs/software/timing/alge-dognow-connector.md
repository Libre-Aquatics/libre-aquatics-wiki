---
title: DogNow Connector
seoTitle: ALGE DogNow Connector upload software
description: >-
  DogNow Connector is a German-language ALGE-Timing Windows program that uploads times from a
  timing device to DogNow, an Austrian dog agility results website.
tags:
  - Software
  - Timing
---

<!--
Research notes, ALGE DogNow Connector. Stub created 2026-12-11. Not previously named in docs/;
found on the ALGE downloads page while researching wave-7 stubs.

Scope note: dog agility only; no aquatics use. Kept because every named item gets a page.

What the sources say (read 2026-12-11; verified unless marked):
  - ALGE downloads page, software section, "DogNow Connector": a tool that uploads times from a
    timing device to the DogNow website; German only; Windows 10 and 11; version 2.4.11.1;
    installer Setup_DogNowTimingConnector.exe (about 18 MB, last modified 4 November 2024);
    change log HistoryDogNowTimingConnector.txt.
  - Change log (last modified 4 November 2024), two entries: 2.1.11.1 of 19 November 2021,
    initial version; 2.4.11.1 of 2 November 2024, fixing the parsing of Timy times in total
    seconds above 60 s and moving to .NET 8. The fix shows it reads a Timy's output. Its
    version scheme (year and month in the middle fields) and log layout resemble those of Excel
    Writer and Time.NET 2, which vendors/dbnetsoft.md attributes to dbnetsoft; dbnetsoft
    authorship of this tool is a guess, not stated anywhere.
  - dognow.at (read 2026-12-11): an online platform for dog owners who compete in agility and
    similar events, with online entry, results evaluation and entry, and a live monitor; operated
    by KS IT-Services KG; lists Austrian dog-sport bodies (ORV, VBSO). It does not mention ALGE.
  - ALGE schematics for dog agility on the same downloads page pair a Timy3 with PR1aW photocells
    and a D-EQ250 display. Verified; the Connector is not shown in them.

Not established: which timing devices besides the Timy it reads, how it authenticates to
DogNow, whether DogNow or ALGE commissioned it.

Sources:
  - ALGE-Timing, downloads page, https://alge-timing.com/en/service-and-contact/downloads.
    Verified.
  - ALGE-Timing, DogNow Connector change history,
    https://alge-timing.com/alge/download/software/HistoryDogNowTimingConnector.txt. Verified.
  - DogNow, home page, https://www.dognow.at/. Verified.
-->

This article is a stub. DogNow Connector is a German-language
[ALGE-Timing](../../vendors/alge-timing.md) Windows program, first released in November 2021,
that takes times from a [Timy](../../equipment/swimming/timers/alge-timy.md) or similar timing
device and uploads them to DogNow, an Austrian results platform for dog agility.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
