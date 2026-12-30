---
title: Seiko PT-8000
seoTitle: Seiko PT-8000 printing timer
description: >-
  The Seiko PT-8000 is a discontinued ten-lane swim timing console with a built-in printer. It
  replaced the PT-7000 and doubled its memory to 600 races.
tags:
  - Equipment
  - Timing
  - Swimming
updated: 2026-12-29
infoboxTitle: Seiko PT-8000
infobox:
  - label: Manufacturer
    value: '[Seiko](vendors/seiko.md)'
  - label: Part number
    value: '`PT-8000`; `PT-8000X` in English literature'
  - label: Type
    value: Swim timing console with printer
  - label: Introduced
    value: Date not known; on Seiko's website by 8 October 2011
  - label: Lanes
    value: '10'
  - label: Memory
    value: 600 races (`PT-8000X`, 400 races)
  - label: Used with
    value: '[Lane box](equipment/swimming/deck-cabling/seiko-lane-box.md), [PS-1200](equipment/swimming/starter/seiko-ps-1200.md), [PS-1300](equipment/swimming/starter/seiko-ps-1300.md)'
  - label: Dimensions
    value: 474 W × 136 H × 328 D mm
  - label: Weight
    value: About 8.0 kg (with case)
  - label: Power
    value: 12 V DC external battery; internal NiCd battery
  - label: Predecessor
    value: '[PT-7000](equipment/swimming/timers/seiko-pt-7000.md)'
  - label: Succeeded by
    value: '[PT-9000](equipment/swimming/timers/seiko-pt-9000.md)'
  - label: Status
    value: Discontinued
  - label: Source
    value: Seiko discontinued-product page
    href: 'https://www.seiko-stc.co.jp/support/discontinued_product/detail/sts_1448.html'
maintenance:
  needs: "Seiko's operating manual for the PT-8000 printing timer"
---

<!--
Research notes, Seiko PT-8000. Stub 2026-12-22; built out 2026-12-29.

Versions: PT-8000 (Japan, 600 races) and PT-8000X (English and French literature, 400 races). Seiko's
Traditional Chinese page of March 2016 calls the 400-race timer PT-8000, with the same size and weight. The
English and French photographs of the PT-8000X show a panel printed PT-8000. So X looks like a later label for
the export version; inferred, no Seiko statement. The memory difference is not explained anywhere.

Documents read:
  - Japanese swimming catalogues, October 2012 and August 2014 (held), printed pp. 3-9 and 13-14. The timer pages differ
    only in small wording changes and the federation's legal title.
  - Discontinued page sts_1448; its July 2019 capture as a current product has the same figures. No dates
    for manufacture or support on either. The heading about the next race starting before a reset has the wrong
    paragraph under it on both (the reset-cancel text twice); the catalogues have the right one.
  - English page sts_1395 (PT-8000X, while stocks last). Aquatic Systems brochures: August 2022 and the French
    version (PDF made April 2026) have the PT-8000X; the English one of November 2026 has the PT-9000X. All held.
  - Archived product index cat01/001.html: 24 July 2010 PT-7000; 8 October 2011, 19 May 2012 and
    8 May 2016 PT-8000. A captured page shows what was listed that day, not a launch date.
  - Sakuma, article on swim timing in the Japanese electrical installation engineers' journal, July 2010 (held):
    the author worked for Seiko's sports sales department; its system drawing has the PT-7000 and PS-1200.
  - Prefecture equipment lists, 2019-2023: reference lists for pool projects, not inventories.
  - Japan Swimming Federation pool approval rules 2018, PDF p. 62: PT-7000 and PT-8000 listed under
    automatic judging and timing devices, trade mark printed SFAA.

Panel read from the 2014 catalogue photographs (PDF pp. 6-7). Sockets: SYNC, TERMINAL (looks like a nine-pin D),
COMPUTER, SCOREBOARD, SCOREBOARD, STARTING SIDE, TURNING SIDE, DC12V. The first and the two side sockets look like
BNC and the middle three like multi-pin XLR; not stated. A lever near the READY lamp is not legible. Keys
under the cover: TEST TOUCH, TEST RESIST, HOLD TIME, TIME, DATE, GOAL, LAP, PRINT RELAY ERROR, PRINT LAP, PRINT TOUCH,
RANKING CLEAR (PROG and HEAT), RESET CANCEL, LAST START.

