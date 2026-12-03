---
title: Colorado Time Systems DP-7 deck plate
description: >-
  The DP-7 is the 7.5 in square flat Colorado Time Systems in-deck lane plate, with six two-jack
  positions for a lane's touchpad, buttons, start and speaker, later replaced by the Titanium
  Deckplate.
updated: 2026-11-25
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: DP-7 deck plate
infobox:
  - label: Manufacturer
    value: Colorado Time Systems
  - label: Part number
    value: '`DP-7` (a `DP-XX` series plate)'
  - label: Type
    value: In-deck lane plate
  - label: Jacks
    value: Touchpad; buttons A, B and C; start; speaker (two-pin banana each)
  - label: Connection
    value: Pre-wired cable to the wall plate, up to 200 ft (61 m)
  - label: Timer
    value: Parallel-wired CTS timers, through the [wall plate](equipment/swimming/deck-cabling/cts-wall-plate.md)
  - label: Dimensions
    value: 7.5 in square face
  - label: Mounting
    value: Over a 4 × 4 × 6 in (10.2 × 10.2 × 15.2 cm) PVC deck box
  - label: Status
    value: Not in CTS catalogs from 2015
  - label: Succeeded by
    value: '[Titanium Deckplate](equipment/swimming/deck-cabling/cts-titanium-deckplate.md)'
  - label: Manual
    value: '[Cleaning Deck Plates, Cable Harnesses and Wall Plates (F897)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/CleaningDP-CH.pdf)'
maintenance:
  - task: Look for corrosion on the prongs and sockets, and clean or replace any connector that shows it
    intervals: [before-use, start-of-season, end-of-season]
    cite: [checklist]
  - task: See that each jack holds enough dielectric grease for a little to squeeze out as a plug goes in
    intervals: [before-use]
    cite: [f897]
    supplies: [dielectric-grease]
  - task: 'Test the plate with the timer on. CTS''s test meter should read 4.5–5 V in the touchpad and button jacks'
    intervals: [before-use, start-of-season]
    cite: [checklist, meter]
    supplies: [cts-test-meter]
  - task: 'Rinse the jacks with fresh water rather than pool water, then grease them with Dow Corning #111 or a similar dielectric grease'
    intervals: [after-use]
    cite: [checklist, f897]
    supplies: [dielectric-grease]
  - task: Clean the jacks with isopropyl alcohol (90% or stronger) on a cotton pipe cleaner, then grease them again
    intervals: [monthly, start-of-season, end-of-season]
    cite: [checklist]
    supplies: [isopropyl-alcohol-90, cotton-pipe-cleaners, dielectric-grease]
    note: The 2011 cleaning sheet (F897) asks for the alcohol cleaning after every use.
---

<!--
Research notes, DP-7 deck plate. Surfaced 2026-10-10 while building out
cts-titanium-deckplate.md; built out 2026-10-21.

Variants: the wiki's maintainer confirmed (2026-10-21) that there was only one pre-titanium
standard lane plate, so the article treats the DP-7 as a single model. The QuickConnect is a
separate system with its own page.

Identification. The part number DP-7 appears in one held document only: the Titanium Deckplate
sales sheet (touchpads-deckplates/cts-titanium-deckplate, Rev 03/14), which offers the TDP as a
retrofit for facilities with 7.5 in square DP-7 plates. The System 6 edition of the Architectural
Guidelines (catalogs-brochures/cts-architectural-guidelines; PDF distilled August 2012), p16,
labels the standard plate in its cross-section drawing "DP-XX Deck Plate (by Colorado Time
Systems)", which confirms a DP- numbered family for the standard plate. The QuickConnect hub is
DP-4.5QC (CTS product page), so the number probably encodes the face size (DP-7 for 7.5 in);
inferred. F968 (Rev. 201909) groups "DP-series" plates against "TDP series" plates. The
identification of the drawn standard plate (p15) with the DP-7 rests on the TDP sheet's retrofit
statement plus the DP-XX label; no document puts the drawing and the number together.

