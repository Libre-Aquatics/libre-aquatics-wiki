---
title: SplashMe
seoTitle: SplashMe live swimming results app
description: >-
  SplashMe is a phone app for iOS and Android that shows start lists and live results from
  swimming meets published by Splash Meet Manager via swimrankings.net.
updated: 2026-12-12
tags:
  - Software
  - Meet management
  - Swimming
---

<!--
Research notes, SplashMe.

Surfaced while building out Splash Meet Manager, whose live-results output it displays.

What is established:
  - The Swim Wiki's SplashMe page (wiki.swimrankings.net/index.php/Meet_Manager:SplashMe)
    describes it as a mobile application for live meet results, with data published from
    Splash Meet Manager. Listed for iPhone (App Store id 584805809) and Android (Play Store
    package com.splashme). For a meet to show, the organiser registers it in the
    swimrankings.net calendar (which issues a global meet id such as "E6-896" and a meet
    password), synchronises clubs and athletes so each gets a Swimrankings id, and turns on
    live results. Only athletes with a Swimrankings id can be marked as favourites. After a
    meet ends it stays visible only if complete results were uploaded. The page links
    federation-specific notes for Quebec (in French) and the KNZB.
  - The App Store listing (read September 2026) gives the developer as Manuel Roth, free
    with in-app purchases named SplashMe Light and SplashMe Pro, eight languages, iOS 15 or
    later. Version history shown ran from 3.1.26 (March 2025) to 3.6.0 (September 2025).
    The listing credits the data to Splash Meet Manager and swimrankings.net.
  - Swiss Aquatics' competition page says publishing to SplashMe needs Meet Manager, that
    meets appear from ten days before they start, and sets rules for how long complete and
    incomplete meets stay listed. It describes the app as bought from the app stores.
  - The Splash Software site (splash-software.ch, 2026) ranks it among the most-used
    results apps in the sport. That is the vendor's claim.
  - Meet Manager release notes add SplashMe features through 2021-2026: personal and season
    bests from swimrankings (December 2022), records and time standards (December 2025), a
    live-stream link (March 2025).
  - Swimming Canada's February 2025 meet manager clinic names Meet Mobile and SplashMe
    together as apps that let spectators see heat sheets.

Inferred, not verified: the app id's number suggests an App Store debut around late 2012;
no page states a launch date. The relationship between Manuel Roth and Splash Software is
not stated anywhere read.

Launch date, owner and Android listing resolved in the 2026-12-12 notes below; feeds other than
Meet Manager: none found.

Sources: wiki.swimrankings.net/index.php/Meet_Manager:SplashMe;
apps.apple.com/us/app/-/id584805809; swiss-aquatics.ch/leistungssport/swimming/wettkampfbetrieb/;
splash-software.ch/en/; Swimming Canada Meet Manager clinic, February 2025.