Patent marks (catalogue p. 6): 3002986 on distance change, last start, reset cancel, printouts and relay check.
Unlike the PT-7000 catalogue there is no 2946158 mark on hold time. Reason not stated.

Hy-Tek conflict: the PT8000X topic says Meet Manager cannot pick up the relay exchange time, while the topic listing
consoles that send start and relay reaction times includes the PT8000X.

Officials' training, 28 or 29 November 2020: a personal swimming diary. It also names Toyo Denshi (東洋電子) beside the PC with the
start list; see vendors/toyo-denshi.md, where the identity is left open.

Not used: haute-chrono.com gives a 1/10,000 s accuracy and mains power, against every Seiko document. A Taiwanese
dealer, INSO International Sports Goods, lists the PT-8000 without figures:
https://www.ruizhong.com.tw/products/cat-9/237-Racing-swimming-timing-system-PT-8000.html

Other equipment in the Saitama lists has its own pages: common/pace-clock/pm-300.md, diving/seiko-syd-judging-system.md,
water-polo/console/seiko-wp-water-polo-system.md and, for the WR-300S numbers,
swimming/accessories/seiko-underwater-lap-display.md. BG-9S (backup set) is recorded in the comment of
swimming/deck-cabling/seiko-lane-box.md.

Not established: exact launch and end dates, end of support, price, printer type and paper, serial format and
pin-out, battery running time, a manual, a named championship timed with it.
-->

The Seiko PT-8000 is a ten-lane swim [timing console](index.md) with a built-in printer, made by
[Seiko](../../../vendors/seiko.md) of Japan and now discontinued.[^disc] Seiko calls it a printing timer. It followed the
[PT-7000](seiko-pt-7000.md) and has twice the race memory.[^catja2006][^cat2014] Seiko's website listed it by 8 October 2011, but the exact
date of its introduction is not known.[^wb2011] The [PT-9000](seiko-pt-9000.md) took its place in the Japanese catalogue by December 2025.[^cat2025] English
literature calls the timer the `PT-8000X`.[^en]

## Role in the timing system

The PT-8000 is placed at the poolside, between the lane equipment and the results computers.[^cat2014] Each lane has a
[lane box](../deck-cabling/seiko-lane-box.md), which passes on the signals from the
[touch plate](../touchpad/seiko-aqua-touch-plate.md) and from the relay sensor in the
[starting block](../starting-blocks/seiko-starting-block.md).[^cat2014] The start signal comes from an electronic starter. Seiko's
2012 catalogue pairs the timer with the [PS-1200](../starter/seiko-ps-1200.md), and the 2014 catalogue with the
[PS-1300](../starter/seiko-ps-1300.md).[^cat2012][^cat2014]

The timer can run a race without a computer.[^en] Seiko states that it meets the World Aquatics rules (FINA in the older
documents) and is approved by the Japan Swimming Federation in Class AA and Class A.[^disc][^cat2014] The federation's 2018
pool rules list the PT-7000 and the PT-8000 as its approved automatic timing devices.[^jsf2018]

## History and predecessors

The PT-7000 went out of production in 2010.[^pt7000] It was still on Seiko's website on 24 July of that year, and in a system
drawing that a Seiko employee published the same month.[^wb2010][^ieiej] The website listed the PT-8000 by 8 October
2011.[^wb2011] These pages show what was listed on those days and not when the new timer was introduced. Seiko's page for the discontinued timer gives no dates for its manufacture or support.[^disc]

Seiko's Japanese catalogue had changed to the PT-9000 by December 2025.[^cat2025] The website still listed the PT-8000 in February
2026 and had the newer timer by May.[^wb2026a][^wb2026b] Seiko's English literature changed later. The brochure of November 2026 shows a
`PT-9000X`, while the English website still offers the `PT-8000X` until stocks run out.[^bro2026][^en]

