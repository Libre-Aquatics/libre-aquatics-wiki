---
title: Swimmingly
seoTitle: Swimmingly swim meet management app
description: >-
  Swimmingly is a swim meet management app from Swimmingly Inc. that uses phones and tablets to start races, collect lane times, score meets, and report results.
tags:
  - Software
  - Meet management
  - Swimming
---

<!--
Research notes. Apple's US lookup records for product IDs 789829201 and 1461138789
give 14 January 2014 for the meet app and 10 May 2019 for SwimminglyFan. Both show
Swimmingly, LLC as seller, including the December 2026 versions 14.0.0 and 3.1.0.
The current terms use Swimmingly Inc. The exact legal transition from HydroXphere
has yet to be verified. The 2019 Help Guide itself uses the Swimmingly brand and
retains references to Meet Central equipment. A reported November 2019 rebrand
announcement at swimminglyapp.com/rebrand/ was unavailable. The 2019 guide is
stronger evidence for when the brand was already in use.
The Clubhouse guides exclude exhibition entries from both import and export. Their broad
explanation about all three interchange formats should not be applied to results:
the HY3 article documents an exhibition status in E1 and relay fields.
The device guide covered version 13 when first read and version 14 when rechecked on
1 January 2027. The article gives the role split without the OS version limits, which change.
-->

Swimmingly is a [Swimmingly Inc.](../../vendors/swimmingly.md) app for running swim
meets with phones and tablets. The starter's device starts the lane clocks together,
and volunteer timers stop them by hand. A scorekeeper's iPad receives the times and
disqualification reports. The [Swimmingly Clubhouse](../team-management/swimmingly-clubhouse.md)
website prepares meets and stores published results.[^roles][^product][^terms]

## History

Charlie Houchin developed the app at HydroXphere under the name Meet Central.
Apple dates its store record to January 2014. WRAL reported on the app in use at
a youth meet in Raleigh in July 2015. The 2019 help guide used the Swimmingly name
and introduced live publishing to [SwimminglyFan](../live-results/swimminglyfan.md),
the spectator app. The publisher's terms use Swimmingly Inc., while Apple's store
record still lists Swimmingly, LLC.[^apple][^wral][^meetcentral][^guide][^terms]

The 2019 setup used a [Swimmingly Router and Access Point](../../equipment/swimming/accessories/swimmingly-router.md)
to carry timing and judging traffic on deck. The scorekeeper downloaded the meet
beforehand. Live publishing could use an iOS timer's cellular connection while
the meet devices operated on the local network. The current setup guide says the
devices can communicate over Bluetooth, Wi-Fi, or cellular without a dedicated
router.[^guide][^network]

## Meet preparation

Teams use the Clubhouse to maintain rosters and prepare meets. The scorekeeper
downloads the meet schedule to an iPad and starts the huddle, Swimmingly's term
for pairing the meet devices. Volunteers scan the iPad's QR code to join. The
scorekeeper can show the code again when someone joins or changes devices during
competition.[^product][^network][^roles]

The Apple app supports the starter, timer, judge, and scorekeeper roles, with an
iPad required for scorekeeping. On Android, [Swimmingly Timer](../timing/swimmingly-timer.md)
provides the lane timing role. A meet can use both platforms at the same time.[^roles][^downloads][^devices]

## Race timing and officiating

The starter selects the event and starts the heat on an Apple device. The app
generates a tone that can be played through a public-address speaker. Swimmingly
offered a [Portable PA and Starter](../../equipment/swimming/external-speaker/swimmingly-portable-pa.md)
for this purpose in 2019. Its current instructions also describe using a separate
horn or whistle with a simultaneous screen tap. Cables can connect the device to an
[Infinity Start System](../../equipment/swimming/starter/infinity-start-system.md)
or a Daktronics starter, but Swimmingly advises against this and calls traditional
start systems unreliable. It makes no hardware of its own.[^guide][^starting][^roles]

Lane timers only tap their screens at the finish. Swimmingly says the huddle
synchronizes the devices and the software accounts for a late-arriving start
message when calculating elapsed time. After stopping the clock, the timer submits
the swimmer's ID with the time. Winchester Wave's volunteer guide describes writing
the numbers on swimmers and submitting the ID of each relay swimmer.[^sync][^roles][^winchester]

Stroke and turn judges can record an infraction against a lane and, for a relay,
identify the swimmer involved. The scorekeeper can review IDs and times flagged
by the app. When two volunteers time a lane, the app flags disagreements in the
swimmer IDs and time differences outside the tolerance configured for the meet.
The scorekeeper can correct a time or enter one manually before publishing the
results. The scoring setup controls which places earn points in individual and
relay events. A scorekeeper can mark a swim as exhibition so it retains a time
without contributing to placement or team points.[^roles][^warnings][^scorekeeper][^guide]

