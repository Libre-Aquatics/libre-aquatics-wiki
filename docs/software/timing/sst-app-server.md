---
title: SST App Server
seoTitle: SST App Server live results software
description: >-
  SST App Server is Superior Swim Timing's program that relays live race data from the timing
  computer to the SST Scoreboard app, on site or through Cloud Relay.
updated: 2026-12-12
tags:
  - Software
  - Timing
  - Swimming
---

<!--
Research notes, SST App Server. Surfaced 2026-11-03 while writing sst-timing-software.md.

Source: superiorswimtiming.com/sst-appserver/, read 2026-11-03. The page uses both SST App
Server and SST Application Server. It runs on a meet laptop, takes the feed from the timing
computer, and serves connected devices running the SST Scoreboard App. Cloud Relay is a paid
add-on that publishes it to the internet. The SST Scoreboard App Store listing, read 2026-11-03,
calls it the SST AppServer and says it takes results from SST, Colorado and Daktronics consoles.
Inferred, not stated: that it consumes the scoreboard server output documented in Addendum B of
the current manual. Neither manual mentions the App Server by name. No computer requirements,
version or release date were found, and the page does not say if the base program costs anything.

Built out 2026-12-12 from the SEO report of that date (Bing query "sst swim timing app server",
position 3). Read 2026-12-12, verified:
  - superiorswimtiming.com/sst-appserver/: unchanged in substance from 2026-11-03. Images on
    it sit under /wp-content/uploads/2026/11/, which suggests the page went up in November
    2026 (inferred). The Internet Archive holds no capture of the page.
  - SST pricing page: lists consoles, adapters and microphones; no price for the App Server
    itself. Recommended-configuration page not checked for App Server needs.
  - App Store listing id6778537530 (US), "SST Scoreboard: Swim Meet": developer Superior Swim
    Timing; 1.0 on 4 September, 1.2.0 on 26 September (Premium, Spanish, Portuguese, French
    and German), 1.3.0 on 24 October (Cloud Relay meet codes, splits on every lane, team
    scores for Premium). Calls the server "SST AppServer" and says it reads SST Timer,
    Colorado Timing Systems and Daktronics consoles; the app locates the server over venue Wi-Fi
    unaided with no account. Free board with banner ads; Premium renews monthly. The
    listing's language field still shows English only. A vendor line about SST's years of meet
    experience was not used.
  - Held SST Operation Manual, current edition (sources/vendors/superior-swim-timing/software/
    sst-timing-software-user-manual-v2-2026.txt), Addendum B read in full: scoreboard server
    announces itself by UDP (default port 53535, every 5 s, JSON with the TCP port and an IP
    list, IPv4 only), takes TCP clients on 53536, frames TCP messages with SOH/EOT, sends
    messages only when something changes, and uses message types TOD (every second), CFG,
    START, RUNNINGCLOCK, RACE, FALSESTART, TOUCH and others for results and team scores.
    Lane index 0-9 plus a display number. Neither manual names the App Server.
Inference kept as inference in the article: the App Server is a client of this scoreboard
server for SST consoles. How it reads Colorado or Daktronics consoles is not documented.
-->

SST App Server, also called the SST Application Server or SST AppServer, is a program
from [Superior Swim Timing](../../vendors/superior-swim-timing.md) that runs on the meet laptop,
takes the live scoreboard feed from the timing computer, and passes it to spectators' phones and
tablets running the [SST Scoreboard App](../live-results/sst-scoreboard-app.md).[^appserver][^scoreapp]
Spectators at the pool connect through the venue's wireless network; those elsewhere connect
through the paid [SST Cloud Relay](sst-cloud-relay.md) service.[^appserver] It is part of
SST's spectator system introduced in autumn 2026, when the app was released.[^scoreapp]

## Relation to SST's other outputs

The [SST timing software](sst-timing-software.md) already had two ways to put results on
spectators' devices before the App Server appeared.[^manual]