### PT-8000 and PT-8000X

| | `PT-8000` | `PT-8000X` |
|---|---|---|
| Documents | Japanese | English and French |
| Memory | 600 races | 400 races |
| Size and weight | 474 × 136 × 328 mm, about 8.0 kg | The same |
| Name on the panel in photographs | `PT-8000` | `PT-8000` |

Sources: Seiko's product pages and brochure.[^disc][^en][^bro2022]

Seiko does not explain the two names. Its Traditional Chinese website of 2016 gave a memory of 400 races for a timer that it called
the PT-8000.[^zh2016] This suggests that the version sold abroad had the smaller memory before the X was added to its name.

## Design and hardware

The timer is built into a metal-edged carrying case with yellow sides, and the controls cover the top.[^cat2014] LCD windows show
the program, heat, lane and lap numbers and the time. Red lamps mark the sex, round, stroke and distance that have been
chosen.[^cat2014]

Below the display are two rows of levers, one for the turning side of the pool and one for the starting side. Each lane
has a lever in both rows, with positions for normal use, signal off and check, and a hold lamp above it. A further lever at the end
of each row acts on all lanes.[^cat2014] The printer is on the right. A hinged cover on the left protects the keys for hold time, clock
setting, corrections and special printouts.[^cat2014]

Power comes from a 12 V [external battery](../accessories/seiko-ba-75.md) with its own charger, and there is a 12 V NiCd battery
inside.[^disc] The panel has a lamp for the internal battery and a switch for charging it.[^cat2014]

## Connectivity

The sockets are along the back edge of the panel. Photographs show sockets marked for sync, a terminal, a computer, the starting
side, the turning side and the 12 V supply, and two for scoreboards.[^cat2014] The PT-7000 had only one scoreboard
socket.[^catja2006] Seiko's published material does not describe the data format or the wiring.

Other equipment takes signals from the timer:

- The [underwater lap display](../accessories/seiko-underwater-lap-display.md) receives the race distance and counts down the
  laps.[^cat2014]
- The [light start signal system](../accessories/seiko-light-start-signal-system.md) for deaf swimmers shows the start signal
  on lamps and display boards.[^lightsig] Lists from Saitama Prefecture include a [PT-800C](../accessories/seiko-pt-800c.md) cable
  with it.[^saitama][^saitama2]
- [Grip switches](../semi-automatic/pushbutton/seiko-grip-switch.md) supply backup times through the lane boxes in the
  English range.[^enlane]

## Software and operation

### Running a race

The operator sets the stroke, distance, sex and round with separate levers, and steps the program and heat numbers up or
down.[^cat2014] The starter's signal starts the clock, and the touch plates record the laps and finishes. Swimmers with the
same time to 1/100 second are given the same place.[^disc] The timer also measures and prints each swimmer's reaction time at the start.[^cat2014]

A masters swimmer who attended a training session for timing officials in Chiba in November 2020 described the timer in
use.[^blog] It worked beside an older [PT-6000](seiko-pt-6000.md), which recorded backup times from grip switches held by the turn
judges, and a computer with the start list from a supplier named as
[Toyo Denshi](../../../vendors/toyo-denshi.md). One person looked after each machine. A lamp showed that a lane had finished. If a light touch
left the lamp off, or it came on late, the backup time was used. After the referee's signal the operator pulled down the master and
reset levers together to clear the clock.[^blog]

### Hold time

After a touch, the timer ignores that touch plate for a set period, so that a second contact is not counted. The hold time can
be from 5 to 90 seconds.[^disc] Seiko's 2016 Chinese page adds that in medley events the timer changes to the value for the
next stroke by itself.[^zh2016]

### Correcting errors

Four functions correct mistakes made during a race:[^cat2014]

- Last start: if the clock was not reset before the next race began, one key loads the new start signal.
- Reset cancel: one key brings back the timing of a race that was reset by accident.
- Distance: a wrong setting can be changed while the race is on.
- Laps: the count for a lane can be raised or lowered after a false or missed touch.