System 6 guidelines pp15-16 (rendered with PyMuPDF and read):
- p15 text: a deck plate per lane at each starting block, the junction between in-deck cabling
  and the lane's equipment at both ends; takes a touchpad, backup buttons, a relay platform and a
  start tone speaker; the outside-lane plates also have start-system wiring; the
  QuickConnect style adds RJP speedlights, and the guide says front-mounted RJP speedlights need
  it; harness pools need no deck plates. Two styles: QuickConnect and regular. Every plate
  comes wired with up to 200 ft (61 m) of cable, potted; the potting collar fits a 4 x 4 x 6 in
  PVC box; stainless steel screws into the tile; tile must be level with the box top to within
  0.25 in.
- p15 drawing "Deckplate with 4 x 4 x 6 PVC Box": square flat plate with a screw at each corner,
  six labelled positions each with two jacks angled toward the centre: TOUCHPAD, BUTTON A,
  BUTTON B down the left; START, SPEAKER, BUTTON C down the right. No RJP or speedlight position.
- p16 text: standard plates are a connection hub on a Carlon PVC box; at a meet the touchpad,
  button and RJP cables plug straight into it (against one short cable for QuickConnect). Deck
  boxes go under the starting platform between pool wall and block legs; centred between the
  legs and between pool edge and legs for two-legged blocks; in line with the mounting plate for
  single-post blocks; 3 in clear all round.
- p16 cross-section: DP-XX plate on top; a channel for silicone caulking at the edge; the top of
  the original cover set flush with the deck tile; 3.5 in OD potting collar; 4 x 4 x 6 in (10 x
  10 x 15 cm) PVC box, one per lane; 4.5 in internal dimension marked; 2 in PVC male adaptors with
  locking washers, two per box; 2 in PVC conduit through the box.
- Gen7 Legacy guidelines (2026) describe only the titanium plate (and drop QuickConnect), so the
  DP-7 is no longer specified there.

Catalogs: Making Time Count (2008) and the 2011 catalog mention the quick connect deckplate and
hub system only in the Colorado Block copy, with no in-deck product table. The 2015 catalog's
In-Deck Solutions panel names the Titanium Deckplate and QuickConnect Deckplate only. So the DP-7
was not catalogued by 2015; no explicit discontinuation notice found. The CTS shop (searched
2026-10-21) sells no non-titanium deck plate or DP-7 part.

Connection and use:
- F968 Rev. 201909 pp4-5 (rendered): R-015-027 is for DP-series plates or cable harnesses; its
  stackable banana plug goes in the Button A/RJP connector and the button A cable plugs into the
  back of that plug; if fewer than three buttons are used, the buttons go in B and/or C and the
  RJP alone in Button A/RJP; with a Championship Start the round leg plugs into a speedlight
  socket, which the guide places on a deck plate, hub or harness. R-015-046 (triple
  banana) is for TDP plates.
- Discrepancy: the 2012 guidelines say only QuickConnect plates take speedlights and draw the
  standard plate without a speedlight socket; F968 mentions a speedlight connector on a deck plate
  without saying which kind. F897 pictures "the Quick Connect deck plate with speedlight
  connector". Read together: the DP-7 had no speedlight socket (inferred from the drawing and the
  guidelines). An earlier version of this comment said DP-series plates had their own speedlight
  socket; that was wrong for the DP-7 and is corrected here.
- System 6 manual F870 (timers-consoles/cts-system-6-user-manual-f870-manualslib) and System 5
  guide F506: touchpads into the plate's touchpad connector; buttons into A, B, C; RJP into the A
  button position with the A button plugged on top; the starter's cable goes to a start socket on
  the wall plate or in the in-deck wiring; the in-deck cable goes to the console's input connector for each
  end. F506 calls them "in-deck connector plates".
- F503 Rev. 0897 (SS2 start system, 1997): in an in-deck pool the timer's start lead is taken from
  the deck plate; warranty two years on deckplates and wallplates. Enhanced Support
  Options Rev 04/14: one-year warranty on deckplates.
