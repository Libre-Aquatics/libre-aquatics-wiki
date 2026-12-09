---
title: Colorado Time Systems wall plate
description: >-
  The Colorado Time Systems wall plate is the panel on a pool wall where in-deck timing wiring
  ends and the timing console, start system and scoreboard plug in, made in a black early
  version, the aluminium Universal Wall Plate, and a Gen7 Serial plate with status lights.
updated: 2026-11-25
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Colorado Time Systems wall plate
infobox:
  - label: Manufacturer
    value: Colorado Time Systems
  - label: Part number
    value: '`WLPA`, `WLPA-F`, `WLPA-S`, `WLPA-FS` (Universal); options `K-DV`, `K-12`; Gen7 plate not published'
  - label: Type
    value: Wall connection panel
  - label: Models
    value: Black plate; Universal Wall Plate (aluminium); Gen7 Serial wall plate
  - label: Lanes
    value: Up to 12 (Universal)
  - label: Connection
    value: 50-pin timer sockets and a 10-pin start-system socket (Universal); keyed connect-hub nodes (Gen7 Serial)
  - label: Timer
    value: '[System 6](equipment/swimming/timers/system-6.md) and [Gen7 Legacy](equipment/swimming/timers/gen7-legacy.md) (Universal); [Gen7 Serial](equipment/swimming/timers/gen7-serial.md) (Gen7 plate)'
  - label: Dimensions
    value: 15 × 15 × 0.25 in (38.1 × 38.1 × 0.64 cm) (Universal)
  - label: Mounting
    value: 12 × 12 × 6 in (30.5 × 30.5 × 15.2 cm) wall box, 18–36 in (45.7–91.4 cm) above the floor
  - label: Cover
    value: '[Wall plate cover](equipment/swimming/deck-cabling/cts-wall-plate-cover.md), `C-WLP-01` or `C-WLP-02`'
  - label: Warranty
    value: 1 year (2014 terms)
  - label: Manual
    value: '[Universal Wall Plates (Rev 03/14)](https://coloradotime.com/hubfs/PDFs/data%20sheets/Aluminum_Wallplates.pdf)'
maintenance:
  - task: Look for corrosion on the prongs and sockets, and clean or replace any connector that shows it
    intervals: [before-use, monthly, start-of-season, end-of-season]
    cite: [checklist]
  - task: Test the wall plate for correct operation
    intervals: [before-use, monthly, start-of-season]
    cite: [checklist]
  - task: Scrub the sockets with isopropyl alcohol on a soft toothbrush, then put dielectric grease on every connector but the fiber-optic SCBD DATA one
    intervals: [after-use]
    cite: [f897, f1023]
    supplies: [isopropyl-alcohol, soft-toothbrush, dielectric-grease]
    note: The 2024 checklist makes this cleaning monthly and protects the connectors with Strikehold spray in place of grease.
  - task: Clean the connectors with isopropyl alcohol (90% or stronger) on a soft nylon brush or cotton swab, then spray all but the fiber connection with Strikehold
    intervals: [monthly, start-of-season, end-of-season]
    cite: [checklist]
    supplies: [isopropyl-alcohol-90, soft-toothbrush, strikehold]
---

<!--
Research notes, CTS wall plate. Stub surfaced 2026-10-08 while writing the deck-cabling overview;
version notes added 2026-10-16 for gen7-serial-connect-hubs.md; built out 2026-10-20. The user
noted that CTS has made about three versions of the plate; the sources bear that out (black
early plate, aluminium Universal plate, Gen7 Serial plate) and the article is organised on that
basis. All three are on one page because CTS sells them under the one name and none has enough
published detail for a page of its own.

Version 1, the black plate. Only source: the wall plate figure (Figure 15, "Cleaning Your Wall
Plates") in the touchpad user guide F147 Rev. 201407 (touchpads-deckplates/
cts-touchpads-user-guide-f147). Extracted with PyMuPDF and inspected: a square black panel with
the older CTS sunburst logo and "Colorado Time Systems Inc." with "loveland colorado usa";
one 50-pin socket labelled TOUCHPADS / "A" BUTTON / "B" BUTTON / "C" BUTTON; two START jacks;
a SPEAKER socket below them; two SCOREBOARD jacks and a MICROPHONE socket on the right; a small
part label at bottom right that reads roughly "?000WP-?? REV ?" and could not be resolved even
at 600 dpi. One timing group only, so one pool end. Material not stated anywhere.
- F147 Rev. 202604 (touchpads-deckplates/cts-standard-and-aquagrip-touchpads-user-guide-f147)
  replaces that figure with a drawing of the aluminium Universal plate (verified by extracting
  both figures; different images). So the black plate was still the manual's illustration in
  2014 and was replaced by 2026.
