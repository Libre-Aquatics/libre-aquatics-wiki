---
title: Colorado Time Systems Titanium Deckplate
description: "The Titanium Deckplate is the Colorado Time Systems in-deck lane plate with titanium jacks on a domed top, in passive and Gen7 Serial intelligent versions."
updated: 2026-11-25
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Titanium Deckplate
infobox:
  - label: Manufacturer
    value: Colorado Time Systems
  - label: Part number
    value: '`TDP` (`TDP-200` in dealer listings); intelligent Gen7 version not published'
  - label: Type
    value: In-deck lane plate
  - label: Models
    value: Passive (parallel-wired); intelligent (Gen7 Serial)
  - label: Jacks
    value: Touchpad, buttons A, B and C, start, speaker, and a three-pin relay judging and speedlight jack
  - label: Contacts
    value: Titanium
  - label: Timer
    value: '[Gen7 Serial Timer](equipment/swimming/timers/gen7-serial.md) (intelligent); parallel-wired CTS timers (passive)'
  - label: Dimensions
    value: 7.5 in square face (dealer figure 7.5 × 7.5 × 1.134 in)
  - label: Patent
    value: US 8,602,815
  - label: Warranty
    value: 5 years
  - label: Introduced
    value: By March 2014 (patent filed September 2011)
  - label: Manual
    value: '[Cleaning Wall Plates and Titanium Deck Plates (F1023)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/Cleaning_titanium_deck_plates_F1023.pdf)'
maintenance:
  - task: Clear any debris from the sockets, using no abrasives or chemicals
    intervals: [before-use, start-of-season]
    cite: [checklist, f1023]
  - task: Coat the connectors with Strikehold spray
    intervals: [monthly, start-of-season, end-of-season]
    cite: [checklist]
    supplies: [strikehold]
    note: 'The plate''s own cleaning sheet (F1023) does not mention the spray and rules out chemicals when clearing debris.'
---

<!--
Research notes, Titanium Deckplate. Stub surfaced 2026-10-08 while writing the deck-cabling
overview; built out 2026-10-10. Two versions are covered on one page by decision (they share
the housing design, the patent and the jack set); the Gen7 connect hubs have their own stub.

Local sources read in full (sources/vendors/colorado-time-systems/):
- touchpads-deckplates/cts-titanium-deckplate: one-page sales sheet, Rev 03/14, PlayCore
  branding. Byte-identical to the PDF CTS hosts today at
  coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Titanium_Deckplate.pdf (same MD5;
  PDF created 19 December 2014). Supports: jack list (touchpad, A/B/C buttons, relay judging,
  start speaker, per-lane start signal), titanium jacks, domed top, integrated speedlight
  connection with one plug for speedlight plus RJP, 5-year warranty, retrofit of 7.5 in square
  DP-7 plates, patent number. Photo (rendered with PyMuPDF and inspected) shows a square
  off-white plate, four corner screws, CTS name moulded at the top, seven raised lobes
  labelled BUTTON A, BUTTON B, BUTTON C (left), TOUCHPAD, START, SPEAKER (right) and RJP
  (bottom); each lobe has an outer jack on the lobe and an inner jack on a ring around a
  central flat; RJP has three jacks. Fifteen jacks in all, counted from the photo (verified).
  "Pat." moulded along the bottom edge.
- touchpads-deckplates/cts-titanium-deck-plate-and-wall-plate-cleaning-f1023, Rev. 201602:
  titanium sockets only need debris removed before each use; no abrasives or chemicals; plug
  stains on the plastic may be removed with half-strength lime-scale remover and a fresh-water
  rinse.
- touchpads-deckplates/cts-deck-plate-and-cable-harness-cleaning-f897, Rev. 201111: the older
  routine (grease every banana jack before use, alcohol, rinse and re-grease after). Used only
  for the contrast with F1023.
