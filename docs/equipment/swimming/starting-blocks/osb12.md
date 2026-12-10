---
title: Swiss Timing OSB12
description: >-
  The OSB12 is a Swiss Timing (Omega) starting platform with an adjustable inclined footrest,
  made to bolt onto an existing starting block, with or without relay break detection.
updated: 2026-11-25
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: OSB12
infobox:
  - label: Manufacturer
    value: '[Swiss Timing](vendors/swiss-timing.md)'
  - label: Part number
    value: '`3454.702.TS.BL` (with RBD, datasheet); `3454.951`, `3454.961` (dealers); platform `3454.041`'
  - label: Type
    value: '[Retrofit top](equipment/swimming/starting-blocks/index.md#retrofit-tops) with footrest, for fitting to an existing block'
  - label: Platform
    value: 740 mm long, adjustable footrest (200 mm in 5 steps)
  - label: Relay detection
    value: Optional RBD contact, normally open, 13–18 kg actuation
  - label: Connection
    value: Two-pole cable from the RBD
  - label: Dimensions
    value: 740 × 520 × 38 mm (165 mm high at the footrest)
  - label: Weight
    value: 21.2 kg (RBD), 19.5 kg (standard) per the manual; 22 kg per the datasheet
  - label: Introduced
    value: '2009'
  - label: Manual
    value: OSB12 Swimming Starting Block User's Manual (3454.507.02)
maintenance:
  - task: Check the relay break sensor. The buzzer stays silent unloaded and sounds at 13–18 kg on the dynamometer
    when: Blocks with relay break detection
    intervals: [before-use]
    cite: [quantum, manual]
    supplies: [st-buzzer, st-dynamometer]
  - task: Clean the block, relay sensor included, with fresh water and a cloth. Detergents and abrasives are ruled out
    intervals: [after-use]
    cite: [quantum]
    supplies: [clean-cloth]
  - task: Wash the block inside and out with fresh water, without taking it apart, and dry it with a clean cloth
    intervals: [weekly]
    cite: [manual, maint]
    supplies: [clean-cloth]
  - task: Clean the platform with soft water and take off any oxidation deposits
    intervals: [monthly]
    cite: [manual]
  - task: Take off the top and clean the block thoroughly, then renew the B 431 silicone
    intervals: [several-times-a-year]
    cite: [manual, maint]
    supplies: [stainless-tools, st-silicone-b431]
    note: How often depends on how dirty the stainless steel gets.
  - task: Check the cable connections
    intervals: [six-monthly]
    cite: [manual]
  - task: Check that the platform and footrest are fixed rigidly
    intervals: [yearly]
    cite: [manual]
---

<!--
Research notes, OSB12. Stub created 2026-10-14 while building out osb14.md; built out the same
day after the OSB11 article.

