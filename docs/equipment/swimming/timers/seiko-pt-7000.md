---
title: Seiko PT-7000
seoTitle: Seiko PT-7000 printing timer
description: >-
  The Seiko PT-7000 is a ten-lane swim timing console with a built-in printer, made in Japan from
  1998 to 2010 and used at Japanese national championships.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Seiko PT-7000
infobox:
  - label: Manufacturer
    value: '[Seiko](vendors/seiko.md)'
  - label: Part number
    value: '`PT-7000`'
  - label: Type
    value: Swim timing console with printer
  - label: Introduced
    value: '1998'
  - label: Lanes
    value: '10'
  - label: Memory
    value: 300 races
  - label: Used with
    value: '[Lane box](equipment/swimming/deck-cabling/seiko-lane-box.md), [PS-1200](equipment/swimming/starter/seiko-ps-1200.md)'
  - label: Dimensions
    value: 484 W × 152 H × 381 D mm (with legs)
  - label: Weight
    value: About 9.0 kg (with case)
  - label: Power
    value: 12 V DC external battery; internal NiCd battery
  - label: Predecessor
    value: '[PT-6000](equipment/swimming/timers/seiko-pt-6000.md)'
  - label: Succeeded by
    value: '[PT-8000](equipment/swimming/timers/seiko-pt-8000.md)'
  - label: Status
    value: Discontinued in 2010; repairs ended April 2017
  - label: Source
    value: Seiko discontinued-product page
    href: 'https://www.seiko-stc.co.jp/support/discontinued_product/detail/sts_1602.html'
maintenance:
  - task: Trigger the touch plate or grip switch of each lane in lane order, and check the printout and the venue display
    intervals: [before-use]
    cite: [jmsa]
---

<!--
Research notes, Seiko PT-7000. Stub 2026-12-11; built out 2026-12-25.

Versions: one part number only, no suffixes or regional versions found. Japanese name: 競泳用自動審判計時装置
(プリンティングタイマー).

Documents read:
  - Japanese swimming catalogue 2006 (held), printed pp. 3-6, 9, 11, 13. The 2008-09 edition (held) has
    the same text on every page but the back cover, so it adds only the later date.
  - English comprehensive catalogue 2006 (held), printed pp. 17-24 and 41.
  - Seiko web page captured 19 December 2007: same text and figures as the Japanese catalogue.
  - Discontinued-product page sts_1602: 1998 to 2010, repairs and parts to April 2017. The successor is
    shown by an image whose file name is PT8000_front.jpg. A larger photograph is at
    https://www.seiko-stc.co.jp/products/uploads/images/PT-7000.jpg.
  - Slides from the Japan Swimming Federation site on the timing contract with Seiko. Undated; the PDF was
    made 8 November 2005 and compares fiscal 2004 with 2005. No author is named.
  - Japan Masters slides for machine operators, 2022, slides 5 and 8-15.
  - ST-306 manual I-5039-3 (PDF made 8 June 2009), pp. 4, 38, 42, 44.
  - Patents JP 3002986 B2 and JP 2946158 B2 (machine translation) and EP 0918304 A1 (English).

Display question, settled from the panel photographs (Japanese catalogue pp. 5-6): program, heat, lane, lap
and time are dark seven-segment digits on grey LCD windows; stroke, distance, sex, round and lane states are
separate LEDs. Each catalogue names only one of the two in its display line.

Patent marks (Japanese catalogue p. 6; the text extraction loses the colours, so read the page image). Red
mark, 2946158: hold time per stroke. Gold mark, 3002986: distance correction, last start, reset cancel, the
printout choices, relay check. No mark: reaction time, lap correction. Both patents are assigned to Seiko
Instruments. 2946158: inventors Sekiya and Tanaka, filed 26 March 1993, published as granted 6 September
1999. 3002986: inventors Sugai and Sekiya, priority 20 November 1997, filed 12 October 1998, published as
granted 24 January 2000. Neither names the product; the catalogue makes the link.

Panel labels read from the photographs. Sockets: SYNC, EXTERNAL, COMPUTER, SCOREBOARD, STARTING SIDE, TURNING
SIDE, DC12V. The three data sockets look like multi-pin XLR and the side sockets like BNC; not stated.
Lower levers: START/MASTER, RANKING MEMORY/RANKING CALL, DQ/AB, MONITOR (PLATFORM/RELAY CHECK), TRANSMIT (SCORE
BOARD/COMPUTER), DISP. OFF/RESET, PRINT (LINE/PLACE, one unread/RANKING, STOP/FEED).

