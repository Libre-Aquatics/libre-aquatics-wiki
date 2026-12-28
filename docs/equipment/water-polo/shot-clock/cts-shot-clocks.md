---
title: Colorado Time Systems SC shot clocks
seoTitle: CTS SC flip-digit shot clocks
description: "The SC series is a family of Colorado Time Systems flip-digit shot clocks, sold in pairs for basketball and, in battery form, for water polo."
updated: 2026-12-28
tags:
  - Equipment
  - Timing
  - Water polo
infoboxTitle: SC shot clocks
infobox:
  - label: Manufacturer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md)'
  - label: Part number
    value: '`SC-1`, `SC-2`, `SC-4`, `SC-5`'
  - label: Type
    value: Two-digit flip-segment shot clock, sold in pairs
  - label: Display
    value: Light-reflective seven-segment flip digits, 9 or 12 in
  - label: Power
    value: 115 V AC (`SC-1`, `SC-4`); internal 12 V gel cell with AC charging (`SC-2`, `SC-5`)
  - label: Used with
    value: '[`P-2`](equipment/water-polo/scoreboard/cts-p-2.md) portable water polo scoreboard (`SC-5`)'
  - label: Status
    value: Discontinued; last listed in the 2009 catalogue
maintenance:
  - task: Set the battery switch to off, then recharge the battery fully away from the pool
    when: Clocks with a battery
    intervals: [after-use]
    cite: [f732, f410]
    note: Allow 12 hours. F410 gives 12 hours in one place and at least eight in another.
---

<!--
Research notes, CTS SC flip-digit shot clocks. Surfaced 2026-12-11: the F410 and F732 guides are
named in comments on pace-clock-shot-clock.md, pace-clock/index.md, cts-bp-1.md, cts-bp-3.md and
cts-dc3-cable.md, and no page covered the clocks themselves.

Model names, settled from the page images rather than the OCR:
  - F410 cover (scanned PDF, rendered with PyMuPDF) prints "Shot Clocks (SC1, 2, 4 & 5)". The
    body text spells the models with a hyphen: SC-1, SC-2, SC-4, SC-5. The OCR'd .txt turns the
    1 into "I" (SCI, SC-I), which is where the "SC-I" form in other pages' comments came from.
    The correct forms are SC-1, SC-2, SC-4 and SC-5.
  - SC-3 is not a missing clock. F290 Rev 0600 uses SC-3 for the short "pony tail" data cable
    between the operator's console and a WB-1 wall box, so the SC- prefix covered a cable too.
  - F732's cover reads "Water Polo Shot Clocks (SCs)". The "SCs" is a plural, not a model
    called SCS. The guide never gives the pair a model number. The 2008 catalogue captions the
    same-looking pair "SC/SC-5", which may be how CTS listed the timer-driven version (plain
    SC) beside the console-driven SC-5; that reading is inferred, not stated.

One page, not several: F410 and F732 describe the same cabinet (identical cover photographs of a
pair of two-digit boards on splayed feet showing "24", the same slide-aside polycarbonate
weather shield, the same flip-digit bearings that must never be oiled, the same battery switch
on the control board). The models differ in power and control, not in kind.

