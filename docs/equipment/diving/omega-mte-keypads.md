---
title: Omega MTE judge's keypad
seoTitle: Omega MTE judge's keypad for diving
description: >-
  The MTE is a discontinued handheld keypad made by Swiss Timing with which diving and artistic
  swimming judges sent scores to a computer by radio or cable.
tags:
  - Equipment
  - Diving
  - Artistic swimming
  - Scoring
infoboxTitle: MTE judge's keypad
infobox:
  - label: Manufacturer
    value: '[Swiss Timing](vendors/swiss-timing.md)'
  - label: Part number
    value: '`3474.900` (keypad); sets `3474.905`, `3474.907`, `3474.909`, `3474.910` and `3474.914`'
  - label: Type
    value: Handheld judge's scoring terminal
  - label: Connection
    value: ZigBee radio; RS232, RS422 or CAN bus by cable
  - label: Dimensions
    value: 220 × 115 × 95 mm, excluding antenna
  - label: Weight
    value: 480 g, with battery
  - label: Power
    value: Internal battery, 12 hours at 20 °C; charging at 8–30 V DC
  - label: Introduced
    value: By January 2010
  - label: Status
    value: Discontinued by December 2022
  - label: Manual
    value: 'User''s Manual 3474.500.02 (version 1.2, January 2010); [datasheet 3474.525.02](https://web.archive.org/web/20231106153453/https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_AQ_MTEjudgesPortableTerminal_0913_EN.pdf)'
maintenance:
  - task: Charge the battery for about three hours
    intervals: [six-monthly]
    cite: [manual]
    when: Keypads in long-term storage
---

<!--
Research notes, Omega MTE judge's keypad. Stub built out 2026-12-31; corrected the same day after the user manual was found.

Held under sources/vendors/swiss-timing/ unless noted:
- User manual 3474.500.02, version 1.2, January 2010 (accessories/), 15 PDF pages read in full, with the wiring and menu drawings
  seen as images. PDF made 25 February 2010. Not on Swiss Timing's site. A dealer hosts it at
  https://unitedsportsservices.com/wp-content/uploads/2020/01/divingmte3474.500.02.pdf (three archive captures, 2025 and 2026); no publisher
  copy or publisher capture was found, so the article cites the document without a link. Page numbers in the footnotes are the printed ones.
  The manual prints the password of the protected menu; it is left out here on purpose, as is the connector pinout.
- Datasheet 3474.525.02 (accessories/), both pages seen as images. PDF made 24 November 2008, file title "MTE_MicroTerminal_3474.906.02-SB". The
  0913 in the web filename looks like September 2013 (inferred). First archive capture 19 September 2017; live file gone.
- SWA Scoring Manager 3480.512.02 (software/): v2.3, revision table 23 December 2022, section 5.11, p. 25, is the earliest edition found with the
  discontinuation notice; from https://www.integratedsports.net/synchro/download/SWA_Scoring_Manager.pdf. v2.2 (January 2022) has the chapter
  without it. v2.7 (May 2024) repeats it; v2.8 (2026) drops the chapter. Both web addresses are overwritten with each edition, and the August 2024
  capture of the Swiss Timing one is cut off at 1 MiB, so v2.3 and v2.7 are cited without links. None of this dates the end of production.
- Aquatics Sales Consulting brochure (catalogs-brochures/), May 2017, pp. 8-9: MTE as "key product"; 15 in series.
- DIV Scoring Manager v1.9 (January 2022, still online 2026-12-31) p. 33: no notice of discontinuation.
- DV quick start 3480.514 v1.1: MTE connection added 1 July 2014. SWA history: wired keypads 1 July 2014, two ports 15 January 2015.
- DiveRecorder version history, archived 15 September 2024 (sources/reference/): 5.1.0.0 wireless MTE; 5.7.0.0 and 7.0.0.0 reworked the link;
  6.0.1.0 wired; 7.0.7.3 off; 7.0.7.4 one user left. The live site showed only a maintenance page on 2026-12-31, and the
  notes for 7.0.7.6 (2025) were not found. DiveRecorderNG's home page still lists the MTE Test utility.
- MaxStream XBee-PRO PKG datasheet, 2005 (sources/vendors/maxstream/): sold as "ZigBee/IEEE 802.15.4" with mesh networking still to come. This
  explains why the sources use both names.
- AVK Group listings 3474.915, STDV and STSY, read 2026-12-31: no price or stock statement, so they do not show present availability.

