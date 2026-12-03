---
title: Colorado Time Systems QuickConnect deck plate
description: >-
  The QuickConnect deck plate is a discontinued Colorado Time Systems in-deck system that set a
  sealed military-style connector in the pool deck and moved each lane's jacks, including a
  speedlight socket, to a connection hub under the starting block.
updated: 2026-11-25
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: QuickConnect deck plate
infobox:
  - label: Manufacturer
    value: Colorado Time Systems
  - label: Part number
    value: '`DP-QC120`, `DP-QC200` (deck connector); `DP-4.5QC` (connection hub)'
  - label: Type
    value: In-deck connector with under-block connection hub
  - label: Jacks
    value: Touchpad, buttons A (shared with the relay platform), B and C, start, speaker; round speedlight socket
  - label: Connection
    value: Keyed military-style connector, gold-plated contacts, locking collar
  - label: Dimensions
    value: Connection hub 4.5 × 4.5 in
  - label: Introduced
    value: By 2004
  - label: Status
    value: Discontinued
  - label: Manual
    value: '[Quick Connect Deck Plate Instructions (F881)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Other/QuickConnectDeckplateInstr.pdf)'
maintenance:
  - task: Make sure no deck connector is open. Each holds a hub cable, a blue cover plug or a terminator plug
    intervals: [before-use, after-use, monthly, start-of-season, end-of-season]
    cite: [checklist, f881]
    supplies: [cts-cover-plugs, cts-terminator-plugs]
  - task: Look for corrosion on the prongs and sockets, and clean or replace any connector that shows it
    intervals: [before-use, start-of-season, end-of-season]
    cite: [checklist]
  - task: Rinse the plate and socket with fresh water before the hub cable goes in
    intervals: [before-use]
    cite: [f881]
  - task: Put a terminator plug in every unused plate if only some lanes are in use
    intervals: [before-use]
    cite: [f881]
    supplies: [cts-terminator-plugs]
  - task: 'Clean the hub''s speedlight socket with alcohol on a soft toothbrush'
    intervals: [before-use]
    cite: [f897]
    supplies: [isopropyl-alcohol, soft-toothbrush]
  - task: Test the plate and hub for correct operation
    intervals: [before-use, start-of-season]
    cite: [checklist]
  - task: Rinse the deck and plates with fresh water, then refit the cover plugs
    intervals: [after-use]
    cite: [f881]
    supplies: [cts-cover-plugs]
  - task: 'Flush the connectors with fresh water and lubricate them with Dow Corning #111 or a similar dielectric grease'
    intervals: [after-use]
    cite: [checklist]
    supplies: [dielectric-grease]
    note: The 2004 plate instructions (F881) name a different lubricant, a very small amount of Molykote 44 Medium, and only for heavy use.
  - task: Lubricate the deck connectors with dielectric grease
    intervals: [monthly, start-of-season, end-of-season]
    cite: [checklist]
    supplies: [dielectric-grease]
    note: The 2004 plate instructions (F881) name a different lubricant, a very small amount of Molykote 44 Medium, and only for heavy use.
  - task: 'Clean the hub''s banana jacks with isopropyl alcohol (90% or stronger) on a cotton pipe cleaner, then grease them'
    intervals: [monthly, start-of-season, end-of-season]
    cite: [checklist]
    supplies: [isopropyl-alcohol-90, cotton-pipe-cleaners, dielectric-grease]
---

<!--
Research notes, QuickConnect deck plate. Stub surfaced 2026-10-08 while writing the deck-cabling
overview; built out 2026-10-11. Scope agreed with the user: the whole system (deck connector,
cable, under-block hub, plugs) on one page.