- Gen7 Legacy guide F1058 Rev 202603: diagnostics show deck plate and harness inputs as open,
  closed, shorted or corroded; clean jacks with alcohol on a cotton swab. Applies to any parallel
  plate, not DP-7 specifically.

Cleaning, three generations of instruction (all for pre-titanium plates):
- F506 (System 5): drops of Lime-A-Way in the deck plate jack, left to dissolve corrosion, a
  swab plunged in, wiped with a damp swab, dried, then silicone grease on a swab.
- F870 (System 6): the same steps with rubbing alcohol instead; Lime-A-Way only for severe
  corrosion.
- F897 Rev. 201111 and F147 Rev. 201407: dielectric grease in every jack before use; after use,
  alcohol on a cotton pipe cleaner, fresh-water rinse, re-grease; lime-scale remover diluted 50-50
  only as a last resort and never as routine.
Test: Test Meter Instructions F696 Rev.0205: timer connected to the wall plate and switched on;
meter into the plate's TOUCHPAD jack, then BUTTON; bar graph 4.5-5 V; lower means
a timer or plate fault or a dirty connector; clean and retest, then call CTS. TPM-D on the CTS shop
at $375 (2026-10-21).

Patent US 8,602,815 (the titanium plate): its background describes flat plates on which a water
film bridges contacts and causes electrolytic corrosion; that is the problem the TDP addressed
(summarised on cts-titanium-deckplate.md).

Web, 2026-10-21: searches for DP-7, DP7, DP-7S found only the TDP product page's retrofit
sentence and dealer pages for the TDP. No photo of an installed DP-7 found. Still to research:
plate material and colour, introduction date, and the cable's conductor count.
-->

The DP-7 is the flat, 7.5 in square in-deck lane plate made by
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) (CTS) before its
[Titanium Deckplate](cts-titanium-deckplate.md). One plate sits in the deck at each starting
block, and the lane's touchpad, three backup buttons, start line and lane speaker plug into it.
A pre-wired cable runs from it under the deck to the facility's
[wall plate](cts-wall-plate.md), where the timing console connects.[^tdpsheet][^arch] CTS's
architectural drawings label it as one of a "DP-XX" series, and the company offers the titanium
plate as a direct replacement in the same opening.[^arch][^tdpsheet]

## Role in the timing system

This section places the plate in a CTS installation. A pool wired in-deck has a plate at every
lane at each timed end, and officials plug the lane's equipment into it for a meet instead of
laying a [cable harness](cts-cable-harness.md) along the pool edge.[^arch] The plates at the
two outside lanes also carry a connection for the start system itself.[^arch] A System 5 or
System 6 console takes each end's in-deck cable on the same input a harness would use.[^f506][^f870]

CTS sold the DP-7 alongside the [QuickConnect deck plate](cts-quickconnect-deck-plate.md),
which moves the connections up onto the starting block. Its 2012 guidelines describe the two as
the regular and QuickConnect styles.[^arch] By 2015 the catalog listed only the Titanium
Deckplate and the QuickConnect for in-deck pools, and the DP-7 was not among
them.[^catalog2015]

See the [deck cabling overview](index.md) for the background shared by every deck plate:
deck-box placement, conduit sizing and the other manufacturers' layouts.

## Design and construction

CTS's drawing shows a square flat plate held by a screw at each corner. It has six labelled
positions, each with a pair of banana jacks angled toward the centre. Touchpad, button A and
button B run down the left side, and start, speaker and button C down the right.[^arch]

The plate has no position of its own for a relay judging platform or its speedlight. A platform
shares the button A jack instead: its cable ends in a stackable banana plug that goes into button
A, and the button A cable plugs into the back of that plug. If fewer than three buttons are in
use, the buttons move to B and C and the platform takes button A alone.[^f968][^f870] CTS's
2012 guidelines reserve platform speedlights for the QuickConnect system.[^arch] The relay
platform manual places a speedlight socket on a deck plate without saying which kind it
means.[^f968] The drawing of the standard plate has none.[^arch]

