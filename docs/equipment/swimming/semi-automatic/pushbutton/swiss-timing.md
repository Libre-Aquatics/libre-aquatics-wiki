---
title: Swiss Timing OIT3 Pushbutton
seoTitle: Swiss Timing OIT3 backup pushbutton
description: >-
  The OIT3 is a Swiss Timing judge's pushbutton sold under the Omega name, with a 3 m coiled
  cable, used for backup times on Quantum and PowerTime systems.
updated: 2026-12-12
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: OIT3 Pushbutton
infobox:
  - label: Manufacturer
    value: '[Swiss Timing](vendors/swiss-timing.md) (Omega brand)'
  - label: Part number
    value: '`2872.003` (written `2872-003` in older Omega lists)'
  - label: Type
    value: Hand-held judge's backup pushbutton
  - label: Contact
    value: Normally open
  - label: Cable
    value: 3 m, coiled
  - label: Connector
    value: Banana plugs
  - label: Used with
    value: '[Quantum](equipment/swimming/timers/quantum.md) harness, [PowerTime](equipment/swimming/timers/powertime.md), [PowerTime II](equipment/swimming/timers/powertime-ii.md)'
  - label: Status
    value: Listed in Swiss Timing documents from 2013 to 2019
maintenance:
  - task: Test each button before the session
    intervals: [before-use]
    cite: [sw]
  - task: Unplug the banana plugs, wipe the button with a damp cloth and leave it to dry on its own, then coat the plugs with silicone paste
    intervals: [after-use]
    cite: [sw, odb10]
    supplies: [clean-cloth, st-silicone-b431]
---

<!--
Research notes, OIT3 pushbutton. Stub surfaced 2026-10-08 while building out
quantum-mobile-harness.md; built out 2026-12-12 after the SEO report of that date found
Bing queries for "swiss timing oit3" and "swiss timing oit3-1t".

Held sources read for this page (all Swiss Timing unless noted):
  - Quantum Mobile Harness user manual 3480.500.02, v1.0 and v1.1: the harness joins the touchpad,
    block and pushbuttons of a lane to the Quantum; banana sockets coded by colour, yellow for the
    OCP5, white for the OSB11, red for the OIT3; a figure shows a module wired with three buttons.
    Verified.
  - Aquatics harness datasheet HARNESS_3480_1303 (2013): kit list gives one "individual pushbutton
    OIT3-1T", 2872.003, per lane, with 25 m cables 1892.025 and silicone paste 9038.7047.
    Verified. The suffix 1T is not explained anywhere found.
  - Quantum-Swimming user manual 3480.509.02, section 5.2.2: the pool configuration screen asks
    which devices, pushbuttons included, sit on each module. Section 8.1.5: test the buttons
    before use, wipe with a damp cloth and let them dry; nothing inside the OIT3 can be serviced.
    Section 8.1 is headed as maintenance after or before events. Verified.
  - ODB10-SW user manual 3494.501.02, section 5.2.1: after meets, unplug the peripherals' banana
    plugs (the OIT among them) and grease them with silicone paste 9038.7047, the B 431 paste
    supplied. Verified. The 2013 harness datasheet names the paste Rhodorsil; both carry the same
    part number.
  - Swimming Concept 0017.509.02: backup in semi-automatic mode with one, two or three
    pushbuttons. Verified.
  - PowerTime II datasheet 3434.525.02: 2872.003 listed as the Omega OIT3 pushbutton, normally
    open. PowerTime II general user manual 3462.501.02, section 3.1: contact type must be set to
    match the button, or the device records the release rather than the press, an error of
    several tenths; its accessory table lists 2872.003 as a pushbutton on a 3 m coiled cable.
    Verified. The Swiss Timing TOP-8 3.2 manual (3462.511.02) does not list the button.
  - Omega OSM 6 manual 3085-503 (1980s): one backup pushbutton per lane in the automatic
    programs and three in the manual program, but no button model is named. So the OIT3 cannot
    be traced back to the OSM 6 from held sources.
  - ARES 21 swimming manuals 3330.560.02: "pushbutton" there means on-screen buttons only.