Conflicts: IP44 (manual) against IP64 (datasheet). For leaving repeater mode, the manual's text gives F1 and its picture of the screen gives Cancel.
Name: the keypads in the photographs carry the Swiss Timing name. Only the software manuals say "Omega MTE".
Not established: launch date, price, end of production, a results book or report naming a meet that used the MTE, the firmware manual 3474.502.
-->

The MTE is a discontinued handheld keypad with which judges in diving and artistic swimming entered their
scores. [Swiss Timing](../../vendors/swiss-timing.md) made it and called it a "judge's portable
terminal".[^datasheet] Its software manuals call it the Omega MTE, although the keypads in its photographs carry the Swiss
Timing name.[^div][^datasheet] Scores went to a computer by ZigBee radio or by cable.[^datasheet][^div]

By December 2022 Swiss Timing's artistic swimming manual described the keypads as discontinued. It directed users to
[i-Judge](../../software/diving-artistic-swimming/i-judge.md) on Windows tablets instead.[^swa23]

## History

The introduction date is not established. Version 1.2 of the user manual is dated January 2010, and the file of
the datasheet was created earlier, in November 2008.[^manual][^datasheet] The manual covers use with three programs for the ARES system:
[ARES Diving](../../software/diving-artistic-swimming/ares-diving.md),
[ARES Synchronized Swimming](../../software/diving-artistic-swimming/ares-synchronized-swimming.md) and
[ARES Water Polo](../../software/timing/ares-water-polo.md).[^manual] Support was added in July 2014 to the diving program now called
[DIV Scoring Manager](../../software/diving-artistic-swimming/div-scoring-manager.md).[^quick] A sales
brochure of 2017 still presented the MTE as a key product for diving, high diving and synchronized
swimming.[^sales]

The discontinuation notice appeared in the artistic swimming manual between two editions of 2022. The January edition does not have
it, and the edition of 23 December does.[^swa22][^swa23] The notice adds that the keypads work only with the scoring
system used before the rules for 2022–2025, and the edition of May 2024 repeats it.[^swa23][^swa27] It does not say when production ended.
The diving manual of January 2022 describes the keypads without such a notice.[^div]

## Design and hardware

The MTE has a polyamide case with a narrow grip below a wider head.[^datasheet] It has 18 keys. The 11 light keys are the digits and a
decimal point, and the 7 dark keys are F1 to F3, Cancel, Shift, Help and Enter. A separate microswitch
sits under each one, beneath an embossed plastic cover.[^datasheet]

The monochrome display measures 128 × 64 pixels and has room for 8 lines of 21 characters.[^datasheet] In the datasheet's
photograph it shows a dive number, `103C`, above a score of 4.5. The keypad also has a
buzzer.[^datasheet]

A 15-pin Sub-D connector on the top edge handles charging and wired data.[^datasheet][^manual] The radio antenna can be turned and
screws to an SMA socket.[^datasheet]

Swiss Timing's documents disagree on the protection rating. The datasheet gives IP64 and the user manual IP44.[^datasheet][^manual] The
manual says that the keypad withstands spray but is not waterproof.[^manual]

## Operation

Holding Shift for five seconds turns the keypad on, and so does connecting the power supply. Holding Cancel for five seconds
at the status screen turns it off. It also shuts down after ten minutes without use, but it stays on while the charger is
connected.[^manual]

The status screen shows the type of link, its activity and the battery level in steps of 10 percent. Shift moves through the
menus and Enter confirms a choice. The communication settings are behind a password. The display backlight is off by
default, because it shortens battery life.[^manual]

### Addresses

Each keypad has a fixed hardware address and a second address that the user sets. The second one leaves the factory as 99 and has to be
changed to suit the sport:[^manual]

| Program | Addresses |
|---|---|
| ARES Diving | 1 up to the number of judges |
| ARES Synchronized Swimming | 1 up to the number of judges, or half that number where one keypad serves both an artistic judge and a technical one |
| ARES Water Polo | 1 and 2 |

### Scoring

The keypads wait for a request from the scoring program. The operator calls the judges and accepts the scores once they
arrive.[^swa27][^quick]

In diving, the keypads connect to [Run Event](../../software/diving-artistic-swimming/run-event.md), the
part of DIV Scoring Manager that scores an event. After the operator accepts the awards it moves to the next
diver.[^div][^quick]