## Results and file exchange

SwimminglyFan shows heats, results, and team scores during competition. The Clubhouse
holds the results after the scorekeeper publishes them. Swimmingly's pricing page
describes a seasonal fee paid with swimmer registration and no separate activation
fee for clubs or leagues.[^product][^fan][^scorekeeper][^pricing]

The Clubhouse imports and exports entries in [SDIF](../file-formats/sdif.md)
(`.sd3`), [CL2](../file-formats/cl2.md), and [HY3](../file-formats/hy3.md). It
also exports results in those formats, although the export option may need to be
enabled by support. Exhibition entries can be neither imported nor exported. Teams using
[Swimtopia](../team-management/swimtopia.md) can send entries to Swimmingly using
Swimtopia's SDIF export.[^entries][^entryexport][^resultexport][^swimtopia]

## Use in sanctioned meets

USA Swimming's April 2023 board packet says its staff worked with Swimmingly on
Safe Sport and compliance with the governing body's semi-automatic timing rules so
the app could be used at sanctioned meets. The report describes the work in
connection with clubs at Life Time facilities seeking to host sanctioned meets
at pools without automatic timing systems.[^usaboard]

## See also

- [Swimtopia Meet](meet-maestro.md): another swim meet management program
- [Meet management software](index.md): the software overview
- [Swimmingly Inc.](../../vendors/swimmingly.md): the publisher

## References

[^terms]: [Swimmingly, Terms of use](https://swimmingly.app/terms-of-use) (August 2025).
[^apple]: [Apple, Swimmingly app metadata](https://itunes.apple.com/lookup?id=789829201&country=us).
[^wral]: [WRAL, Houchin brings swim meet app to Raleigh](https://www.wral.com/sports/archive/14771167/) (July 2015).
[^meetcentral]: [Swimming World, HydroXphere introduces Meet Central](https://www.swimmingworldmagazine.com/news/hydroxphere-introduces-paperless-summer-swim-meets/).
[^guide]: [Swimmingly, 2019 Help Guide](https://www.gomotionapp.com/recnsl/UserFiles/Image/QuickUpload/2019-swimmingly--app-help-guide_070319.pdf).
[^roles]: [Swimmingly, Swim Meet Cheat Sheets](https://www.swimmingly.app/hubfs/Final%20ReDesigned%20Swim%20Meet%20Cheat%20Sheets.pdf).
[^product]: [Swimmingly, Product overview](https://swimmingly.app/product).
[^network]: [Swimmingly, Start a meet](https://support.swimmingly.app/start-a-meet-with-swimmingly).
[^downloads]: [Swimmingly, App downloads](https://support.swimmingly.app/where-can-i-download-the-swimmingly-apps).
[^devices]: [Swimmingly, Device compatibility](https://support.swimmingly.app/device-compatibility).
[^starting]: [Swimmingly, Ways to start a race](https://support.swimmingly.app/best-options-for-how-to-start-your-race).
[^sync]: [Swimmingly, Delayed starts on timer devices](https://support.swimmingly.app/delayed-start).
[^winchester]: [Winchester Wave, Volunteer positions](https://www.winchesterwave.org/volunteer-positions).
[^warnings]: [Swimmingly, Edit a warning](https://support.swimmingly.app/edit-a-warning).
[^scorekeeper]: [Swimmingly, Scorekeeper course](https://support.swimmingly.app/scorekeeper-course).
[^fan]: [Google Play, SwimminglyFan](https://play.google.com/store/apps/details?id=app.swimmingly.myswimmingly).
[^pricing]: [Swimmingly, Pricing](https://swimmingly.app/pricing).
[^entries]: [Swimmingly, Import meet entries](https://support.swimmingly.app/import-meet-entries).
[^entryexport]: [Swimmingly, Export meet entries](https://support.swimmingly.app/export-meet-entries).
[^resultexport]: [Swimmingly, Export meet results](https://support.swimmingly.app/export-meet-results).
[^swimtopia]: [Swimtopia, Meet is run in another system](https://help.swimtopia.com/hc/en-us/articles/200783118-Meet-is-Run-in-Another-System-Meet-Manager-Swimmingly).
[^usaboard]: [USA Swimming, April 2023 board packet](https://www.usaswimming.org/docs/default-source/governance/governance-lsc-website/meeting-minutes/2023-bod-minutes/board-of-directors-meeting-minutes-with-attachments-4-20-23.pdf#page=108), Sport Development.