- catalogs-brochures/cts-gen7-legacy-architectural-guidelines (copyright 2026): titanium
  deckplates named with the patent; plate pre-wired with at most 200 ft (61 m) of cable, potted,
  collar into a 4 x 4 x 6 in PVC box, screwed to the tile with stainless screws, finished floor
  level with the box to +/-0.25 in; box in line with the block mounting plate, between pool edge
  and block leg, 3 in clear all round; plates at outside lanes also wired for the starter;
  in-deck wiring under 5 V and grounded in the timer. This is the Legacy (parallel) edition, so
  it describes the passive plate in parallel installations.
- timers-consoles/cts-gen7-serial-swim-timing-gen7, REV 10/24: lists titanium deckplates with the
  same patent and features as the 2014 sheet; "smart wallplates and deckplates" in the feature
  table; 1.5 in conduit; connect hubs plus titanium deckplates in the parts list (no deckplate
  part number given).
- timers-consoles/cts-serial-timer-user-guide-f1034-rev-202603, Rev 202603: deckplates at each lane take
  pads, buttons and RJPs; in-deck input detection of what is plugged into each position, gray for
  missing, orange for mismatched, a few seconds to run, in-deck only, not on harnesses;
  deckplates measure speedlight current and report good, damaged or missing per lane;
  diagnostic states open, shorted, corroded, closed; cleaning step pours alcohol into deck plate
  jacks and then greases them (conflicts with F1023, flagged in the text).
- timers-consoles/cts-gen7-serial-connect-hubs, REV 09/22: TDPI-T1/S2/BH3/BH4/SC5 hub table;
  rendered page 1 shows hubs coloured red (timer), green (start), gray (scoreboard), blue
  (bulkhead) and a connect-hub cover. Covered on gen7-serial-connect-hubs.md.
- start-systems/cts-championship-elite-start-system-user-instructions-f1064: legacy in-deck
  speedlights plug into the deck plate and need the starter's CMP-WPxx link; Gen7 in-deck
  deckplates power the speedlights themselves on the start signal, with no direct starter link.
- relay-judging/cts-relay-judging-platforms-with-speedlights-rjpld-user-guide-f968, Rev. 201909:
  R-015-046 triple banana plug for TDP-series plates into the RJP connector; R-015-027
  (stackable banana plus separate round speedlight connector) for DP-series plates and harnesses.
- start-systems/cts-complete-timing-scoring-training-and-display-solutions-2015: catalog lists the
  Titanium Deckplate and the QuickConnect Deckplate as the two in-deck options; no detail.
- Tracker: F507 (2004 RJP installation guide) has no DP-/TDP-series wording; consistent with TDP
  post-dating it. Periodical hits for "TDP" are OCR noise; no launch coverage found.

Independent and web sources:
- US 8,602,815 B2 (Google Patents): application 13/225,654 filed 6 September 2011, published as
  US 2013/0059465 A1 on 7 March 2013, granted 10 December 2013; inventors Christian Stockinger,
  Carey Ryerson, Brett Anderson; assignee Everlast Climbing Industries. Seven claims; claim 1 is
  contacts on an integrated slope steep enough to drain a bridging film; dependent claims cover
  a dome with contacts in a semicircle and titanium contacts. Description (not claims): raised
  embossments around the connectors take side knocks, drain in the box, potted compartment.
  Google estimates expiry 12 July 2032 (its own assumption). Maintenance fees paid 2021, 2025.
- US 8,727,806 B2: continuation (application 14/053,326, filed 14 October 2013, granted 20 May
  2014), same title and disclosure, same inventors.
- US 11,192,016 B2: provisional 61/942,935 filed 21 February 2014; granted 7 December 2021;
  inventor Stockinger; incorporates 8,602,815 by reference. A processor sends a voltage step
  through a series resistor and compares the response curve (a "component signature") with
  stored ones to tell what is connected and whether it changed; the example hub has three
  buttons, pad, start, speaker and a combined RJP/speedlight connection. Does not describe
  speedlight current measurement (that is F1034 only). Counterpart WO 2015/127160 A1.