In artistic swimming, the keypads connect to
[SWA Scoring Manager](../../software/diving-artistic-swimming/swa-scoring-manager.md). For a wireless panel, its manual ties each step to the performance: the operator presents the routine after the
swimmers enter the pool, and the call for scores goes out near the end of the music. Under the older rules, judges of the
elements in a technical routine were called five times, with a two-second pause between calls.[^swa27]

## Connections

### Radio

For radio operation, a [master unit](accessories/swiss-timing-mte-master-unit.md) plugs into the computer by USB.[^datasheet] The user
manual identifies the converter supplied with the sets as a MaxStream XBee-PRO-PKG, which Swiss Timing programmed before
delivery.[^manual] The datasheet and the manual call the radio protocol ZigBee, and MaxStream sold the modem as a ZigBee and IEEE 802.15.4
product.[^datasheet][^manual][^maxstream] Digi International now sells radio modules under the
[XBee](../common/accessories/digi-xbee.md) name.[^digi]

The keypads can use 12 radio channels, and two installations in the same area need different ones. Transmissions
are encrypted on every channel except C, the first. There are four transmit power levels. The highest is the default, but the manual
requires the lowest in Europe.[^manual] The range is 100 m in open space.[^datasheet]

A keypad can also serve as a repeater that passes data between a cable and the radio link. One keypad cabled to the computer's
RS232 port can then reach the others by radio.[^manual] For leaving this mode, the manual's text says to hold F1, while its picture of
the screen says to hold Cancel for five seconds.[^manual]

### Cable

For wired operation, the keypads are cabled to an
[INT131](../common/accessories/swiss-timing-int131.md) converter. A second port is set up when
a wired panel is split across the pool.[^div][^swa27] The artistic swimming manual calls the wired connection very reliable, and gives
special instructions only for the wireless one.[^swa27] An optional cable,
[`3474.600`](accessories/swiss-timing-3474-600-rs232-cable.md), joins a keypad to an RS232 port and has a separate lead for
power.[^manual]

DIV and SWA Scoring Manager use the same serial settings: 19,200 baud, 8N1, without flow
control.[^div][^swa27]

### Number of keypads

The published numbers describe different arrangements:

- The datasheet's diagram of a typical radio setup has up to 14 keypads and one master unit.[^datasheet]
- Swiss Timing's 2017 brochure allows up to 15 keypads connected in series.[^sales]
- A dealer's synchronized diving package has up to 11 in series. The listing describes that package and does not give 11 as a
  limit of the keypad.[^avkdv]

### Use with DiveRecorder

Support in the British program [DiveRecorder](../../software/diving-artistic-swimming/diverecorder.md) depends on the version. Wireless
keypads were added in version 5.1.0.0 of October 2010 and wired ones in 6.0.1.0 of March 2014. Version 7.0.7.3 of April 2024 turned
the feature off, because the author believed that nobody still used it. The notes for 7.0.7.4 of August 2024 record one
remaining user, and offer other owners instructions for turning it on again.[^drversions] Whether version 7.0.7.6 of 2025 keeps this
arrangement is not established.[^drhome]

The radio link used XBee Pro devices. The author wrote that the keypads were used at major international meets. One event could have 11
judges, and three events could run at once with several of the radio devices.[^diverecorder]

## Care and maintenance

A keypad in long-term storage should be connected to its power supply for about three hours every six months, which recharges the
battery. Swiss Timing recommends storing it in the transport case, in a fairly dry place at about 20 °C.[^manual]

A full charge takes up to three hours. Several keypads can charge together on the cable chain supplied with the charger, and each shows a
flashing message while charging. Only the supplied power supply should be used.[^manual]

Thinner, benzene and other organic cleaners must not be used on the display. If a keypad stops responding, a reset button can be
pressed with a pencil through an opening at the back, under a plastic screw cap. The case holds no parts for the user to
service.[^manual]

## Specifications

| | |
|---|---|
| Dimensions | 220 × 115 × 95 mm, excluding antenna |
| Weight | 480 g, including battery |
| Case | Polyamide |
| Protection | IP64 (datasheet); IP44 (user manual)[^manual] |
| Keys | 18 (11 numeric, 7 function) |
| Display | 128 × 64 pixel monochrome LCD, 66 × 33 mm[^manual] |
| Battery life | 12 hours at 20 °C |
| Charging time | 3 hours[^manual] |
| Charging input | 8–30 V DC |
| Current at 12 V | About 0.12 A; 0.33 A while charging[^manual] |
| Wired data | RS232, RS422, CAN bus |
| Connector | 15-pin Sub-D, male[^manual] |
| Radio | ZigBee, 100 m in open space |
| Operating temperature | 0–50 °C |