Built out 2026-12-12 from the SEO report of that date (Bing query "team manager splashme").
Read 2026-12-12, verified:
  - Held copy of the Swim Wiki SplashMe page (sources/reference/splash/swimwiki-Meet_Manager_SplashMe.txt):
    listing windows are 20 days before the start; meets with only entries until the first
    day; incomplete meets until the last day; complete meets for 14 days afterwards. A meet
    shows nothing until live results have been uploaded once, even with no entries. Custom
    logo is a 500 x 300 PNG; club logos can be sent to Splash. Shift on activation forces a
    full upload. SplashMe upload runs beside, and independently of, the older PDF/FTP live
    results.
  - Held Swiss Aquatics page (swissaq.txt): its windows differ, 10 days before the start and
    10 days after a complete meet; club logos go to Swiss Aquatics; says Splash Software
    GmbH of Bern makes Splash and swimrankings. Discrepancy flagged in the article.
  - Held Meet Manager release notes (swimwiki-Meet_Manager_Release_Notes.txt), version and
    date of each SplashMe item: 11.38068 (2 July 2015) live-update fixes, the earliest
    SplashMe entry in the notes; 11.40736 (2 January 2016) https for all swimrankings
    requests; 11.75236 (1 December 2022) personal and season bests; 11.81129 (24 December
    2024) SFTP for custom-server live upload; 11.81803 (26 March 2025) live-stream URL and
    an entries request on the Live Info Server; 11.83565 (19 December 2025) records and
    time standards, shown from a new information button on each event.
  - Team Manager release notes (held) carry no SplashMe entry; no source ties Splash Team
    Manager to the app. The search query may be a reader confusing the two programs.
  - App Store listing, US store (apps.apple.com/us/app/-/id584805809): titled "Swim Results -
    SplashMe"; seller Manuel Roth; free with in-app purchases SplashMe Pro (US$12.99) and
    SplashMe Light (US$1.99); free tier plus optional subscription for favourites and
    alerts, historical results and records, world rankings and best times; iOS 15 or later;
    English, Dutch, French, German, Portuguese, Russian, Slovak, Spanish; version 3.7.1;
    recent notes add SplashID (a login shared by the app and swimrankings.net) and marking
    of provisional, revised and official results. Reviews not used.
  - Google Play listing (com.splashme): developer shown as Malupp GmbH.
  - splashme.app terms and privacy pages: operator Malupp GmbH, Eystrasse 52, 3427
    Utzenstorf, Switzerland; swimrankings.net named as the data provider; Pro can also
    be bought for a year at a time on the app's website, with Link (a Stripe company) selling it;
    Pro works only in the phone apps, no web version; family sharing. Contact address is a
    swimrankings.net mailbox. Home page claims results from 35 countries (vendor claim).
    Site offers nine languages including Polish, one more than the App Store list.
  - onlineinfo.ch extract: Malupp GmbH, UID CHE-181.185.441, Utzenstorf BE, CHF 20,000
    capital, active. Purpose and officers not in the extract.
  - App-tracking sites (appgoblin.info) give a first App Store release of 8 January 2013;
    consistent with the app id. Not a primary source; stated as such.
Not established: how Malupp GmbH and Manuel Roth relate to Splash Software GmbH.
-->

SplashMe is a mobile application for iPhone and Android that shows start lists, live results
and records from swimming meets run on
[Splash Meet Manager](../meet-management/splash-meet-manager.md). Its data comes from
[swimrankings.net](swimrankings.md), and meets reach it only when the organiser publishes
them from Meet Manager.[^wiki][^terms] The App Store gives the seller as Manuel Roth, and the
Google Play listing and the app's terms name Malupp GmbH of Utzenstorf, Switzerland, as the
operator.[^appstore][^terms][^play]

## History

App-tracking sites date the first App Store release to January 2013.[^goblin] The earliest
SplashMe entry in the Meet Manager release notes is from July 2015, and later Meet Manager
versions added data for the app: personal and season best times taken from swimrankings.net
in December 2022, a live-stream link in March 2025, and records and time standards in
December 2025.[^relnotes] Recent app versions add a single SplashID account shared with
swimrankings.net and mark each result as provisional, revised or official.[^appstore]

## Publishing a meet

A meet appears in SplashMe after three steps in Meet Manager:[^wiki]

1. The meet is registered in the swimrankings.net calendar, which needs at least a name,
   city, nation and one session a day. Registration returns a global meet ID (in the form
   `E6-896`), and the organiser sets a meet password of four or more characters. The meet
   does not have to be published in the public calendar to reach the app.
2. Clubs and athletes are synchronised with swimrankings.net, so each athlete receives a
   swimrankings ID (SWRID). The app's favourites feature works only for athletes who have
   an SWRID. A name spelled differently, a wrong birth year or gender, or the wrong nationality
   stops the match.
3. Live results are switched on, with the SplashMe option selected. This upload runs
   separately from Meet Manager's older live results, which send PDF pages to an FTP
   server; either can run alone or both together.