National championships slides, p. 13: on the intercollegiate drawing the PDF text layer has PT-6000 and the DOS
results program under the visible PT-7000 and Windows 5.0 labels. This looks like an animated slide showing
an upgrade, so that meet may still have used the PT-6000 when the slides were made.

A receipt in the Masters slides (p. 12) is stamped 2010-02-13.

Meet software: no program outside Seiko's own was found that names the PT-7000. Splash release notes and
brochure name only the PT-8000; Hy-Tek's guide only the PT8000X.

Maintenance: no manual for the PT-7000 was found; Seiko's online manual index has only scoreboards under
swimming. The one task comes from the Masters slides (p. 5), a general rule for timing machines
whose worked example is this model.

Not established: printer type and paper width, serial format and pin-out, running time on either battery,
price, whether it timed the 2001 world championships in Fukuoka. The number of the external battery is
not given in the catalogues; BA-75 comes from later PT-8000 lists.
-->

The Seiko PT-7000 is a ten-lane swim [timing console](index.md) with a built-in printer, made by
[Seiko](../../../vendors/seiko.md) of Japan from 1998 to 2010.[^disc] Seiko calls it a printing timer. It is housed in a
briefcase-style case and takes the start, touch and relay signals for a race.[^catja] In the mid-2000s it was
the timer used for the main national championships in Japan.[^jsf] It followed the
[PT-6000](seiko-pt-6000.md) and was replaced by the [PT-8000](seiko-pt-8000.md).[^jsf][^cat2012]

## Role in the timing system

The PT-7000 stands beside the pool between the lane equipment and the results computers.[^caten]
[Touch plates](../touchpad/seiko-aqua-touch-plate.md) and the relay sensors in the
[starting blocks](../starting-blocks/seiko-starting-block.md) feed a
[lane box](../deck-cabling/seiko-lane-box.md) in each lane, and the lane boxes are joined in a line to the timer.
The start signal comes from the [PS-1200](../starter/seiko-ps-1200.md) through the same line.[^catja][^caten]

The timer does its work without a computer. Seiko's English catalogue says that it needs neither a
general-purpose PC nor software.[^caten] The Japanese catalogue says that the timer meets FINA (now World Aquatics) rules and has
Japan Swimming Federation approval in Class AA and Class A.[^catja]

## History and predecessors

The earlier PT-6000 was advertised to American pools as a new product in August 1991.[^sw] Slides on the Japan
Swimming Federation's website, from about 2005, compare the two timers.[^jsf]

| Function | PT-6000 | PT-7000 |
|---|---|---|
| Hold time in a 50 m pool | 20 or 10 s | 5–90 s in steps of 1 s, set by stroke |
| Hold time in a 25 m pool | 10 or 5 s | 5–90 s in steps of 1 s, set by stroke |
| Changing distance or event after the start | Until the first lap | Until the next race starts |
| Recovery from a missed or early reset | No | Yes |
| Reaction times | No | Measured, printed and sent out |
| Relay take-off result sent out | No | Yes |
| Printing results after the race | Ranking data only | Any race |
| Change to the internal battery | By hand | Automatic |

Two Japanese patents held by Seiko Instruments cover parts of the design, and the Japanese catalogue marks the features that belong
to each.[^catja] Patent 2946158, filed in 1993, describes a store of hold times from which the timer
picks the next one by counting touches.[^jp294] Patent 3002986, with a priority date of November 1997, is marked
against the corrections for a wrong distance, a missed reset and an early reset, and against the printouts and the relay
check.[^catja][^jp300]

Production ended in 2010, and Seiko stopped repairs and the supply of parts in April 2017.[^disc] The PT-8000
had taken its place in the catalogue by October 2012, with storage for 600 races.[^cat2012] The PT-7000 was still the
example used in the Japan Masters Swimming Association's training slides for timing operators in 2022.[^jmsa]

## Design and hardware

The controls are on a flat panel in the top of the case. The printer is on the
right, a block of colored keys under a hinged cover is on the left, and the display and
levers are between them.[^catja]

The two 2006 catalogues disagree about the display. The English one describes an LCD panel, and the Japanese one a
high-brightness LED panel.[^caten][^catja] Photographs of the panel show both. LCD windows give the program, heat,
lane and lap numbers and the time, while red lamps mark the chosen sex, round, stroke and distance.[^catja]

Each lane has one lever for the starting side of the pool and one for the turning side, with a lamp above it. The levers
have positions for normal use, signal off and check.[^catja]

