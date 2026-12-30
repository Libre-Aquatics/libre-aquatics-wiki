---
title: Seiko lane box
seoTitle: Seiko lane box for swim timing
description: >-
  The Seiko lane box is a poolside junction box that passes one lane's touch plate, relay
  sensor and backup switch signals to a Seiko printing timer.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Seiko lane box
infobox:
  - label: Manufacturer
    value: '[Seiko](vendors/seiko.md)'
  - label: Part number
    value: '`LB-10M` (current); `LB-90` to `LB-99`, `LB-9S`, `LB-9M` (English range); `LB-70` to `LB-79`, `LB-01` (earlier)'
  - label: Type
    value: Per-lane signal junction box
  - label: Connection
    value: Waterproof connectors; boxes joined in a line to the printing timer
  - label: Used with
    value: '[PT-7000](equipment/swimming/timers/seiko-pt-7000.md), [PT-8000](equipment/swimming/timers/seiko-pt-8000.md) and [PT-9000](equipment/swimming/timers/seiko-pt-9000.md) printing timers'
  - label: Dimensions
    value: 170 W × 50 H × 100 D mm (current)
  - label: Weight
    value: 450 g, plus 230 g cable (current)
  - label: Power
    value: Supplied by the printing timer
  - label: Source
    value: Seiko lane box product page
    href: 'https://www.seiko-stc.co.jp/products/detail/sts_2276.html'
maintenance:
  - task: Trigger the touch plate or grip switch of each lane in lane order, and check the timer printout and the venue display
    intervals: [before-use]
    cite: [jmsa]
---

<!--
Research notes, Seiko lane box. Stub 2026-12-11; built out 2026-12-24.

Versions
  1. Black box. LB-70 to LB-79 by lane, LB-01 for any lane (English comprehensive catalogue 2006,
     printed p. 22). The Japanese catalogues of 2006, 2008-09, 2012-10 and 2014-08 (p. 9) and the
     2021 edition (p. 5) show the same box without a number: 120 x 33.5 x 140 mm, about 600 g with
     cable, 3.8 m cable. Matching the number to those dimensions rests on the shared photograph.
     The 2021 edition is the file captured on 22 August 2021 and, byte for byte, on 29 October 2025
     (PDF created 2017, last modified March 2021). A June 2024 capture was damaged and not read.
     Timer pairing: PT-7000 in the 2006 catalogues; PT-8000 in the 2021 edition, on a
     Chinese-language Seiko page captured in 2016 (which names LB-70 to LB-79) and in the prefectural
     lists below.
     Photograph (2019 capture of lanebox.jpg): top marked R/S and T/P beside two connectors, with
     the captive cable between them and one capped connector on the opposite side. That R/S is the
     relay sensor and T/P the touch plate is read from the letters.
  2. LB-90 to LB-99, LB-9S, LB-9M. English brochure "Aquatic Systems", print code 2022.8, and
     product page sts_1391. No Japanese page found. The brochure says powered by the PT-8000X, the
     product page the PT-8000.
  3. LB-10M. Named only on the backup grip switch page (sts_2280). The lane box page (sts_2276) and
     the December 2025 catalogue give no number, but the size, material and weight agree and both
     web pages use one image file, lanebox_lb10.jpg. The November 2026 revision of the catalogue has the
     same entry.
Changeover in Japan: black box still in the catalogue on 29 October 2025, grey box in the edition
  made on 19 December 2025. First sale dates are not known for any version.

Prefectural lists (reference lists for pool projects, not inventories of installed equipment):
  Aomori 2019, Miyazaki 2020, Saitama 2022 (two), Gunma 2023. All pair the PT-8000 with a ten-lane
  set and LB-01 units. Aomori and Miyazaki print the set as LB-709 (LB70 to LB79). One Saitama list
  (222810/08bessi7.pdf) prints LB00 to LB09 instead, seen nowhere else; possibly an error.
  Other numbers in them, not covered on this wiki when checked: AT-7000B, AT-7000C and AT-8000 (timer
  accessory unit), BA-75 with BA-75BC or BA-75BCA (timer battery and charger), BG-9S (backup system with
  lane boxes and grip switches), SC-12S (10 m cable, SB-70 to PS-1300), SP-300 (start speaker
  system), PF-300 (platform with relay sensor), TF-53 (touch plate fixing).

Patent US 5,349,569 (Seiko Instruments, inventor Hiroshi Tanaka, filed 25 February 1993, granted 20
  September 1994): a per-lane signal distributor feeds main, sub and backup lane boxes, each kind wired in
  series to its own control device. No source ties it to a product number.