Figures without a separate reference are from the datasheet.[^datasheet]

## Part numbers and accessories

The datasheet lists a single keypad and five sets. Each set has one master unit.[^datasheet]

| Part number | Keypads | Power supplies | Transport cases |
|---|---|---|---|
| `3474.900` | 1 | None | None |
| `3474.905` | 5 | 1 | 1 |
| `3474.907` | 7 | 1 | 1 |
| `3474.909` | 9 | 1 | 1 |
| `3474.910` | 10 | 1 | 1 |
| `3474.914` | 14 | 2 | 2 |

One power supply charges up to ten keypads.[^datasheet] A dealer's catalogue has another number, `3474.915`, for a set of 15 wireless
keypads. It is not on the datasheet, and the listing does not say whether the set can still be bought.[^avk915] The RS232 cable
[`3474.600`](accessories/swiss-timing-3474-600-rs232-cable.md) was an option.[^manual]

## See also

- [JPad](jpad.md): a wireless judging keypad from MazingTree
- [Colorado Time Systems wireless judging](wireless-judging.md) and [Daktronics RC-200](rc-200.md): other makers' wireless judging terminals
- [i-Judge](../../software/diving-artistic-swimming/i-judge.md): the tablet software that replaced the MTE in artistic swimming
- [Diving equipment](index.md): the class overview
- [Swiss Timing](../../vendors/swiss-timing.md): the manufacturer
- [Equipment](../index.md): the equipment reference

## References

[^datasheet]: [Swiss Timing, MTE Judge's Portable Terminal](https://web.archive.org/web/20231106153453/https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_AQ_MTEjudgesPortableTerminal_0913_EN.pdf) (3474.525.02; archived November 2023).
[^manual]: Swiss Timing, MTE Judge's Portable Terminal User's Manual (3474.500.02, version 1.2, January 2010).
[^div]: [Swiss Timing, DIV Scoring Manager User's Manual](https://www.swisstiming.com/pdfs/3480.513.02.pdf) (3480.513.02, version 1.9, January 2022), p. 33.
[^quick]: Swiss Timing, DV Scoring Manager Quick Start (3480.514, version 1.1, July 2014).
[^swa22]: [Swiss Timing, SWA Scoring Manager User's Manual](https://web.archive.org/web/20230315150630/https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3480.512.02.pdf) (3480.512.02, version 2.2, January 2022).
[^swa23]: Swiss Timing, SWA Scoring Manager User's Manual (3480.512.02, version 2.3, December 2022), section 5.11, p. 25.
[^swa27]: Swiss Timing, SWA Scoring Manager User's Manual (3480.512.02, version 2.7, May 2024), section 5.11.
[^sales]: [Swiss Timing, Aquatics Sales Consulting](https://www.swisstiming.com/pdfs/DOCM_AQ_SalesConsulting_0517_EN.pdf) (May 2017), pp. 8–9.
[^diverecorder]: [DiveRecorder, Compatible, third party systems](https://web.archive.org/web/20240915010702/https://diverecorder.co.uk/dive/JKeypads.php) (archived September 2024).
[^drversions]: [DiveRecorder, Version history](https://web.archive.org/web/20240915010338/https://diverecorder.co.uk/dive/versions.php) (archived September 2024).
[^drhome]: [DiveRecorder home page](https://web.archive.org/web/20260113025522/https://diverecorder.co.uk/dive/index.php) (version 7.0.7.6; archived January 2026).
[^avk915]: [AVK Group, Judge's portable terminal MTE](https://www.avkgroup.at/catalog/3474.915/) (dealer listing, 3474.915).
[^avkdv]: [AVK Group, Scoring and timing systems for diving](https://www.avkgroup.at/catalog/STDV/) (dealer listing, STDV).
[^digi]: [Digi International, Digi XBee-PRO Zigbee](https://digi.com/products/embedded-systems/digi-xbee/rf-modules/2-4-ghz-rf-modules/digi-xbee-pro-zigbee).
[^maxstream]: [MaxStream, XBee-PRO PKG RF Modems](https://web.archive.org/web/20060313181542/http://www.maxstream.net/products/xbee/datasheet_XBee-PRO_PKG_RF-Modems.pdf) (datasheet, 2005).
