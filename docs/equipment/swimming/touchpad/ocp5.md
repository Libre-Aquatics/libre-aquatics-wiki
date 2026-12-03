---
title: Omega OCP5 touchpad
description: >-
  The OCP5 is the Omega touchpad made by Swiss Timing, a stainless steel frame carrying
  hooked PVC slats over tape-switch contact strips, sold under that name since at least 1976
  and now built in four sizes.
updated: 2026-11-25
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: OCP5 touchpad
infobox:
  - label: Manufacturer
    value: Swiss Timing (Omega)
  - label: Part number
    value: '`2924.003` (240 × 90, FINA); `2924.005` (190 × 90); `2924.001` (200 × 60); `2924.000` (150 × 60)'
  - label: Type
    value: Swimming touch panel (automatic officiating)
  - label: Surface
    value: Interlinked PVC slats on a stainless steel frame
  - label: Connection
    value: Cable with dual banana plug; tape switches wired in parallel
  - label: Sizes
    value: 150–240 cm wide; 60 or 90 cm high
  - label: Weight
    value: 7.3–16.3 kg, by size
  - label: Introduced
    value: Named by 1976
  - label: Manual
    value: Touchpad OCP5 User's Manual (2924.510.02, version 3.1, February 2015)
maintenance:
  - task: Inspect the pad for damage. Broken slats can have sharp edges
    intervals: [before-use]
    cite: [sw]
  - task: Test the pad with the buzzer. It stays silent unloaded and sounds at 1.5–3.5 kp on the dynamometer, at and below the water line
    intervals: [before-use]
    cite: [sw, manual]
    supplies: [st-buzzer, st-dynamometer]
  - task: Take the pad out, rinse it with clean water, stand it up to drain and wipe it with a cloth
    intervals: [after-use]
    cite: [manual, sw]
    supplies: [clean-cloth]
  - task: Store the pad upright with its cable on top. It must not lie flat or in a stack
    intervals: [after-use]
    cite: [manual, sw]
---

<!--
Research notes, OCP5 touchpad. Stub created October 2026 while building out quantum.md; built
out the same month.

Swiss Timing documents held and read in full (sources/vendors/swiss-timing/):
  - touchpads-deckplates/swiss-timing-ocp5-user-manual-2924.510.02: v3.1, February 2015;
    history 1.0 (1 January 2010), 2.3 (2 February 2011), 3.0 (10 October 2014), 3.1
    (9 February 2015). Parts table (page 2, read from the rendered page): sizes 150x60
    2924.000, 200x60 2924.001, 190x90 2924.005, 240x90 2924.003 (only this one marked FINA);
    cap 9039.8517; cable 2924.667; yellow, black and yellow/black slats (2924.15x), a set of
    12 yellow slats printed "Swiss Timing" (2924.638, 90 cm only); black PVC ribbon per size;
    snap-in fasteners; 235 cm upper sheath; contact strip and tape-switch guiding channel per
    size; protection envelope and perforated strip holder (90 cm); buzzer 2924.631;
    dynamometer 2924.632; fixing clip; maintenance kits 2924.621 (60 cm) and 2924.622 (90 cm);
    direct-mount M6 hardware and angle-bracket M8 hardware (brackets 2924.626 and special nut
    2924.098 for the 60 cm gutter mounting; the 90 cm bracket number in the contents list is
    2924.629). Mounting: 60 cm pads hang from the gutter wall on adjustable brackets; 90 cm pads
    either on angle brackets (8 mm holes 65 mm deep) or screwed straight to the wall (6 mm x
    45 mm). Testing: a buzzer on the pad cable must stay silent unloaded (a continuous tone
    means a convex wall, a bent strip or channel, debris, or separated slats); the dynamometer,
    applied mid-slat at and below water level, should sound the buzzer within 1.5-3.5 kp; then
    simulate arrivals into the timer. Sensitivity can be lowered per zone by mounting a contact
    strip in a "special" orientation (large and small ribs swapped); Swiss Timing recommends the
    standard orientation. Care: rinse, stand upright to drain, dry longer than it was in the
    water, never store flat or stacked; trolley 2924.903. Repair on site: two or three tape
    switches per pad soldered in parallel (polarity irrelevant); a strip reading above 50 ohm
    closed has oxidised electrodes; about 100 kohm open suggests water ingress; replacement
    steps for top and bottom strips and single slats; older pads use hooks and glued strips
    (3M 4930, 3M 927; 3M 4945 as substitute). Introduction claims 2-3 kg trigger force.
  - touchpads-deckplates/swiss-timing-omega-ocp5-touchpad-swimming: datasheet
    OCP5-Touchpad/10-2015. About 2 kg trigger; lengths 1908, 2403, 1503, 2003 mm; heights 905
    or 605 mm; lane spacing ("Dist. D") figures per size; weights 12.8, 16.3, 7.3, 10.2 kg;
    kits for 6, 8 and 10 lanes (2924.787-799 etc.) with spares, fixings, dynamometer and tester;
    lanes under 2.0 m take gutter mounting; trolley 2924.903; cover 2924.904; mobile harness
    sets 3409.914/916/918/910 (4/6/8/10 lanes). The datasheet labels one size "150/160" in its
    table and "150x60" elsewhere; the manual says 150x60 throughout. Swiss Timing presents the pad as the
    benchmark for swim timing and as recommended by FINA; vendor claims.
  - touchpads-deckplates/swiss-timing-aqu-concept-0017.509.02 (v4.9, 2017): mounting drawings
    for each size; OSB11 block set 410 mm from the pool edge when an OCP5 is fitted; deck plates
    carry touchpad, platform and three buttons per lane.
  - timers-consoles/swiss-timing-aqu-harness-user-manual-3480.500.02: yellow banana sockets on
    Quantum harness modules are for the OCP5.

