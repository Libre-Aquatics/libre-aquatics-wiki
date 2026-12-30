---
title: Colorado Time Systems ISC85X scoreboard controller
seoTitle: CTS ISC85X scoreboard controller
description: >-
  The ISC85X is a keypad scoreboard controller that Colorado Time Systems supplied with its
  LED sports scoreboards and OES of Canada sold under its own name.
tags:
  - Equipment
  - Scoring
infoboxTitle: ISC85X scoreboard controller
infobox:
  - label: Manufacturer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md) (Colorado Display Systems division); also sold by [OES](vendors/oes.md)'
  - label: Part number
    value: '`ISC85X` (also printed `ISC-85X`)'
  - label: Type
    value: Keypad scoreboard controller
  - label: Display
    value: Backlit LCD
  - label: Connection
    value: '4-pin plug and [8001005 data cable](equipment/common/accessories/oes-8001005-data-cable.md), or radio (RF)'
  - label: Power
    value: 120 VAC (AC and radio versions) or DC from the scoreboard
  - label: Used with
    value: '[5000 basketball](equipment/common/scoreboard/cts-5200-basketball.md), [6000 hockey](equipment/common/scoreboard/cts-6200-hockey.md), [7000 baseball](equipment/common/scoreboard/cts-7200-baseball.md), [8000 football](equipment/common/scoreboard/cts-8200-football.md) and [4000 soccer](equipment/common/scoreboard/cts-4200-soccer.md) LED scoreboards'
  - label: Manual
    value: '[OES hockey instructions](https://cloud.rampinteractive.com/nepeanringetteassoc/files/OES_ISC85X.pdf)'
maintenance: none
---

<!--
Research notes, CTS ISC85X scoreboard controller. Stub created 2026-12-11; built out 2026-12-30.

Separate page from the ISC850: the two share a catalogue entry, but the photographs show two
different units, and only the ISC85X comes with the fixed LED sports boards.

Origin. The stub left open whether OES sold an ISC85X itself. It did: a two-page hockey and
lacrosse sheet with the OES logo, address and a photograph of an OES-badged unit is hosted by a
ringette club and also indexed by ManualsLib. Its case, keypad layout, side rocker and horn
button match the unit with the CDS badge on p. 22 of the 2008 and 2009 catalogues. The CDS booklet
reuses OES drawings. That OES built the CDS units is therefore a strong inference, but neither
company's document says it. The sheet carries no printed date; the PDF file was created 17 July
2006, which dates the file and not the product.

Points checked against rendered pages of the CDS booklet (held as
timers-consoles/cts-basketball-5240-console-operating-instructions.pdf, with an -alt copy):
  - Cover title: Basketball Scoreboard 5240, Electric Drawings and ISC-85X Operator Instructions.
  - Both plugs belong to the cable: male NC4MX at the board end, female NC4FX at the controller
    end. The earlier stub note had the NC4FX on the board. The parts list misprints the male plug
    as MC4MX.
  - The indoor drawing 800-INSTALL-002 has "outdoor" in its title block, evidently a slip.
  - Feature table: 5210 has team fouls and last foul on, the 5200 and 5240 have neither; time-outs
    left and player fouls are off on all three. Hockey: penalties on for all; penalty time on for
    all but the 6240; player numbers only on 6200/6220; shots on goal off for all; shot clocks,
    shift timer and an item called motherboard filler vary by system.
  - Pages 9-14 are blank apart from the footer in the held copy, where the booklet promises
    model-specific documents, so electrical drawings for the 5240 are missing.

Conflicts: the CDS basketball sheet sets game time to tenths, the OES hockey sheet to hundredths.
CDS gives a 1.5 s automatic horn; OES gives no length.

Maintenance: the CDS booklet and OES sheet were read in full and give no care task or interval.

Catalogue pages: 2006 catalogue pp. 3, 6, 8, 9, 11, 12 (soccer on p. 12); 2008 and 2009
catalogues printed pp. 22, 27, 29-32, with no soccer line. Not in the 2011 or 2015 catalogues.
The 7100 baseball board is listed with a wireless controller, not identified by model. The 9210
portable board's optional larger controller is unnamed and may be the ISC85X (inferred).

Not established: introduction and end dates, price, radio band, dimensions, weight, LCD size,
keyboards for baseball, football, soccer, volleyball and wrestling. No source read ties the unit to
swimming or water polo. Wayback Machine lookups were refused on 2026-12-30, so old OES and CTS web
pages were not checked.

