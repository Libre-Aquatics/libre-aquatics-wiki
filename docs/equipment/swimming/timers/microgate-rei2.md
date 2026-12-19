---
title: Microgate REI2
seoTitle: Microgate REI2 printing chronometer
updated: 2026-12-19
description: >-
  The REI2 is a Microgate printing chronometer with a ten-lane swimming program that takes
  touchpads, buttons and false-start sensors through LinkPod modules.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: REI2
infobox:
  - label: Manufacturer
    value: '[Microgate](vendors/microgate.md)'
  - label: Part number
    value: '`REI2`'
  - label: Type
    value: Multi-sport printing chronometer
  - label: Channels
    value: '4 wired lines; up to 80 more through LinkPod'
  - label: Resolution
    value: '1/25,000 s internal; 1/10,000 s displayed'
  - label: Connection
    value: 'Banana and DIN timing inputs, LinkPod, LinkGate radio, two RS-232 computer ports, display port'
  - label: Dimensions
    value: '187 × 286 × 64 mm'
  - label: Weight
    value: '1.9 kg with batteries'
  - label: Power
    value: 'Internal rechargeable batteries; 9–24 V DC external'
  - label: Introduced
    value: By February 2001
  - label: Succeeded by
    value: '[ReiPro](equipment/swimming/timers/microgate-reipro.md)'
  - label: Manual
    value: '[REI2 manuals](https://support.microgate.it/products/REI2)'
maintenance:
  - task: Run the battery capacity measurement from the menu
    intervals: [six-monthly]
    cite: [user]
    note: The cycle takes about 24 hours.
  - task: Wash the LinkPod modules, cables and connectors in running water and dry them before storage
    intervals: [after-use]
    cite: [user]
    when: LinkPod modules used at a pool
---

<!--
Research notes, Microgate REI2. Stub created 2026-12-11, built out 2026-12-19.

Documents read. The manual set comes from Rei2_UserManual_EN.zip and Rei2_UserManual_IT.zip on
support.microgate.it/products/REI2; the four files named here are held under
sources/vendors/microgate/timers-consoles/.
- User manual R2U_2_1095_001_E, v1.09.5, 60 pp, June 2010. Read in full apart from the LinkGate
  appendix (pp 49-56), which was skimmed. The front part covers hardware only; each sport has its
  own manual.
- Swimming program R2U_N_1079_003_E, v1.07.9, 78 pp, May 2014. Read in full. Compared by line
  with R2U_N_1079_002_E (January 2006): same content.
- Swimming program, Italian, R2U_N_1095_002_I, v1.09.5, 86 pp, May 2014. Read for its differences:
  a climbing preset, a tone on the speaker output for each impulse, reworked printouts. Its change
  table (p 85) says the first edition was written for v1.03.
- Pod wiring, English p 67: the text extraction swaps the "2 ends" and "2 ends + touchpads"
  columns. The printed page and the Italian p 75 agree. Pod counts in the article come from that
  table: manual ends on pod 1, one end on pod 2, two ends on pod 5, start sensors on pod 9, with
  numbering from 0. The heading "2 ends + touchpads" is the start-sensor layout.

Archived Microgate pages (Internet Archive):
- 28 February 2001: REI2 on sale, described as new. Earliest capture found. The manual copyright
  runs from 1999 and the EMC certificate is numbered EMC/99/IST/027; FIS number MGA.001.00. A
  launch in 1999 or 2000 is inferred, not stated anywhere.
- 7 June 2008 technical table and 17 January 2021 product page: size, weight, battery, memory.
- 13 August 2009 firmware page: v1.08.9 in base and full versions. November 2013: full 1.09.5,
  base 1.09.3. Support page today: 1.11.0 full, 18 November 2014.
- 1 December 2020 ReiPro page: says the REI2 approach dates from 15 years earlier, which does not
  fit the 2001 page. Not used for dating.

Conflicts between sources:
- Memory: about 65,000 events (manual p 27), about 60,000 (2008 table), about 100,000 (2021 page).
- External supply: 9-24 V (manual pp 31, 44), 10-30 V (2008 and 2021 pages). The narrower range is
  in the infobox.
- Batteries: NiCd (manual p 7), NiMH (2008 and 2021 pages). The manual (p 21) gives two charging
  times, for an older and a newer battery, so the type probably changed. Inferred.