- CTS's Universal Wallplate product page says its covers can be retrofitted to facilities with
  "standard ABS wallplates". That establishes an ABS plate as an earlier CTS standard. That the
  black plate in F147 is that ABS plate is an inference (dark plastic look, older logo); no
  source says so. Flagged in the text.
- Era: F503 Rev. 0897 (SS2 start system guide, August 1997) lists "Deckplates and Wallplates"
  in its two-year warranty alongside the Model 4000A timer, so CTS made wall plates by 1997.
  Which plate that was is not stated. The 2014 Enhanced Support Options sheet (Rev 04/14) puts
  wallplates under the one-year limited warranty for accessories.

- CTS video "How to Clean and Maintain Swimming Pool Timing Connection Wall Plates"
  (youtube.com/watch?v=G-aesWxg4p4; channel coloradotimesystems; 26 s; published 16 July 2024,
  from the page's player data). Sent by the user 2026-10-20. Not watched in full: no caption
  track returned and no video tools installed. Read: the description (alcohol, toothbrush and
  pipe cleaners; chapters on the "amp connector", pipe cleaners for contact points, and start
  and speaker pods) and the hqdefault thumbnail. The thumbnail shows a glossy black plate on a
  painted block wall, blue CTS sunburst logo, one 50-pin socket, start and speaker jacks, and a
  grid of about three rows of five jacks; burned-in caption about cleaning the contact points of
  the diving judging terminals. So the black plate also came in a diving-judging layout, unlike
  the F147 one (scoreboard and microphone sockets, no judging jacks). "Amp connector" is
  probably the 50-pin connector (AMP being a connector maker's brand), but that is a guess; not
  used. Still worth watching frame by frame for the part label and the jack count.

- Photograph of a used multi-end black plate, supplied by the wiki's maintainer 2026-10-20
  (not citable; used for the layout description only). Labelled by its seller as an
  "interface cover". A glossy black plate with rounded corners, the blue sunburst logo and
  "Colorado Time Systems" with "LLC" set vertically beside it. Printed labels: TOUCHPADS / A / B /
  C BUTTON; NEAR END TIMING and FAR END TIMING groups, each a 50-pin slot with START and SPEAKER
  jack pairs; SCOREBOARD DATA and MICROPHONE sockets; a framed area labelled MYRIAD with one
  socket and RGB with another; SHORT COURSE group with a 50-pin slot and START and SPEAKER pairs;
  a framed 2 x 5 block of ten jacks (judging terminals by position, not labelled in the photo).
  The 50-pin slots look like bare cut-outs with no connector bodies, so it may be a panel
  removed from service. The seller calls it an interface cover, not a wall plate. Dating: the
  LLC logo against Inc. on the F147 plate suggests the multi-end plate is the later of the two;
  the date CTS became an LLC was not found, so that is not stated. The Myriad label ties it to
  the Myriad display era (myriad.md: F853 Rev. 0100, last marketed about 2004-2005); inferred,
  not stated in the body.

Version 2, the Universal Wall Plate (aluminium).
- Sheet "Universal Wall Plates", Rev 03/14, held as touchpads-deckplates/
  cts-universal-wall-plates-rev-0314; the same file CTS hosts as
  coloradotime.com/hubfs/PDFs/data%20sheets/Aluminum_Wallplates.pdf (downloaded 2026-10-20;
  same text; PDF dated 21 March 2014). Options WLPA, WLPA-F, WLPA-S, WLPA-FS, K-DV, K-12; 15 x
  15 x 0.25 in aluminium; all wiring and terminals included; up to 12 lanes; LED matrix fiber and
  judging-terminal options; blank plates for expansion. Photo shows a blank plate beside a
  working one, both screwed to a wall.
- Architectural Guidelines, System 6 edition, p18 (catalogs-brochures/cts-architectural-guidelines,
  identical -2 copy) and the Gen7 Legacy edition p17 (cts-gen7-legacy-architectural-guidelines):
  identical wall plate text apart from one clause. Role (where under-deck conduit from the lane
  boxes meets the console, the starter with its speaker and microphone, the scoreboard and the
  diving judges' terminals); 15 x 15 x 0.25 in aluminium; contractor-supplied 12 x 12 x 6 in box, PVC
  preferred over steel where code allows; 18-36 in above finished floor indoors and above the
  deck outdoors (PVC box outdoors); flush or recessed, never proud of the wall; covers 16 x 16 x
  2 in with a 13.5 x 11.5 in opening. Photo on the System 6 edition p18, extracted at native
  resolution and read: CTS logo top centre; three framed groups NEAR END TIMING, FAR END TIMING,
  SHORT COURSE, each with a 50-pin socket (row label TOUCHPADS / A BUTTON / B BUTTON / C BUTTON),
  START jacks and SPEAKER jacks; START SYS (large round), STROBE and SPEEDLIGHT sockets under
  the near-end and short-course groups only; a LANES 11 & 12 socket at top right; SCBD A / AUX A,
  SCBD B / AUX B, FIBER 1 / FIBER 2; a row of JUDGING TERMINALS J1-J10. The F147 Rev. 202604
  drawing has the same layout.
- Gen7 Legacy guidelines pool layouts (p19-22): wall box Carlon E989R-UPC, 12 x 12 x 6 in, 18 in
  above finished floor; 2 in conduit from deck boxes; 1 in conduit and a 2 x 4 in junction box
  for scoreboard data; a separate diving wall box; a climate-controlled timing/coaches office
  with its own wall box. Marked not for construction. The site checklist asks that the wall
  plate be right by the timing area and that drawings give each plate's location, size and
  function per sport set-up.
- Connections to it: Gen7 Legacy guide F1034 Rev 201807 (timers-consoles/
  cts-gen7-swimming-user-guide-f1034-rev-201807): CHI-xx-CPUA links the plate's two timing ends
  to the timer's rear panel, with CHI12-xx added on a 12-lane pool. F1058
  Rev 202603 connection panel: near-end and far-end lanes 1-10 and lanes 11 & 12 connectors.
  CTS shop 2026-10-20: CHI-25-CPUA, 25 ft timer to wallplate, $275. Start systems: CMP-WPxx
  (10-pin military-style connector on the Championship start, F875; start, audio, speedlight and
  strobe; 25 or 50 ft in catalogs, 5/25/50 ft in F875), F1064 calls this the "legacy
  wallplate" and the Elite shows "W" when it sees a timer through it. Infinity and Infinity Pro
  use a start jumper to the plate's start jacks instead (F1063). Displays: F853 Rev. 0100
  (Mercury16) has DisplayLink data going into a wall plate on RG58 coax and on to the display;
  F850 Rev.0206 (media converter) says that where wall plates carry a switch, the one in use is
  set to Local and the others to Remote. Not on the Universal plate photo; some installations
  only. Diving: judging-terminals.md covers the J1-J10 jacks and K-DV.
- Diagnostics: System 6 manual F870 and System 5 guide F506 both point to the plate's connectors
  as the usual place an in-deck fault lies. F1064 troubleshooting: a CMP short that persists with
  the cable unplugged from the starter but not from the wall is in the wall plate wiring and
  needs a service provider.

Version 3, the Gen7 Serial wall plate.
- CTS Aquatic Catalog (coloradotime.com/hubfs/Aquatic_Catalog.pdf, PDF dated 30 September
  2025, downloaded 2026-10-20), p13 "Serial Timing": three photographs of the plate. Square
  plate with the GEN7 logo; four positions in a 2 x 2 grid labelled TIMER (red hub), STARTER
  (green hub), SCOREBOARD (white/grey hub) and BULKHEAD (blanked in all three photos); small
  LEDs beside each position, lit green with cables plugged in. Caption: wallplates have LED
  indicators for system status. p11 says the bus lets a facility "eliminate wall plates" and
  needs only 1.5 in conduit, and that the hubs mount in the deck or in wallplates. p9 and p15:
  office wallplate for keeping the timer in a secure room (both Serial and Legacy pages).
- Gen7 Serial datasheet REV 10/24 (timers-consoles/cts-gen7-serial-swim-timing-gen7): same
  LED caption; feature table "Smart wallplates and deckplates" and "In-deck connectivity without
  wallplates"; parts list names Wallplates without a part number; course layouts change on the
  timer without needing a separate wall plate per course.
- Gen7 Serial connect hubs datasheet REV 09/22: hubs fit a 4 x 4 x 6 in PVC box; 1.5 in PVC
  conduit between deckplate and wallplate boxes.
- F1034 Rev 202603: timer cable R-015-715-xx goes to a "Timer" node in the wall plate or deck.
- F1064: starter cable R-015-706-xx (8 or 15 m) to the WPI-S2 node in a wall plate or TDPI-S2 in
  the deck. WPI-S2 is the only WPI- number published.
- Diving guide F1022 Rev 202510: an IH-01 reaches the scoreboard node (wall or deck) through
  R-015-707-x; each node on a Gen7 wall plate has its own LED, and the scoreboard node's LED shows
  red if the scoreboard data is short of power.

Gen7 plate layout, added 2026-10-21:
- The wiki's maintainer reports (first-hand) that Gen7 Serial wall plates are built to order
  with whatever nodes a location needs, rather than a fixed set; this is the basis for the "no
  fixed layout" paragraph. The same maintainer earlier reported a facility with a scoreboard
  node in a wall plate feeding its DisplayLink Plus computer (see gen7-serial-connect-hubs.md).
  Consistent with the catalog photo, where the bulkhead position is blanked.
- Gen7 Serial product page (fetched 2026-10-21): wall or floor plates for the timer, start
  system, deck clocks, portable scoreboards and bulkhead; hubs let the facility choose the
  locations; office wallplate; Universal Wallplate listed as a related, current product.
- US 10,137,353 B2 (Google Patents; summarised on gen7-serial-connect-hubs.md): course
  connections, traditionally called wall plates, gather a pool end's lane hubs; in the bus
  version a course connection node can replace several conventional course, scoreboard and
  scoring-data connections and can also carry power, the start system and network links; more
  than one per end is allowed; tombstones, monuments or parapets outdoors; nodes picked and
  assigned on a pool map rather than by re-plugging.
- Just In Timing (justintiming.com, fetched 2026-10-21): Universal Wallplate, SKU WLPA, $850;
  lists the options and the C-WLP-02 retrofit cover; says it needs professional installation.
- HS Sports (hssports.co.uk/sales/colorado-timing-wall-plate/, raw HTML fetched 2026-10-21;
  earlier WebFetch attempts failed to render it): SKU CE-3310; aluminium; 15 x 15 x 0.25 in;
  same option codes as the CTS sheet; lists options for Titanium Deck Plates and start systems
  as well as fibre, judging terminals and course configurations. Verified (supersedes the
  unverified note above).
- APG Leisure (apgleisure.co.uk/product/wallplate/, fetched 2026-10-21): "Wallplate", SKU
  CE-3310, GBP 897.00 ex VAT; aluminium, 38.1 x 38.1 x 0.64 cm. Same CE- code as HS Sports, so
  CE-3310 is a UK trade code, not a CTS part number (inferred from two dealers sharing it).
  APG also sells "Gen7 - Wallplate Cable - 3m", SKU CE-3301, GBP 134.17 ex VAT, described as
  linking a Gen7 console to a wall plate; connector and node not stated. APG's only Gen7 timer
  listing is the Gen7 Legacy, so this is probably the Legacy's timer-to-wallplate cable in a
  metric length; inferred, not stated.
- Just In Timing timer-to-wallplate cable page (fetched 2026-10-21): model CHI-25-CPUA named;
  25 ft and 50 ft variants, USD 275-390; no connector or timer named.
- CTS blog "Train Your Operations Team for a Successful Swim Season" (undated): lists wall
  plates among the items with routine maintenance and links the F897 cleaning sheet; nothing
  more. Gen7 Legacy product page (fetched 2026-10-21): office wallplate wording; Universal
  Wallplate listed as current, "any number of configurations". Athletic Business, "Innovations
  in Timing Technology for Aquatics and Track and Field": 403 on fetch, unread.
- Local: F1041 Rev C (Gen7 Serial quick start) drawing shows the R-015-715-XX run from the
  timer's IN DECK socket to a red hub, labelled as the in-deck timing and scoreboard connection;
  no wall plate drawn. F290 scoreboard manual's WB-1 is a scoreboard data wall box, a separate
  product, not this plate. Wayback CDX query for coloradotime.com URLs containing "wall"
  returned nothing.
- Searched without result: a bid specification or Division 11 spec section naming WLPA; the CTS
  blog post "Serial or Legacy" (not found by search this time; summarised earlier on
  gen7-serial-connect-hubs.md).

Maintenance: F897 Rev. 201111 and F1023 Rev. 201602 (identical wall plate wording): after each
use, alcohol and a soft toothbrush worked over the sockets; dielectric grease on every connector
except the fiber-optic scoreboard data connection; lime-scale remover is banned from the
plate, from 50-pin plugs and from speedlight plugs. F147 adds that no rinse is needed as the alcohol
evaporates. Maintenance Checklist 16 September 2024: test the wall plate for proper operation
(season start), wall plates among the items to clean. These cover the parallel plates; nothing
published on cleaning the Gen7 plate beyond the hub care in the Gen7 datasheet (screw-on caps,
debris only, no chemicals).

Covers: CTS Universal Wallplate product page (fetched 2026-10-20): C-WLP-01 new, C-WLP-02
retrofit; 16 x 16 x 2 in anodised aluminium; lock; opens horizontally or vertically, latch holds
it open; 20 in clearance in the opening direction. Own stub cts-wall-plate-cover.md.

Web: no dealer gives more than the 2014 sheet. HS Sports (UK) "Colorado Timing Wall Plate"
page does not render; an earlier search summary gave CE-3310 and up to 12 lanes; unverified,
not used. No independent (press, patent, governing-body) description of the plate found;
World Aquatics and NCAA rules say nothing about wall plates specifically (the deck-cabling
overview covers what they say on in-deck wiring).

Still to research: the black plate's part number, material and dates; Gen7 plate part numbers,
dimensions and whether a plate with all four nodes populated is standard; whether CTS still sells
the Universal plate new (the product page is live, no price).
-->

The Colorado Time Systems (CTS) wall plate is the panel set into a pool wall where a
facility's in-deck timing wiring ends. Cable from the deck plates at each lane runs under the
deck in conduit to a box behind the plate, and at a meet the officials plug the
[timing console](../timers/index.md), the start system and the scoreboard link into the plate
rather than laying a harness along the pool edge.[^arch][^archg7] CTS has made the plate in
three forms. An earlier black plate was made in layouts for one pool end or several. The
aluminium Universal Wall Plate that followed it serves several ends, the diving judges and a
video display from one panel. A Gen7 Serial plate
carries keyed connection nodes with status lights on the timer's data bus.[^f147][^uwp][^catalog]

## Role in the timing system

This section places the plate in a CTS installation. Pools with on-deck
[cable harnesses](cts-cable-harness.md) have no wall plate: the harness plugs straight into the
console. In an in-deck installation each lane's
[deck plate](cts-titanium-deckplate.md) has its own pre-wired cable, and on a parallel-wired
system those cables are terminated behind the wall plate, which gathers them onto multi-pin
sockets for the console.[^archg7] The plate is also where the start system's audio, start and
strobe lines meet the in-deck speaker and speedlight wiring, where the scoreboard data cable
leaves for the display, and, on diving installations, where the judges' terminals
connect.[^arch][^f1064]

CTS asks for the plate to be placed right beside the timing area, and its site survey
asks for each plate's location, size and use in every sport set-up.[^archg7] Larger pools can
have several: CTS's sample 50 m layouts put separate wall boxes at the timing table, the diving
well and a timing office.[^archg7]

See the [deck cabling overview](index.md) for the background shared by every deck plate and
wall plate: deck-box placement, conduit sizing, and the other manufacturers' layouts.

## Versions

CTS sells all of its plates under the one name, and its documents do not number the versions.
The three below are told apart by their photographs and the timers they serve.

### Black plate

The 2014 edition of CTS's touchpad manual illustrates its wall plate cleaning instructions with
a square black plate. It carries the older CTS logo and one group of connections for a single
pool end: one 50-pin socket for the touchpads and buttons A, B and C, two start jacks, a speaker
socket, two scoreboard jacks and a microphone socket. A small part label on the plate is not
legible in the manual.[^f147] The 2026 edition of the same manual replaces the photograph with a
drawing of the aluminium Universal plate.[^f147new] A 2024 CTS cleaning video shows a second
black plate, glossy and screwed to a block wall, with one 50-pin socket, start and speaker jacks,
and a grid of jacks for diving judging terminals.[^cleanvideo] The fullest black layout
matches the later aluminium plate's, with a timing group for each pool end and one for a short
course, each with a 50-pin socket and start and speaker jacks, and a block of ten judging-terminal jacks. It
adds scoreboard data and microphone sockets and two display connections labelled for CTS's
[Myriad](../../common/scoreboard/myriad.md) display and RGB, and its logo reads Colorado Time
Systems LLC where the single-end plate reads Inc. The black plate was therefore made in several
configurations, as the Universal plate later was.

CTS's product page for its covers mentions an older "standard ABS wallplate", and a retrofit
cover is made to fit it.[^uwp] That establishes an earlier plastic plate. No CTS document says
whether the black plate in the touchpad manual is that ABS plate, and the identification here
rests on the photograph alone. CTS was already warranting its wall plates in
1997, when its start-system manual listed them beside the Model 4000A timer.[^f503]

### Universal Wall Plate

The Universal Wall Plate is a 15 in (38.1 cm) square aluminium panel, 0.25 in (0.64 cm) thick,
delivered with its wiring and terminals in place.[^uwp] CTS describes it in a 2014 sheet and in
both editions of its architectural guidelines, for the [System 6](../timers/system-6.md) and the
[Gen7 Legacy Timer](../timers/gen7-legacy.md).[^uwp][^arch][^archg7] The plate is ordered by
how many pool ends it times:[^uwp]

- `WLPA`, near end only
- `WLPA-F`, near and far ends
- `WLPA-S`, near end and a short course
- `WLPA-FS`, near end, far end and short course
- `K-DV`, diving option
- `K-12`, 12-lane option

Blank aluminium plates of the same size are made to cover a box kept for later
expansion.[^uwp] As of 2026 CTS still lists the plate as a current product, quoted on request,
and one US dealer sells the basic `WLPA` for $850 as a part that needs professional
installation. Two UK dealers list it under the shared code `CE-3310`, one at £897 before VAT,
and one of them describes options for start systems and Titanium Deckplates.[^uwp][^g7ds][^dealer]

The fully equipped plate in CTS's photographs has three framed timing groups, labelled near-end
timing, far-end timing and short course. Each group has a 50-pin socket for the touchpads and
the three backup buttons, plus start and speaker jacks. The near-end and short-course groups
also have a round start-system socket and sockets for a strobe and the
speedlights. A separate socket carries lanes 11 and 12. Below these are two scoreboard sockets
(A and B), each with an auxiliary socket beside it, two fiber-optic outputs for a matrix video
display, and a row of ten judging-terminal jacks, J1 to J10.[^arch][^f147new] The judging jacks
are the diving option; see [judging terminals](../../diving/judging-terminals.md).

CTS's current start-system manuals call this the "legacy wallplate", as opposed to the Gen7
Serial plate.[^f1064][^f1063]

### Gen7 Serial wall plate

The [Gen7 Serial Timer](../timers/gen7-serial.md) replaces point-to-point wiring with a powered
data bus, and its wall plate is built around the bus's
[connect hubs](gen7-serial-connect-hubs.md). CTS's catalog shows a square plate with the Gen7
mark and four keyed positions in a two-by-two grid, labelled timer, starter, scoreboard and
bulkhead, each hub coloured to match its cable. Small status lights sit beside each position,
and the photographs show them lit once cables are plugged in.[^catalog] The diving manual gives
one use of the lights: the scoreboard node's light shows red when the scoreboard data line is
short of power.[^f1022]

A Gen7 wall plate has no fixed layout. Each one is fitted with whichever connect hubs are needed
at that spot, so one plate may carry a timer and a starter node while another elsewhere in the
building carries only a scoreboard node. The plate in CTS's catalog has its bulkhead position
blanked off.[^catalog] CTS presents the bus as letting a facility choose where the timer, start
system, deck clocks, portable scoreboards and bulkheads plug in, through a wall plate or a plate
in the floor.[^g7ds][^catalog] CTS's patent on the system calls the wall-mounted connection a
course connection node. One such node can stand in for several conventional wall plates and
scoreboard and data connections. A pool end may have more than one, and outdoor pools without
walls can house them in tombstones, monuments or parapets.[^patentnodes]

On this system the wall plate is also optional. The same hubs can be set in the deck instead,
and CTS's catalog says the bus lets a facility do without wall plates altogether.[^catalog][^g7ds]
Course layouts are set in the timer's software, so a pool no longer needs a different plate for
each course.[^g7ds] CTS also offers an office
wall plate, which lets the timer stay in a locked room away from the deck; this is offered for
the Gen7 Legacy as well.[^g7ds][^catalog] CTS has not published a part number or dimensions for
any Gen7 wall plate. The starter node mounted in a wall plate is `WPI-S2`, against `TDPI-S2` for
the same node in the deck.[^f1064]

## Installation and mounting

This section follows CTS's architectural guidelines for the aluminium plate. The plate fits a 12 × 12 × 6 in (30.5 × 30.5 × 15.2 cm) wall junction box supplied by the building
contractor. CTS prefers a PVC box to a steel one where the electrical code permits, and it
specifies PVC for outdoor pools.[^arch][^archg7] Its sample layouts name a Carlon [E989R-UPC](carlon-e989r.md) box
for the purpose.[^archg7]

The plate is mounted 18–36 in (45.7–91.4 cm) above the floor indoors, or above the deck
outdoors. It has to sit flush with the wall or be set back into it, and must not stand out from
the wall surface.[^arch] Conduit from the deck boxes enters the wall box, and the scoreboard
data runs on its own conduit to a small junction box at the display.[^archg7]

The Gen7 Serial system uses smaller boxes: each connect hub fits a 4 × 4 × 6 in PVC box, and CTS
specifies 1.5 in PVC conduit between every deck and wall box on the bus.[^hubsds]

A lockable aluminium [wall plate cover](cts-wall-plate-cover.md) protects the plate between
meets. It measures 16 × 16 × 2 in (40.6 × 40.6 × 5.1 cm), with a 13.5 × 11.5 in
(34.3 × 29.2 cm) opening for the plate, and it is made in a version for new plates and a
retrofit version for the older ABS plates.[^arch][^uwp]

## Connection to the timer

On a parallel-wired installation the console's cable plugs into the 50-pin sockets on the
plate. CTS's Gen7 Legacy manual connects the plate's near-end and far-end sockets to the timer's
rear panel with a [timer-to-wallplate cable](../accessories/cts-timer-wallplate-cable.md), `CHI-xx-CPUA`, with a
further `CHI12-xx` cable for a 12-lane pool.[^f1034old] CTS sells the 25 ft version as
`CHI-25-CPUA`.[^shop] A US dealer also offers a 50 ft length, and a UK dealer sells a 3 m cable
for linking a Gen7 timer to a wall plate.[^dealercable]

CTS start systems connect in one of two ways. The Championship and Championship Elite starters
take a [CMP-WP cable](../accessories/cts-cmp-wp-cable.md) from their wallplate connector to the plate's
start-system socket. One cable carries the start signal, the starter's audio for the lane
speakers, the speedlight signal and power for an external strobe.[^f875][^f1064] The Infinity Pro starter
uses a start jumper to the plate's start jacks instead.[^f1063] On a
Gen7 Serial plate, the timer uses cable `R-015-715-xx` to the timer node and the Elite starter
uses `R-015-706-xx` to the `WPI-S2` node.[^f1034][^f1064]

Video display data also passes through the plate. CTS's matrix-display manuals route the data
from the [DisplayLink](../../../software/display/displaylink.md) computer into a wall plate and on to
the display. Where several plates in a building each carry a display switch, only the one in
use is set to local.[^f853][^f850]

## Care and maintenance

CTS's cleaning sheets give the same wall plate routine in their 2011 and 2016 editions. After
each use the sockets are scrubbed with isopropyl alcohol on a soft toothbrush, and the touchpad
manual adds that no water rinse is needed because the alcohol evaporates.[^f897][^f1023][^f147]
Every connector except the fiber-optic scoreboard data connection then gets a coat of dielectric
grease. Lime-scale remover, which CTS allows on badly scaled banana plugs, must never be used on
a wall plate or on its 50-pin connectors.[^f897][^f1023] CTS's short video on the job adds pipe
cleaners for the individual contact points, working through the 50-pin connector, the start and
speaker jacks and the judging-terminal jacks.[^cleanvideo] Its 2024 maintenance checklist has
the plate tested before each use, monthly and when each season begins. It makes the alcohol
cleaning a monthly and seasonal job, and replaces the grease with Strikehold spray, kept off the
fiber connection.[^checklist]

The plate is also where most in-deck faults turn up. CTS's System 5 and System 6 manuals point
to the plate's connectors as the usual source of trouble in an in-deck system, and the Elite
starter's troubleshooting steps separate a short in the start-system cable from a short in the
plate's own wiring, which needs an authorized service provider.[^f506][^f870][^f1064]

## Specifications

| | |
|---|---|
| Manufacturer | Colorado Time Systems, Loveland, Colorado |
| Versions | Black plate; Universal Wall Plate (aluminium); Gen7 Serial wall plate |
| Panel (Universal) | 15 × 15 × 0.25 in (38.1 × 38.1 × 0.64 cm) aluminium[^uwp] |
| Lanes (Universal) | Up to 12, with `K-12`[^uwp] |
| Timing groups (Universal) | Near end, far end, short course, each with a 50-pin socket[^arch] |
| Other sockets (Universal) | Start system, strobe, speedlight; scoreboard A and B with auxiliaries; two fiber outputs; judging terminals J1–J10[^arch] |
| Nodes (Gen7 Serial) | Any mix of timer, starter, scoreboard and bulkhead hubs, each with status lights[^catalog] |
| Wall box | 12 × 12 × 6 in (30.5 × 30.5 × 15.2 cm), PVC preferred; Gen7 hubs 4 × 4 × 6 in PVC[^arch][^hubsds] |
| Mounting height | 18–36 in (45.7–91.4 cm) above floor or deck, flush or recessed[^arch] |
| Cover | 16 × 16 × 2 in (40.6 × 40.6 × 5.1 cm) anodised aluminium, `C-WLP-01`/`C-WLP-02`[^uwp] |
| Warranty | 2 years (1997 terms); 1 year (2014 terms)[^f503][^warranty] |

## Part numbers and accessories

This section lists the plates and the parts used with them.

- `WLPA`, `WLPA-F`, `WLPA-S`, `WLPA-FS`, Universal Wall Plate configurations by pool end.[^uwp]
- `K-DV` and `K-12`, the diving and 12-lane options.[^uwp]
- `C-WLP-01` and `C-WLP-02`, the [wall plate cover](cts-wall-plate-cover.md) for new and retrofit plates.[^uwp]
- `CHI-xx-CPUA` and `CHI12-xx`, the [timer-to-wallplate cable](../accessories/cts-timer-wallplate-cable.md) and its lanes 11 and 12 companion.[^f1034old]
- `CMP-WPxx`, the [CMP-WP cable](../accessories/cts-cmp-wp-cable.md) from a Championship-series starter to the plate.[^f875][^f1064]
- `WPI-S2`, the Gen7 starter node in a wall plate; `R-015-706-xx`, the Elite's cable to it.[^f1064]
- `R-015-715-xx`, the Gen7 Serial timer cable to a timer node.[^f1034]

## See also

- [Wall plate cover](cts-wall-plate-cover.md): the lockable cover for the plate
- [Titanium Deckplate](cts-titanium-deckplate.md) and [DP-7 deck plate](cts-dp-7-deck-plate.md): the lane plates wired back to it
- [Gen7 serial connect hubs](gen7-serial-connect-hubs.md): the nodes in a Gen7 Serial wall plate
- [Colorado Time Systems cable harness](cts-cable-harness.md): the on-deck alternative
- [Gen7 Legacy Timer](../timers/gen7-legacy.md), [Gen7 Serial Timer](../timers/gen7-serial.md) and [System 6](../timers/system-6.md): the consoles it serves
- [Daktronics wall plate](daktronics-wall-plate.md) and [Swiss Timing wall socket](swiss-timing-wall-socket.md): other manufacturers' equivalents
- [Deck cabling](index.md): the deck-cabling overview
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^uwp]: [Colorado Time Systems, Universal Wallplate](https://coloradotime.com/products/universal-wallplate) (product page and Universal Wall Plates sheet, Rev 03/14).
[^arch]: Colorado Time Systems, Architectural Guidelines (System 6 edition), wall plates.
[^archg7]: [Colorado Time Systems, Gen7 Legacy Architectural Guidelines](https://coloradotime.com/hubfs/PDFs/Architectural_Guidelines-Gen7_Legacy_sm.pdf), wall plates and pool layouts.
[^catalog]: [Colorado Time Systems, Aquatic Catalog](https://www.coloradotime.com/hubfs/Aquatic_Catalog.pdf) (September 2025), Gen7 serial timing.
[^g7ds]: [Colorado Time Systems, Gen7 Serial Swim Timing](https://coloradotime.com/products/gen7-swim-timing-serial) (datasheet REV 10/24 and product page).
[^hubsds]: [Colorado Time Systems, Gen7 Serial Connect Hubs](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Gen7_Connect_Hubs.pdf) (datasheet REV 09/22).
[^f147]: Colorado Time Systems, Touchpads User Guide (F147 Rev. 201407), cleaning your wall plates.
[^f147new]: Colorado Time Systems, Standard and AquaGrip Touchpads User Guide (F147 Rev. 202604), cleaning your wall plates.
[^f503]: Colorado Time Systems, Electronic Start System Model SS2 Instruction Guide (F503 Rev. 0897), warranty.
[^warranty]: Colorado Time Systems, Enhanced Support Options (Rev 04/14), standard warranty.
[^f1034old]: Colorado Time Systems, Gen7 Swimming User Guide (F1034 Rev 201807), in-deck connection.
[^f1034]: [Colorado Time Systems, Gen7 Serial Timer User Guide (F1034 Rev 202603)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7SerialTimerUserGuide_F1034.pdf), in-deck connection.
[^f1064]: [Colorado Time Systems, Championship Elite Start System User Instructions (F1064)](https://www.coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Start%20Systems/Elite/Championship%20Elite%20Starter_F1064.pdf), wallplate connection.
[^f875]: Colorado Time Systems, Championship Start Instruction Guide (F875 Rev. 0604), rear panel.
[^f1063]: Colorado Time Systems, Infinity Pro Start System User Instructions (F1063), start connection.
[^f1022]: Colorado Time Systems, Diving Installation and User Guide (F1022 Rev 202510), scoreboard connection.
[^shop]: [Colorado Time Systems shop, Cable Assembly, Timer to Wallplate (CHI-25-CPUA)](https://shop.coloradotime.com/products/cable-assembly-timer-to-wallplate-chi-25-cpua-1).
[^f853]: Colorado Time Systems, Myriad Mercury16 Display Manual (F853 Rev. 0100), subsystems.
[^f850]: Colorado Time Systems, Media Converter Setup Instructions (F850 Rev.0206).
[^f897]: [Colorado Time Systems, Cleaning Deck Plates, Cable Harnesses and Wall Plates (F897 Rev. 201111)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/CleaningDP-CH.pdf).
[^f1023]: [Colorado Time Systems, Cleaning Wall Plates and Titanium Deck Plates (F1023 Rev. 201602)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/Cleaning_titanium_deck_plates_F1023.pdf).
[^patentnodes]: [US Patent 10,137,353 B2, System for timing and scoring aquatic sports in pools](https://patents.google.com/patent/US10137353B2/en) (granted 2018).
[^dealer]: Dealer listings: [Just In Timing, Universal Wallplate](https://justintiming.com/product/colorado-time-systems-universal-wallplate/); [HS Sports, Colorado Timing Wall Plate](https://hssports.co.uk/sales/colorado-timing-wall-plate/); [APG Leisure, Wallplate](https://apgleisure.co.uk/product/wallplate/).
[^dealercable]: Dealer listings: [Just In Timing, Timer-to-Wallplate Interface Cable](https://justintiming.com/product/colorado-time-systems-timer-to-wallplate-interface-cable/); [APG Leisure, Gen7 Wallplate Cable 3m](https://apgleisure.co.uk/product/gen7-wallplate-cable-3m/).
[^cleanvideo]: [Colorado Time Systems, How to Clean and Maintain Swimming Pool Timing Connection Wall Plates](https://www.youtube.com/watch?v=G-aesWxg4p4) (video, 2024).
[^checklist]: [Colorado Time Systems, Maintenance Checklist](https://www.coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Maintenance-Checklist.pdf) (September 2024).
[^f506]: Colorado Time Systems, System 5 Swimming Software User Guide (F506), appendix A maintenance.
[^f870]: Colorado Time Systems, System 6 User Manual (F870), appendix A maintenance.