Power comes from a 12 V [battery with its own charger](../accessories/seiko-ba-75.md), and a NiCd battery is built in.[^catja]
The external battery is rated at 12 Ah. Seiko says that it was designed with poolside safety in mind.[^catja]

## Connectivity

The sockets are along the back edge of the panel. They are marked for sync, an external device, a computer, a
scoreboard, the starting side, the turning side and the 12 V supply.[^catja] Seiko's published material does not
give the data format or the wiring of these sockets.

Patent 3002986 describes a timer with three serial ports. One drives the venue scoreboard and one sends times to a results
computer. The third gives out the stored touch and block signals with the race settings.[^ep]

Several Seiko products were made to connect to the timer:

- The [LPS-100](../../common/scoreboard/seiko-lps-100.md) scoreboard, built up from one display unit for each lane.[^caten]
- The [ST-306](../../common/scoreboard/seiko-st-306.md) sports timer, which can show the running time, or split times
  by place or by lane. Its manual gives the same settings for the PT-7000 and the PT-6000.[^st306]
- An [underwater lap display](../accessories/seiko-underwater-lap-display.md), which receives the race distance from the timer
  and counts down from the touch signals.[^catja]

## Software and operation

### Running a race

The Japan Masters Swimming Association's slides describe the operator's work.[^jmsa] Six levers set the program number, heat, sex,
round, stroke and distance. The clock starts with the starting signal, and the printer produces a heading on which
the operator writes the program and heat numbers by hand. Withdrawals and missed touches are added to the same slip.

After the last swimmer finishes, the operator holds down the `MASTER` lever and raises `MEMORY` to save the race. Holding
`MASTER` and lowering `RESET` clears the clock. The slides tell the operator not to reset until the
referee signals that the race is complete.[^jmsa]

### Hold time

After each touch the timer ignores further signals from that touch plate for a set period, the hold time. It can be set
between 5 and 90 seconds for each stroke. In medley events the timer changes to the value for the next stroke by
itself.[^catja][^caten] Patent 3002986 gives 40 seconds for freestyle and 52 seconds for breaststroke as sample settings,
and says that the operator can release the hold in one lane if a swimmer is about to arrive early.[^ep]

### Correcting errors

If the operator forgets to reset before the next start, one key loads the latest start signal and normal timing resumes.
Another key cancels a reset made during a race.[^catja][^caten] The patent explains that a reset stops
only the printing and output, while the clock keeps running and the touches are still stored.[^ep] The operator can
also change the distance during the race and add or subtract laps after a missed or false touch.[^caten]

### Relays and printouts

An early relay take-off lights a lamp, and the exchange time can be read on the LCD while the race is still
on.[^catja][^caten] The timer also measures each swimmer's reaction time at the start to 1/100 second.[^catja] Printouts
can include all laps, all touches and the relay data. A stored race can be printed again, and
rankings can be made for a heat or a whole event.[^caten]

## Meet-management software

Seiko supplied its own [results system](../../../software/meet-management/seiko-result-system.md) for start lists, meet data and
scoreboard output. The federation slides ask venues for the main national meets to provide the PT-7000 with the Windows version 5.0
of that program.[^jsf]

[Splash Meet Manager](../../../software/meet-management/splash-meet-manager.md) and
[Hy-Tek Meet Manager](../../../software/meet-management/hy-tek-meet-manager.md) have Seiko interfaces, but their documentation names
later models: the PT-8000 for Splash and the PT8000X for Hy-Tek.[^splash][^hytek]

## Use at championships

The federation slides show the PT-7000 in the equipment layouts for the Japan Championships, the national high school,
junior high school and intercollegiate championships, the National Sports Festival and the summer Junior
Olympic Cup.[^jsf] Some layouts add [grip switches](../semi-automatic/pushbutton/seiko-grip-switch.md) with a
[data processing system](../semi-automatic/seiko-dps.md) on a laptop, or
[underwater high-speed cameras](../../common/photo-finish/seiko-high-speed-video-system.md), as backup timing.[^jsf]

## Care and maintenance

No Seiko care instructions for the PT-7000 were found. The Japan Masters slides call for an input test before a meet. The
touch plates or grip switches are triggered in lane order, and the operator checks the printout and the venue
display. The test also shows whether any lane box is in the wrong place.[^jmsa]

## Specifications

The figures are from Seiko's catalogues of 2006.[^catja][^caten]