Dating CTS revision codes: four-digit codes before about 2010 are month and year. F507 reads
"Rev. 1104" with a 2004 copyright, so 1104 is November 2004. F881 "Rev. 1204" is therefore
December 2004 (the stub's earlier "December 2012" reading was wrong). Six-digit codes from about
2011 are year and month (F897 Rev. 201111).

Local sources, read in full (sources/vendors/colorado-time-systems/):
- touchpads-deckplates/cts-quick-connect-deck-plate-instructions (F881 Rev. 1204, two pages,
  rendered): the plate must always hold the hub cable, the blue plug or the terminator; the hub
  cables may stay connected with the system off; terminators go in unused plates when only some
  lanes are used, because current between contacts would cause electrolysis; the blue plug keeps
  out dirt and UV, which dries the connector rubber (soak 2-3 minutes in fresh water if dry);
  rinse before connecting (also softens the plastic) and after use; line up the flat sides,
  screw the locking collar down; power on only after the hubs are connected; replacement plugs
  sold by CTS; Molykote 44 Medium in heavy use, a very small dab on each contact. Drawings: a round
  flange with four screw holes around a recessed circular socket, shown with a plug in place and
  with the plug raised.
- touchpads-deckplates/cts-deck-plate-and-cable-harness-cleaning-f897 (Rev. 201111, plus an -alt
  copy differing only in the footer): photo captioned "Under-block Connection Hub": a
  rectangular plate, four corner screws, cable leaving one side, banana jacks labelled TOUCHPAD,
  START, BUTTON A (RJP), SPEAKER, BUTTON B, BUTTON C (six two-jack positions) and a round
  hex-bodied SPEEDLIGHTS socket. Text: "If you have the Quick Connect deck plate with speedlight
  connector (pictured above)".
- touchpads-deckplates/cts-touchpads-user-guide-f147 (Rev. 201407): the same hub photo is
  captioned "Figure 12- Deck Plate (Quick Connect)". In Rev. 202604
  (cts-standard-and-aquagrip-touchpads-user-guide-f147) Figure 12 is a Titanium Deckplate photo
  captioned "Deck Plate", but the text still refers to the QuickConnect speedlight connector
  "pictured above". Both revisions: the meter test treats the hub like a plate, expecting 4.5-5 V at
  the touchpad jack.
- relay-judging/cts-relay-judging-platform-installation-guide-f507 (Rev. 1104, (c)2004): the
  QuickConnect system enables speedlight connection; two parts, the under-block hub (replaces the
  traditional deck plate) and the in-deck connector, joined by one short cable; for speedlights the
  alternative is the separate speedlight harness. Speedlight cables: for hubs, 6 ft, male
  2-pin DIN; for harnesses, 1.5 ft, female 2-pin DIN; both with an uneven dual banana at the RJP
  end. The RJP cable's stackable plug goes in the hub's Button A/RJP jack with the button A cable
  stacked on it. Colorado Block = Paragon Track Start Competitor block plus CTS's speedlight RJP, a
  speaker under the block, and the hub; its RJPs have welded studs.
- relay-judging/cts-relay-judging-platforms-with-speedlights-rjpld-user-guide-f968 (Rev. 201909):
  R-015-027 for "DP-series deck plates or cable harness" plugs into the Button A/RJP jack "on the
  deck plate, connection hub or cable harness" with a separate small round speedlight connector;
  R-015-046 for TDP plates. The hub's DP-4.5QC number fits "DP-series".
- catalogs-brochures/cts-architectural-guidelines (System 6 edition; PDF distilled August 2012),
  pp15-16 (rendered): two styles offered, QuickConnect and regular; QuickConnect described as a
  block-mounted hub plus in-deck military connector with gold-plated contacts and one short cable,
  less corrosion; "required to accommodate speedlights on the front of RJPs"; photo of the hub
  under a block with its cable to the deck; cross-section of the connector in a recessed cup with
  a cover over a box on the conduit. Placement: with QuickConnect the hub cable is what gets
  connected at a meet.
- catalogs-brochures/cts-gen7-legacy-architectural-guidelines ((c)2026): no QuickConnect; Titanium
  Deckplate only.
- catalogs-brochures/cts-making-time-count-... ((c)2008), start-systems/...-2011 and ...-2015
  catalogs: Colorado Block entries credit it with simpler cabling from the quick connect deckplate
  and hub; the 2015 catalog lists QuickConnect Deckplate beside the Titanium Deckplate as in-deck
  options.
- case-studies: G.W. Henderson Sr. Aquatic Center, Tunica, Mississippi (completed 2004):
  QuickConnect deck plates; UNC Koury Natatorium (upgrade decided 2006; Colorado Blocks and
  QuickConnect; sheet revised 03/12); Grosse Pointe South HS (opened September 2008, 12 lanes,
  QuickConnect and Colorado Blocks; revised 08/12).
- Checked and unrelated: F290 scoreboard manual ("quick connect pins" on stands); Daktronics
  aquatics brochure ("quick connection" of console inputs).

Web:
- coloradotime.com/products/quick-connect-deckplate (fetched 2026-10-11): marked DISCONTINUED,
  no successor named. Part numbers DP-4.5QC connection hub (4.5 x 4.5 in), DP-QC120 deck plate
  with 120 ft cable, DP-QC200 with 200 ft. Hub takes RJP, touchpad, speedlights, lane speaker and
  three buttons; hubs, speakers and RJPs can be removed for dry storage; keyed connector; cover
  over the deck connector when not in use.
- CTS Maintenance Checklist (Excel export dated 16 September 2024; filed in sources as
  catalogs-brochures/cts-maintenance-checklist-20240916): QuickConnect plates covered or connected
  at all times; check prongs before use; flush and lubricate with Dow Corning #111 after use;
  lubricate monthly. Conflicts with F881's Molykote 44 Medium; flagged in the text.
- Patents: none found for the QuickConnect connector or hub (searched Google Patents and Justia
  for CTS and Everlast). US 2017/0069999 (Solanyk et al., 2015) is a later connector design, not
  this one.
- Dealer: Recreonics lists Colorado Block side-mount 46-410.LA and rear-mount 46-412.LA, with a
  connection plate under the block (recorded on colorado-block.md).

Not established: whether "with speedlight connector" in F897 marks a separate model without one
(no source lists one, so the article does not claim two models); connector maker, pin count and
cable length between deck connector and hub; part numbers for the cover plug and terminator;
when it was discontinued; that the Titanium Deckplate is its successor (no source says so).
-->

The QuickConnect deck plate is an in-deck connection system made by
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) (CTS). Instead of putting the
lane's jacks in the deck, it set a sealed, military-style connector there and moved the jacks to
a connection hub mounted under the starting block, joined to the deck connector by one short
cable.[^f507][^product] The hub carried a socket for the speedlights on a relay judging platform,
which CTS's standard deck plate of the time did not have.[^arch][^f507] CTS documents describe it
from 2004, and its product page now lists it as discontinued.[^f507][^product]