- coloradotime.com/products/titanium-deckplate-tdp (fetched 2026-10-10): same claims as the
  2014 sheet; no part number beyond "TDP" in the name; image file TDP-200-3.png; links a
  video titled on YouTube "Overview of Intelligent Titanium Deckplates for Gen7 Swim Timing
  System" (youtube.com/watch?v=yiWllZQnVJo; CTS's page labels it "Gen7 Serial Deckplate
  Overview"). The video title is the source for "intelligent" as CTS's own word.
- Dealers: Just In Timing lists SKU TDP-200 at $725; Lincoln Aquatics item 59-361 "Deck Plate,
  Titanium, TDP-200" (403 on direct fetch; title only from search); HS Sports (UK) gives 7.5 x
  7.5 x 1.134 in and 200 ft (61 m) cable, but its metric face size (152.4 mm) is 6 in, not 7.5 in
  (190.5 mm); its 28.8 mm thickness does match 1.134 in. Inch figures used; mm discrepancy
  flagged. None say whether TDP-200 is the passive or the intelligent plate.
- CTS blog "Titanium Timing Connections" (as in Athletic Business, February 2023): titanium
  rationale (cheaper than gold or platinum, oxide film). Marketing; not cited.

Gen7 Serial Swim Timing video (CTS slide presentation, 3:15; player title "Gen7 Serial Swim
Timing"; youtube.com/watch?v=pfd3J5qrf9g, title confirmed by oEmbed). Screenshots held in
sources/vendors/colorado-time-systems/timers-consoles/cts-gen7-serial-swim-timing-video/, one PNG per slide named by timestamp. At 2:03 a "Titanium Deckplate (US Patent No. 8,602,815)" slide
shows the same plate as the 2014 sheet (seven lobes, BUTTON A/B/C, TOUCHPAD, START, SPEAKER,
RJP) with the same feature list ("bromides" there, "bromines" on the sheet) and the 5-year
warranty. The slide does not say whether the pictured plate is the passive or the intelligent
one; it appears in a Gen7 Serial presentation. Hub slides are recorded on
gen7-serial-connect-hubs.md.

Architectural drawings (searched 2026-10-11). The web has no CTS CAD, DWG or specification
section for deck plates; a 2014 CTS operator training manual on pvswim.org now returns 404. The
drawings are in the two held architectural guidelines, rendered with PyMuPDF and read:
- Gen7 Legacy guidelines p15: photo of a TDP and a photo of one installed flush in a tiled deck.
  p16: plan and perspective sketches placing the deck box for two-legged and single-post
  blocks. p17: conduit drawing, recommended 2 in run with eight boxes, alternate 1.5 in as two
  runs of four, alternate 1 in as four runs of two, each box's cable drawn running separately to
  the wall box (supports the "own cable" sentence). p19-22: pool layouts naming Carlon E989NNR-CAR
  4 x 4 x 6 in deck boxes and E989R-UPC 12 x 12 x 6 in wall box (18 in above floor), 2 in deck
  conduit, 1 in scoreboard conduit; marked not for construction. p23: lane-connection drawing,
  item 4 "in-deck titanium deckplates" with PB-6, RJPLD-xx, SP-6/45, backstroke start device and
  AquaGrip pads plugged in.
- System 6 guidelines p15: drawing of the standard plate over a 4 x 4 x 6 in box, flat face,
  four corner screws, six two-jack positions labelled TOUCHPAD, START, BUTTON A, SPEAKER,
  BUTTON B, BUTTON C (no RJP position), and a cross-section of the QuickConnect connector.
  The drawing does not name the standard plate DP-7; that link is inferred.

CTS Maintenance Checklist (16 September 2024; filed as
catalogs-brochures/cts-maintenance-checklist-20240916): titanium deck plates, debris check before
each use and at season start; Strikehold spray monthly and at season start and end. Conflicts
with F1023's no-chemicals instruction; flagged in the text.

Not found: a part number for the intelligent lane plate (searched CTS product pages, F1034,
F1041 quick start, the Gen7 Legacy manual F1058 listing on ManualsLib, dealer listings); a
manufacturer dimension drawing; an exact launch date. Unverified: one search summary said
CTS lists Gen7 Serial as discontinued; the In/On Deck Cabling product listing fetched
2026-10-10 does not mark the TDP or connect hubs discontinued, so nothing is stated. The Gen7
Serial product page (fetched 2026-10-10) lists the Quick Connect Deckplate as a related product
marked DISCONTINUED; that is the source for the QuickConnect status sentence.
-->

The Titanium Deckplate (`TDP`) is the in-deck lane plate made by
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) (CTS). One is set into
the deck beside each starting block, and every piece of lane equipment gets its own jack on it:
touchpad, three backup buttons, start, lane speaker, and a relay judging platform together with
its speedlight. The jacks have titanium contacts set into a domed top that sheds water from
between them, a design CTS patented in 2013.[^tdpsheet][^patentplate] CTS makes the plate in
two versions. The passive plate is wired back through the wall plate to a parallel CTS timer. The intelligent
plate sits on the [Gen7 Serial Timer](../timers/gen7-serial.md)'s data bus and can report what
is plugged into it.[^f1034][^video]