Sources:
  - Colorado Display Systems, Basketball Scoreboard 5240 booklet, undated, OES drawings dated
    April and May 2003 (held; verified).
  - Colorado Display Systems, Scoreboard Catalog, revised 03/06 (held; verified).
  - Colorado Time Systems, Making Time Count, 2008 and 2009 (held; verified).
  - OES, ISC85X hockey sheet,
    https://cloud.rampinteractive.com/nepeanringetteassoc/files/OES_ISC85X.pdf (verified).
  - ManualsLib copy, https://www.manualslib.com/manual/2811294/Oes-Isc85x.html (page summary read).
  - Cambridge Roadrunners timekeeper guide, 2016 (verified from the rendered page; the text
    layer jumbles the arena list and wrongly suggests a second ISC85X arena).
-->

The `ISC85X` is a keypad scoreboard controller with a backlit LCD, supplied by
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) (CTS) through its Colorado
Display Systems division with LED scoreboards for team sports.[^cds06][^cat08] The Canadian
scoreboard company [OES](../../../vendors/oes.md) sold a controller with the same model name and
layout.[^oes] CTS documents call it an "intelligent" controller and also write the name as
`ISC-85X`.[^cds06][^booklet]

## Role in the scoring system

The ISC85X is a data source: the operator keys in the score, period and times, and the unit
runs the game clock and drives the board.[^booklet] The [scoreboard control overview](index.md)
describes the other ways to feed a board. The documents cited here cover court, rink and field
sports and do not mention using the controller for swimming or water polo.

The 2006 Colorado Display Systems catalogue includes one with every board in these
lines:[^cds06]

- [4000 series soccer](../scoreboard/cts-4200-soccer.md)
- [5000 series basketball](../scoreboard/cts-5200-basketball.md)
- [6000 series hockey](../scoreboard/cts-6200-hockey.md)
- [7000 series baseball](../scoreboard/cts-7200-baseball.md)
- [8000 series football](../scoreboard/cts-8200-football.md)

The 2008 and 2009 CTS catalogues repeat this for all but soccer, which they do not
list.[^cat08][^cat09] The introduction and end-of-sale dates are not known.

## Relationship to OES

The installation and cable drawings in the CTS instruction booklet are by OES, Inc. of London,
Ontario, and dated April and May 2003. The installation drawings show the ISC85X by
name.[^booklet] OES also issued its own instruction sheet for the controller, with hockey and
lacrosse keys. The unit pictured there has an OES badge, and its case and keypad match the one in
the CTS catalogues.[^oes][^cat09] This suggests that OES built the controller for CTS, although
neither company's document says so.

A 2016 timekeepers' guide from a girls' hockey association in Cambridge, Ontario, lists the
ISC85X at one of the city's rinks.[^cambridge]

## Design and hardware

The controller is a black desktop case with a sloping face. A narrow LCD runs across the top,
with two blocks of colour-coded function keys and a numeric keypad below it.[^cat09] The keys
are labelled for the sport in use.[^booklet][^oes] On the right are a rocker switch that starts
and stops the clock and a push button for the horn.[^booklet][^oes]

CTS sold AC, DC and radio versions.[^cds06] The DC version draws its power from the scoreboard,
while the other two need a 120 VAC outlet near the operator.[^booklet] The LCD lets the operator
follow the board's status without looking up at it.[^cds06] The [ISC850](cts-isc850.md) shares the
catalogue entry but is a different unit, with a flat panel and fewer keys.[^cat09]

## Operation

Most entries follow one pattern: press a function key, type a value and press ENTER.[^booklet][^oes]

### Basketball

The keyboard for the 5240 board has keys for:[^booklet]

- game time, set in minutes, seconds and tenths, and an intermission or time-out timer
- period, which advances by itself when the clock is reloaded after a period ends
- scores, typed in or raised by one, two or three points
- possession, time-out indicators and a bonus setting of none, single or double
- an optional shot clock, with separate set and reset keys

At zero the horn sounds automatically for 1.5 seconds.[^booklet]

### Hockey and lacrosse

On the OES sheet, clock times are entered to hundredths of a second. The clock can count up or
down. Four further keys add 2, 5, 10 or 20 minutes to the time being set.[^oes]

Each team can have four penalties entered, with player number and time. The first two run on the
board, and the third and fourth wait until one of those ends. To cancel a penalty, for
example after a goal, the operator clears its player number and time.[^oes] Shots on goal and a
play timer are available where the system has them enabled.[^oes]