## Role in the timing system

This section places QuickConnect among CTS's deck-cabling options. A deck plate is the fixed
point where a lane's equipment joins the facility's in-deck wiring; the
[deck cabling overview](index.md) covers that background. The System 6 edition of CTS's
architectural guidelines offered two in-deck styles, the regular plate and QuickConnect.[^arch]
CTS also sold an on-deck option, the speedlight cable harness, for pools without in-deck
wiring.[^f507] By 2015 its catalog listed
QuickConnect beside the [Titanium Deckplate](cts-titanium-deckplate.md), and CTS's current
architectural guidelines describe only the Titanium Deckplate.[^catalog15][^archg7]

## Design and construction

The system has three parts.[^f507][^product][^f881]

- The deck connector is a round flange screwed into the deck around a recessed circular socket.
  The socket is a military-style connector with gold-plated contacts, keyed by a flat side so the
  plug can only go in one way, and held by a locking collar.
- One short lead joins the deck connector to the hub.
- The connection hub is a rectangular plate fixed under the block's platform. It has six two-jack
  banana positions, for the touchpad, start, speaker and buttons A, B and C, with button A also
  labelled for the relay platform. It also has a round socket for the speedlights.[^f897]

The jack layout on the hub follows CTS's standard deck plate, which had the same six positions;
the speedlight socket is the addition.[^arch][^f897] CTS says that leaving only one sealed
connector at deck level reduces corrosion from pool water and chemicals. No independent test of
that claim has been found.[^arch][^product] The hubs, lane speakers and relay
platforms could be taken off the blocks and stored dry between sessions.[^product]