Each plate leaves the factory potted, with up to 200 ft (61 m) of cable already attached.[^arch]
The jacks sit flat on the face of the plate. CTS's later patent for the titanium plate describes
the weakness of that layout: splashed water can lie in a film across two contacts, and the small
current through it corrodes them.[^patentplate]

## Installation and mounting

This section covers what is specific to this plate. The plate's potting collar, 3.5 in across,
fits into a 4 × 4 × 6 in (10.2 × 10.2 × 15.2 cm) PVC deck box, one box per lane, and stainless
steel screws fix the plate down into the tile. A channel at the edge of the plate takes
silicone caulk. For the plate to lie flush, the box top and the finished tile may differ by no
more than 0.25 in.[^arch] In CTS's cross-section the box is joined to 2 in PVC conduit
with a male adaptor and locking washer on each side.[^arch]

The box sits beneath the block, in the space between its legs and the pool wall, with at least
3 in clear on every side for the plate. On a two-legged block it is centred between the
legs; on a single-post block it lines up with the mounting plate.[^arch] The
[Titanium Deckplate](cts-titanium-deckplate.md) fits the same opening, so a pool can be
converted without new deck boxes.[^tdpsheet]

## Connection to the timer

At the lane, touchpads and pushbuttons use ordinary two-pin banana plugs.[^f870] CTS's speedlight
relay platforms use cable [`R-015-027`](../accessories/cts-r-015-027-cable.md), whose banana leg
stacks into the button A jack.[^f968] The start system connects through the start jacks on an
outside-lane plate or at the wall plate; CTS's 1997 start-system manual has the starter's timer
lead plugged in at the deck plate on an in-deck pool.[^f503][^f870]

Behind the plate, each lane's cable runs back through the conduit to the wall plate, which
gathers the lanes of each pool end onto a multi-pin socket for the console.[^arch] The
[Gen7 Legacy Timer](../timers/gen7-legacy.md) can read these plates too. Its diagnostics show
each deck plate input as open, closed, shorted or corroded, so a fault can be traced to the
device or to the jack.[^f1058]

## Care and maintenance

CTS has given three different cleaning routines for plates of this kind. The System 5 manual has the
jacks cleaned by letting some Lime-A-Way stand in them to loosen the corrosion, a cotton swab worked
in and out, a damp swab, and then silicone grease.[^f506] The System 6 manual keeps the same
steps but uses rubbing alcohol, and holds Lime-A-Way back for severe corrosion.[^f870] CTS's 2011
cleaning sheet reverses the first advice. It asks for dielectric grease in every jack before
each use, enough that some is pushed out when a plug goes in. After use, each jack is cleaned
with alcohol on a cotton pipe cleaner, rinsed in fresh water and greased again. Diluted
lime-scale remover is kept as a last resort and is never to be used routinely.[^f897] The 2014
touchpad manual repeats the 2011 routine.[^f147] CTS's 2024 maintenance checklist keeps the fresh-water
rinse and the grease after each use, and moves the alcohol cleaning to once a month and to both
ends of a season.[^checklist]

A plate can be checked with CTS's [`TPM-D` test meter](../accessories/cts-tpm-d-test-meter.md). With
the timer connected and switched on, the meter goes into the plate's touchpad jack and then its
button jack. A reading of 4.5–5 V is good, and anything lower points to the timer, the plate or
a dirty connector. CTS says to clean the plate and test again before calling support.[^meter]

## Compared with the Titanium Deckplate

The [Titanium Deckplate](cts-titanium-deckplate.md) keeps the 7.5 in square face so that it can
replace the DP-7 directly. It moves each jack onto a raised lobe of a domed top so that water
drains away, uses titanium contacts, and gives the relay platform and its speedlight their own
three-pin position.[^tdpsheet] Its cleaning sheet drops the greasing routine and asks only that
debris be removed before use.[^f1023] CTS also gives the titanium plate a 5-year warranty.[^tdpsheet]
CTS's general warranty on deck plates was shorter: two years in 1997, and one year by
2014.[^f503][^warranty]

## Specifications

