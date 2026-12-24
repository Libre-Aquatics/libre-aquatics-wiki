---
title: Meet Mobile
seoTitle: Meet Mobile live swim meet results app
description: >-
  Meet Mobile is The Active Network's app for iPhone and Android that shows heat sheets, psych
  sheets and live results from swim meets run on Hy-Tek Meet Manager.
updated: 2026-12-24
tags:
  - Software
  - Meet management
  - Swimming
---

<!--
Research notes, Meet Mobile. Built out from a stub on 2026-12-24; all pages below read that day.

Verified, by source:
  - Active press release, 21 June 2012 (info.activenetwork.com): launch date, iOS and Android from
    the start, free, no account needed, tied to Meet Manager 4.0. This settles the launch day. The blog post on the
    same launch now shows a 2020 date, which is a site migration date and not the launch.
  - Apple's lookup record (itunes.apple.com/lookup?id=422154977): first release 2 March 2011, version
    5.6.4 of 24 December 2026, iOS 16. The 2011 date is 15 months before the launch. No source explains
    it; a trial version or a reused listing are guesses only.
  - App Store page: version history shows 4.11.3 on 24 December 2025. In-app purchase names include
    Meet Results at $6.49, $12.99 and $19.99 and Heat Sheet at $1.99 and $4.99. What the $12.99 item buys is
    not stated. Google Play: updated 2 December 2026, carries ads, more than a million downloads.
  - Meet Manager 7 and 8 guides: Meet Mobile Publishing, Publish the Meet, Meet Mobile (operation),
    Promote the Meet. The text of the first three is the same in both versions.
  - Hy-Tek support articles: Publishing - Swimming (meet ID and backups), Settings - Swimming (eligible
    countries, $4.49), Upload Results and Scores, Meet Results Not Updating, Cannot Find Results,
    Request Refund, View Heat Sheets Sold, Software Crashing (oldest Meet Manager listed is 4.0Ek).
  - SwimSwam and Swimming World, both 17 December 2014, and the Swimming World interview of 23 December 2014.

Discrepancies, stated in the article:
  - Host countries and default price: guide says US only and $1.99; support says US, Australia and
    Canada and $4.49. The support page is probably newer, but neither is dated.
  - Rankings: guide withholds places until the round is complete; support says rankings update at once.

Not established: the day version 2.0 went live (a reader comment under the Swimming World interview
mentions a slipped 7 January date; comments are not used as a source); who wrote the app; whether any
program other than Meet Manager can publish swimming results to it (none found); when prices rose from
the 2014 figures. The current host share is known only from the undated guide, which matches SwimSwam's 2014 figure.

Not used: user reviews and third-party app directories. Track Meet Mobile, the track and field
counterpart, is outside this wiki's scope.

Held material is slight: a 2014 Swimming World obituary mentions the app in passing
(sources/periodicals/swimming-world/201407.txt:1021), and Swimming Canada's February 2025 clinic slides name it with
SplashMe (sources/reference/splash/swc_clinic.txt). "MEET MOBILE, ALABAMA" in a 1966 issue is the city.
-->

Meet Mobile is an application for iPhone, iPad and Android from
[The Active Network](../../vendors/active-network.md) that shows heat sheets, psych sheets and
results from swimming meets while they are running. Its data comes from
[Hy-Tek Meet Manager](../meet-management/hy-tek-meet-manager.md), which the same company
publishes, and a meet appears only if its host chooses to publish it.[^guide][^notupdating]
The app is free to install, but reading results takes a paid subscription.[^appstore]

## History

Active announced the app on 21 June 2012, the week before the national swim trials in Omaha,
Nebraska. It was free on both platforms, needed no account, and worked with Meet Manager
4.0.[^press] Apple's store record gives an earlier first release, 2 March 2011.[^lookup] The
sources read do not explain the gap.

In December 2014 Active told Meet Manager customers that the next version would charge for
results, at $1.99 a month or $5.99 a year.[^swimswam] Until then the only charge had been for heat
sheets, where a host chose to sell them.[^swimswam] Swimming World reported that the fee would cover
archived results as well as live ones, and called the decision controversial.[^swfirst] SwimSwam
wrote that the app had "limited competition" and that many users would have to pay or go
without.[^swimswam]