The catalogue marks the first three with Japanese patent 3002986, which also covered the PT-7000. The same mark is on the
printouts and the relay check.[^cat2014][^jp300]

### Relays and printouts

The timer compares the touch of the arriving swimmer with the departure of the next one. A lamp shows an early take-off, and
the exchange time can be read on the LCD during the race.[^cat2014] On the sample printouts, exchanges of −0.10, −0.12 and −0.13
seconds are marked `RE`, for relay error.[^cat2014] The samples do not show how small a negative time is accepted.

Results can be printed by place or by lane. There are also printouts for a ranking across heats, reaction times, all
laps in one lane, and relay exchanges for one lane, for all lanes or for errors only.[^cat2014] A stored race can be printed
again.[^disc]

## Meet-management software

Seiko's own [results system](../../../software/meet-management/seiko-result-system.md) receives the lap and finish times straight from
the timer.[^cat2014] Two other programs support it:

- [Splash Meet Manager](../../../software/meet-management/splash-meet-manager.md) added a PT-8000 interface in version 11.43863. Version
  11.75980, of February 2023, corrected how it assigned times to heats.[^splash]
- [Hy-Tek Meet Manager](../../../software/meet-management/hy-tek-meet-manager.md) 8 has an interface for the `PT8000X` through a serial
  port. The operator has to fetch the times after each race, and the running time is not shown.[^hytek]

Hy-Tek's guide warns that a time from a grip switch arrives without any mark to show that it is a backup.[^hytek] It
contradicts itself on relays. The page for this timer says that the program cannot pick up the exchange
time, but a general list includes the `PT8000X` among the consoles that send relay reaction times.[^hytek][^hyteklist]

## Use in Japan

Equipment lists for public pool projects in Aomori (2019), Miyazaki (2020), Saitama (2022) and Gunma (2023) name the
PT-8000.[^aomori][^miyazaki][^saitama][^gunma] Aomori, Miyazaki and Gunma each list two timers.[^aomori][^miyazaki][^gunma] The Aomori, Miyazaki
and Saitama lists say that they are for reference, so they do not prove that the timers were installed.[^aomori][^miyazaki][^saitama]

In December 2026 Shizuoka Prefecture invited bids for two PT-8000 timers for its pool in Fuji and ruled out equivalent
products, although Seiko lists the timer as discontinued.[^shizuoka][^disc]

The Saitama lists also cover other pool events. They name a set of [judging equipment](../../diving/seiko-syd-judging-system.md) for
diving and artistic swimming, a [water polo system](../../water-polo/console/seiko-wp-water-polo-system.md) and the
[PM-300](../../common/pace-clock/pm-300.md) pace clock.[^saitama][^saitama2]

## Compared with other Seiko timers

| | PT-7000 | PT-8000 | PT-9000 |
|---|---|---|---|
| Memory | 300 races | 600 races | 600 races, with every lap time in every lane |
| Size (W × H × D) | 484 × 152 × 381 mm, with legs | 474 × 136 × 328 mm, without protrusions | 480 × 142 × 334 mm, without protrusions |
| Weight, with case | About 9.0 kg | About 8.0 kg | About 8.0 kg |
| Operator's display | Panel | Panel | Panel and a tablet computer |

Sources: Seiko's Japanese catalogues of 2006, 2014 and 2025.[^catja2006][^cat2014][^cat2025]

All three have the same timebase, number of lanes, distances and range of hold times.[^catja2006][^cat2014][^cat2025]

## Care and maintenance

No operating manual or care instructions for the PT-8000 were found. The covered key panel has two test keys, marked `TEST TOUCH` and
`TEST RESIST`, and Seiko lists a signal check for the touch plates, on the starting and turning sides, among the timer's
functions.[^cat2014]

## Specifications

The figures are from Seiko's page for the `PT-8000`. Those for the `PT-8000X` differ only in the memory.[^disc][^en]

