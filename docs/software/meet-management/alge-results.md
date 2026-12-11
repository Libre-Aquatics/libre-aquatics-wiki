---
title: ALGE-Results
seoTitle: ALGE-Results online timing platform
description: >-
  ALGE-Results is ALGE-Timing's web platform at alge-results.com for registering MT1 timing
  devices, setting up events and heats, and publishing live results online.
tags:
  - Software
  - Meet management
---

<!--
Research notes, ALGE-Results (alge-results.com). Stub created 2026-12-11. Named without a page in
the research comment on software/meet-management/alge-time-net.md ("upload to the
alge-results.com server").

Filed under meet management because the platform holds events, heats, competitor registration
and result lists; it is a hosted service, not an installed program.

What the sources say (read 2026-12-11):
  - ALGE-Results platform manual, Version E25-01-27 (28 pp., PDF created 27 January 2025), read
    in full apart from the country tables. Verified:
      - Timekeepers create events and observe times and bibs as they arrive; participants can
        register and see their results online. Accounts are made on the site or with a Google
        sign-in; only an account registered as a timekeeper can manage devices and events.
      - Devices: an MT1 is added by its serial number and a PIN shown on the unit. Each device
        can belong to one account at a time. Per-device settings are name, time zone,
        synchronization, per-channel delay and pulse-hold time; from MT1 firmware V21.A2 the
        timing channels can be enabled or disabled from a distance.
      - Events are built in five steps (event details and visibility, organizer, heats and
        timing setup among them); test events should be kept non-public.
      - Charging is in Timing Points (TP): each new MT1 brings 2000 TP; making an event costs
        150 TP; a transmitted impulse costs by country (1 TP in Europe, and a flat 1 TP
        worldwide for MT1 Design2 under the April 2024 list); active SIM cards cost 100 TP a
        month. Idle devices have their SIM switched off. Bought TP are not refunded.
      - Local evaluation software that reads the Timy or TdC 800x time-of-day protocol can take
        the times through the Time.NET Connector. A REST API is documented at
        alge-results.com/api-doc for other developers; ALGE offers a C# example on request.
      - Servers are in the EU; updates run on Wednesday evenings from 18:00 CET.
  - ALGE Timing Points product page: TP sold in 5000, 10000 and 20000 packages (Bronze, Silver,
    Gold). Verified.
  - MT1 manual E25-04-10 and MT1 product page: the MT1 is managed through the site, which is
    its fixed server setting. Verified.
  - Time.NET 2 change log: ALGE-Results integration from about 2021 (competitor sync, heat
    replay import, multisport support, local software sync). Verified.

Not established: launch date (the Connector's first version is January 2020, so the platform
is probably about that age; inferred); whether any non-MT1 device can upload; who operates the
servers. None of the sources mentions swimming; ALGE lists the MT1 for skiing, cycling, rowing,
canoeing, rally and similar outdoor sports.

Sources:
  - ALGE-Timing, ALGE-Results platform manual, Version E25-01-27,
    https://alge-timing.com/downloads/userGuides/ALGE-Results-BE.pdf. Verified.
  - ALGE-Timing, Timing Points product page,
    https://alge-timing.com/en/product/2126/timing-points. Verified.
  - ALGE-Timing, MT1 product page, https://alge-timing.com/en/product/2192/mt1. Verified.
  - ALGE-Timing, Time.NET 2 change history,
    https://alge-timing.com/alge/download/software/HistoryTimeNET2.txt. Verified.
-->

This article is a stub. ALGE-Results is the [ALGE-Timing](../../vendors/alge-timing.md) web
platform at alge-results.com on which timekeepers register
[MT1](../../equipment/swimming/timers/alge-mt1.md) devices, set up events and heats, and publish
results live, paying per event and per impulse in prepaid [Timing Points](alge-timing-points.md).

See the [meet management overview](index.md) for the shared background that applies to every
meet-management program.