Active called the new version Meet Mobile 2.0. It said the subscription would pay for further
development and for the app stores' fees, and that hosts could still post live results
from Meet Manager on their own websites.[^swinterview] The announced changes were a new design, searching by swimmer
name or location, and following a swimmer through a season.[^swimswam]

## Publishing a meet

The host does all the publishing from inside Meet Manager. The phone never connects to the meet
computer or the timing console: Meet Manager sends results over the internet to an Active server,
and the app reads them from there.[^operation]

### Before the meet

The Meet Mobile Publishing window, under Set-up, has the steps in order:[^publish][^settings]

1. On the Settings tab, the host decides whether heat sheets will be included and whether they are
   free or sold, then accepts Active's contract.
2. On the Publish tab, the host picks how team scores are combined, and whether estimated event
   times are shown.
3. General meet information goes up first: events, sessions, records and time standards, plus
   teams and rosters if they have been entered.
4. Psych sheets and heat sheets follow once entries have closed. Both can be sent again after
   changes.

Publishing gives the meet database a Meet Mobile ID. The meet has to be run from that database, or
from a backup taken after publishing, because an earlier backup has no link to the published
meet.[^publishsf] Hy-Tek advises saving a database under a new name before reusing it for another meet, so
that it gets its own ID. It also suggests waiting for entries to close before publishing, since
updated entry files can leave duplicates in the app.[^publishsf]

### During the meet

Uploading turns itself on when the computer's date falls within the meet, and can be used until
seven days after the meet ends.[^operation] Meet Manager then sends:[^operation]

- a heat's results, when the operator moves to another heat or event
- every heat in the round, when a finished round is listed, scored or re-ranked
- team scores, when an event is scored
- new heat sheets, when events are seeded, after asking the operator

An operator who wants to check results first can turn automatic uploading off and send them by
hand: `Ctrl-M` sends a heat and `Ctrl-O` sends team scores. A pool with no
internet connection can upload whole sessions later. The guide also suggests pausing uploads if a long event such as
the 1650, with its many splits, slows the operator down.[^operation]

## What spectators see

Results can be read by event or by swimmer, with splits and places.[^guide] The store listing also gives
psych sheets, estimated start times, team scores, records and time standards, and lets
users mark favorite swimmers and teams.[^appstore]

Hy-Tek's documents differ on when places appear. The Meet Manager guide says times are sorted as they arrive, but
official places wait until every heat in the round is in.[^operation] A support article says
rankings update as the event goes on.[^upload]

An event marked "Not started" has had nothing uploaded, and "Pending results" means the upload is
unfinished.[^notupdating] Uploading is up to the host, and Active does not promise that
every meet will have results.[^notupdating] Other causes it lists for missing results are a lapsed
subscription, a poor connection on the phone, and a host running an outdated Meet
Manager.[^cannotfind]

## Prices and host revenue

Results and heat sheets are charged separately. The subscription covers results at every
published meet, while a heat sheet is bought for one meet at a price its host sets.[^appstore]

| Date | Monthly | Yearly | Source |
|---|---|---|---|
| December 2014 | $1.99 | $5.99 | SwimSwam[^swimswam] |
| Undated | $1.99 | $9.99 | SportsTek[^sportstek] |
| December 2026 | $6.49 | $19.99 | App Store and Google Play[^appstore][^play] |

[SportsTek](../../vendors/sportstek.md) is a British seller of Hy-Tek software, and its page may
quote an older price list.

A host can publish heat sheets free, sell them, or leave them out. The Meet Manager 8 guide sets
the lowest price at $1.99 and the host's share at 40%, the same split SwimSwam reported in
2014.[^guide][^swimswam] Hosts see their sales and income in a report in
[ACTIVEWorks Swim Manager](../meet-management/activeworks-swim-manager.md).[^sold] The guide says a heat
sheet's price no longer applies once the meet is over.[^guide]

Two Hy-Tek documents disagree on hosts outside the United States:

| | Meet Manager 8 guide[^guide] | Support article[^settings] |
|---|---|---|
| Countries that share revenue | United States | United States, Australia, Canada |
| Heat sheet price elsewhere | $1.99 | $4.49 |

Neither is dated. A buyer whose heat sheet was never published can ask for a refund, through Apple on
an iPhone or from Active on Android.[^refund]

## Platforms

In December 2026 the iPhone version was 5.6.4, in English only, and needed iOS 16 or
later.[^lookup] The Google Play version carries advertising and shows more than a million
downloads.[^play] Both listings ask for Meet Manager 4.0 or later at the host's end.[^appstore][^play]