| | |
|---|---|
| Timebase | Crystal oscillator, within 1 ppm at normal temperature |
| Resolution | 1/100 s; equal times share a place |
| Longest time | 59:59.99 |
| Lanes | 10 |
| Distances | 25, 50, 100, 200, 300, 400, 800 and 1,500 m, or open |
| Pool length | 25 or 50 m |
| Memory | 600 races (`PT-8000X`, 400 races) |
| Hold time | 5–90 s |
| Power | 12 V DC battery with charger; internal 12 V NiCd battery |
| Operating conditions | 0–40 °C, 30–80 % humidity |
| Dimensions | 474 W × 136 H × 328 D mm, without protrusions |
| Weight | About 8.0 kg, with case |

## Part numbers and accessories

- `PT-8000`, `PT-8000X`: the timer.[^disc][^en]
- `BA-75`: [timer battery](../accessories/seiko-ba-75.md), with charger `BA-75BCA` or `BA-75BC`.[^gunma][^saitama2]
- `BC-07S`: [charger](../accessories/seiko-bc-07s.md) for the internal battery.[^shizuoka]
- `AT-7000B`, `AT-7000C`, `AT-8000`: [accessory unit](../accessories/seiko-at-7000.md), one for each timer. The contents are not
  described.[^miyazaki][^gunma][^saitama2]
- `LB-70` to `LB-79`, `LB-01`: [lane boxes](../deck-cabling/seiko-lane-box.md).[^gunma]
- `LB-90` to `LB-99`, `LB-9S`, `LB-9M`: lane boxes of the English range.[^enlane]
- `SB-70`: [start box](../deck-cabling/seiko-start-box.md).[^saitama2]
- `CB-70`: [three-to-one converter](../deck-cabling/seiko-cb-70-converter.md) for backup timing.[^saitama2]
- `PT-800C`: [connecting cable](../accessories/seiko-pt-800c.md) listed with the light start signal system.[^saitama2]

## See also