## Role in the timing system

This section places the plate in a CTS installation. A deck plate is the fixed end of a
facility's in-deck wiring: cable runs from it under the deck to the timing location, and the
officials plug the lane's equipment into it for a meet. Pools wired with on-deck cable harnesses
have no deck plates.[^archg7] The Titanium Deckplate succeeded CTS's earlier 7.5 in square
`DP-7` plate, and CTS offers it as a direct replacement in the same opening.[^tdpsheet] Its
2015 catalog lists two in-deck options, the Titanium Deckplate and the
[QuickConnect deck plate](cts-quickconnect-deck-plate.md), which moves the jacks up onto the
starting block. CTS now marks the QuickConnect as discontinued.[^catalog][^g7ds]

See the [deck cabling overview](index.md) for the background shared by every deck plate and
harness: deck-box placement, conduit sizing, and the other manufacturers' layouts.

## Design and construction

The plate is a square moulding fixed with four corner screws. Its top carries seven raised
lobes, each with a moulded label. Buttons A, B and C run down the left side, the touchpad,
start and speaker jacks down the right, and the relay judging jack sits at the bottom. Each lobe
has two jacks for a two-pin banana plug, one on the lobe and one on a ring around a flat
centre. The relay judging position has three.[^tdpsheet]

The layout differs from CTS's earlier standard plate. That plate had a flat face with six
two-jack positions, for the touchpad, start, speaker and buttons A, B and C, and no position of its
own for a relay platform.[^arch] On those plates the platform shares the button A jack, through a
cable whose plug stacks with the button's, and the speedlight takes a separate round
connector.[^f968] The Titanium Deckplate gives the platform and its speedlight their own three-pin
position.[^tdpsheet]

CTS's patent explains the shape. On a flat plate, a film of splashed water can lie across two
contacts and carry a small current between them, and that current drives electrolytic
corrosion. Setting each contact on a slope steep enough for the film to drain off breaks the
path. The patent's preferred form joins the slopes into a dome with the contacts in a
semicircle, and it names titanium for the contacts.[^patentplate] Its description adds that the
raised lobes take sideways knocks that would otherwise reach the plugs, and that the cavity
under the contacts is filled with potting compound.[^patentplate] A continuation patent with
the same disclosure followed in 2014.[^patentcont]

CTS's own descriptions add that the titanium resists chlorine and bromine, that the housing
will not yellow in sunlight, and that the shape protects the banana plugs. It also claims a
better signal from the drier contacts. These are the company's claims, and no independent test
of them has been found.[^tdpsheet][^g7ds]

## Models