F410 (Shot Clocks user guide, Rev 0595; 38-page scan; the address page carries a 2004
copyright and a web address, the body still gives 303 phone numbers, so the text is 1995 and the
front page was reprinted later):
  - A system is two clocks and one keyboard console; a second pair can hang off the first for
    four clocks on one console. Each clock has two flip digits, nine or twelve inches tall,
    behind a polycarbonate shield. Service parts list for a system: console, two control
    boards, four digits, two speakers, data cable, battery optional.
  - SC-1 and SC-4 have no battery and run on mains. SC-2 and SC-5 carry an internal battery;
    the guide insists clocks near a pool run on battery only, with the AC cord used just for
    charging. About 6 hours of use per charge; about 12 hours to recharge (the battery section
    later says at least eight). Battery check: 12 to 14 V DC on a voltmeter. Mains input
    115 VAC, given as 110 to 140 V.
  - Which model pair has the 9 in digits and which the 12 in is not stated in F410. The 1991
    press item below puts the SC-5 at 9 in, which suggests SC-1/SC-2 for one size and SC-4/SC-5
    for the other, but that split is inferred.
  - Console: two modes, a programmable shot clock with presets 0 to 99 s (30 s by default at
    power-up, lost when power is removed), counting up or down, and a home/guest score display
    0 to 99 (guest on clock 1, home on clock 2). Among the keys are RESET, START/STOP, TIME EDIT,
    PRESET TIME, TIME UP/DOWN and DUAL SCBD SYNC, the last of which re-syncs the two clocks and clears a
    digit knocked out of place by vibration. The console pictured is branded for basketball.
    Consoles sold after 1 November 1991 added two plug-in hand buttons that repeat
    what the console's start/stop and reset keys do. The guide says every CTS keyboard console of that era was electronically the same
    whatever the sport.
  - Built-in amplifier and two weatherproof speakers; the horn sounds at expiry and its level is
    factory set. Options: MIC-LC microphone, MA-1 music adapter (tape player to console).
  - Data cable DC-3: two shielded pairs, one for data and one for audio, on 1/4 in phone plugs.
  - Mounting: floor stands, wall brackets from a WM-4 kit, or clamped above a basketball
    backboard with U-bolts and a channel bracket.
  - Extras offered: a BP-3 external battery pack (successor to the BP-1), the CA-1 40 ft
    cigarette-lighter cord and the WB-1 wall box.
  - Two-year warranty in the US, one year elsewhere.

F732 (Water Polo Shot Clocks (SCs) user guide, Rev 0804, copyright 2004; PDF made September
2006): a pair of battery-only clocks with two speakers, two sets of portable stands and a data
cable set with a Y-connector. There is no console: the clocks share the Scoreboard port on a CTS
sports timer with the scoreboard, through the Y, and the timer's water polo program runs them.
Runs 6 to 8 hours a charge, about 12 hours to recharge at 115 VAC. Same no-lubricant rule for
the digit bearings. The weather shield is held by a hook-and-loop patch.

Other evidence:
  - Swimming Technique, February-April 1991, p. 38, new-products column: CTS announces SC-5 shot clocks
    alongside its P-2 board for water polo, both on rechargeable internal batteries for pool safety,
    with 9 in yellow light-reflective digits, presets of 0 to 99 s, time edit, built-in PA, console,
    speaker and microphone, and a two-year warranty. Dates the SC-5 to about 1991 and confirms it
    was sold for water polo. (Periodicals subtree; checked with check:copying:all semantics.)
  - F290 Scoreboard Installation and Service Manual, Rev 0600 (2000): lists SC-2 and SC-5 among
    the boards with a standard internal 12 V battery, with the P-1, P-2 and RT- models; gives 6 to
    8 hours a charge with moderate PA use and a gel cell expected to last about three years.
  - Making Time Count catalogue (2008), Water Polo Solutions, p. 14: CTS offers a pair of shot clock
    modules counting 0 to 99 with preset and time edit, two 20 W horn speakers; photo captioned
    "SC/SC-5" next to the P-2. The water polo summary on p. 13 offers 2 or 4 digit shot clocks in
    LED or light-reflective.
  - 2011 and 2015 catalogues: no SC clocks; the Pro Pace Clock is offered as the shot clock
    instead, so the family was gone by 2011 (inferred from absence).
  - Enhanced support options sheet: lists shot clocks among products with a two-year warranty
    (generic; not model-specific).

Discrepancy: the source tracker row for F410 calls it a basketball-only product outside the
wiki's scope. The console and backboard mounting are basketball, but the same guide's pool-deck
battery rule, the 1991 water polo press item and the 2008 water polo catalogue page show the
battery models were sold for water polo too, so the family is in scope.

Dead ends: web search for CTS SC-2/SC-5 (2026-12-11) found only the current LED pace and shot
clock pages; no archived product page for the SC series. CTS's manuals index does not carry
F410 or F732.