- Battery measurement: about 24 hours in the English manual, about 17 in the Italian one.
- Computer ports: RS-232 in the manual, RS-232/485 in the 2008 table.
- Operating range: best -20 to +50 C, limits -40 to +70 C (manual p 42); -20 to +70 C (web pages).

Approvals: FIS MGA.001.00 (October 2010 list, valid to 2015) and MGA.001T.15 (June 2026 list, next
review 2031). FEI November 2017 list, stand-alone timer, report 22030015A. No swimming approval
found.

ALGE software: Excel Writer 2.4.3.1 and Time.NET 2 2.4.3.3, both 19 March 2024; Time.NET 2
2.5.12.1 (3 December 2025) has REI fixes and offline import.

Named in the manuals and not covered: Microgate REI2 Uploader, Microrun, MicroLink and microFlasher
(PC programs); MicroSem light, MicroClima sensor, MicroSync, Polifemo photocells, and an
"Electronic Bang" start sound unit listed without details. None is described for swimming.
Cables CAB091 (REI2 Net) and CAB092 (LinkPod).

Not established: launch and end-of-sale dates, price, where it has been used in pools beyond the
Assokronos Trentina page.
-->

The REI2 is a multi-sport printing chronometer made by
[Microgate](../../../vendors/microgate.md) of Bolzano, Italy. Its swimming program times up to ten
lanes with push buttons, touchpads or both, and can check for false starts. The lane equipment
connects through [LinkPod](../accessories/microgate-linkpod.md) modules.[^swim] Microgate's later
[ReiPro](microgate-reipro.md) keeps the same data protocols.[^reipro]

See the [timers overview](index.md) for the shared background that applies to every timer.

## Role in the timing system

The REI2 records the start, touch and button signals, works out the times and places, and prints
them. It can also drive display boards and send results to a computer. It does not include pool
equipment, so touchpads, buttons and start sensors are separate.[^swim] Assokronos Trentina, a
timekeeping association in northern Italy, describes using an REI2 or ReiPro with LinkPod modules
and touchpads from [ALGE-Timing](../../../vendors/alge-timing.md).[^trentina]

Swimming is one of several programs. The others cover individual and group starts, parallel races,
show jumping and a basic stopwatch.[^user] Swimming was not part of every unit: the firmware came
in a base version with four programs and a full version, and the base list left swimming
out.[^firmware]

## History

Microgate was advertising the REI2 on its website by February 2001.[^site2001] The user manual
carries a copyright date of 1999 to 2010.[^user] The last firmware on Microgate's support page is
version 1.11.0, dated November 18, 2014.[^support] The REI2 was still on the company's timing
website in January 2021, beside the newer ReiPro, but it is not in the current
catalogue.[^product][^catalog] Microgate still offers the manuals and firmware for
download.[^support]

The International Ski and Snowboard Federation (FIS) has approved the REI2 for timing. It appears
on lists from October 2010 and June 2026.[^fisold][^fis] The International Equestrian Federation
(FEI) had it on its November 2017 list for jumping events.[^fei]

## Design and hardware

The REI2 is a desktop unit with a 240 × 64 pixel backlit display, a 32-key keyboard and a thermal
printer. Five function keys change their meaning with the menu shown above them. Separate keys
trigger the start, lap, stop and auxiliary lines by hand.[^user]

It stores every event at 1/25,000 second and calculates results from those stored events, so a
correction to one event updates the times that depend on it.[^swim] Up to eight competitions can
be kept in memory. The manual puts the capacity at about 65,000 events, while Microgate's web
pages have given about 60,000 and about 100,000.[^user][^tech][^product]

The internal batteries last about 20 hours. The manual calls them nickel-cadmium and the website
nickel-metal hydride.[^user][^product] The manual allows an external supply of 9 to 24 V and needs
at least 11 V to charge, but the website gives 10 to 30 V.[^user][^product] For pool use,
Microgate recommends an external battery, because the LinkPod modules draw more power and a battery
keeps mains voltage away from the water.[^swim]

## Connectivity

The four timing lines are available on banana sockets and again on a DIN socket. Each accepts
normally open or normally closed contacts. The rear panel also has two RS-232 computer ports, a
display board port, analogue and digital connections, and a socket for the
[LinkGate](../accessories/microgate-linkgate.md) radio receiver. A network port, REI2 Net, joins
several units so that more than one operator can work on the same event.[^user]