CTS sells two versions of the plate under the same name and patent. Neither its product page
nor its datasheets set out the difference in one place; it has to be pieced together from the
timer manuals.

### Passive plate

The original plate is a passive set of jacks with no electronics. Its pre-wired cable runs
under the deck to the facility's wall plate, and the timer connects there.[^archg7] The March
2014 sales sheet describes this version, and CTS's architectural guidelines for the [Gen7 Legacy Timer](../timers/gen7-legacy.md) list it as the facility's
in-deck plate.[^tdpsheet][^archg7] On a passive installation the speedlights on the relay
platforms are fed from the start system through the in-deck wiring, so the starter has to be
connected to the deck for them to flash.[^f1064]

### Intelligent plate

The second version is built for the Gen7 Serial system, announced in 2017, which replaces
point-to-point wiring with a powered data bus shared by the deckplates and the
[Gen7 connect hubs](gen7-serial-connect-hubs.md) for the timer, starter, scoreboard and
bulkheads.[^g7ds][^f1034] CTS titles its video on this version "Intelligent Titanium
Deckplates", and its Gen7 datasheet calls the plates "smart".[^video][^g7ds] CTS's Gen7 Serial
presentation video shows a plate with the same seven labelled lobes and fifteen jacks as the
2014 sales sheet, under the same patent number.[^g7ds][^g7video]

The Gen7 Serial Timer manual credits these plates with two abilities of their own:[^f1034]

- Input detection. The plate identifies which kind of device is plugged into each position,
  and the timer greys out a missing input and marks a mismatched one in orange. The check takes
  a few seconds and works only on in-deck systems, not on cable harnesses.
- Speedlight testing. The plate measures the current drawn by the speedlight on its relay
  platform, and the timer reports each lane's light as working, damaged or missing, without
  firing a start.

The timer's general diagnostics, which also cover cable harnesses, show each input as open,
closed, shorted or corroded, so a fault can be traced to the device or to the wiring.[^f1034]

Speedlights are also handled differently. The intelligent plate powers its speedlight itself
when the start signal arrives, so the starter needs no separate speedlight connection to the
deck.[^f1064] CTS's 2014 patent application on component detection shows how this kind of
identification can work. A processor applies a voltage step to the connected device and
compares the resulting voltage curve with stored signatures, and its example hub has the same
set of connections as this plate.[^patentdetect] CTS has not said which method its shipping
plates use.

CTS does not publish a separate part number for the intelligent plate. Dealers list the
Titanium Deckplate as `TDP-200` without saying which version that is.[^dealer]

## Installation and mounting

This section covers what is specific to this plate. The deck box, the pre-wired cable, the
flush-fit tolerance and where the box goes relative to the starting block are the same for every
CTS deck plate and are described in the [deck cabling overview](index.md). CTS's architectural
guidelines show the Titanium Deckplate set flush into a tiled deck, and it fits the opening left
by an older 7.5 in `DP-7` plate, so an existing installation can be converted without new deck
boxes.[^archg7][^tdpsheet]

The two versions make different demands on the conduit. Each passive plate's own cable runs back
through the conduit to the wall plate, which is why CTS limits how many deck boxes may share a
run: four on 1.5 in conduit and two on 1 in, with the full rule in the overview.[^archg7] For the
intelligent plate CTS specifies 1.5 in PVC conduit between every deckplate and wall-plate box,
and it says the Gen7 Serial system needs less cabling than its predecessors.[^hubsds][^g7ds]

## Connection to the timer

Most lane devices use an ordinary two-pin banana plug: touchpads,
[pushbuttons](../semi-automatic/pushbutton/cts.md) and lane speakers.[^tdpsheet] The relay
judging position takes a three-pin plug that carries both the platform's take-off signal and
its speedlight, so no separate speedlight harness is needed.[^tdpsheet] CTS's speedlight relay
platforms use cable `R-015-046` for this jack. The older DP-series plates need `R-015-027`
instead, which has a stackable banana plug for the platform and a separate round speedlight
connector.[^f968]