CTS's own documents are inconsistent about what to call the parts. Its cleaning sheet captions a
photo of the hub "Under-block Connection Hub", while the 2014 touchpad manual uses the same photo
captioned "Deck Plate (Quick Connect)".[^f897][^f147]

## Speedlights and the Colorado Block

CTS lists speedlight support first among the system's features.[^f507][^product] Its
architectural guidelines say the system was required for relay platforms with speedlights.[^arch]
The 2004 relay platform guide is less strict. It names the speedlight cable harness as another way
to connect speedlights, which suggests the requirement applied only to in-deck pools.[^f507] On a QuickConnect lane the platform's take-off
signal shares the button A jack, through a cable whose plug stacks with the button's, and a 6 ft
speedlight cable with a two-pin DIN plug goes into the hub's speedlight socket.[^f507] CTS's later
relay platform cable for these plates combines the two.[^f968]

The [Colorado Block](../starting-blocks/colorado-block.md) was built around the system. CTS
describes it as a [Paragon Aquatics](../../../vendors/paragon-aquatics.md) Track Start
Competitor starting block fitted with a CTS relay platform with speedlights, an under-block
speaker and the connection hub, and its catalogs credited QuickConnect with removing extra cables
from the deck.[^f507][^catalog11]

## Installation and mounting

This section covers what is specific to QuickConnect; deck boxes and conduit follow the general
CTS rules in the [deck cabling overview](index.md). The deck connector is sold with its run of
cable already attached, 120 ft as `DP-QC120` or 200 ft as `DP-QC200`.[^product] At a meet,
officials connect only the hub cable at each lane, rather than plugging every touchpad, button and
platform into the deck.[^arch] The hub stays on the block, and the lane equipment plugs into it
there.[^product]

## Connection to the timer

The deck connector's cable runs under the deck to the wall plate, where the timer connects, as on
CTS's other in-deck plates.[^arch] The hub cable may stay connected whether or not the timing
system is on. Before power is applied, every lane's plate must hold either a hub cable or a
terminator.[^f881] CTS's test meter checks a hub in the same way as a deck plate: plugged into the
touchpad jack with the timer on, it should read 4.5–5 V.[^f147]

## Care and maintenance

CTS's rule for the deck connector is that it is never left open. It must always hold one of
three things: the hub cable, a blue cover plug, or a terminator plug.[^f881]

- A terminator goes into each unused plate when only some lanes are in use. CTS's explanation is
  that current flowing between the contacts of an open connector causes electrolysis that damages
  them.[^f881]
- Otherwise the blue cover plug goes in. It keeps dirt out of the socket and shields the
  connector's rubber from sunlight, which dries it out. CTS's remedy for rubber that has dried is a
  2–3 minute soak in fresh water before connecting.[^f881]
- Before connecting, the plug comes out and the plate and socket are rinsed with fresh water,
  which also softens the plastic so the cable goes in more easily. After use the deck and plates
  are rinsed again and the cover plug refitted. CTS sells replacement cover and terminator
  plugs.[^f881]

The two CTS sources disagree on lubricant. The 2004 instructions call for a very small amount of
Molykote 44 Medium on each contact during heavy use. CTS's 2024 maintenance checklist instead
calls for Dow Corning #111 dielectric grease after every use and monthly, and a check of the
connector prongs for corrosion before each use.[^f881][^checklist] The hub's banana jacks are
cleaned like any CTS deck plate's, and its speedlight socket with alcohol and a soft
toothbrush.[^f897]

## Compared with the Titanium Deckplate