In swimming, the start signal goes to the REI2's own start input and the lanes go through LinkPod.
A small setup of three lanes can use the unit's other three inputs instead.[^swim] The system
accepts up to ten modules of eight inputs each, and the farthest can be about 1,000 m away. The
lines are electrically isolated from the chronometer's supply, which the manual gives as the reason
they can be used at a pool.[^user]

The number of modules depends on the setup. The program's wiring table leads to these totals for
ten lanes:[^swim]

| Setup | LinkPod modules |
| --- | --- |
| One button per lane | 2 |
| Touchpads and buttons at one end | 3 |
| Touchpads and buttons at both ends | 6 |
| Touchpads, buttons and start sensors at both ends | 10 |

## Software and operation

### Timing modes

The operator picks a setup when opening a session. The choices are buttons only, touchpads at one
end, touchpads at both ends, or touchpads at both ends with start sensors. Two further modes take
three button times per lane, at one end or both, and use the middle one for the result. There is
also a rowing mode. The button modes are preset to tenths of a second and the touchpad modes to
hundredths, and the operator can change this.[^swim]

Pool length can be 25, 33 or 50 m, or a value typed in. For each heat the operator sets the number
of touches expected and how long a lane stays closed after each one. Stroke, round and sex are
optional.[^swim]

### Touchpads and backup buttons

With touchpads, the pad time is the main time and the button time is the backup. A warning symbol
flashes beside a lane when the two differ by more than a set limit. If the pad registers but the
button does not, the REI2 fills in the button time after a delay, which is 5 seconds by default. It
can be set to do the reverse. The operator can also replace a pad time with the button time, add a
missing touch by hand or delete a false one, and the changes are printed.[^swim]

Each lane closes for the set time after a touch, and signals that arrive in that time are dropped.
Button signals are also ignored for the first 2 seconds after the start. Lanes can be marked empty,
disqualified or withdrawn at any point.[^swim]

### False starts and relays

The start-sensor mode compares each swimmer's departure with the start signal. By default it treats
anything from 1 second before the signal to 0.125 second after it as a false start. It prints the
lane and the margin. During a race the incoming swimmer's touch becomes the reference, so relay
exchanges are checked in the same way.[^swim]

### Printing and display boards

The printer records each start, touch, correction and result as it happens. At the end of a heat it
can print the official order, with or without split times, and rankings across several heats.[^swim]

The program has ready-made layouts for Microgate's
[MicroTab](../../common/scoreboard/microgate-microtab.md) and
[MicroGraph](../../common/scoreboard/microgate-micrograph.md) boards, arranged by lane or by place.
Depending on the boards, a line can show the lane, place, time and swimmer's name.[^swim]

## Meet-management software

The REI2 can receive swimmers' names and start lists from a computer and send back times, either
live or after the event. Start lists assign a swimmer to each of ten lanes. Besides Microgate's own
format, it can send net times in the format of the
[ALGE TdC 4000](alge-tdc-4000.md), or work with [FinishLynx](../../../vendors/lynx-system-developers.md) photo-finish
equipment.[^swim]

Two ALGE programs, [Time.NET 2](../../../software/meet-management/alge-time-net.md) and
[Excel Writer](../../../software/timing/alge-excel-writer.md), have read the REI2 protocol since
March 2024.[^timenet][^excelwriter]

## Compared with the ReiPro

Microgate wrote that the ReiPro could have been named Rei3, and that it was a new design meant to
feel familiar to REI2 operators.[^reiproold] The ReiPro has a touchscreen and network connections
and resolves 1/50,000 second.[^reiproproduct] Its swimming program has the same main setups and
uses LinkPod as well. Its transmission protocols are fully compatible with those of the REI2, and
its manual sends readers to the REI2 documents for the details.[^reipro]

## Care and maintenance

The manual limits user maintenance to charging, cleaning the outside and changing the paper, and
says the case must not be opened. The battery measurement in the menu should be run every six
months, because the batteries weaken with age. It discharges and recharges them and takes about 24
hours.[^user]

The case can be wiped with a damp cloth and mild detergent, with the external supply unplugged.
Solvents should not be used, and water must be kept out of the printer. The print head should not be
touched with metal or sharp objects.[^user][^userit]