### Shift timer

Both instruction sets describe an optional shift timer. It repeats a countdown of a chosen
length and gives a one-second horn at each expiry. It is off at power-up, when its time is
0:00.[^booklet][^oes]

## Configuration

Controllers left the factory already set for the customer's system, and the booklet advises
keeping the setup instructions away from ordinary users.[^booklet] To open the setup menu, the
clock switch is set to STOP and the key to the left of CLEAR is held down. That key may be blank or
marked CONFIG or SETUP.[^booklet] The menu can:[^booklet]

- blank the board, needed only for a few baseball models because most others go dark 15 seconds
  after the controller stops sending
- select the sport and turn individual features on or off
- send the time of day to connected clocks
- adjust the LCD contrast
- light every digit, or cycle the digits from 0 to 9, as a test

The sport must suit the board. The 5200-type boards accept basketball, volleyball and wrestling;
the 6200-type boards accept only hockey.[^booklet] The booklet lists these settings, where
"varies" means that the setting depends on the installation:[^booklet]

| Board | On | Varies |
|---|---|---|
| 5200, 5240 | None | Shot clocks |
| 5210 | Team fouls, last foul | Shot clocks |
| 6200, 6220 | Penalties, penalty time, player number | Shot clocks, shift timer |
| 6210, 6225 | Penalties, penalty time | Shot clocks, shift timer |
| 6240 | Penalties | Shot clocks, shift timer |

## Connections

A wired ISC85X connects to its board through the
[8001005 data cable](../accessories/oes-8001005-data-cable.md), which was sold ready-made in steps
of 25 ft or as a kit for assembly on site.[^booklet] The cable is
[Belden 9502](../accessories/belden-9502-cable.md), a shielded type with two twisted pairs of
24 AWG wire. It has a male [Neutrik NC4MX](../accessories/neutrik-nc4fx-nc4mx.md) plug at the
scoreboard end and a female NC4FX at the controller end.[^booklet]

| Pin | Use |
|---|---|
| 1 | Positive supply, DC controller only |
| 2 | Supply common, DC controller only |
| 3 | Data + (white wire) |
| 4 | Data − (black wire) |
| G | Shield, connected at the scoreboard end only |

Radios for indoor and outdoor boards were an option in place of the cable. A carrying bag for the
controller was also offered.[^booklet]

## Specifications

| | |
|---|---|
| Display | Backlit LCD[^cds06] |
| Versions | AC, DC, radio[^cds06] |
| Power | 120 VAC (AC and radio); from the scoreboard (DC)[^booklet] |
| Data cable | Two twisted pairs, 24 AWG, shielded; 4-pin plugs[^booklet] |
| Clock setting | Tenths (basketball); hundredths (hockey)[^booklet][^oes] |
| Automatic horn | 1.5 s at zero (basketball)[^booklet] |

The sources do not give the controller's dimensions, weight or radio frequency.

## See also

- [ISC850](cts-isc850.md): the other controller in the same catalogue entry
- [ISC-HH](cts-isc-hh.md): the handheld radio controller for shot clocks
- [WTTC-1](wttc-1.md): a CTS tabletop controller that also runs water polo
- [Scoreboard control overview](index.md): how boards are fed
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md) and
  [OES](../../../vendors/oes.md): the companies that sold it

## References

[^cds06]: Colorado Display Systems, Scoreboard Catalog (revised 03/06), pp. 3, 6, 8, 9, 11 and 12.
[^cat08]: Colorado Time Systems, Making Time Count catalogue (2008), pp. 22, 27 and 29–32.
[^cat09]: Colorado Time Systems, Making Time Count catalogue (2009), pp. 22, 27 and 29–32.
[^booklet]: Colorado Display Systems, Basketball Scoreboard 5240: Electric Drawings and ISC-85X Operator Instructions (undated; drawings 2003).
[^oes]: [OES, ISC85X Intelligent Controller: Hockey Instructions](https://cloud.rampinteractive.com/nepeanringetteassoc/files/OES_ISC85X.pdf) (undated; copy hosted by Nepean Ringette).
[^cambridge]: [Cambridge Roadrunners, Scoreboard Timekeeper Instructions](https://cambridgeroadrunners.com/Public/Documents/2016-17_CrGHA_Scoreboard_Timekeeper_Instructions_%28Ver._2016-01-13%29.pdf) (January 2016), p. 2.