CTS's later [Titanium Deckplate](cts-titanium-deckplate.md) brings the jacks back into the deck.
It handles the speedlight on the plate itself, through a three-pin relay judging jack that carries
both the platform's signal and the speedlight.[^tdpsheet] CTS has not described the Titanium
Deckplate as QuickConnect's successor, and the two were sold side by side in 2015.[^catalog15]

## Specifications

| | |
|---|---|
| Manufacturer | Colorado Time Systems, Loveland, Colorado |
| Part number | `DP-QC120`, `DP-QC200` (deck connector with cable); `DP-4.5QC` (connection hub)[^product] |
| Deck connector | Military-style, gold-plated contacts, keyed, locking collar[^product][^f881] |
| Cable from deck | 120 ft or 200 ft, supplied attached[^product] |
| Hub jacks | Touchpad; buttons A (relay platform), B, C; start; speaker (two-pin banana each)[^f897] |
| Speedlight socket | Round, on the hub; 6 ft two-pin DIN speedlight cable[^f897][^f507] |
| Hub size | 4.5 × 4.5 in[^product] |
| Plugs | Blue cover plug; terminator plug[^f881] |
| Earliest dated document | Relay platform guide F507, November 2004 |
| Status | Discontinued[^product] |

## Part numbers and accessories

This section lists the parts CTS names.

- `DP-QC120` and `DP-QC200`, the deck connector with 120 ft or 200 ft of cable.[^product]
- `DP-4.5QC`, the 4.5 in connection hub.[^product]
- Blue deck plate plug and terminator plug, sold as replacements; CTS gives no part numbers.[^f881]
- Speedlight cable for under-block hubs, 6 ft with a male two-pin DIN plug.[^f507]
- `R-015-027`, the later relay platform cable for DP-series plates and hubs.[^f968]
- `F881`, the care instructions.[^f881]

## See also

- [Titanium Deckplate](cts-titanium-deckplate.md): CTS's later in-deck plate with an integrated speedlight jack
- [DP-7 deck plate](cts-dp-7-deck-plate.md): CTS's earlier standard plate
- [Colorado Block](../starting-blocks/colorado-block.md): the starting block built around the hub
- [Colorado Time Systems relay judging platforms](../relay-judging/cts.md): the speedlight platforms the system served
- [Colorado Time Systems cable harness](cts-cable-harness.md): the on-deck alternative
- [Deck cabling](index.md): the deck-cabling overview
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^product]: [Colorado Time Systems, Quick Connect Deckplate](https://coloradotime.com/products/quick-connect-deckplate) (product page, marked discontinued).
[^f881]: [Colorado Time Systems, Quick Connect Deck Plate Instructions (F881 Rev. 1204)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Other/QuickConnectDeckplateInstr.pdf).
[^f507]: Colorado Time Systems, Relay Judging Platform Installation Guide (F507 Rev. 1104, 2004).
[^f968]: Colorado Time Systems, Relay Judging Platforms with Speedlights RJPLD User Guide (F968 Rev. 201909), cabling.
[^f897]: [Colorado Time Systems, Cleaning Deck Plates, Cable Harnesses and Wall Plates (F897 Rev. 201111)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/CleaningDP-CH.pdf).
[^f147]: Colorado Time Systems, Touchpads User Guide (F147 Rev. 201407), care and maintenance and test meter.
[^checklist]: [Colorado Time Systems, Maintenance Checklist](https://www.coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Maintenance-Checklist.pdf) (September 2024).
[^arch]: Colorado Time Systems, Architectural Guidelines (System 6 edition), deck plates.
[^archg7]: Colorado Time Systems, Gen7 Legacy Architectural Guidelines (©2026), deck plates.
[^catalog11]: Colorado Time Systems, Complete Timing, Scoring, Training, and Display Solutions (2011 catalog), Colorado Block.
[^catalog15]: Colorado Time Systems, Complete Timing, Scoring, Training, and Display Solutions (2015 catalog), in- and on-deck solutions.
[^tdpsheet]: [Colorado Time Systems, Titanium Deckplate](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Titanium_Deckplate.pdf) (sales sheet, Rev 03/14).
