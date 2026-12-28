---
title: Swimtopia Meet
seoTitle: Swimtopia Meet (formerly Meet Maestro)
description: >-
  Swimtopia Meet, called Meet Maestro until 2026, is a browser-based program for seeding,
  running and scoring swim meets, with links to timing systems.
updated: 2026-12-25
tags:
  - Software
  - Meet management
  - Swimming
---

<!--
Research notes, Swimtopia Meet (formerly Meet Maestro). Stub written during the Dolphin research
pass; built out 2026-12-25.

Access. help.swimtopia.com was read directly through its public article feed on 2026-12-25.
www.swimtopia.com refuses automated requests, so its pages were read as Internet Archive copies,
the newest from July and August 2026, before the rebrand. The program itself was not run.

Versions. The version history (360028033092) starts at 2.5.11, 8 May 2019; nothing on 1.x was
found. Dates used: 2.17.0 virtual meets, 30 April 2020; 4.0.6 live syncing between computers, 20
November 2020; 5.4.0 splits and private beta of CTS System 5/6 and Gen7, 8 February 2021; 5.14.0
Time Drops, 19 April 2021; 5.43.0 .scb export, 1 October 2021; 5.44.0 Wylas, 11 October 2021;
8.5.0 Daktronics beta, 15 October 2023; 8.8.0 Swiss Timing beta, 31 January 2024; 8.13.0 diving
beta, 11 June 2024; 8.27.0 circle seeding, 6 January 2025; 8.33.0 A/B finals, 29 June 2025; 12.1.0
System 6 and Gen7 out of beta, 22 June 2026; 13.0.0 rename, 4 September 2026; 15.0.0 Windows 10
minimum, 24 November 2026; 16.0.0, 21 December 2026.

Company figures. The July 2018 announcement gives 8 leagues, more than 550 meets and 9
championships for the pilot; a May 2019 post says hundreds of teams piloted it. The 9,000-meet
figure appears on a page archived in June 2023 and again, unchanged, in a post of 28 March 2025.
An earlier version of these notes had a figure of more than 30,000 meets; no page read supports it.

Sale. Help articles edited in September and November 2026 say the program comes with every tier.
A search summary on 2026-12-25 described the live pricing page as listing separate bundles: Lite
plus Meet at 150 dollars a year and 2.75 dollars an athlete, and a Premium tier without Meet unless
a Premium plus Meet bundle is bought. That would mean the September 2026 rebrand also unbundled
Premium. The page itself was not read, so this is not in the article. Check it by hand.

Timing status. The archived product page of 14 August 2026 still lists System 5, System 6 and Gen7
as beta, although the version history took System 6 and Gen7 out of beta on 22 June 2026. The help
article on timing setup agrees with the version history, and the article follows it. Another help
article (360015856211) places its beta asterisk only on Daktronics and Swiss Timing. System 5 is
offered without further work. Wylas is annotated "Existing Wylas Customers" in the same list, with no
reason given.

Dolphin mechanism. Results come from files in a shared folder: the help article requires CSV
output to be switched on and says events are written to a file when the folder is chosen. So the
earlier guess that a live socket carries the event detail is not supported.

Swiss Timing. No setup article exists; which consoles it covers is not stated. A note in the deck
changes article (360010475771) describes loading by matching a race file's event and heat numbers to
the screen, so it is file-based.

Independent use. GPSA wiki (scorekeeper page modified 23 November 2026; Time Drops page), Richmond
Metro Aquatic League news of 6 May 2026, Maverick Summer Swim League handbook 2026, read for its
mentions. A 2023 computer operator guide for a league abbreviated RSL
(d1nmxxg9d5tdo.cloudfront.net/857/files/2023_Computer_Operator_Meet_Day_Walk_Through.pdf) also
describes it; the league was not identified. The NVSL release is the company's. SwimSwam items on
the program are paid placements and were not used. No independent review or comparison was found.

Still to research: pricing after the rebrand; version 1; which Swiss Timing consoles work; how the
Daktronics link behaves with OmniSport 2000 variants.
-->