Online, read 2026-12-12:
  - Omega Electronics, User Manual TOP-8 3361-511-02 v2.0 (dealer copy at capanni.it, same
    document as the ManualZilla copy cited on oit8.md): parts table with the OIT8 on a 5 m cable,
    2872-008, and the OIT3 on a 3 m coiled cable, 2872-003. Verified.
  - Swiss Timing, Timing & Scoring System datasheet for cross country and biathlon (12-2015;
    the swisstiming.com link now returns a not-found page, Internet Archive copy of
    November 2023 read): lists the Omega OIT3 with a 3 m coiled cable, a normally open contact
    and banana plugs. Verified.
  - AVK Group listing for the OIT5, 3498.701: red judge's button, open at rest, banana
    connectors, 1.25 m coiled cable, IP67, said to meet FINA requirements; suggested for manual
    finishes, manual relay take-off checks and backup to touchpads, and for athletics,
    cross country, biathlon and short track. Verified. A Russian distributor's listing of the
    Swiss Timing harness names an OIT5 button for each block, where the 2013 Swiss Timing
    datasheet names the OIT3-1T. Whether the OIT5 replaced the OIT3 in the harness kit is not
    established.

Not established: housing size and weight, switch rating, the meaning of 1T, first and last
year of sale, and whether the current Quantum kit still ships the OIT3.

Sources: those above, plus the footnotes below.
-->

The OIT3 is a hand-held judge's pushbutton made by [Swiss Timing](../../../../vendors/swiss-timing.md)
and sold under the Omega name. A timekeeper presses it when a swimmer finishes, and the press
gives the lane a backup time if the touchpad misses the touch. Swiss Timing lists it as
part `2872.003`, with a normally open contact, a 3 m coiled cable and banana
plugs.[^ptds][^xc] It is the button supplied with the
[Quantum Mobile Harness](../../deck-cabling/quantum-mobile-harness.md) and listed as an
accessory for the PowerTime timers.[^ds2013][^general] The
[pushbuttons overview](index.md) covers how backup buttons are used and how their times are
applied.

## Design and variants

The OIT3 has a normally open contact: the circuit closes while the button is held down and
opens again on release.[^ptds][^general] Its cable is 3 m long and coiled, and ends in banana plugs that
fit the sockets of Swiss Timing's harness modules and deck plates.[^general][^xc][^harness][^odb10] Swiss Timing
publishes no dimensions, weight or switch rating for it, and its Quantum manual says the
button has no parts inside that a user can service.[^sw]

The name appears in two forms. The PowerTime II datasheet writes "OIT3", and the 2013 harness
datasheet writes "OIT3-1T" against the same part number; neither document says what the
suffix means.[^ptds][^ds2013] Older Omega Electronics lists write the part number with a hyphen,
`2872-003`, and pair the button with the [OIT8](oit8.md), `2872-008`, on a 5 m cable.[^top8old]

A separate judge's button, the [OIT5](oit5.md) (`3498.701`), appears in distributor listings
with a 1.25 m coiled cable and IP67 protection. One Russian distributor names the OIT5 as the
button supplied with each harness module, where Swiss Timing's own 2013 datasheet names the
OIT3. No Swiss Timing document found says whether the OIT5 replaced it.[^avk5][^ds2013]

## Use in a swimming system

On a Quantum installation the OIT3 plugs into a lane's harness module or deck plate. The
banana sockets there are colour-coded by device: yellow for the [OCP5](../../touchpad/ocp5.md)
touchpad, white for the starting block and red for a pushbutton. Each lane takes up to three
buttons.[^harness] The 2013 harness kit includes one OIT3 for every lane.[^ds2013] On a fixed
installation the deck plates are wired to the [ODB10-SW](../../deck-cabling/odb10-sw.md)
distribution box, which connects them to the timer.[^odb10]

Swiss Timing describes two ways to run a backup. In semi-automatic mode one, two or three
buttons per lane record the times; in automatic mode the touchpads and relay platforms feed a
primary and a secondary system in parallel.[^concept] Before a session the Quantum software
must be told which devices sit on each module, buttons included, so that its setup matches
what is plugged in at the pool.[^sw]

## Use with other Swiss Timing timers