Maintenance: no Seiko manual for the lane box was found; the maker's manual index has only
  scoreboards under swimming. The before-meet input test comes from the Japan Masters
  officials' slides (p. 5), whose worked example is the PT-7000.

Not established: connector types and pin-out (IN and OUT look like BNC in the photographs), how lanes
  are encoded (the selector photograph shows S and 0 to 7, the rest hidden by the knob), whether versions can be mixed on one line, what the box marked M in the 2025
  photograph is for, ingress rating, price.

Dead ends: JSF pool approval rules 2024 do not mention lane boxes; the Koriyama and Shobara PDFs
  found by search are unrelated.
-->

The Seiko lane box (レーンボックス) is a junction box placed at the end of a swimming lane, made
by [Seiko](../../../vendors/seiko.md) Time Creation of Tokyo. It takes the signals from the lane's
touch plate and starting block, sorts them by lane, and sends them to the printing timer. One box
is needed for each lane.[^page] Seiko has sold it in at least three case designs since 2006.[^caten][^brochure][^catalogue]

## Role in the timing system

The [deck cabling overview](index.md) covers how lane wiring works in general. In a Seiko system
the lane box stands between the poolside sensors and the timer. The
[touch plate](../touchpad/seiko-aqua-touch-plate.md) reports the swimmer's touch, and the relay
sensor in the [starting block](../starting-blocks/seiko-starting-block.md) reports the moment the
swimmer leaves.[^catalogue] Two of the three designs also accept backup
[grip switches](../semi-automatic/pushbutton/seiko-grip-switch.md).[^enpage][^grip]

The Japan Swimming Federation's 2024 guide to pool facilities includes the lane box in its table of
timing equipment by type of meet. The box has the same mark as the timer itself in every row, from the
Olympic Games to local time trials. The guide says the table shows what is expected for running a meet,
not what a pool needs for approval.[^jsf]

## Models and dimensions

| Design | Part numbers | Case | Size (W × H × D) | Weight | Timer named by the source |
|---|---|---|---|---|---|
| Black box | `LB-70` to `LB-79`, `LB-01` | Black ABS | 120 × 33.5 × 140 mm | About 600 g with cable | `PT-7000`, later `PT-8000` |
| English range | `LB-90` to `LB-99`, `LB-9S`, `LB-9M` | Grey ABS | 140 × 105 × 52 mm | About 0.4 kg | `PT-8000` or `PT-8000X` |
| Current box | `LB-10M` | Dark grey ABS | 170 × 50 × 100 mm | 450 g, cable 230 g | `PT-9000` |

The sizes come from different documents. The black box figures are in the Japanese catalogues from
2006 to 2021, which give no part number.[^catja2006][^cat2014][^cat2021] The numbers
`LB-70` to `LB-79` come from the English catalogue of 2006, which shows the same box but
gives no size.[^caten] For the `LB-90` range, Seiko labels 105 mm as the height and 52 mm as the
depth.[^enpage] Its photographs show the box lying flat with the shortest side upright, so those two
labels appear to be exchanged.[^brochure]

### Black box

The `LB-70` to `LB-79` were sold as a set for ten lanes, and the `LB-01` could be set to any
lane.[^caten][^gunma] The 2006 catalogues show the box with the
[PT-7000](../timers/seiko-pt-7000.md) timer.[^caten][^catja2006] It stayed in use with the
[PT-8000](../timers/seiko-pt-8000.md): a Seiko page archived in 2016 describes that timer and the
`LB-70` to `LB-79` together, and equipment lists for pool projects in several Japanese prefectures
pair the two.[^zh2016][^gunma][^miyazaki] Seiko's Japanese catalogue still showed the black box in
October 2025.[^cat2021]

### LB-90 range

The `LB-90` to `LB-99` are for lanes 0 to 9, the `LB-9S` is a start box, and the `LB-9M` is a
multi-lane type.[^enpage] They appear in Seiko's English brochure of August 2022 and on its English
website, at a time when the Japanese catalogue was still offering the black box.[^brochure][^cat2021]
The two designs were therefore on sale together, and the numbers do not mark a simple succession.
The brochure names the `PT-8000X` as the timer, while the product page says
`PT-8000`.[^brochure][^enpage]

### LB-10M

The grey box now sold in Japan was in the catalogue by December 2025, alongside the
[PT-9000](../timers/seiko-pt-9000.md).[^catalogue] Neither the catalogue nor the product page
numbers it.[^catalogue][^page] Seiko's page for its backup grip switch system calls the box `LB-10M`, with
the same photograph, case size, material and weight.[^grip] It is a multi type that works on any
lane.[^catalogue]

## Design and construction