Built out 2026-12-19. F410 and F732 reread in full, with the cover, console, digit, backboard and
F732 cabling figures checked against the page images. New in that pass:
  - Swimming World, September 1984, PDF p. 91: a full-page CTS advertisement ("The Innovators")
    flags as new a Shot Clock with 12 in yellow flip digits, built-in PA and horn, up or down
    counting and a rechargeable battery, at $775 with US shipping. The picture shows two
    two-digit boards with a speaker on one. No model number is printed, so the link to the
    SC- names is a family resemblance, not a stated fact. It moves CTS's first dated shot clock
    from 1991 back to 1984. (Periodicals subtree.)
  - System 6 Water Polo guide F872 Rev 202006: the timer side that F732 leaves to a separate
    software guide. Y-adaptor 015-383 at the scoreboard jack, shot clocks daisy-chained; the
    program sends the shot horn signal to a chosen scoreboard channel, usually 02; it warns that
    light-reflective boards cannot show running tenths. It names no SC model.
  - Maintenance: both guides ask for a full recharge after each use, and F732 for the battery
    switch to be off when the clock is idle. F410's check of the backboard bolts is only
    "periodic", so it is prose and not a task. F290's three years is a life expectancy, not a
    replacement interval.
  - F732's wording bars mains running outright; F410 allows it for SC-2 and SC-5 away from a pool.

  - Making Time Count catalogue, 2009 edition (36 pp., distributor copy at varnadisplay.com), printed
    p. 14: same water polo page as 2008, with the same "SC/SC-5" caption. It moves the last known
    listing from 2008 to 2009. Verified from the page text.

Added 2026-12-28 while building out the P-2 page:
  - Swimming World, February 1990, printed p. 40 (PDF p. 42): CTS advertisement with a photograph
    captioned with the P-2 and SC-5 model numbers, flagged as new. Moves the SC-5 from 1991 back
    to 1990. The caption is missing from the text extraction; read from the page image.
  - CTS web page for the SC-5 and SC, archived December 2002: corrects the dead end noted above.
    It names the timer-driven pair SC and gives size, weight and speaker power for both. That the
    F732 pair is the SC is inferred from its title and its timer connection.
  - CTS online shop, archived January 2006: one $1,575 entry for both kinds of water polo clock.

Not established: model number of the 1984 clock, introduction date of each SC model, cabinet
size of the SC-1, SC-2 and SC-4, which models have 12 in digits, the F732 pair's own part number, and the
Water Polo Software User Guide of 2004 that F732 defers to (the System 5 edition; not held).

Sources:
  - Colorado Time Systems, Shot Clocks (SC1, 2, 4 & 5) User Guide, F410 Rev 0595 (verified; read
    in full, cover and accessory pages checked against the scan).
  - Colorado Time Systems, Water Polo Shot Clocks (SCs) User Guide, F732 Rev 0804 (verified).
  - Colorado Time Systems, Scoreboard Installation and Service Manual, F290 Rev 0600 (verified;
    battery models, SC-3 cable).
  - Colorado Time Systems, Making Time Count catalogue, 2008, pp. 13-14 (verified; caption read
    from the page image).
  - Colorado Time Systems, Complete Timing, Scoring, Training and Display Solutions, 2011 and 2015
    (verified for absence).
  - Swimming Technique, February-April 1991, p. 38, "Colorado water polo scoreboard" (verified).
  - Colorado Time Systems, System 6 Water Polo Software User Guide, F872 Rev 202006 (verified).
  - Swimming World, September 1984, CTS advertisement (verified from the page image).
Related pages: cts-bp-1.md and cts-bp-3.md (battery packs), cts-dc3-cable.md (the later DC3
name), and the WB-1, CA-1 and WM-4/WM-5 accessory stubs in common/accessories/.
-->

