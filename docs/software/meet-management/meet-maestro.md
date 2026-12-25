---
title: Swimtopia Meet
seoTitle: Swimtopia Meet (formerly Meet Maestro)
description: >-
  Swimtopia Meet, formerly Meet Maestro, is a browser-based meet-management software for
  swimming, with direct integration to several timing systems.
tags:
  - Software
  - Meet management
  - Swimming
---

<!-- Research notes (do not publish):
  Written from the Dolphin research pass. The program itself has not been researched;
  what follows is the timing-system side plus enough company background to place it.

  Vendor: SwimTopia, which launched in 2011 as club-management software. Meet Maestro
  is a later, separate product. Pilot testing across eight leagues in summer 2018 and
  more than 550 meets run that year are SwimTopia's own figures, as is a later claim of
  more than 30,000 meets; all are vendor numbers and must be attributed. In September
  2026 SwimTopia announced it would sell the meet-management software standalone rather
  than only alongside its club product. Sources: swimtopia.com product and announcement
  pages, a PRWeb release, SwimSwam sponsored items. Note that the SwimSwam pieces are
  presented as "SwimTopia Presents", i.e. paid placements, not independent reporting.
  No independent journalism found.

  Dolphin interface:
    - CTS names Meet Maestro alongside Hy-Tek Meet Manager and Splash in F912 Rev
      202412 and directs users to SwimTopia's own help files.
    - SwimTopia's help centre carries a CTS Dolphin integration overview, a setup
      article and a running-the-meet/troubleshooting article.
    - SwimTopia describes an enhanced integration in which Meet Maestro publishes full
      event detail into the Dolphin software, which improves what the Dolphin screen
      and any attached scoreboard show, and adds a configurable data directory in
      Dolphin so the folder can be shared over a network rather than being fixed at
      C:\CTSDolphin. The event-detail direction of travel matches the setEventInfo and
      related commands in the Dolphin TCP/IP API documented in F912, so the live
      socket rather than the result files is the likely mechanism, but SwimTopia does
      not say so and this should not be stated as fact.
    - Also referenced: DolphinEventList.csv, an event-list file newer Dolphin versions
      accept, which corresponds to the CSV load described on the Dolphin Events screen
      in F912.

  Sources: CTS F912 Rev 202412; help.swimtopia.com articles on CTS Dolphin integration
  setup, overview, and running a meet; swimtopia.com/enhanced-dolphin-integration;
  swimtopia.com/tour/timing-system-integrations; wiki.swimrankings.net on
  DolphinEventList.csv. Verified: that CTS names the program and that SwimTopia
  documents the integration. Inferred and flagged: the API-versus-file mechanism.

  Checked 2026-12-24. An earlier version of these notes dated the pilot to 2023; the
  announcement is of 23 July 2018 and covers that summer: 8 leagues, over 550 meets, 9 of
  them championships
  (web.archive.org/web/20190818130949/https://www.swimtopia.com/meet-maestro-swim-meet-management/).
  A later company page also says 2018 and claims over 9,000 meets (archived 8 June 2023,
  /replace-touchpad-swim-meet-manager/). Renamed Swimtopia Meet in September 2026; the version
  history (help article 360028033092) goes back to May 2019. The September 2026 standalone sale
  noted above was not confirmed on this pass.
  Requirements (360008623811): browser-based, Chrome 117 or later; timing systems need the
  Windows desktop application on 64-bit Windows 10 or later. A connection is needed to open a
  meet; times, DQs and reports then work offline but are not shared between computers.
  Timing: CTS Dolphin; CTS System 6 and Gen7, out of beta 22 June 2026 (360002898732); System 5
  expected to work but no longer developed for (360056845272); Time Drops; Wylas; Daktronics
  OmniSport 2000 in beta (39755617431963).
  Scoring: divisional scoring December 2024, A/B finals June 2025; diving takes final scores only.
  Included in the Lite and Premium plans. The Maverick Summer Swim League's 2026 handbook makes
  it, with the Dolphin, the official time (rule 4).

  Still to research before building this out: which other timing systems it integrates
  with and how; whether it is browser-based throughout and what happens offline;
  pricing and licensing; the relationship between Meet Maestro and the wider SwimTopia
  club product; file formats it imports and exports.
-->

This article is a stub. Swimtopia Meet is meet-management software for swimming from
[Swimtopia](../team-management/swimtopia.md), introduced in 2018 as Meet Maestro, renamed in
September 2026, and used to build, seed, run and score a meet. It is one of
the three programs Colorado Time Systems names as able to take results from a
[Dolphin Wireless Stopwatch Timing System](../../equipment/swimming/semi-automatic/dolphin.md),
and Swimtopia documents an integration that also sends event and heat detail back into
the Dolphin software.

See the [software overview](../index.md) for what this section covers.