The [PowerTime II](../../timers/powertime-ii.md) lists the OIT3 as its pushbutton
accessory.[^ptds][^general] Its manual explains why the contact type matters: the timer has to
be set to match the button. A normally open button read as normally closed is timed on its
release rather than its press, which the manual warns can move a result by some tenths of
a second.[^general] The original [PowerTime](../../timers/powertime.md) lists the same button
in its [TOP-8](../../../../software/timing/top-8.md) manual.[^top8old] Outside the pool,
Swiss Timing's cross-country and biathlon timing package includes the OIT3 as its manual
input.[^xc]

## Care and maintenance

The Quantum manual asks for each button to be tested before use, wiped with a damp cloth and
left to dry naturally.[^sw] After a meet, the ODB10-SW manual has the banana plugs of all
peripherals, the pushbuttons among them, unplugged and coated with silicone paste
`9038.7047`, so that pool water does not corrode the contacts.[^odb10]

## Specifications

| | |
|---|---|
| Part number | `2872.003` |
| Contact | Normally open |
| Cable | 3 m, coiled |
| Connector | Banana plugs |
| Serviceable parts | None inside |
| Socket colour on Quantum harness | Red |
| Buttons per lane | Up to three |

Swiss Timing does not publish the button's size, weight, switch rating or water protection.

## Part numbers and accessories

- `2872.003`: OIT3 pushbutton, 3 m coiled cable.[^ptds][^general]
- `2872.008`: [OIT8](oit8.md) pushbutton, 5 m cable, listed for the original PowerTime.[^top8old]
- `3498.701`: [OIT5](oit5.md) judge's button, 1.25 m coiled cable (distributor listing).[^avk5]
- `9038.7047`: silicone paste for the banana plugs and sockets.[^odb10][^ds2013]

## See also

- [Pushbuttons](index.md): the overview of backup buttons and how their times are used
- [Quantum Mobile Harness](../../deck-cabling/quantum-mobile-harness.md): the lane modules the button plugs into
- [Quantum Aquatics](../../timers/quantum.md): the timer the harness feeds
- [PowerTime II](../../timers/powertime-ii.md): the portable timer that lists the button as an accessory
- [Swiss Timing](../../../../vendors/swiss-timing.md): the manufacturer

## References

[^ptds]: [Swiss Timing, PowerTime II Timing Device datasheet (3434.525.02 B)](https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_MS_PowerTimeII_0913_EN.pdf).
[^general]: [Swiss Timing, PowerTime II General User's Manual (3462.501.02)](https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3462.501.02_PowerTime2_General.pdf), sections 3.1 and 7.
[^xc]: [Swiss Timing, Timing & Scoring System datasheet (12-2015)](https://web.archive.org/web/20231106040624/https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_BT_CC_Timing-Scoring_1215_EN.pdf).
[^ds2013]: [Swiss Timing, Aquatics Harness Swimming Pool datasheet (HARNESS_3480_1303)](https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_AQ_HarnessSwimmingPool_0913_EN.pdf).
[^harness]: [Swiss Timing, Quantum Mobile Harness User's Manual (3480.500.02, v1.1, August 2019)](https://web.archive.org/web/20230315150623/https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3480.500.02.pdf).
[^sw]: [Swiss Timing, Quantum-Swimming User's Manual (3480.509.02, v1.4, October 2019)](https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3480.509.02.pdf), sections 5.2.2 and 8.1.5.
[^odb10]: [Swiss Timing, ODB10-SW User's Manual (3494.501.02, v1.7, December 2018)](https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3494.501.02_AQU_ODB10_User_Manual.pdf), section 5.2.1.
[^concept]: [Swiss Timing, Swimming Concept: Quantum / OSB with footrest (0017.509.02, v4.9, January 2017)](https://web.archive.org/web/20230315150625/https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/0017.509.02.pdf).
[^top8old]: [Omega Electronics, User Manual TOP-8 (3361-511-02, version 2.0)](https://manualzilla.com/doc/5821748/user-manual-top-8) (ManualZilla copy).
[^avk5]: [AVK Group, Button judge-timekeeper OIT5](https://www.avkgroup.at/catalog/3498.701/) (distributor listing).