- The mobile scoreboard is a web page that SST serves on port 8000 of the timing computer.
  Spectators open it in a browser, usually from a QR code printed by the program, and need no
  app.
- The scoreboard server is an optional service for developers. It announces itself by UDP
  broadcast (port 53535 by default, every five seconds), accepts TCP connections on port 53536,
  and sends JSON messages for the pool setup, the running clock, start lists, touches, false
  starts, results and team scores, each sent once when something changes.

According to SST, the App Server picks up the timing computer's scoreboard
feed.[^appserver] The manual does not name the App Server, so whether it reads the
scoreboard server's messages is not stated. The message types the app displays match those the
scoreboard server sends.[^manual][^scoreapp]

## Supported consoles

SST's own page speaks only of a timing computer.[^appserver] The app's store listing is wider:
it says the App Server takes results from the SST Timer and from
[Colorado Time Systems](../../vendors/colorado-time-systems.md) and
[Daktronics](../../vendors/daktronics.md) consoles.[^scoreapp] No SST document seen describes
how the App Server reads a Colorado or Daktronics console.

## Connecting spectators

On the venue network, the app finds the App Server by itself once the phone is on the same
wireless network, without an account or any setup.[^scoreapp] Away from the pool, spectators
type a six-character meet code into the app.[^appserver]

### Cloud Relay

Cloud Relay is a yearly subscription that publishes the App Server's feed over the internet. SST
listed it at an introductory price of US$19.99 a year in December 2026 and says the price may
change at renewal.[^appserver] The operator enters an activation code, sent by email after
purchase, into the App Server and starts publishing; Cloud Relay then issues the meet code. One
code runs one meet at a time, and the venue needs an internet connection.[^appserver]

SST states that the timing console never connects to the relay, since only the App Server
publishes, and gives this as the reason race timing is not affected. It also says each meet has
its own encrypted room protected by a publishing key, that spectators who join late see the
current race at once, and that there is no per-connection limit on spectators. Cloud Relay adds
to the local scoreboard rather than replacing it.[^appserver] App support for meet codes arrived
in version 1.3.0 of the app on 24 October 2026.[^scoreapp]

## The spectator app

The SST Scoreboard App shows the running clock, each lane's swimmer and club, and splits as they
are recorded. When a heat finishes it adds places and final times, and it marks false starts and
disqualifications. Held
upright, a phone shows the finish order once a heat ends; turned sideways, or on a tablet, it
shows the lane board.[^scoreapp]

The board is free with banner advertising. A monthly Premium subscription, added in version
1.2.0 on 26 September 2026, removes the ads, lists every heat of the session with full results,
highlights chosen swimmers and sends alerts for their heats, and since 1.3.0 adds team scores.
Version 1.2.0 also added Spanish, Portuguese, French and German.[^scoreapp]

## Availability

SST's pricing page does not list a price for the App Server itself, and no computer
requirements for it have been published.[^pricing][^appserver] Its own page and the app
listings are the only descriptions SST has issued.

## See also

- [SST timing software](sst-timing-software.md): the timing program and its other scoreboard outputs
- [SST Scoreboard App](../live-results/sst-scoreboard-app.md): the spectator app
- [SST Cloud Relay](sst-cloud-relay.md): the internet relay subscription
- [Meet Mobile](../live-results/meet-mobile.md) and [SplashMe](../live-results/splashme.md): results apps fed by meet management programs

## References

[^appserver]: [Superior Swim Timing, SST App Server](https://superiorswimtiming.com/sst-appserver/) (read December 2026).
[^manual]: [Superior Swim Timing, SST Operation Manual](https://superiorswimtiming.com/wp-content/uploads/2026/09/SUPERIOR-SWIM-TIMING-v2.pdf), Addendum B.
[^scoreapp]: [Apple App Store, SST Scoreboard: Swim Meet](https://apps.apple.com/app/id6778537530) (version 1.3.0).
[^pricing]: [Superior Swim Timing, Pricing](https://superiorswimtiming.com/pricing/).