The SC series is a family of two-digit shot clocks made by
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) (CTS) and sold in pairs. The
digits are flip segments, which reflect light instead of emitting it. The company documented four
models, the `SC-1`, `SC-2`, `SC-4` and `SC-5`, in a guide dated 1995 that covers both basketball
and swimming pool use.[^f410] The battery-powered `SC-5` was advertised for water polo by
February 1990.[^sw1990] A further model, the `SC`, is a water polo pair that runs from a CTS sports timer instead
of its own console.[^websc][^f732] The clocks appear in CTS's 2009 catalogue but not in its 2011
one.[^mtc2009][^cat2011]

## Models

The four numbered models differ in their power supply. The `SC-1` and `SC-4` have no battery and
run on mains power. The `SC-2` and `SC-5` have a battery inside each clock.[^f410]

| Model | Power | Control | Documented |
|---|---|---|---|
| `SC-1` | Mains | Keyboard console | 1995[^f410] |
| `SC-2` | Internal battery; mains away from a pool | Keyboard console | 1995, 2000[^f410][^f290] |
| `SC-4` | Mains | Keyboard console | 1995[^f410] |
| `SC-5` | Internal battery; mains away from a pool | Keyboard console | 1990–2009[^sw1990][^f410][^f290][^mtc2009] |
| `SC` | Internal battery only | CTS sports timer | 2002–2009[^websc][^f732][^mtc2009] |

Digits came in two heights, 9 in and 12 in, but the 1995 guide does not say which model has
which.[^f410] The `SC-5` had 9 in digits.[^st1991][^websc] CTS's website in 2002 separated the two
water polo pairs: the `SC-5` stood alone with its own console, and the `SC` was run by a
[System 5](../../swimming/timers/system-5.md) timer.[^websc] The 2004 guide covers the timer-driven
pair.[^f732] In January 2006 CTS's online shop listed its water polo shot clocks at
$1,575.[^shop2006] There is no `SC-3`
clock in the guide; CTS used that number for a [data cable](../../common/accessories/cts-sc-3-cable.md).[^f290]

## History

CTS was selling a shot clock by September 1984, when it advertised one as new in Swimming World.
That clock had 12 in yellow flip digits, a horn and PA, a rechargeable battery and a choice of
counting up or down, for $775 with delivery in the United States.[^sw1984] The advertisement gives
no model number, so whether it was an early SC model is not known.

A February 1990 advertisement introduced the `SC-5` together with the
[P-2](../scoreboard/cts-p-2.md), a portable water polo scoreboard with the same size of
digit.[^sw1990] Swimming Technique reported the pair a year later. Its
notice presented the flip digits as suited to pools because they have no lamps to replace and no
lamp contacts to corrode.[^st1991] Consoles sold after 1 November 1991 also came with two hand-held
pushbuttons.[^f410]

By 2008 CTS offered water polo shot clocks in LED as well as light-reflective form.[^mtc2008] Its
2011 catalogue lists the LED [Pace Clock/Shot Clock](../../common/pace-clock/pace-clock-shot-clock.md)
for that job and no SC models.[^cat2011]

## Design and hardware

Each clock is a single cabinet with two seven-segment digits. A clear polycarbonate shield covers
the front and slides to the left for access to the control board, which sits at the right-hand
end.[^f410] On the `SC-1` and `SC-4` two screws hold the shield shut.[^f410] On the 2004 water polo
clocks a hook-and-loop patch does so.[^f732]

The control board carries the battery switch, two speaker connectors and two 1/4 in phone jacks for
data. A weatherproof speaker for each clock slides into a channel in the cabinet, above or
below the digits, and is driven by a built-in amplifier.[^f410] The 2008 catalogue rates the two speakers at
20 W.[^mtc2008] CTS's 2002 web page gives 20 W for the `SC-5` and 40 W for the `SC`.[^websc]

The digits work only while the clock stands upright. One lying on its back does not display
correctly.[^f410]

## Console operation

The four numbered models are run from a small keyboard console with an LCD window. One console runs
a pair of clocks, or two pairs showing the same figures.[^f410] It has two modes:

- Shot clock: counts between zero and a preset of up to 99 seconds, in either direction. The preset
  is 30 seconds at power-up, and a different value has to be entered again whenever power has been
  removed.[^f410]