- [Seiko PT-7000](seiko-pt-7000.md): the earlier printing timer
- [Seiko PT-9000](seiko-pt-9000.md): the current printing timer
- [Seiko lane box](../deck-cabling/seiko-lane-box.md): the box that connects each lane
- [Timers](index.md): the timing-console overview
- [Seiko](../../../vendors/seiko.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^disc]: [Seiko Time Creation, PT-8000](https://www.seiko-stc.co.jp/support/discontinued_product/detail/sts_1448.html) (Japanese discontinued-product page).
[^en]: [Seiko Time Creation, PT-8000X](https://www.seiko-stc.co.jp/e/products/detail/sts_1395.html) (English product page).
[^cat2012]: Seiko, SEIKO Swimming Systems Catalogue (Japanese, October 2012), pp. 4–8.
[^cat2014]: [Seiko, Swimming Systems Catalogue (August 2014 edition)](http://web.archive.org/web/20170830015614/http://www.seiko-sts.co.jp/catalog/pdf/s_swimming_c.pdf), pp. 3–9, 11 and 14.
[^cat2025]: [Seiko Time Creation, Swimming Systems Catalogue](https://www.seiko-stc.co.jp/products/uploads/pdf/s_swimming_c.pdf) (December 2025), pp. 7 and 8.
[^catja2006]: Seiko, SEIKO Swimming Systems Catalogue (Japanese, 2006), pp. 5 and 6.
[^bro2022]: [Seiko Time Creation, Aquatic Systems](http://web.archive.org/web/20230421101643/https://www.seiko-sts.co.jp/e/uploads/docs/swimming_e.pdf) (August 2022), p. 3.
[^bro2026]: [Seiko Time Creation, Aquatics Systems Catalogue](https://www.seiko-stc.co.jp/e/uploads/docs/swimming_e.pdf) (November 2026), pp. 2, 7 and 8.
[^wb2010]: [Internet Archive, Seiko swimming systems page, 24 July 2010](http://web.archive.org/web/20100724051636/http://www.seiko-sts.co.jp/products/sports/cat01/001.html) (PT-7000 listed).
[^wb2011]: [Internet Archive, Seiko swimming systems page, 8 October 2011](http://web.archive.org/web/20111008051742/http://www.seiko-sts.co.jp/products/sports/cat01/001.html) (PT-8000 listed).
[^wb2026a]: [Internet Archive, Seiko swimming products index, 10 February 2026](http://web.archive.org/web/20260210144352if_/https://www.seiko-stc.co.jp/products/sports/swimming/).
[^wb2026b]: [Internet Archive, Seiko swimming products index, 10 May 2026](http://web.archive.org/web/20260510043607if_/https://www.seiko-stc.co.jp/products/sports/swimming/).
[^zh2016]: [Seiko, 游泳比賽用自動判定計時系統](http://web.archive.org/web/20160327210007/http://www.seiko-sts.co.jp/ch-h/products/sports/swimming-systems/swimming-timing/swimming_tim.html) (Internet Archive copy, March 2016).
[^pt7000]: [Seiko Time Creation, PT-7000](https://www.seiko-stc.co.jp/support/discontinued_product/detail/sts_1602.html) (Japanese discontinued-product page).
[^ieiej]: [Kenji Sakuma, 競泳計時システム](https://www.jstage.jst.go.jp/article/ieiej/30/7/30_540/_pdf/-char/ja) (Journal of IEIE Japan 30, no. 7, July 2010), p. 541.
[^jsf2018]: [Japan Swimming Federation, プール公認規則 2018](https://aquatics.or.jp/assets/files/pdf/pages/about/rule/r_tools201804_02.pdf), PDF p. 62.
[^jp300]: [Japanese Patent 3002986, Swimming race timer](https://patents.google.com/patent/JP3002986B2/en) (Seiko Instruments; granted 2000).
[^lightsig]: [Seiko Time Creation, 光刺激スタート合図システム](https://www.seiko-stc.co.jp/products/detail/sts_1336.html) (Japanese product page).
[^enlane]: [Seiko Time Creation, Lane Box LB-90～99, LB-9S, LB-9M](https://www.seiko-stc.co.jp/e/products/detail/sts_1391.html) (English product page).
[^blog]: [おかペンの水泳日記, 競技役員・実技研修会](http://ken8208.livedoor.blog/archives/2020-11.html) (personal blog, 30 November 2020).
[^splash]: [Swim Wiki, Meet Manager: Release Notes](https://wiki.swimrankings.net/index.php/Meet_Manager:Release_Notes).
[^hytek]: [Hy-Tek, SEIKO PT8000X](https://hytek.active.com/user_guides_html/swmm8/omegapowertime_2.htm) (Meet Manager 8 user guide).
[^hyteklist]: [Hy-Tek, Timing console interface](https://hytek.active.com/user_guides_html/swmm8/timingconsoleinterface.htm) (Meet Manager 8 user guide).
[^aomori]: [Aomori Prefecture, プール電気備品リスト](https://www.pref.aomori.lg.jp/soshiki/kendo/toshikei/files/beshi60618syuusei.pdf) (2019), items 1–8.
[^miyazaki]: [Miyazaki Prefecture, プール電気備品リスト](https://www.pref.miyazaki.lg.jp/documents/55284/55284_20201102114853-1.pdf) (2020), items 1–8.
[^shizuoka]: [Shizuoka Prefecture, 競泳用自動審判計時装置 2セット](https://www.pref.shizuoka.jp/1066349/1066358/1068044/1087228.html) (tender, 22 December 2026), specification.
[^saitama]: [Saitama Prefecture, プール電気備品リスト](https://www.pref.saitama.lg.jp/documents/226818/057.pdf) (December 2022), items 1–6 and 35–57.
[^saitama2]: [Saitama Prefecture, プール電気備品リスト](https://www.pref.saitama.lg.jp/documents/222810/08bessi7.pdf) (September 2022), items 1–6, 16, 25, 27 and 32–58.
[^gunma]: [Gunma Prefecture, プール電気備品リスト](https://www.pref.gunma.jp/uploaded/attachment/611890.pdf) (2023), items 1–6.