| | |
|---|---|
| Timebase | Crystal oscillator, within 1 ppm at normal temperature |
| Resolution | 1/100 s; equal times share a place |
| Longest time | 59:59.99 |
| Lanes | 10 |
| Distances | 25, 50, 100, 200, 300, 400, 800 and 1,500 m, or open |
| Pool length | 25 or 50 m |
| Memory | 300 races |
| Hold time | 5–90 s |
| Power | 12 V DC battery with charger; internal 12 V NiCd battery |
| Operating conditions | 0–40 °C, 30–80 % humidity |
| Dimensions | 484 W × 152 H × 381 D mm, with legs |
| Weight | About 9.0 kg, with case |

## Part numbers and accessories

- `PT-7000`: the timer.[^caten]
- `LB-70` to `LB-79` and `LB-01`: [lane boxes](../deck-cabling/seiko-lane-box.md).[^caten]
- `PS-1200`: [electronic start sound generator](../starter/seiko-ps-1200.md).[^caten]
- `LPS-100`: [built-up scoreboard](../../common/scoreboard/seiko-lps-100.md), joined to the timer by the 4 m `SC-4`
  cable.[^caten]
- `BA-75`: [timer battery](../accessories/seiko-ba-75.md). The number comes from an equipment list for the PT-8000; the 2006
  catalogue shows the PT-7000's battery without one.[^gunma][^catja]
- `AT-7000C`: a printing timer [accessory unit](../accessories/seiko-at-7000.md), known only from lists that pair it with the
  PT-8000.[^gunma]

## See also

- [Seiko PT-6000](seiko-pt-6000.md): the earlier printing timer
- [Seiko PT-8000](seiko-pt-8000.md): the timer that replaced it
- [Seiko PT-9000](seiko-pt-9000.md): the current printing timer
- [Timers](index.md): the timing-console overview
- [Seiko](../../../vendors/seiko.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^disc]: [Seiko Time Creation, PT-7000](https://www.seiko-stc.co.jp/support/discontinued_product/detail/sts_1602.html) (Japanese discontinued-product page).
[^catja]: Seiko, SEIKO Swimming Systems Catalogue (Japanese, 2006), pp. 3–6, 9 and 11.
[^caten]: Seiko, SEIKO Sports Timing Systems Comprehensive Catalogue (English, 2006), pp. 18–23.
[^cat2012]: Seiko, SEIKO Swimming Systems Catalogue (Japanese, October 2012), pp. 4–5.
[^jsf]: [Japan Swimming Federation, 公式計時オフィシャルパートナー](https://aquatics.or.jp/old/11_committee/07_project/pdf/2005seiko_document.pdf) (slides, 2005), pp. 5–14.
[^sw]: Swimming World, Seiko PT-6000 product notice, August 1991, PDF p. 35.
[^jmsa]: [Japan Masters Swimming Association, 2022年競技役員講習会 機械操作](https://masters-swim.or.jp/pdf/lecture/2022%E5%B9%B4%E7%AB%B6%E6%8A%80%E5%BD%B9%E5%93%A1%E8%AC%9B%E7%BF%92%E4%BC%9A_%E6%A9%9F%E6%A2%B0%E6%93%8D%E4%BD%9C.pdf) (2022), slides 5 and 8–17.
[^st306]: [Seiko, スポーツタイマー ST-306 manual](https://www.nishio-rent.co.jp/rentall/wp-content/uploads/2021/12/st_05.pdf) (I-5039-3, 2009), p. 38.
[^jp294]: [Japanese Patent 2946158, Swimming race timer](https://patents.google.com/patent/JP2946158B2/en) (Seiko Instruments; filed 1993).
[^jp300]: [Japanese Patent 3002986, Swimming race timer](https://patents.google.com/patent/JP3002986B2/en) (Seiko Instruments; granted 2000).
[^ep]: [European Patent Application EP 0918304 A1, Clocking device for swimming race](https://patents.google.com/patent/EP0918304A1/en) (English counterpart of 3002986).
[^splash]: [Swim Wiki, Meet Manager: Release Notes](https://wiki.swimrankings.net/index.php/Meet_Manager:Release_Notes).
[^hytek]: [Hy-Tek, SEIKO PT8000X](https://hytek.active.com/user_guides_html/swmm8/omegapowertime_2.htm) (Meet Manager 8 user guide).
[^gunma]: [Gunma Prefecture, プール電気備品リスト](https://www.pref.gunma.jp/uploaded/attachment/611890.pdf) (2023), items 2, 5 and 6.