Held and read in full (sources/vendors/swiss-timing/touchpads-deckplates/ unless noted):
  - swiss-timing-osb12-user-manual-3454.507.02 (v1.4, March 2020), extraction read and pages
    rendered with PyMuPDF. Platform only. RBD build: platform 3454.041, complete RBD 3454.600,
    intermediate plate 3393.024; standard build: 3454.041, intermediate plate 3454.019 and
    3393.024. Fixing kit: drilling gauge 3454.018, drill 8 mm 9051.9806, six M6 x 15 pegs
    9039.8579, six A4 M6 washers 9582.1504, six A4 M6 x 20 hex screws 9507.1566. Fig. 2.1
    drawing: platform fixed to a block of concrete, steel or plastic; six screws in two rows 200
    mm apart, spaced 120, 260 and 255 mm along the platform; holes 8 mm, 60 mm deep, and a "6mm
    Minimum" label whose reference is unclear; a second detail shows the screws through-bolted
    with M6 nuts and washers (probably for steel or plastic blocks, not stated). FINA labels on
    the drawing: 750 mm max platform height above water, backstroke grip 300 min / 600 max, 10
    degree max slope; 45 mm at the rear; a 10 mm dimension at the front edge near the OCP5
    touchpad, meaning unclear; 2500 mm lane spacing. Spec table: 740 x 520 x
    38 mm (165 with footrest), 21.2 kg RBD and 19.5 kg simple, white RAL 9010 with dark blue
    non-slip surface, RAL 5002 then 5017 from 2019, N.O. contact, 13-18 kg, two-pole plug about
    140 cm (RBD only; greyed for Simple). Top view shows footrest guide marks 1-4. Service:
    monthly clean with soft water and removal of oxidation deposits, cables every six months,
    platform and footrest fixing yearly (the only OSB manual with a monthly step). Same
    sensitivity procedure as the OSB11/14 (0.16 mm per facet, back off four facets). Footrest
    removal: six screws on the platform, footrest to position 3, four side screws. Shared
    maintenance chapter names the OSB14. Intro text shared with OSB11 and misprints OBS12.
    Version history: 1.0 05/11/09; 1.1 20/02/14 maintenance chapter; 1.2 24/04/14 action force
    corrected in chapters 3, 4.2, 4.7; 1.3 26/06/14 B 431 silicone; 1.4 18/03/20 RAL 5017.
  - swiss-timing-osb12-datasheet-v1-2019 (OSB12_anTiSlip V1/03-2019): fits almost any existing
    block; fibreglass, 22 kg; 740 x 520; RBD N.O. 100 mA / 12 V on two banana plugs; RoHS, FINA
    approved; upgradeable; articles 3454.702.TS.BL (RBD) and "3454.9703.TS.BL" (standard, a
    likely misprint); colour variants labelled 3454.702-3.TS RD/IV/BK/GY/BL. Page 2 heading
    reads "Available OSB11 starting blocks sets" over 3454.954-960.TS (RBD) and 3454.964-970.TS
    (simple), numbers that differ from the OSB11 datasheet's 3454.904-920, so these are taken to
    be OSB12 sets under a wrong heading. Its own marketing text is the OSB11 text.
  - swiss-timing-aqu-concept-0017.509.02 3.2.5 (drawing): 740 x 518 platform, footrest 125 mm
    high, 45 mm at the front lip; block of concrete, steel or plastic; same FINA labels.
  - swiss-timing-osb14-user-manual-3454.519.02: OSB14 uses platform 3454.041 named "Platform
    OSB12 with footrest".
  - sources/vendors/colorado-time-systems/relay-judging/: F955 (Rev. 201108) RJPLD-2016 / RJPD-2016
    strap on to OSB11 and OSB12 blocks, straps threaded between block surface and footrest
    (confirms the Omega footrest design); F975 and F976 (Rev. 201303) RJPLD-OSB12 hooks over the
    front edge of "OSB12 track start blocks" and bolts through two 7 mm holes with M6 hardware.
    F975 also misspells the model OBS12. Already covered on relay-judging/cts.md; no new stub.
Web (2026-10-14):
  - AVK Group listing (avkgroup.at/catalog/3454.961/): titled OSB 12, part shown as
    3454.951.TS.BL while the URL uses 3454.961; fibreglass, 22 kg, 740 x 520; fits almost any
    existing block. Numbers do not match the datasheet; unresolved.
  - Swimsystems projects: Aq-Va-Kul, Malmö, an Omega OSB12 top with RBD on an existing block (no
    year).
  - Matúš, Ružbarský, Vadašová, Čech, IJERPH 18(24) 13156 (2021), doi 10.3390/ijerph182413156,
    PMC8700779 (abstract and intro/methods via PMC): 20 female swimmers, University of Prešov;
    kick plate positions 1-5; best results with the dominant leg at the front edge, kick plate at
    positions 3-4, neutral or rear-weighted stance. Intro gives OSB11 (not OSB12) geometry.
  - Matúš et al., Sports 12(2) 42 (2024), doi 10.3390/sports12020042: 15 swimmers; narrow foot
    stance faster than wide; recommends marking the centre of the block and the backrest.
  - Matúš et al., Frontiers in Sports and Active Living 7 (2026) 1720289, doi
    10.3389/fspor.2025.1720289, PMC12815831: compares a prototype "double kick start" (DKS)
    block (Slovak patent SK 288741, not World Aquatics approved, so training only) with the
    OSB12 in Prešov's 6-lane pool; describes the OSB12 as Swiss Timing, 740 x 520 x 38 mm,
    inclined 5 degrees, kick plate at 30 degrees with five positions over 200 mm; its discussion
    gives about 10 degrees instead. The DKS is a university prototype, so it is named here only
    and gets no stub.
  - Patent: Swiss Timing and AVK call the platform patented; no number found.