A passive plate reaches the timer through the facility wiring and the wall plate. An
intelligent plate reaches the Gen7 Serial Timer over the bus: the timer's cable plugs into a timer hub
in the deck or the wall, and the start system plugs into a starter hub on the same bus.[^f1034][^f1064]

## Care and maintenance

CTS's cleaning sheet for this plate is shorter than the one for its older plates. The
earlier routine for plates and harnesses calls for dielectric grease in every banana jack before
use, then alcohol, a fresh-water rinse and more grease afterwards.[^f897] For the titanium
plate, the sheet asks only that any debris be removed from the sockets before each use, and it
rules out abrasive tools and chemicals.[^f1023] Lime-scale remover is reserved for plugs that
have scaled up. If those plugs stain the plate's plastic, the same diluted remover can be
wiped over the plastic and rinsed off with fresh water.[^f1023]

The Gen7 Serial Timer manual disagrees. Its general cleaning steps for cable and deck plate
jacks include soaking them in rubbing alcohol, swabbing, rinsing, and then applying silicone
grease.[^f1034] CTS's 2024 maintenance checklist differs from both: it keeps the debris check before
each use, and adds a monthly coat of Strikehold spray on the titanium connectors, a protective
chemical the plate's own sheet does not mention.[^checklist] This article follows the plate's own
sheet as the more specific source. CTS has not reconciled the three.

## Specifications

| | |
|---|---|
| Manufacturer | Colorado Time Systems, Loveland, Colorado |
| Part number | `TDP`; dealers list `TDP-200`[^dealer] |
| Versions | Passive (parallel-wired); intelligent (Gen7 Serial bus) |
| Jacks | Touchpad; buttons A, B, C; start; speaker (two-pin each); relay judging with speedlight (three-pin) |
| Contacts | Titanium |
| Face | 7.5 in square, replacing `DP-7`[^tdpsheet] |
| Dimensions | 7.5 × 7.5 × 1.134 in (dealer figure; its metric conversion of the face size does not match)[^dealer] |
| Cable | Pre-wired, up to 200 ft (61 m), potted[^archg7] |
| Deck box | 4 × 4 × 6 in (10.2 × 10.2 × 15.2 cm) PVC[^archg7] |
| Conduit | Passive: per-run box limits by conduit size[^archg7]; intelligent: 1.5 in PVC between boxes[^hubsds] |
| Diagnostics (intelligent) | Input detection; speedlight current measurement[^f1034] |
| Warranty | 5 years[^tdpsheet] |
| Patents | US 8,602,815 (deckplate); US 8,727,806 (continuation); US 11,192,016 (component detection) |
| Earliest dated document | Sales sheet, Rev 03/14 |

## Part numbers and accessories

This section lists the parts used with the plate.

- `TDP`, Titanium Deckplate; `TDP-200` in dealer listings.[^tdpsheet][^dealer]
- [`TDPS-200`](cts-tdps-200.md), a titanium start deck plate named in a 2024 project specification.[^design]
- `DP-7`, the older 7.5 in square plate it replaces; see [DP-7 deck plate](cts-dp-7-deck-plate.md).[^tdpsheet]
- `R-015-046`, three-pin cable from a speedlight relay platform to the plate's relay judging jack.[^f968]
- `TDPI-T1`, `TDPI-S2`, `TDPI-BH3`, `TDPI-BH4`, `TDPI-SC5`, the Gen7 connect hubs used with the
  intelligent plate; see [Gen7 serial connect hubs](gen7-serial-connect-hubs.md).
- `F1023`, the plate's cleaning instructions.[^f1023]

## See also