Swimtopia Meet is a program for running swim meets, made by the company behind the
[Swimtopia](../team-management/swimtopia.md) team management service. It merges entries, seeds heats,
takes times by hand or from a timing system, scores the meet and prints the reports. It runs in a web
browser, with a separate Windows application for meets that use a timing system.[^tech] It was
introduced in 2018 as Meet Maestro and took its present name in September 2026.[^intro][^history]

## History

The company announced Meet Maestro on 23 July 2018, after a summer in which eight leagues had tried it.
It said the pilot had covered more than 550 meets, nine of them championships.[^intro] By June 2023 it
claimed more than 9,000 meets since the launch.[^touchpad]

Virtual meets, in which teams swim in their own pools and are scored together, were added in April 2020
during the COVID-19 pandemic.[^virtual][^history] A release that November began synchronizing data
between computers in near real time. Splits followed in February 2021. Diving entered beta testing in
June 2024, and scoring by division was released at the end of that year.[^history][^notes]

The name changed with version 13.0.0 on 4 September 2026, when the company put all its products under
the Swimtopia name.[^history][^notes] Version 15.0.0, in November 2026, ended support for the Windows
application on Windows 7, 8 and 8.1.[^history]

## Platform and offline use

The browser version works on Windows and Mac computers. Full support covers Chrome 117 or
later; recent versions of Edge, Firefox and Safari also work. The Windows application needs a
64-bit copy of Windows 10 or later. The company recommends at least 4 GB of memory and advises against
running a meet on a tablet or phone.[^tech]

Several computers can have the same meet open, so that one operator enters times while another records
disqualifications. If two people edit the same field, the later save is kept.[^tech]

Opening a meet and downloading its data requires an internet connection. After that, times and
disqualifications can be entered and reports printed without one, and the changes are uploaded when the
connection returns. While the computer is offline, some functions stop:[^tech]

- Changes are not shared between computers, and live results are not published.
- Places and points are not calculated.
- Swimmers and relays cannot be added to or removed from events, and lanes cannot be changed.
- Meet and session settings cannot be changed.

## Meet setup and seeding

A meet normally begins in the Swimtopia team site, where the events, entry rules and scoring rules are
set directly or copied from a template. A league can share one template with all its teams and lock
it.[^seeding][^seedset] Each team marks its entries as ready, and the home team then merges them, which
creates and seeds the meet.[^merge] Opponents that do not use Swimtopia can send an entries file, or the
operator can add their swimmers by hand.[^upload]

Heats can run from slowest to fastest or the reverse. In a dual meet, the two teams can be given odd and
even lanes or opposite sides of the pool. Circle seeding is available on request, and applies to the
whole meet rather than to chosen events.[^seeding]

Preliminaries and finals are not handled within one meet. The company's guidance is to run them as two
meets, carry the qualifiers across in an advancers file, and work out any combined score by
hand.[^champs]

## Timing systems

Timing systems work only with the Windows application.[^timing] Swimtopia sorts them into fully
supported systems and those in beta or offered as they stand. It warns that beta systems may give
inconsistent data and tells users to check official results against backup times.[^timing][^beta] The connections and dates
below come from the setup articles and the version history.[^history][^cts][^dak][^dolphin][^drops][^wylas][^deck]

| System | Connection | Status in late 2026 |
|---|---|---|
| [Dolphin](../../equipment/swimming/semi-automatic/dolphin.md) | Shared folder | Supported |
| [Time Drops](../../vendors/time-drops.md) | Shared folder, through [MM-Link](../timing/time-drops-mm-link.md) | Supported since April 2021 |
| [Wylas Timing](../../vendors/wylas-timing.md) | Shared folder | Supported since October 2021 |
| [System 6](../../equipment/swimming/timers/system-6.md) | RS-232 serial | Supported; left beta in June 2026 |
| [Gen7](../../equipment/swimming/timers/gen7-serial.md) | USB; Ethernet not supported | Supported; left beta in June 2026 |
| [System 5](../../equipment/swimming/timers/system-5.md) | RS-232 serial | Expected to work, no longer developed |
| [OmniSport 2000](../../equipment/swimming/timers/omnisport-2000.md) | RS-232 serial | Beta since October 2023 |
| [Swiss Timing](../../vendors/swiss-timing.md) | Result files | Beta since January 2024 |