## Compared with SplashMe and Swimcloud

[SplashMe](splashme.md) does the same job for meets run on
[Splash Meet Manager](../meet-management/splash-meet-manager.md). Each app is tied to one meet program, so the host's
software decides which one spectators need. Swimming Canada's 2025 meet manager
clinic named both as reasons some clubs may stop printing heat sheets for spectators, and noted
that officials and coaches on deck still need them.[^swcclinic]

[Swimcloud](swimcloud.md) is mainly a database of finished meets. By September 2024 it could no
longer take live results from Hy-Tek Meet Manager.[^swimcloudlive]

## See also

- [Hy-Tek Meet Manager](../meet-management/hy-tek-meet-manager.md): the program that publishes to the app
- [SplashMe](splashme.md): the comparable app for Splash meets
- [The Active Network](../../vendors/active-network.md): the publisher
- [Live results and rankings overview](index.md)

## References

[^press]: [The Active Network, Launch of Meet Mobile](https://info.activenetwork.com/news-and-events/active-press-releases/2012/active-network-transforms-the-swim-meet-experience-with-the-launch-of-meet-mobile-at-the-fastest-swim-meet-in-america) (21 June 2012).
[^lookup]: [Apple, App Store record for Meet Mobile: Swim](https://itunes.apple.com/lookup?id=422154977) (December 2026).
[^appstore]: [Apple App Store, Meet Mobile: Swim](https://apps.apple.com/us/app/meet-mobile-swim/id422154977) (US store, December 2026).
[^play]: [Google Play, Meet Mobile: Swim](https://play.google.com/store/apps/details?id=com.active.aps.meetmobile) (December 2026).
[^swimswam]: [SwimSwam, Meet Mobile to Begin Charging Subscription Fees](https://swimswam.com/meet-mobile-begin-charging-subscription-fees-meet-results/) (17 December 2014).
[^swfirst]: [Swimming World, Meet Mobile Adds Subscription Fees](https://www.swimmingworldmagazine.com/news/meet-mobile-adds-subscription-fees/) (17 December 2014).
[^swinterview]: [Swimming World, New Paid Features in Meet Mobile](https://www.swimmingworldmagazine.com/news/active-com-explains-new-features-meet-mobile-subscription-model-moves-forward/) (23 December 2014).
[^guide]: [HY-TEK, Meet Manager 8 guide: Meet Mobile Publishing](https://hytek.active.com/user_guides_html/swmm8/meetmobilepublishing.htm).
[^publish]: [HY-TEK, Meet Manager 8 guide: Publish the Meet](https://hytek.active.com/user_guides_html/swmm8/publishthemeet.htm).
[^operation]: [HY-TEK, Meet Manager 8 guide: Meet Mobile](https://hytek.active.com/user_guides_html/swmm8/iphoneapp.htm).
[^publishsf]: [HY-TEK support, Meet Mobile Publishing - Swimming](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Meet-Mobile-Publishing-Swimming).
[^settings]: [HY-TEK support, Meet Mobile Settings - Swimming](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Meet-Mobile-Settings-Swimming).
[^upload]: [HY-TEK support, Upload Results and Scores](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Upload-Results-and-Scores-Meet-Mobile).
[^notupdating]: [HY-TEK support, Meet Results Not Updating](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Meet-Results-Not-Updating).
[^cannotfind]: [HY-TEK support, Cannot Find Meet Mobile Results](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Cannot-Find-Meet-Mobile-Results).
[^refund]: [HY-TEK support, Request Refund for Unpublished Heat Sheets](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Request-Refund-for-Unpublished-Heat-Sheets).
[^sold]: [HY-TEK support, View Heat Sheets Sold via Meet Mobile Report](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/View-Heat-Sheets-Sold-via-Meet-Mobile-Report).
[^sportstek]: [SportsTek, Meet Mobile for Swimming](https://sportstek.co.uk/swimming-products/meet-mobile-for-swimming/) (read December 2026).
[^swcclinic]: [Swimming Canada, Meet Manager clinic](https://www.swimming.ca/wp-content/uploads/2025/02/Meet-Manager-Clinic-20FEB2025-Q.pdf) (February 2025).
[^swimcloudlive]: [Swimcloud, Live Results](https://support.swimcloud.com/hc/en-us/articles/33274641724563-Live-Results) (support article, September 2024).
