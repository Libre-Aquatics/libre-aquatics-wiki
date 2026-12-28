---
title: Time Drops MM-Link
description: >-
  Time Drops MM-Link is a Windows program that passes meet programs and race results between a
  meet-management program and the Time Drops timing system.
tags:
  - Software
  - Timing
  - Meet management
---

<!--
Research notes, Time Drops MM-Link. Stub created 2026-12-25 from vendors/time-drops.md.

Free in the Microsoft Store, product ID 9MV7DPML9LC2; the listing's page data gives a release date of
25 November 2021, a last update of 15 August 2026 and a size of about 25 MB. Swimtopia Meet added Time
Drops in April 2021, before that release, so an earlier way of supplying the program probably
existed. The manual asks for Windows 10. Watches one shared folder and
finds the tablet on the local network; only one laptop may run it.
Files, by meet program:
  - Hy-Tek Meet Manager: reads MeetProg.htm and Session.htm, both flat HTML reports, instead of the
    generic.sch schedule. Results return through Generic Network File Sharing.
  - Meet Maestro (now Swimtopia Meet): reads meet_details.json (SwimTopia help, May 2022).
  - Splash Meet Manager: pulls the program with a Refresh button after Splash's own Time Drops
    interface is activated.
  - Swimcloud: a shared folder; its scoreboard connects to an address that MM-Link shows under
    Instant Scoreboard.
GPSA's wiki gives race_001.txt as an example of a result file. The layout of that file was not found.
The same wiki calls the exchanged files SDIF, which no other source confirms. Whether results for Meet
Manager are .gen files is not stated.
The help article asks for the program to be allowed through the Windows firewall on private and public
networks. Article 4409016474907: a red MM icon on the tablet means it has lost MM-Link, often because
it is on another network.

Still to check: the result file layout; EasyWk and CPS-Schwimm setup; how Swimcloud on macOS connects.

Sources: user_manual.pdf (pp. 15, 19-28); quickstart.pdf; troubleshooting.html; SwimTopia help article
4408980022299 and 4409016474907, and Swimcloud support article 32801004503443; GPSA wiki;
apps.microsoft.com/detail/9mv7dpml9lc2.
-->

This article is a stub. MM-Link is a free Windows program from
[Time Drops](../../vendors/time-drops.md) that carries the meet program and the race results between a
shared folder and the [console app](time-drops-console.md).

See the [timing software overview](index.md) for the other programs this wiki covers.