All three designs are small plastic boxes with a lane number on the lid.[^cat2021][^brochure][^catalogue]
Seiko describes the connectors on the black and current boxes as waterproof but does not name their type or give an ingress
rating.[^cat2014][^page]

The black box has separate connectors marked `R/S` and `T/P`, a cable fixed to the case, and a
further connector on the opposite side.[^photo2019] No grip switch input is marked on it. It could be
mounted inside the `SB-200SL` starting block.[^caten]

On the `LB-90` range the
lid is marked `SB`, `TP`, `IN` and `OUT`, with three grip switch sockets along one side; on the `LB-9S` a plate
covers the place of those sockets.[^enpage]

The current box has the `TP`, `SB`, `IN` and `OUT` connectors on one side.[^page] The other side holds three
capped grip switch connectors and a rotary selector marked `S` and with the lane numbers.[^grip] Its cable
unplugs from the case.[^page] The catalogues picture sets of boxes and cables stored in metal carrying
cases, which Seiko does not number.[^cat2021][^catalogue]

## Connection to the timer

Lane boxes are wired in a line. Seiko's system drawings show the boxes at each end of the
pool joined one to the next, with a single cable from the end of the row to the printing
timer.[^caten][^cat2021] At the other end of the row is a [start box](seiko-start-box.md), which connects
the [electronic starter](../starter/index.md).[^caten][^cat2021] In the 2006 drawing a
[terminator](seiko-lane-box-terminator.md) is attached to the start box.[^caten] In the current system an `LB-10M`
does the start box's job, and Seiko counts it among the lane boxes.[^grip]

The `LB-90` range and the `LB-10M` draw their power from the printing timer.[^enpage][^grip] Seiko does not state the supply for the black box.

### Backup timing

An `LB-90` box takes five signals: one touch pad, one relay sensor and three grip
switches.[^enpage] The current Japanese system separates the two jobs. One row of boxes carries
the touch plates and blocks to the main timer, and a second row carries the grip switches to a backup
timer.[^catalogue][^grip] For ten lanes, the backup row uses twelve `LB-10M` boxes (lanes 0 to 9, a
start box and a spare) and thirty grip switches.[^grip]

A Seiko Instruments patent filed in 1993 describes a similar arrangement. Each lane has main, sub and
backup lane boxes, and boxes of the same kind are connected in series to their own control
device, so a fault in one line does not lose the times.[^patent] The patent does not name a
product.

Equipment lists from Saitama Prefecture show two other backup parts used in `PT-8000` systems: a [`BG-9S`](../semi-automatic/seiko-bg-9s.md)
set of backup lane boxes and grip switches, and the `CB-70`
[three-to-one converter](seiko-cb-70-converter.md).[^saitama][^saitama2]

## Care and maintenance

No Seiko care instructions for the lane box were found. The Japan Masters Swimming Association's
training slides for timing operators call for an input test before a meet begins. The operator triggers the
touch plates or grip switches in order from lane 1, or lane 0 where it is used, and checks the printout
and the display. One purpose of the test is to find lane boxes set out in the wrong
position.[^jmsa]

## Specifications

This section lists the figures Seiko publishes for the current box and the black box.

Current lane box:[^page][^grip]

| | |
|---|---|
| Part number | `LB-10M` |
| Material | ABS resin, dark grey |
| Connectors | Waterproof |
| Dimensions | 170 W × 50 H × 100 D mm, without protrusions |
| Weight | 450 g (box), 230 g (cable) |
| Cable | 3.7 m |
| Power | From the `PT-9000` |
| Certifications | World Aquatics rules; Japan Swimming Federation Class AA and Class A (as stated by Seiko) |

Black box:[^cat2021][^caten]

| | |
|---|---|
| Part number | `LB-70` to `LB-79`, `LB-01` |
| Material | ABS resin, black |
| Connectors | Waterproof |
| Dimensions | 120 W × 33.5 H × 140 D mm, without protrusions |
| Weight | About 600 g, with cable |
| Cable | 3.8 m |

## Part numbers and accessories

- `LB-10M`: current box for any lane, also used as the start box.[^grip]
- `LB-90` to `LB-99`, `LB-9S`, `LB-9M`: numbered lane boxes, start box and multi-lane box of the
  English range.[^enpage]
- `LB-70` to `LB-79`, `LB-01`: earlier numbered boxes and the any-lane box.[^caten]
- [Grip switches](../semi-automatic/pushbutton/seiko-grip-switch.md): `GS-51`, `GS-52` and `GS-53`
  for the `LB-90` range, `GS-72` for the `LB-10M`.[^enpage][^grip]
- [Start box](seiko-start-box.md) `SB-70`: listed with the `PT-8000`.[^saitama2]
- [Connector boxes](seiko-connector-box.md): panels for signals and power, built to suit the
  venue.[^catalogue]