- Scoreboard: shows the home score on one clock and the guest score on the other, up to 99
  each.[^f410]

The 30-second default does not match current water polo rules, which are described in the
[shot clocks overview](index.md#governing-body-requirements).

The horn sounds by itself when a count runs out, at a level fixed at the factory. The console's
volume keys act only on the optional microphone.[^f410] Vibration can knock a segment out of place,
and the `DUAL SCBD SYNC` key redraws both clocks to match the console. The two pushbuttons
duplicate the keys for starting, stopping and resetting.[^f410]

## Timer operation in water polo

The 2004 water polo pair has no console. A Y-connector on the timer feeds the
scoreboard on one leg and the first clock on the other, and a longer cable runs from the first clock
to the second.[^f732] The timer's water polo program then works the clocks without separate
attention from the operator.[^f732]

CTS's guide to the later [System 6 water polo program](../../../software/timing/cts-system-6-water-polo.md)
describes the same layout and gives the [Y-adaptor](../accessories/cts-015-383-y-adaptor.md) the part
number `015-383`.[^f872] With that program, a [Water Polo Interface Box](../accessories/cts-wp-rs2r.md)
can reset the shot clock from a pushbutton.[^f872] The guide does not name the SC clocks, but two of its settings concern equipment of
this kind:

- Running tenths of a second should be turned off for light-reflective boards and shot clocks, which
  cannot show them.[^f872]
- The horn signal for the shot clock goes out on a scoreboard channel that the operator selects,
  normally channel 02.[^f872]

## Power and battery

CTS requires battery power for any of its clocks used beside a pool, and the mains cord is then
only for charging.[^f410][^f732] This rules out the mains-only `SC-1` and `SC-4` on a pool deck. The
1995 guide allows the `SC-2` and `SC-5` to run on mains elsewhere, while the 2004 guide describes its
clocks as battery-only.[^f410][^f732]

The running time on a full charge is given as 6 hours in the 1995 guide and 6 to 8 hours in the 2004
one.[^f410][^f732] Heavy use of the PA shortens it.[^f290] The console shows `Lo b` when the battery is
low. It also shows this whenever the battery switch is off, where it has no meaning.[^f410]

## Mounting

The 2004 water polo pair comes with portable stands, which slot into the underside of each
cabinet.[^f732] The 1995 guide gives three methods:[^f410]

- Floor stands that slide into the bottom channel
- Wall brackets from the [WM-4](../../common/accessories/cts-wm-4.md) kit
- Channel brackets and U-bolts that clamp the clock to the frame above a basketball backboard, with
  the bolts checked from time to time for loosening

## Care and maintenance

Both guides ask for a full recharge after every use, with the
battery switch off while the clock charges.[^f410][^f732] The 2004 guide has the clock taken away from the pool
first and warns that running the battery flat can damage it for good.[^f732] It allows about 12 hours
for a charge. The 1995 guide gives 12 hours in one section and at least eight in
another.[^f732][^f410] The charging circuit stops by itself when the battery is full.[^f410]

The switch also has to be off whenever the clock is idle, because the battery drains while it is
on.[^f732] For long storage the 1995 guide adds that the cord should be unplugged.[^f410] CTS put the
life of the battery at about three years, depending on care.[^f290] A good one reads 12 to 14 V DC on
a voltmeter.[^f410]

The digit bearings must never be lubricated.[^f410][^f732] For a sticking segment, the 2004 guide
suggests working it by hand and clearing dirt from the bearings with compressed air or a dry
cloth.[^f732] The 1995 guide also describes lifting a segment out to clean metal particles off its
magnet.[^f410]

## Specifications

| Item | Value |
|---|---|
| Display | Two seven-segment flip digits per clock, 9 or 12 in[^f410] |
| Range | 0–99[^f410] |
| Default preset | 30 s[^f410] |
| Mains input | 115 V AC; 110–140 V accepted[^f410] |
| Battery | 12 V gel cell in each clock (`SC-2`, `SC-5`)[^f290][^f410] |
| Running time | 6 h (1995 guide); 6–8 h (2004 guide)[^f410][^f732] |
| Charging time | About 12 h[^f410][^f732] |
| Data cable | Two shielded pairs, data and audio, on 1/4 in phone plugs[^f410] |
| Warranty | Two years in the United States, one year elsewhere[^f410] |

Neither guide gives the size of the cabinet. CTS's 2002 web page does:[^websc]

| Model | Dimensions (w × h × d) | Weight |
|---|---|---|
| `SC-5` | 28 × 13 × 4 in | 15 lb |
| `SC` | 36 × 16 × 4 in | 20 lb |

## Part numbers and accessories

The 1995 guide names these items for use with the clocks:[^f410]

- `DC-3`: data cable between console and clocks; see the [DC3 cable](../../swimming/accessories/cts-dc3-cable.md)
- [`BP-3`](../../swimming/accessories/cts-bp-3.md): external 12 V battery pack, which replaced the
  [`BP-1`](../../swimming/accessories/cts-bp-1.md)
- [`CA-1`](../../common/accessories/cts-ca-1.md): 40 ft cord for running a clock from a car battery
- [`WB-1`](../../common/accessories/cts-wb-1.md): wall box for permanent wiring
- [`MIC-LC`](../../common/accessories/cts-mic-lc.md): push-to-talk microphone
- [`MA-1`](../../common/accessories/cts-ma-1.md): cable for playing music from a tape recorder
- [`WM-4`](../../common/accessories/cts-wm-4.md): wall bracket kit

The 2004 water polo set consists of two clocks, two speakers, two sets of stands and the data cables
with their Y-connector.[^f732]

## See also

- [Water polo shot clocks](index.md): the overview, with possession times and current models
- [P-2 scoreboard](../scoreboard/cts-p-2.md): the water polo scoreboard announced with the `SC-5`
- [Pace Clock/Shot Clock](../../common/pace-clock/pace-clock-shot-clock.md): CTS's later LED clocks
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md): the manufacturer