LinkPod modules used at a pool need washing in running water and drying before they are put away,
because chlorine in the air damages them. The same applies to their cables, above all the
connectors.[^user]

## Specifications

| Item | Value |
| --- | --- |
| Lanes in the swimming program | 10[^swim] |
| Internal resolution | 1/25,000 s[^user] |
| Displayed precision | 1 s to 1/10,000 s, selectable[^user] |
| Time base | 12.8 MHz, ±1 ppm from −20 to +70 °C[^tech] |
| Timing lines | 4, plus up to 80 through LinkPod[^user] |
| Display | 240 × 64 pixels, backlit[^user] |
| Printer | Thermal, 8 lines per second (manual) or about 7 (website)[^user][^tech] |
| Memory | 2 MB, about 65,000 events, up to 8 competitions[^user] |
| Computer ports | 2, 1,200–115,200 bit/s[^swim] |
| Battery life | About 20 hours[^user] |
| External supply | 9–24 V DC; 11 V or more to charge[^user] |
| Dimensions | 187 × 286 × 64 mm[^tech] |
| Weight | 1.9 kg with batteries[^tech] |
| Temperature range | Best from −20 to +50 °C; limits −40 to +70 °C[^user] |

## See also

- [ReiPro](microgate-reipro.md): the later Microgate chronometer
- [LinkPod](../accessories/microgate-linkpod.md): the modules that connect the lanes
- [Racetime2](microgate-racetime2.md): another Microgate timer no longer in the catalogue
- [Microgate](../../../vendors/microgate.md): the manufacturer

## References

[^swim]: [Microgate, REI2 Swimming Program](https://support.microgate.it/products/REI2), R2U_N_1079_003_E, v1.07.9, 2014.
[^user]: [Microgate, REI2 User Manual](https://support.microgate.it/products/REI2), R2U_2_1095_001_E, v1.09.5, 2010.
[^userit]: [Microgate, REI2 Manuale d'uso](https://support.microgate.it/products/REI2), v1.09.5, 2010, p. 43 (in Italian).
[^support]: [Microgate, Rei2 support page](https://support.microgate.it/products/REI2) (in Italian).
[^site2001]: [Microgate, REI2](https://web.archive.org/web/20010228180132/http://microgate.it:80/timing/en/page_02_01.html) (archived February 2001).
[^tech]: [Microgate, REI2 technical data](https://web.archive.org/web/20080607121548/http://www.microgate.it:80/eng/timing_sport/stopwatches_rei2_s.asp) (archived June 2008).
[^firmware]: [Microgate, Firmware REI2](https://web.archive.org/web/20090813000731/http://www.microgate.it:80/ENG/timing_sport/firmware_rei2.asp), v1.08.9 (archived August 2009).
[^product]: [Microgate, Rei2](https://web.archive.org/web/20210117145543/https://timing.microgate.it/en/products/chronometers/rei2) (archived January 2021).
[^catalog]: [Microgate, Products](https://microgate.it/en/products/).
[^reiproold]: [Microgate, Rei Pro](https://web.archive.org/web/20201201045302/https://timing.microgate.it/en/products/chronometers/rei-pro) (archived December 2020).
[^reiproproduct]: [Microgate, ReiPro](https://microgate.it/en/products/rei-pro/).
[^reipro]: [Microgate, ReiPro Manual](https://manuals.microgate.it/_pdf/reipro/en.pdf), 2026, §5.8, §7.3 and §7.4.
[^trentina]: [Assokronos Trentina, Cronometraggio automatico con piastre](https://www.assokronos.it/pagine/highlights_pias.aspx) (in Italian).
[^fisold]: FIS, Homologated Timing Equipment, October 22, 2010, p. 1.
[^fis]: [FIS, Homologated Timing Equipment](https://www.fis-ski.com/DB/information/homologated-timing-equipment.html?devicecategory=1&devicecompany=0&homologated=1), June 1, 2026.
[^fei]: FEI, List of Timing Devices approved for use at FEI Jumping Events, November 21, 2017, p. 1.
[^timenet]: [ALGE-Timing, Time.NET 2 change history](https://alge-timing.com/alge/download/software/HistoryTimeNET2.txt), v2.4.3.3.
[^excelwriter]: [ALGE-Timing, Excel Writer change history](https://alge-timing.com/alge/download/software/HistoryExcelWriter.txt), v2.4.3.1.