| | |
|---|---|
| Manufacturer | Colorado Time Systems, Loveland, Colorado |
| Part number | `DP-7`[^tdpsheet] |
| Face | 7.5 in square, flat[^tdpsheet][^arch] |
| Jacks | Touchpad; buttons A, B, C; start; speaker, each a two-jack banana position[^arch] |
| Relay platform | Shares the button A jack through a stackable plug[^f968] |
| Cable | Pre-wired, up to 200 ft (61 m), potted[^arch] |
| Potting collar | 3.5 in outside diameter[^arch] |
| Deck box | 4 × 4 × 6 in (10.2 × 10.2 × 15.2 cm) PVC, one per lane[^arch] |
| Fixing | Stainless steel screws to the tile; flush within 0.25 in[^arch] |
| Warranty | 2 years (1997 terms); 1 year (2014 terms)[^f503][^warranty] |
| Succeeded by | Titanium Deckplate, in the same opening[^tdpsheet] |

## Part numbers and accessories

This section lists the plate and the parts used with it.

- `DP-7`, the plate.[^tdpsheet]
- [`R-015-027`](../accessories/cts-r-015-027-cable.md), the speedlight relay platform cable for DP-series plates.[^f968]
- [`TPM-D`](../accessories/cts-tpm-d-test-meter.md), the test meter used to check the plate.[^meter]
- `TDP`, the [Titanium Deckplate](cts-titanium-deckplate.md) that replaces it.[^tdpsheet]

## See also

- [Titanium Deckplate](cts-titanium-deckplate.md): the plate that replaced it
- [QuickConnect deck plate](cts-quickconnect-deck-plate.md): the block-mounted style sold alongside it
- [Colorado Time Systems wall plate](cts-wall-plate.md): where its cable ends
- [Colorado Time Systems cable harness](cts-cable-harness.md): the on-deck alternative
- [Colorado Time Systems relay judging platforms](../relay-judging/cts.md): the platforms that share its button A jack
- [Deck cabling](index.md): the deck-cabling overview
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^tdpsheet]: [Colorado Time Systems, Titanium Deckplate](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Titanium_Deckplate.pdf) (sales sheet, Rev 03/14).
[^arch]: Colorado Time Systems, Architectural Guidelines (System 6 edition, 2012), deck plates.
[^catalog2015]: Colorado Time Systems, Complete Timing, Scoring, Training, and Display Solutions (2015 catalog), in-deck solutions.
[^f968]: Colorado Time Systems, Relay Judging Platforms with Speedlights RJPLD User Guide (F968 Rev. 201909), cabling.
[^f506]: Colorado Time Systems, System 5 Swimming Software User Guide (F506), hardware setup and appendix A.
[^f870]: Colorado Time Systems, System 6 User Manual (F870), hardware setup and appendix A.
[^f503]: Colorado Time Systems, Electronic Start System Model SS2 Instruction Guide (F503 Rev. 0897), timer connection and warranty.
[^warranty]: Colorado Time Systems, Enhanced Support Options (Rev 04/14), standard warranty.
[^f1058]: Colorado Time Systems, Legacy Timer User Guide (F1058 Rev 202603), diagnostics.
[^patentplate]: [US Patent 8,602,815 B2, Swimming pool deckplate for horizontal surfaces with integrated slopes around electrical contacts](https://patents.google.com/patent/US8602815B2/en).
[^f897]: [Colorado Time Systems, Cleaning Deck Plates, Cable Harnesses and Wall Plates (F897 Rev. 201111)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/CleaningDP-CH.pdf).
[^f147]: Colorado Time Systems, Touchpads User Guide (F147 Rev. 201407), care and maintenance.
[^f1023]: [Colorado Time Systems, Cleaning Wall Plates and Titanium Deck Plates (F1023 Rev. 201602)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/Cleaning_titanium_deck_plates_F1023.pdf).
[^meter]: [Colorado Time Systems, Test Meter Instructions (F696 Rev. 0205)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/TestMeterInstr.pdf), deck plate test.
[^checklist]: [Colorado Time Systems, Maintenance Checklist](https://www.coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Maintenance-Checklist.pdf) (September 2024).