## See also

- [Seiko grip switch](../semi-automatic/pushbutton/seiko-grip-switch.md): the backup button that plugs into the lane box
- [Seiko AQUA Touch Plate](../touchpad/seiko-aqua-touch-plate.md): the touch plate it connects
- [Seiko starting block](../starting-blocks/seiko-starting-block.md): the block with the relay sensor
- [SWT3 swim terminal](alge-swt3.md): the ALGE-Timing lane terminal
- [Deck cabling](index.md): the deck cabling overview
- [Seiko](../../../vendors/seiko.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^page]: [Seiko Time Creation, レーンボックス](https://www.seiko-stc.co.jp/products/detail/sts_2276.html) (Japanese product page).
[^catalogue]: [Seiko Time Creation, Swimming Systems Catalogue](https://www.seiko-stc.co.jp/products/uploads/pdf/s_swimming_c.pdf) (December 2025), pp. 3, 4, 5 and 8.
[^grip]: [Seiko Time Creation, バックアップ用グリップスイッチシステム](https://www.seiko-stc.co.jp/products/detail/sts_2280.html) (`LB-10M` details and system drawing).
[^enpage]: [Seiko Time Creation, Lane Box LB-90～99, LB-9S, LB-9M](https://www.seiko-stc.co.jp/e/products/detail/sts_1391.html) (English product page).
[^brochure]: [Seiko Time Creation, Aquatic Systems](http://web.archive.org/web/20230421101643/https://www.seiko-sts.co.jp/e/uploads/docs/swimming_e.pdf) (August 2022), pp. 2 and 6 (Internet Archive copy).
[^caten]: Seiko, SEIKO Sports Timing Systems Comprehensive Catalogue (English, 2006), pp. 18, 19, 22 and 24.
[^catja2006]: Seiko, SEIKO Swimming Systems Catalogue (Japanese, undated edition of about 2006), pp. 4 and 9.
[^cat2014]: [Seiko, Swimming Systems Catalogue (August 2014 edition)](http://web.archive.org/web/20170830015614/http://www.seiko-sts.co.jp/catalog/pdf/s_swimming_c.pdf), p. 9 (Internet Archive copy).
[^cat2021]: [Seiko, Swimming Systems Catalogue (2021 edition)](http://web.archive.org/web/20251029151113/https://www.seiko-stc.co.jp/products/uploads/pdf/s_swimming_c.pdf), pp. 3, 4 and 5 (archived October 2025).
[^photo2019]: [Seiko, lane box photograph](http://web.archive.org/web/20190518201625/https://www.seiko-sts.co.jp/products/uploads/images/lanebox.jpg) (Internet Archive copy, May 2019).
[^zh2016]: [Seiko, 游泳比賽用自動判定計時系統](http://web.archive.org/web/20160327210007/http://www.seiko-sts.co.jp/ch-h/products/sports/swimming-systems/swimming-timing/swimming_tim.html) (Internet Archive copy, March 2016).
[^gunma]: [Gunma Prefecture, プール電気備品リスト](https://www.pref.gunma.jp/uploaded/attachment/611890.pdf) (2023), items 1, 3 and 4.
[^miyazaki]: [Miyazaki Prefecture, プール電気備品リスト](https://www.pref.miyazaki.lg.jp/documents/55284/55284_20201102114853-1.pdf) (2020), items 1, 7 and 8.
[^saitama]: [Saitama Prefecture, プール電気備品リスト](https://www.pref.saitama.lg.jp/documents/226818/057.pdf) (December 2022), item 18.
[^saitama2]: [Saitama Prefecture, プール電気備品リスト](https://www.pref.saitama.lg.jp/documents/222810/08bessi7.pdf) (September 2022), items 1, 6 and 16.
[^jsf]: [Japan Swimming Federation, 公認プール施設要領 2024](https://aquatics.or.jp/assets/files/pdf/pages/about/rule/r_pool20240401.pdf), p. 8, table 1.
[^jmsa]: [Japan Masters Swimming Association, 2022年競技役員講習会 機械操作](https://masters-swim.or.jp/pdf/lecture/2022%E5%B9%B4%E7%AB%B6%E6%8A%80%E5%BD%B9%E5%93%A1%E8%AC%9B%E7%BF%92%E4%BC%9A_%E6%A9%9F%E6%A2%B0%E6%93%8D%E4%BD%9C.pdf) (2022), slide 5.
[^patent]: [US Patent 5,349,569, Timing system for swimming race](https://patents.google.com/patent/US5349569A/en) (Seiko Instruments; granted 1994).