With the Dolphin, both programs must point to the same folder, and the Dolphin software must be set to
write CSV files. Swimtopia Meet writes the event list there for Dolphin software version 5 or later,
which adds event and heat details to the Dolphin screen and any connected scoreboard.[^dolphin] The
folder has to be selected in Swimtopia Meet first, because the Dolphin software looks for the event list
only when its own folder is chosen.[^dolphin]

On the System 6 and Gen7 consoles from
[Colorado Time Systems](../../vendors/colorado-time-systems.md), the program finds the console by itself, loads the event sequence and reads reaction, split, plunger and pad
times.[^cts] Where a pad time and the backup times disagree, it marks the result as a possible soft touch
or late button. A time adjustment form lets the operator choose which time to use and note the
reason.[^adjust]

For scoreboards, the program exports `.scb` start lists, one file per event, for
[DisplayLink Plus](../display/displaylink-plus.md). They cover pools of up to ten lanes and have to be
exported again after a lineup change.[^timing]

## Scoring

Places can be decided by time or by place judges, and an operator can override a place or a point value.
Scoring can be limited to certain heats or lanes. If the watch times for a lane
spread beyond a set tolerance, the program either warns the operator or discards the outlying time.[^seeding][^scoring]

Divisions can be assigned by entry, time standard, flight, team or event.[^division] Double dual scoring
treats each pair of teams in a larger meet as a separate dual meet. Its team pairings and points do not
carry over to the team sites, and the mobile app shows the team scores as zero.[^double] Scoring for A
and B finals was added in June 2025 and, like circle seeding, has to be requested.[^history][^seeding]

In diving, the program accepts only a final score for each diver. It prints a score sheet for the dive
calculations.[^diving]

## File exchange

Files are needed only when a team or a later meet is outside the shared
meet.[^upload][^export][^mergeresults][^champs]

| Task | Formats |
|---|---|
| Load entries, rosters or advancers | [HY3](../file-formats/hy3.md) or [SDIF](../file-formats/sdif.md) (`.sd3`), zipped or not |
| Load an opponent's results into a virtual meet | HY3 or SDIF, zipped or not |
| Send results to a team outside Swimtopia | HY3 or SDIF |
| Send entries, with heats and lanes, to [Hy-Tek Meet Manager](hy-tek-meet-manager.md) | HY3 (Merge Entries) |
| Combine scored results in Hy-Tek Meet Manager | HY3 (Merge Results) |
| Send qualifiers to a later meet | HY3 (Advancers) |

Heat and lane assignments are kept only when entries arrive as HY3, because the company says SDIF entries
do not carry them.[^upload] Diving is also left out of SDIF files.[^diving] Event lists are exchanged
as [EV3](../file-formats/ev3.md) files through the team site.[^mergeresults]

Some competitions, such as high school state meets, ask for a full meet backup file. For those Swimtopia
suggests importing the Merge Results file into Hy-Tek Meet
Manager and making the backup there.[^export]

## Results publishing

When the meet is finished, the operator locks it and the home team sends the results to the linked
team sites, where they join each swimmer's history.[^export] While racing is under way, the Swimtopia mobile app
can display which event and heat is in the water. Heat sheets and live results in the app require a paid Pro
subscription.[^product] Heat sheets stay hidden in the app until the operator publishes them, and the
display of team scores can be switched off.[^mobile][^gpsa]

## Availability

As of November 2026 the company's help pages described the program as included in every Swimtopia
subscription.[^access] The Lite plan combines it with a reduced set of team functions, and the company
has promoted that plan to teams that manage their rosters elsewhere.[^tiers][^mmprice] Prices are given
in the [Swimtopia](../team-management/swimtopia.md) article. In November 2025 the company also offered
new users one free meet, with the setup done by its staff.[^free]