Dead ends: Swiss Timing manual URL (Instruction_Manuals/3454.507.02.pdf) returns 404.
Still open: what blocks it was first fitted to in 2009; the standard article number; the
AVK 3454.951/961 number (largely answered: Australasia Sports Timing, SKU 01423, checked
2026-10-14, lists 3454.951 with RBD and 3454.961 simple, and the same 3454.956-970 sets, so the
datasheet's 3454.9703 is most likely a corruption of 3454.961 or 3454.970).
-->

The OSB12 is a swimming starting platform made by [Swiss Timing](../../../vendors/swiss-timing.md)
and sold under the Omega name. It is a platform with an adjustable inclined footrest, sold
without a block of its own, that bolts onto an existing starting block so that a pool can offer
the kick start without replacing its blocks.[^manual][^datasheet] Like the
[OSB11](osb11.md), it is built either as a standard platform or with a relay break detection
(RBD) contact for judging relay take-offs.[^manual] The same platform, part `3454.041`, is the
top of the [OSB14](osb14.md).[^osb14m]

## Role in the timing system

This section places the platform in a Swiss Timing installation; starting blocks in general are
covered in the [starting blocks overview](index.md).

The RBD version of the OSB12 gives an existing block the same relay contact as the
[OSB11](osb11.md#role-in-the-timing-system); the standard version has no electrical
function.[^manual][^datasheet] Because the platform goes onto someone else's block, the manual
says nothing about deck plates or in-block loudspeakers. Its only connection detail is the RBD
lead, a cable of about 140 cm with a two-pole plug.[^manual]

Colorado Time Systems makes relay judging platforms to fit Omega footrest blocks. Its
RJPLD-2016 straps onto OSB11 and OSB12 blocks, its straps threaded under the footrest. A
separate RJPLD-OSB12 hooks over the front edge of an OSB12 and is bolted through two holes
drilled at the rear.[^f955][^f976] Both are described on the
[Colorado Time Systems RJP](../relay-judging/cts.md) page.

## History

This section covers the platform's place in the Omega line.

The OSB12 manual was first issued in November 2009, two months before the first edition of the
OSB11 manual in January 2010.[^manual][^osb11m] Both followed FINA's April 2008 approval of
starting platforms with an adjustable back plate.[^fina2008] The OSB12 has carried the same
marketing text as the OSB11: Swiss Timing calls the footrest a patented feature, says the rear
knee drives the start at a 90° angle, and says tests with top swimmers produced faster races
than a conventional block.[^manual][^datasheet] These are Swiss Timing's claims, and its
documents give no patent number.

In 2014 Swiss Timing put the OSB12 platform on a new, narrower base to make the OSB14.[^osb14m]
Distributors sell the OSB12 as the option for a pool whose blocks only need a new top. Its
Scandinavian and Benelux distributors describe it that way, and say the RBD version meets FINA's
competition requirements.[^swimprod][^varioplay] The Swedish distributor lists one such
retrofit, an OSB12 top with RBD fitted to an existing block at the Aq-Va-Kul pool in
Malmö.[^swimsystems]

## Design and construction

This section describes the platform and its layers.

The platform is 740 mm long and 520 mm wide, 38 mm thick, and 165 mm high at the
footrest.[^manual] Its footrest sits at the back and can be moved over 200 mm in five steps, or
taken off with ordinary tools.[^datasheet][^matus26] The datasheet gives fibreglass as the
material and lists an anti-slip top.[^datasheet]

The platform sits on intermediate layers. On the RBD version these are the RBD assembly, part
`3454.600`, and an intermediate plate, part `3393.024`. On the standard version a second plain
plate, part `3454.019`, takes the place of the RBD.[^manual] The RBD assembly is the one used in
the OSB11 and OSB14.[^osb11m][^osb14m] Swiss Timing says a standard platform can be converted to
RBD later.[^datasheet]

Unlike the OSB11 and OSB14, the OSB12 has no fixed slope of its own: it follows the top of the
block it is bolted to. Swiss Timing's drawing marks FINA's maximum of 10°.[^manual] A 2026
study of an OSB12 at the University of Prešov describes it as inclined at 5° in its methods but
at about 10° in its discussion.[^matus26]

The manual gives the colours as a white platform, RAL 9010, with a non-slip surface in dark
blue. The blue changed from RAL 5002 to RAL 5017 in 2019.[^manual] The datasheet makes RAL 5017
the standard and offers red, ivory, black and grey.[^datasheet] The
[OBL2 Pro Backstroke Ledge](../backstroke-start/swiss-timing.md) is made to fit the
OSB12.[^obl2]

## Relay break detection

This section covers the RBD contact.

The RBD assembly, its 13–18 kg setting and the buzzer-and-dynamometer adjustment are the same as
on the OSB11, described in the [OSB11 article](osb11.md#relay-break-detection).[^manual][^osb11m]
On the OSB12 the platform has to be lifted off before the adjusting screws can be reached.[^manual]
The OSB12 manual's version history records a correction to the force figures in April 2014,
three years after the OSB11 manual logged its own change to the action force.[^manual][^osb11m] The datasheet rates the contact at
100 mA and 12 V at most.[^datasheet]

## Mounting on an existing block

This section covers fitting the platform to a block.

Swiss Timing says the OSB12 can be adapted to almost any kind of existing block.[^datasheet]
Its drawing shows the platform on a block of concrete, steel or plastic, held by six M6 stainless
screws in two rows 200 mm apart.[^manual][^concept] A drilling gauge, part `3454.018`, marks the
holes. In concrete they are drilled at 8 mm to a depth of 60 mm and take M6 anchor pegs. The
drawing also shows a through-bolted version with nuts and washers under the top.[^manual] The
same drawing places the block behind an [OCP5 touchpad](../touchpad/ocp5.md) on the
wall.[^manual]

The finished block must still meet the World Aquatics limits set out in the
[starting blocks overview](index.md#governing-body-requirements). The OSB12's 740 × 520 mm top
meets the size rule on any block, but the height and slope depend on the block
underneath.[^manual]

## Care and maintenance

This section summarizes the OSB12's service schedule.

The OSB12 manual asks for more frequent attention than the block manuals. The platform is to be
cleaned every month with soft water and any oxidation deposits removed. The cable connections
are checked every six months, and the fixing of the platform and footrest once a
year.[^manual] The rest of its maintenance chapter is the stainless-steel cleaning text shared by
all the OSB blocks, summarized in the [OSB11 article](osb11.md#care-and-maintenance).[^manual][^maint]

To take the footrest off, the six screws on the platform are removed, the footrest is set to
position 3, and the four side screws are undone.[^manual]

The Quantum software manual asks for more. It has the blocks, relay sensor included, cleaned with
fresh water and a cloth weekly and after every use, and their sensors calibrated before
use.[^quantum]

## Research on starts from the platform

This section summarizes independent studies that used the OSB12; the kick start technique itself
is covered in the [starting blocks overview](index.md#the-kick-start).

Researchers at the University of Prešov in Slovakia have used OSB12 platforms in a series of
kick start studies. In a 2021 study of 20 young female swimmers, starts were quicker to 2 m and
5 m when the dominant leg was at the front edge. Most swimmers did best with the footrest at
positions 3 or 4 and a neutral or rear-weighted stance.[^matus21] A 2024 study of 15 swimmers
found a narrow foot stance faster to 5 m than a wide one. It suggested marking the centre of the
platform and footrest to help swimmers place their feet.[^matus24] A 2026 study compared the
OSB12 with a prototype training block and reported a block time of about 0.78 s for starts from
the OSB12.[^matus26]

## Compared with the OSB11 and OSB14

This section sets out how the platform relates to the two full blocks.

The OSB11 has its own platform, part `3454.012`, built into a 570 mm wide body with a fixed 9°
slope. The OSB14 carries the OSB12 platform itself on a base with a 200 × 320 mm
footprint.[^osb11m][^osb14m] The OSB12 has neither body nor base. It weighs 21.2 kg with RBD,
against 47 kg for the OSB11 and 29 kg for the OSB14 in their manuals.[^manual][^osb11m][^osb14m]
All three share the RBD assembly, the 13–18 kg setting and the 200 mm footrest
travel.[^manual][^osb11m][^osb14m]

## Specifications

This section lists the figures given by Swiss Timing; where the manual and the datasheet differ,
both are shown.

| Specification | Value |
|---|---|
| Platform | 740 × 520 × 38 mm; 165 mm high at the footrest[^manual] |
| Footrest | Adjustable over 200 mm in 5 steps[^datasheet][^matus26] |
| Slope | Set by the block it is fitted to; 10° maximum (FINA)[^manual] |
| Weight | 21.2 kg (RBD) and 19.5 kg (standard) in the manual; 22 kg in the datasheet[^manual][^datasheet] |
| Material | Fibreglass[^datasheet] |
| Colours | Platform white RAL 9010, blue non-slip surface RAL 5017 since 2019 (RAL 5002 before); red, ivory, black, grey optional[^manual][^datasheet] |
| RBD contact | Normally open, closes at the start; 100 mA, 12 V maximum[^manual][^datasheet] |
| RBD actuation force | 13–18 kg[^manual] |
| RBD connection | Cable with a two-pole plug, about 140 cm (manual); cable with two banana plugs (datasheet)[^manual][^datasheet] |
| Fixing | Six M6 × 20 stainless screws[^manual] |
| Certification | FINA approved; RoHS compliant (Swiss Timing)[^datasheet] |

The manual's table gives the contact, force and connection figures for the RBD version only.
The Swimming Concept drawing gives the platform width as 518 mm.[^manual][^concept]

## Part numbers and accessories

This section lists the part numbers Swiss Timing gives for the platform and its fittings.

| Part | Description |
|---|---|
| `3454.702.TS.BL` | OSB12 with RBD, blue[^datasheet] |
| `3454.9703.TS.BL` | OSB12 standard, as printed in the datasheet[^datasheet] |
| `3454.951` | OSB12 with RBD, as listed by dealers[^ast][^avk] |
| `3454.961` | OSB12 standard, as listed by dealers[^ast] |
| `3454.954`–`3454.960.TS` | Sets of 4, 5, 6, 8 or 10 with RBD[^datasheet] |
| `3454.964`–`3454.970.TS` | Sets of 4, 5, 6, 8 or 10 standard[^datasheet] |
| `3454.041` | Platform with footrest[^manual] |
| `3454.600` | Complete RBD assembly[^manual] |
| `3454.019` | Intermediate plate, standard version[^manual] |
| `3393.024` | Intermediate plate, both versions[^manual] |
| `3454.018` | Drilling gauge[^manual] |
| `9051.9806` | 8 mm drill[^manual] |
| `9039.8579` | M6 × 15 anchor peg[^manual] |
| `9582.1504` | A4 M6 washer[^manual] |
| `9507.1566` | A4 M6 × 20 hex screw[^manual] |
| `9051.1015` | Dynamometer for RBD calibration[^datasheet] |

The standard article number `3454.9703.TS.BL` does not follow the pattern of the others and is
probably a misprint. The datasheet's colour pictures label every colour `3454.702-3.TS`.[^datasheet]
An Australian dealer gives the article numbers as `3454.951` with RBD and `3454.961` standard,
which matches the `3454.951`/`3454.961` pair on the Austrian listing.[^ast][^avk]
The set numbers appear under a heading that names the OSB11, but they differ from the OSB11's own
set numbers.[^datasheet][^osb11ds] The Australian dealer lists the same set numbers.[^ast]

## See also

- [OSB11](osb11.md): the full block with its own footrest platform
- [OSB14](osb14.md): the block built on the OSB12 platform
- [OSB9](osb9.md): the earlier Swiss Timing block
- [Colorado Time Systems RJP](../relay-judging/cts.md): relay judging platforms made to fit the OSB12
- [OBL2 Pro Backstroke Ledge](../backstroke-start/swiss-timing.md): the backstroke ledge made for it
- [Omega OSB6](../relay-judging/osb6.md): the first Omega block with a relay contact
- [Starting blocks](index.md): the starting blocks overview, including [retrofit tops and other add-ons](index.md#add-ons)
- [Swiss Timing](../../../vendors/swiss-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [Swiss Timing, OSB12 Swimming Starting Block User's Manual (3454.507.02, v1.4, March 2020)](https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3454.507.02_OSB12_User_Manual.pdf).
[^datasheet]: [Swiss Timing, OSB12 Swimming Starting Platform datasheet (V1, 03-2019)](https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_AQ_OSB12_anTiSlip_0519_EN.pdf).
[^osb11m]: [Swiss Timing, OSB11 Swimming Starting Block User's Manual (3454.504.02, v1.8, December 2022)](https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3454.504.02_OSB11_User_Manual.pdf).
[^osb11ds]: [Swiss Timing, OSB11 Swimming Starting Block datasheet (V3, 03-2019)](https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_AQ_OSB11_anTiSlip_0519.pdf).
[^osb14m]: [Swiss Timing, OSB14 Swimming Starting Block User's Manual (3454.519.02, v1.4, March 2020)](https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3454.519.02_OSB14_User_Manual.pdf).
[^concept]: [Swiss Timing, Swimming Concept: Quantum / OSB with footrest (0017.509.02, v4.9, January 2017)](https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/0017.509.02_AQU_Concept.pdf), 3.2.5.
[^maint]: [Swiss Timing, Maintenance and Prevention for OSB Starting Block (3454.517, revision B, September 2025)](https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3454.517_OSB_Maintenance_Procedure.pdf).
[^obl2]: [Swiss Timing, OBL2-PRO Omega Backstroke Ledge User's Manual (3454.521.02)](https://resources.fina.org/fina/document/2021/01/12/74da06fc-1f8a-4f5d-af57-4149ae1fb513/omega_backstroke_ledge_user_manual.pdf).
[^fina2008]: [World Aquatics, PR19: FINA, first International Federation to approve the new WADA Code](https://www.worldaquatics.com/news/1914263/pr19-fina-first-international-federation-to-approve-the-new-wada-world-anti-doping-code-) (7 April 2008).
[^f955]: [Colorado Time Systems, Relay Judging Platform (RJPLD-2016/RJPD-2016) Mounting Instructions (F955, Rev. 201108)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Relay%20Judging/RJPLD-2016MountingInstF955.pdf).
[^f976]: [Colorado Time Systems, Attaching RJPLD-OSB12 Relay Judging Platforms (F976, Rev. 201303)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Relay%20Judging/RJPLD-OSB12mountinginstructions_F976.pdf).
[^swimsystems]: [Swimsystems, Projects](https://swimsystems.se/en/projects/) (Aq-Va-Kul, Malmö).
[^avk]: [AVK Group, Swimming starting platform OSB 12](https://www.avkgroup.at/catalog/3454.961/).
[^matus21]: [Matúš et al., Leg dominance and OSB12 kick start performance in young swimmers](https://doi.org/10.3390/ijerph182413156) (IJERPH, 2021).
[^matus24]: [Matúš et al., Foot placement in the basic position on the start block OSB12](https://doi.org/10.3390/sports12020042) (Sports, 2024).
[^matus26]: [Matúš et al., 5-m start kinematics on the new double kick start block](https://doi.org/10.3389/fspor.2025.1720289) (Front Sports Act Living, 2026).
[^ast]: [Australasia Sports Timing, OSB12 Starting Block top](https://www.sportstiming.com.au/shop/Aquatic+Sports/Swimming/OSB12+Starting+Block+top%3Fsku=01423.html).
[^swimprod]: [Swim Systems Scandinavia, Omega starting blocks and platform](https://swimsystems.se/en/products/starting-blocks-and-accessories/omega-starting-blocks-and-platform/).
[^varioplay]: [Varioplay, Starting blocks and accessories](https://varioplay.nl/en/products/starting-blocks-and-accessoires/).
[^quantum]: Swiss Timing, Quantum Swimming Software User's Manual (3480.509.02, version 1.4, October 2019), 8.1.4.