Magazines (run the copying check with --include-periodicals):
  - Swimming World, November 1973: Omega dealer Seagull Enterprises (Menlo Park, then Los Altos,
    exclusive US and Canadian representative of Omega's electronic division) advertises Omega
    touchpad systems, 6 lanes $8,500, 8 lanes $9,600, saying Omega pads had been in use since
    1965 and do not leak, corrode, warp or dent. No model name.
  - Swimming World, October 1975 and January 1976: Seagull announces the low-cost OSM-5 printing
    touchpad system; the January 1976 version lists "Omega OCP-5 touch pads (5' x 2')" and
    storage cases in 6-, 8- and 10-lane packages at $5,500, $6,300 and $7,800, with "standard
    sized Omega touchpads (6'6" x 2')" as an option. Swim News (n18, about December 1975) gives
    Canadian systems from $7,700. Earliest use of the OCP-5 name found.
  - Swimming World, August 1977 to November 1978: Omega testimonial ad (Don Watson, named the
    country's high school coach of the year for 1977) on the pad's sensitivity for light-touching
    age-group swimmers. Also in Swim News around 1977-78.
  - Swimming World, November 1979: Omega ad from its US office (John F. Bickel, Hatboro PA):
    OCP-5 in PVC, "patented design", repairable on site, lightweight, used in the Olympics.
  - Swimming World, November 1985: Sportyme Inc., Omega's US sales and service agent, says FINA
    allowed "FINA Approved" for Omega's 1984 Games equipment, listing the OCP5 pads with the
    UNT4 boards, ORA2 starters, OSB6 relay blocks and the OSM6 console.
  - Swimming World, August 1991: equipment roundup; the Omega entry says the pad is the weakest
    link of any system and calls the OCP5 light and durable, responsive to young swimmers'
    light touches and indifferent to wave action.
  - Swim News n197 (classified): a used Omega system with ten touchpads and an OSM 5 with
    multiplexer for sale.

Web:
  - US 3,745,275, "Touch pad for swimming competitions", Omega Louis Brandt & Frère SA,
    inventor Louis Degiez; Swiss priority 7 July 1970, filed 25 June 1971, granted 10 July 1973.
    A one-piece perforated plastic striker plate over flat contact cables on semi-rigid
    supports; slots against waves.
  - US 4,117,283, "Swimming pool touch pad construction", SSIH Management Services SA (Omega's
    parent), inventors Peter Hürzeler and Louis Degiez; filed 14 October 1976, granted
    26 September 1978. Separate hollow extruded plastic panels hooked to each other with limited
    free movement, a bottom support bar, a flexible top strip, and cable-like contact switches
    running across the panels between them and the wall. This matches the OCP5's construction
    and the 1979 "patented design" claim, but no source names the patent and the product
    together.
  - CH 506 835 (Omega, priority 23 December 1969): a swimming timing device; not specific to
    the pad.
  - Omega's swimming page: touchpads introduced in 1967, stopped by 1.5-2.5 kg. Conflicts with
    the 1973 advert's 1965; the touchpad overview already discusses the 1964-1968 dating.
  - World Aquatics Facilities Rules 2021-2025 FR 2.3.4: minimum 2.4 m x 0.9 m (cited on the
    overview); only the 240 x 90 size meets it, which matches the FINA label.
  - AVK Group lists 2924.003 as "Touchpad OCP5" (not read).

Not found: when the current hooked-slat build replaced the 5 x 2 ft pad of 1976; any OCP1-OCP4;
whether "OCP" expands to anything; current prices.
-->

The OCP5 is the touchpad sold under the Omega name by [Swiss Timing](../../../vendors/swiss-timing.md).
It is a stainless steel frame carrying a row of interlinked PVC slats, behind which tape-switch
contact strips close when a swimmer presses the face.[^manual][^ds] The model name appears in
Omega advertising by 1976, and the same name covers the four sizes in Swiss Timing's 2015
manual and datasheet.[^sw7601][^manual][^ds] Only the largest size, 240 × 90 cm, meets the World
Aquatics minimum for a touch panel, and Swiss Timing marks it as the FINA model.[^manual][^frules]

## Role in the timing system

This section places the OCP5 in an Omega installation; the general background on touchpads is
on the [touchpads overview](index.md).

The pad hangs on the end wall of each lane and signals the timer when a swimmer finishes or
turns. In a current Swiss Timing installation it plugs into the yellow socket of a lane module
on the [Quantum Mobile Harness](../deck-cabling/quantum-mobile-harness.md), or into an in-deck plate
wired to an [ODB10-SW](../deck-cabling/odb10-sw.md) box, and from there into a
[Quantum Aquatics](../timers/quantum.md) timer.[^harness][^swconcept] Earlier Omega pads worked
with the [OSM-5](../timers/osm-5.md) and [OSM6](../timers/osm6.md) consoles.[^sw7601][^sw8511]

## History

This section traces the pad from Omega's early advertising to the current Swiss Timing product.

Omega was advertising its swimming touchpads in the United States by 1973. Its exclusive North
American representative then said the pads had been in use since 1965 and did not leak,
corrode, warp or dent.[^sw7311] Omega's own history gives 1967 as the year it introduced
touchpads.[^omega] The [touchpads overview](index.md#history-and-development) covers the
conflicting dates for touch panels at the Games of that decade.

The OCP-5 name first appears in late 1975 and January 1976, in advertisements for Omega's
OSM-5, a portable printing timer sold as a complete touchpad system. Six-, eight- and ten-lane
packages cost $5,500, $6,300 and $7,800 and included OCP-5 pads measuring 5 ft by 2 ft, with
"standard sized" Omega pads of 6 ft 6 in by 2 ft as an option.[^sw7510][^sw7601] Omega's
advertising in 1977 and 1978 argued that the pad was what set the system apart, because
age-group swimmers touch more lightly than older ones.[^sw7708] In 1979 Omega described the
OCP-5 as a lightweight PVC pad of patented design that could be repaired on site and had seen
Olympic use.[^sw7911]

In 1985 Omega's US agent announced that FINA had allowed the equipment used at the 1984 Games,
OCP5 pads included, to be called "FINA Approved".[^sw8511] An equipment survey in 1991 described
the OCP5 as light and durable, responsive to even the lightest touch from a young swimmer and
unaffected by wave action.[^sw9108]

Omega patented two touch-pad designs in this period. The first, filed in 1971 with Swiss
priority from 1970, used a single perforated plastic plate.[^us275] The second, filed in 1976
by Omega's parent company SSIH, replaced the plate with separate hollow extruded panels hooked
to one another so that each could move a little on its own, over contact cables running across
them.[^us283] That second construction is the one the OCP5 manual describes, and the 1979
advertisement's "patented design" fits it, but no source names the patent and the product
together.[^us283][^manual][^sw7911]

The current manual was first issued in 2010 and revised to version 3.1 in February 2015.[^manual]
Its repair instructions still distinguish "old touchpads", whose slats hook together and whose
contact strips are glued in place, from current ones.[^manual]

## Design and construction

This section describes how the pad is built.

The frame is high-grade stainless steel. The face is made of individual PVC slats, linked side
by side and held at the top by a plastic sheath and snap-in fasteners. Yellow, black and
two-tone slats are available, and a set of yellow slats printed "Swiss Timing" can be fitted to
the 90 cm sizes.[^manual][^ds] Behind the slats, two or three tape-switch contact strips run
across the pad inside guide channels and protective sheaths, and are soldered in parallel to
the single cable. Polarity does not matter.[^manual]

Swiss Timing says the pad is unaffected by hard water and chemical corrosion, and that it can
be repaired by the owner on site without being sent back.[^manual][^ds]

## Contact operation and sensitivity

This section covers what makes the pad register a touch.

Pressure on any point of the face pushes a slat against the contact strips and closes them,
and the timer records the closure at once. A broad, even change in pressure, such as a wave,
does not close the strips, which is how the pad avoids false signals from wash.[^manual][^ds]

Swiss Timing's documents give three figures for the force needed:[^manual][^ds][^omega]

| Source | Trigger force |
|---|---|
| OCP5 manual, introduction | 2–3 kg of localised pressure |
| OCP5 manual, sensitivity test | 1.5–3.5 kp, measured with the supplied dynamometer |
| OCP5 datasheet | About 2 kg |
| Omega's swimming history page | 1.5–2.5 kg |

The test range is the most specific of these figures, because it is the value an installer
measures with the dynamometer.[^manual] Sensitivity can be reduced zone by zone by mounting a contact strip the other
way round, so that its large and small ribs swap places; Swiss Timing recommends leaving the
strips in their standard orientation.[^manual]

## Models and dimensions

This section lists the four current sizes.

| Size (cm) | Part number | Length | Height | Weight | Mounting |
|---|---|---|---|---|---|
| 240 × 90, FINA | `2924.003` | 2403 mm | 905 mm | 16.3 kg | Angle brackets or direct to the wall |
| 190 × 90 | `2924.005` | 1908 mm | 905 mm | 12.8 kg | Angle brackets or direct to the wall |
| 200 × 60 | `2924.001` | 2003 mm | 605 mm | 10.2 kg | Hung from the gutter wall |
| 150 × 60 | `2924.000` | 1503 mm | 605 mm | 7.3 kg | Hung from the gutter wall |

Dimensions and weights are from the 2015 datasheet, which also gives the lane spacing each size
suits; part numbers and mounting are from the manual.[^ds][^manual] The datasheet labels the
smallest size "150/160" in its kit table, where the manual calls it 150 × 60 throughout.[^ds][^manual]
Six-, eight- and ten-lane kits add a force gauge, a pad tester, fixings and
spare parts.[^ds]

The 1976 pad was smaller than any current size, at 5 ft by 2 ft (about 152 × 61 cm), with
6 ft 6 in by 2 ft pads as the larger option.[^sw7601]

## Mounting

This section covers fixing the pad to the end wall.

The 60 cm pads hang from the gutter wall on angle brackets adjusted to the wall's thickness and
locked with a special nut. Swiss Timing uses this mounting for lanes narrower than 2.0 m.[^manual][^ds]
The 90 cm pads either sit on angle brackets fixed into 8 mm holes 65 mm deep, or are screwed
straight to the wall through 6 mm holes 45 mm deep; either way the pad must lie flat against the
wall.[^manual] Swiss Timing's installation guide sets the starting block 410 mm back from the
pool edge when an OCP5 is fitted, instead of the usual 400 mm.[^swconcept]

## Connection to the timer

This section covers how the pad's signal reaches the timer.

Each pad has one cable ending in a dual banana plug.[^manual][^harness] On a Quantum
installation it goes into the yellow socket of the lane's harness module or deck plate; the
white and red sockets beside it take the starting block and pushbuttons.[^harness][^swconcept]

## Care and maintenance

This section summarises Swiss Timing's care, test and repair instructions.

Swiss Timing advises taking pads out of the pool between sessions. After use they are rinsed with fresh
water, stood upright to drain, wiped, and left to dry for longer than they were in the water.
They are stored upright, on Swiss Timing's trolley where available, and never laid flat or
stacked, which can damage the contact strips.[^manual][^sw]

Before a meet, a buzzer on the pad's cable checks the pad. It should stay silent with no load,
and should sound when the dynamometer presses the middle of a slat at and below the water line.
The last check is a simulated touch into the timer.[^manual] A buzzer that sounds with no load
points to a convex pool wall, a bent strip or channel, debris behind a slat, or slats that have
come apart.[^manual]

Repairs are done on site. A contact strip that reads above 50 Ω when closed has oxidised
electrodes; one that reads around 100 kΩ when open has probably let water in. Either way the
strip is replaced. Single slats can also be swapped.[^manual]

The Quantum software manual lists these as work for before and after events, and has each pad
tested and inspected for damage before it is used, because broken slats can be sharp.[^sw]

## Specifications

This section gives Swiss Timing's published figures.

| Item | Value |
|---|---|
| Frame | Stainless steel[^manual] |
| Face | Interlinked PVC slats, yellow, black or two-tone[^manual] |
| Contacts | Two or three tape switches, wired in parallel[^manual] |
| Trigger force | 1.5–3.5 kp test range; 2–3 kg or about 2 kg stated elsewhere[^manual][^ds] |
| Sizes | 240 × 90, 190 × 90, 200 × 60, 150 × 60 cm[^manual][^ds] |
| Weight | 7.3–16.3 kg[^ds] |
| Connection | Single cable, dual banana plug[^manual][^harness] |
| Mounting | Gutter brackets (60 cm); angle brackets or direct fixing (90 cm)[^manual] |

## Part numbers and accessories

This section lists the parts named in Swiss Timing's documents.

| Part | Number |
|---|---|
| Touchpads, 150 × 60, 200 × 60, 190 × 90, 240 × 90 (FINA) | `2924.000`, `2924.001`, `2924.005`, `2924.003`[^manual] |
| Cable | `2924.667`[^manual] |
| Slats, yellow and black (60 cm; 90 cm) | `2924.155`, `2924.157`; `2924.154`, `2924.156`[^manual] |
| Two-tone slat; set of 12 "Swiss Timing" slats (90 cm) | `2924.158`; `2924.638`[^manual] |
| Buzzer tester | `2924.631`[^manual] |
| Dynamometer | `2924.632`[^manual] |
| Maintenance material (60 cm; 90 cm) | `2924.621`; `2924.622`[^manual] |
| Gutter angle brackets; special nut | `2924.626`; `2924.098`[^manual] |
| Storage trolley, up to ten pads | `2924.903`[^manual][^ds] |
| Protective cover for stored pads | `2924.904`[^ds] |

## See also

- [Quantum Aquatics](../timers/quantum.md): the Swiss Timing timer the pad connects to
- [OSM-5](../timers/osm-5.md) and [OSM6](../timers/osm6.md): the earlier Omega consoles sold with it
- [AquaGrip touchpad](aquagrip.md) and [T-7000 series touchpad](t-7000.md): other manufacturers' pads
- [Touchpads](index.md): the touchpads overview
- [Swiss Timing](../../../vendors/swiss-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: Swiss Timing, Touchpad OCP5 User's Manual (2924.510.02, version 3.1, February 2015).
[^ds]: [Swiss Timing, Omega OCP5 Touchpad datasheet](https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_AQ_OCP5Touchpad_1015_EN.pdf) (OCP5-Touchpad/10-2015).
[^swconcept]: [Swiss Timing, Swimming Concept: Quantum / OSB with footrest (0017.509.02, v4.9, January 2017)](https://web.archive.org/web/20230315150625/https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/0017.509.02.pdf).
[^harness]: [Swiss Timing, Quantum Mobile Harness User's Manual (3480.500.02, v1.1, August 2019)](https://web.archive.org/web/20230315150623/https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3480.500.02.pdf).
[^sw]: Swiss Timing, Quantum-Swimming User's Manual (3480.509.02, version 1.4, October 2019), maintenance.
[^frules]: [World Aquatics, Facilities Rules 2021–2025](https://resources.fina.org/fina/document/2022/02/08/77c3058d-b549-4543-8524-ad51a857864e/210805-Facilities-Rules_clean.pdf), FR 2.3.4 touch panels.
[^omega]: [Omega, Swimming](https://www.omegawatches.com/en-us/world-of-omega/sport/swimming) (touchpads introduced 1967; 1.5–2.5 kg).
[^us275]: [US Patent 3,745,275, Touch pad for swimming competitions](https://patents.google.com/patent/US3745275A/en) (Omega; filed 1971, granted 1973).
[^us283]: [US Patent 4,117,283, Swimming pool touch pad construction](https://patents.google.com/patent/US4117283A/en) (SSIH; filed 1976, granted 1978).
[^sw7311]: Seagull Enterprises, "It's the touchpad that stops the clock", Omega advertisement, Swimming World, November 1973.
[^sw7510]: Seagull Enterprises, "Omega delivers the OSM-5", advertisement, Swimming World, October 1975.
[^sw7601]: Seagull Enterprises, "Omega delivers the OSM-5", advertisement with system prices, Swimming World, January 1976.
[^sw7708]: Omega, OSM-5 advertisement with a coach's testimonial, Swimming World, August 1977.
[^sw7911]: Omega Electronic Timing, advertisement (OSM-5 and OCP-5 touchpad), Swimming World, November 1979.
[^sw8511]: Swimming World, November 1985, news item on FINA approval of Omega's 1984 Games equipment.
[^sw9108]: Swimming World, August 1991, timing equipment survey, Omega entry.