- [Gen7 serial connect hubs](gen7-serial-connect-hubs.md): the timer, starter, scoreboard and bulkhead hubs on the same bus
- [DP-7 deck plate](cts-dp-7-deck-plate.md): the earlier CTS plate it replaces
- [QuickConnect deck plate](cts-quickconnect-deck-plate.md): CTS's block-mounted alternative
- [Colorado Time Systems wall plate](cts-wall-plate.md): where passive in-deck wiring ends
- [Gen7 Serial Timer](../timers/gen7-serial.md) and [Gen7 Legacy Timer](../timers/gen7-legacy.md): the consoles the two versions serve
- [Colorado Time Systems relay judging platforms](../relay-judging/cts.md): the speedlight platforms that use the three-pin jack
- [Deck cabling](index.md): the deck-cabling overview
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^tdpsheet]: [Colorado Time Systems, Titanium Deckplate](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Titanium_Deckplate.pdf) (sales sheet, Rev 03/14).
[^patentplate]: [US Patent 8,602,815 B2, Swimming pool deckplate for horizontal surfaces with integrated slopes around electrical contacts](https://patents.google.com/patent/US8602815B2/en) (filed 2011, granted 2013).
[^patentcont]: [US Patent 8,727,806 B2, Swimming pool deckplate for horizontal surfaces with integrated slopes around electrical contacts](https://patents.google.com/patent/US8727806B2/en) (continuation, 2014).
[^patentdetect]: [US Patent 11,192,016 B2, Apparatus and method for the detection of timing components in swimming pools](https://patents.google.com/patent/US11192016B2/en) (priority 2014).
[^arch]: Colorado Time Systems, Architectural Guidelines (System 6 edition), deck plates.
[^archg7]: Colorado Time Systems, Gen7 Legacy Architectural Guidelines (©2026), deck plates and conduit.
[^catalog]: Colorado Time Systems, Complete Timing, Scoring, Training, and Display Solutions (2015 catalog), in- and on-deck solutions.
[^hubsds]: [Colorado Time Systems, Gen7 Serial Connect Hubs](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Gen7_Connect_Hubs.pdf) (datasheet REV 09/22).
[^g7ds]: [Colorado Time Systems, Gen7 Serial Swim Timing](https://coloradotime.com/products/gen7-swim-timing-serial) (datasheet REV 10/24 and product page).
[^f1034]: [Colorado Time Systems, Gen7 Serial Timer User Guide (F1034 Rev 202603)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7SerialTimerUserGuide_F1034.pdf), diagnostics and maintenance.
[^g7video]: [Colorado Time Systems, Gen7 Serial Swim Timing](https://www.youtube.com/watch?v=pfd3J5qrf9g) (video, 3:15), titanium deckplate slide.
[^video]: [Colorado Time Systems, Overview of Intelligent Titanium Deckplates for Gen7 Swim Timing System](https://www.youtube.com/watch?v=yiWllZQnVJo) (video).
[^f1064]: [Colorado Time Systems, Championship Elite Start System User Instructions (F1064)](https://www.coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Start%20Systems/Elite/Championship%20Elite%20Starter_F1064.pdf), speedlight connection.
[^f968]: Colorado Time Systems, Relay Judging Platforms with Speedlights RJPLD User Guide (F968 Rev. 201909), cabling.
[^f897]: [Colorado Time Systems, Cleaning Deck Plates, Cable Harnesses and Wall Plates (F897 Rev. 201111)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/CleaningDP-CH.pdf).
[^f1023]: [Colorado Time Systems, Cleaning Wall Plates and Titanium Deck Plates (F1023 Rev. 201602)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/Cleaning_titanium_deck_plates_F1023.pdf).
[^checklist]: [Colorado Time Systems, Maintenance Checklist](https://www.coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Maintenance-Checklist.pdf) (September 2024).
[^dealer]: Dealer listings: [Just In Timing, TDP-200](https://justintiming.com/product/colorado-time-systems-titanium-deckplate/); [HS Sports, Colorado Titanium Deck Plate](https://hssports.co.uk/sales/colorado-titanium-deck-plate/).
[^design]: [Gibraltar Design, Pool Timing System](https://www.skillmanplanroom.com/View/ViewFiles.aspx?file_id=179741) (June 2024), §2.1.