## References

[^f410]: Colorado Time Systems, Shot Clocks (SC1, 2, 4 & 5) User Guide (F410 Rev. 0595, May 1995).
[^f732]: Colorado Time Systems, Water Polo Shot Clocks (SCs) User Guide (F732 Rev. 0804, August 2004).
[^f290]: Colorado Time Systems, Scoreboard Installation and Service Manual (F290 Rev. 0600, June 2000).
[^f872]: [Colorado Time Systems, System 6 Water Polo Software User Guide (F872 Rev. 202006)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/System6/System_6_Water_Polo_Manual_F872.pdf), pp. 6–7, 26–27.
[^mtc2008]: Colorado Time Systems, Making Time Count: High Impact Visual Display Systems (2008 catalogue), pp. 13–14.
[^mtc2009]: [Colorado Time Systems, Making Time Count](http://varnadisplay.com/technicalspecification/Swimming%20%28Colorado%29.pdf) (2009 catalogue, distributor copy), p. 14.
[^cat2011]: Colorado Time Systems, Complete Timing, Scoring, Training and Display Solutions (2011 edition).
[^sw1990]: Swimming World, Colorado Time Systems advertisement, Model P-2 and Model SC-5 (February 1990), p. 40.
[^websc]: [Colorado Time Systems, SC-5 and SC shot clocks product page](https://web.archive.org/web/20021204145505/http://www.coloradotime.com:80/aquaticproducts/light_reflective/prod_sc5.asp) (archived December 2002).
[^shop2006]: [Colorado Time Systems online shop, Natatorium scoreboards](https://web.archive.org/web/20060109090951/http://secure.coloradotime.com/cartgenie/prodList.asp?scat=11) (archived January 2006).
[^st1991]: Swimming Technique, Colorado Water Polo Scoreboard (February–April 1991), p. 38.
[^sw1984]: Swimming World, Colorado Time Systems advertisement, The Innovators (September 1984).