## Use by leagues

The Greater Peninsula Swimming Association in Virginia uses the program for all its dual meets. It scores
from the order recorded by place judges rather than from times, and keeps the team score hidden until the
referee has checked the results.[^gpsa] More than half of its teams time with Time Drops.[^gpsadrops]

The Maverick Summer Swim League in Texas requires the program at its meets, where it works with the
Dolphin to set the official time: the middle of three watch times, or the average of two.[^mssl] The
Richmond Metro Aquatic League in Virginia moved to it in 2026.[^rmal] The Northern Virginia Swimming League
was also due to change that year, according to a company announcement that put its size at 102
teams.[^nvsl]

## See also

- [Swimtopia](../team-management/swimtopia.md): the team management service and the company
- [Hy-Tek Meet Manager](hy-tek-meet-manager.md): the established program it exchanges files with
- [Swimmingly](swimmingly.md) and [Swimcloud Meet](swimcloud-meet.md): other meet programs
- [Meet management overview](index.md): the other programs in this class

## References

[^tech]: [Swimtopia, Swimtopia Meet Technical Details](https://help.swimtopia.com/hc/en-us/articles/360008623811) (help article, November 2026).
[^intro]: [Swimtopia, Introducing Meet Maestro](https://web.archive.org/web/20190818130949/https://www.swimtopia.com/meet-maestro-swim-meet-management/) (23 July 2018; archived).
[^history]: [Swimtopia, Swimtopia Meet Version History](https://help.swimtopia.com/hc/en-us/articles/360028033092-Swimtopia-Meet-Version-History) (help article, December 2026).
[^touchpad]: [Swimtopia, Need to Replace TouchPad?](https://web.archive.org/web/20230608144519/https://www.swimtopia.com/replace-touchpad-swim-meet-manager/) (June 2023; archived).
[^virtual]: [Swimtopia, Virtual Meets](https://help.swimtopia.com/hc/en-us/articles/360042589792-Swimtopia-Meet-Virtual-Meets) (help article, September 2026).
[^notes]: [Swimtopia, Release Notes](https://help.swimtopia.com/hc/en-us/articles/360002898732) (entries of 31 December 2024 and 4 September 2026).
[^seeding]: [Swimtopia, Set Up and Preview Seeding and Scoring Rules](https://help.swimtopia.com/hc/en-us/articles/360008257331) (help article, September 2026).
[^seedset]: [Swimtopia, Seeding and Scoring settings](https://help.swimtopia.com/hc/en-us/articles/360008453312) (help article, September 2026).
[^merge]: [Swimtopia, Ready to Merge](https://help.swimtopia.com/hc/en-us/articles/360008589891) (help article, September 2026).
[^upload]: [Swimtopia, Upload and Import Files](https://help.swimtopia.com/hc/en-us/articles/20045657515291) (help article, September 2026).
[^champs]: [Swimtopia, League-Wide Championship and Invitational Meets](https://help.swimtopia.com/hc/en-us/articles/21630950273307) (help article, October 2026).
[^timing]: [Swimtopia, Timing Setup and Scoreboards](https://help.swimtopia.com/hc/en-us/articles/360008453992) (help article, September 2026).
[^beta]: [Swimtopia, Support Policy for Beta Timing Systems](https://help.swimtopia.com/hc/en-us/articles/35622170614043-Support-Policy-for-Beta-Timing-Systems) (help article, September 2026).
[^cts]: [Swimtopia, CTS System 6 or Gen7 Integration Setup](https://help.swimtopia.com/hc/en-us/articles/360056845272) (help article, November 2026).
[^dak]: [Swimtopia, Daktronics OmniSport 2000 Integration Setup](https://help.swimtopia.com/hc/en-us/articles/39755617431963) (help article, November 2026).
[^dolphin]: [Swimtopia, CTS Dolphin Integration Setup](https://help.swimtopia.com/hc/en-us/articles/360008456272) (help article, September 2026).
[^drops]: [Swimtopia, Time Drops Integration Overview and Setup](https://help.swimtopia.com/hc/en-us/articles/4408980022299) (help article, November 2026).
[^wylas]: [Swimtopia, Wylas Timing Integration Overview and Setup](https://help.swimtopia.com/hc/en-us/articles/4409006583323) (help article, December 2026).
[^deck]: [Swimtopia, Athlete Entry Deck Changes](https://help.swimtopia.com/hc/en-us/articles/360010475771) (help article, December 2026).
[^adjust]: [Swimtopia, Time Adjustment Form](https://help.swimtopia.com/hc/en-us/articles/360056636632) (help article, September 2026).
[^scoring]: [Swimtopia, Scoring and Placing](https://help.swimtopia.com/hc/en-us/articles/360010479811) (help article, September 2026).
[^division]: [Swimtopia, Scoring by Division](https://help.swimtopia.com/hc/en-us/articles/29080430720539-Scoring-by-Division) (help article, September 2026).
[^double]: [Swimtopia, Double Dual Scoring](https://help.swimtopia.com/hc/en-us/articles/29080536704923-Double-Dual-Scoring) (help article, September 2026).
[^diving]: [Swimtopia, Diving Support Overview](https://help.swimtopia.com/hc/en-us/articles/201724367-Swimtopia-Diving-Support-Overview) (help article, October 2026).
[^export]: [Swimtopia, Finish and Export](https://help.swimtopia.com/hc/en-us/articles/360010265672) (help article, September 2026).
[^mergeresults]: [Swimtopia, Merging Results from Another Virtual Meet](https://help.swimtopia.com/hc/en-us/articles/4403165194651) (help article, September 2026).
[^product]: [Swimtopia, Meet Maestro](https://web.archive.org/web/20260814220625/https://www.swimtopia.com/products/meet-maestro/) (August 2026; archived).
[^mobile]: [Swimtopia, Mobile App settings](https://help.swimtopia.com/hc/en-us/articles/360048498952-Swimtopia-Meet-Settings-Mobile-App) (help article, September 2026).
[^access]: [Swimtopia, Accessing Your Meets](https://help.swimtopia.com/hc/en-us/articles/360059571631) (help article, November 2026).
[^tiers]: [Swimtopia, Product Tiers](https://help.swimtopia.com/hc/en-us/articles/4416069097883-Swimtopia-Product-Tiers) (help article, September 2026).
[^mmprice]: [Swimtopia, Meet Maestro Pricing](https://web.archive.org/web/20260609123451/https://www.swimtopia.com/pricing/meet-maestro-pricing/) (June 2026; archived).
[^free]: [Swimtopia, Run Your Next Meet Free](https://web.archive.org/web/20260814223740/https://www.swimtopia.com/run-your-next-meet-free-with-swimtopias-meet-maestro/) (26 November 2025; archived).
[^gpsa]: [Greater Peninsula Swimming Association, Scorekeeper Guide](https://gpsa-wiki.pages.dev/scorekeeper) (November 2026).
[^gpsadrops]: [Greater Peninsula Swimming Association, Time Drops Timing System](https://gpsa-wiki.pages.dev/time-drops-about).
[^mssl]: [Maverick Summer Swim League, Official's Handbook 2026](https://d1nmxxg9d5tdo.cloudfront.net/1048/files/MSSL_Officials_Handbook_2026_web_version_%281%29.pdf).
[^rmal]: [Richmond Metro Aquatic League, We Moved to SwimTopia](https://rmal.swimtopia.com/news/306992) (6 May 2026).
[^nvsl]: [PRWeb, Swimtopia release on the Northern Virginia Swimming League](https://www.prweb.com/releases/northern-virginia-swimming-league-nvsl-selects-swimtopia-as-exclusive-team-and-meet-management-platform-302713058.html) (17 March 2026).