Meet Manager can clear a meet's online data, upload a 500 by 300 pixel PNG logo, and force
a complete re-upload when the online copy looks damaged.[^wiki] Nothing appears in the app
until live results have been uploaded once, even before any entries exist.

### How long a meet is listed

The Swim Wiki and Swiss Aquatics give different listing windows:[^wiki][^swissaq]

| Meet state | Swim Wiki | Swiss Aquatics |
|---|---|---|
| First shown | 20 days before the start | 10 days before the start |
| Entries only | Until the first day | Until the first day |
| Results incomplete | Until the last day | Until the last day |
| Results complete | 14 days after the meet | 10 days after the meet |

The Swim Wiki also says a meet stays visible after its end date only if complete results
were uploaded.[^wiki]

## Editions and platforms

The app is free to install. The App Store listing describes a free set of basic features,
with favourites and alerts, past meet results, swimmer records, world rankings and best
times held behind optional purchases named SplashMe Light and SplashMe Pro (US$1.99 and
US$12.99 in the United States store).[^appstore] The app's website also sells a year of
SplashMe Pro, signed in with a SplashID, but it works only inside the
phone apps; there is no web version.[^terms] Swiss Aquatics describes the app as something
bought from the app stores.[^swissaq]

The iPhone version needs iOS 15 or later and is offered in English, Dutch, French, German,
Portuguese, Russian, Slovak and Spanish; the app's website adds Polish.[^appstore][^site]
The website says it carries results from 35 countries, which is the operator's figure.[^site]

## Use by federations

Swiss Aquatics requires Meet Manager for publishing to SplashMe and collects club logos for
it.[^swissaq] The Swim Wiki links separate instructions for the Royal Dutch Swimming
Federation (KNZB) and, in French, for Quebec.[^wiki] A 2025 Swimming Canada meet manager
clinic named SplashMe beside [Meet Mobile](meet-mobile.md), the app tied to
[Hy-Tek Meet Manager](../meet-management/hy-tek-meet-manager.md), as a reason some clubs
might stop printing heat sheets.[^swcclinic]

Data reaches the app only from Splash Meet Manager. No Splash document links
[Splash Team Manager](../team-management/splash-team-manager.md), the club program, to
SplashMe.[^wiki][^tmrel]

## See also

- [Splash Meet Manager](../meet-management/splash-meet-manager.md): the program that publishes to the app
- [Swimrankings](swimrankings.md): the results database the app reads
- [Meet Mobile](meet-mobile.md): the comparable app for Hy-Tek meets
- [Live results and rankings overview](index.md)

## References

[^wiki]: [Swim Wiki, Meet Manager: SplashMe](https://wiki.swimrankings.net/index.php/Meet_Manager:SplashMe).
[^relnotes]: [Swim Wiki, Meet Manager: Release Notes](https://wiki.swimrankings.net/index.php/Meet_Manager:Release_Notes).
[^tmrel]: [Swim Wiki, Team Manager: Release Notes](https://wiki.swimrankings.net/index.php/Team_Manager:Release_Notes).
[^appstore]: [Apple App Store, Swim Results - SplashMe](https://apps.apple.com/us/app/-/id584805809) (US store, December 2026).
[^play]: [Google Play, SplashMe](https://play.google.com/store/apps/details?id=com.splashme).
[^terms]: [SplashMe, Terms and conditions](https://splashme.app/terms).
[^site]: [SplashMe, Home page](https://splashme.app/).
[^goblin]: [AppGoblin, SplashMe app listing](https://appgoblin.info/apps/584805809) (first release date).
[^swissaq]: [Swiss Aquatics, Wettkampfbetrieb](https://www.swiss-aquatics.ch/leistungssport/swimming/wettkampfbetrieb/) (competition operations; in German).
[^swcclinic]: [Swimming Canada, Meet Manager clinic](https://www.swimming.ca/wp-content/uploads/2025/02/Meet-Manager-Clinic-20FEB2025-Q.pdf) (February 2025).
