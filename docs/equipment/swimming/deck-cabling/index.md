---
title: Deck cabling
seoTitle: Swim timing deck plates and harnesses
description: "Swimming timing deck cabling: on-deck harnesses and lane modules, in-deck plates, wall plates, how the timer tells lanes apart, care, and rules."
tags:
  - Equipment
  - Timing
  - Swimming
---

<!--
Research notes, deck cabling overview. Written 2026-10-08 when this category was split out of
timers/ (it held quantum-mobile-harness.md and odb10-sw.md under a loose "Cables and
Accessories" nav group).

Name: "deck cabling" is the term the vendors use. CTS and Daktronics manuals say "deck cabling"
or "deck wiring" (the OmniSport 2000 manual has a "Deck Cabling & Lane Modules" section); Swiss
Timing's concept manuals split the subject into "Mobile cabling" and "Fix cabling".

Sources read for this page (all local copies under sources/vendors unless a URL is given):
- CTS Architectural Guidelines, System 6 edition (catalogs-brochures/cts-architectural-guidelines,
  and an identical -2 copy): deck plate and wall plate pages 14-18, site worksheet. Deck plate
  pre-wired with up to 200 ft (61 m) of cable, potted collar into a 4 x 4 x 6 in PVC box, screwed
  to the tile, floor level with box top within 0.25 in; box under the block platform, 3 in clear
  all round; outside-lane plates also wired for the starter; at most 12 boxes per 2 in conduit
  run and four per 1 in run; in-deck wiring under 5 V and grounded in the console; bulkhead
  provisions or cable tray above water with an 8 x 8 x 8 in box. Wall plate 15 x 15 x 0.25 in
  aluminium in a 12 x 12 x 6 in box, 18-36 in above floor, flush. Worksheet names Carlon E989NNR,
  Carlon E987 and Scepter JB446 deck boxes. No URL found; cited as a print document.
- CTS Gen7 Legacy Architectural Guidelines (catalogs-brochures/cts-gen7-legacy-architectural-
  guidelines): same deck-plate text minus QuickConnect, adds Titanium deckplate and patent
  8,602,815, and changes the conduit rule to 12 per 2 in, four per 1.5 in, two per 1 in, plus
  "conduit drainage is strongly recommended". The conflict with the System 6 edition (four per
  1 in) is flagged in the text; the later edition is preferred.
- CTS F897 Rev. 201111 (deck plate, cable harness and wall plate cleaning), F1023 Rev. 201602
  (titanium deck plate and wall plate cleaning), F881 Rev. 1204 (QuickConnect deck plate
  instructions), F696 Rev. 0205 (test meter), F147 Rev. 201407 and Rev. 202604 (touchpad guide,
  meter tests and cleaning), F870 Rev. 20241107 (System 6 swimming software guide: "Wiring
  Systems", cable harness described as a multi-conductor cable; near/far-end harness inputs for
  lanes 1-10, with a further connector each for lanes 11 and 12, and a second set of inputs for a backup timer; touchpads
  and button A on the primary harness, buttons B and C on a separate backup-button harness),
  F1034 Rev 202603 (Gen7 Serial: R-015-715-xx in-deck cable to a Timer node; serial harnesses
  chained for primary and backup up to 20 lanes; input detection for in-deck only; deckplates
  measure speedlight current; timing connections 12 V at 2.5 A in-deck, 200 mA on-deck).
- Daktronics OmniSport 2000 manual ED-13312 Rev 16 (23 May 2019), "Deck Cabling & Lane
  Modules", "In-deck System"; T-7000 manual DD1953274 (lane interface and green Phoenix
  connector troubleshooting); Aquatics Maintenance Checklist DD3691471 (brass brush TH-1024/1025,
  silicone grease LU-1002); Aquatics Solutions brochure (deck harness systems page).
- Swiss Timing Swimming Concept 0017.509.02 v4.9 (January 2017) sections 1.1, 3.3, 3.4.3, 4.1;
  Quantum Concept 3480.508.02 v1.4; Quantum Mobile Harness manual 3480.500.02 v1.1; ODB10-SW
  manual 3494.501.02 v1.7; Quantum-Swimming software manual 3480.509.02 v1.4 (pool configuration,
  module-to-lane mapping, weekly re-greasing).
- US 4,156,870 (https://patents.google.com/patent/US4156870A/en): Pierre Desarzens for SSIH
  Management Services (the Omega/Tissot holding company of the time); French priority
  FR7614362, 12 May 1976; filed 6 May 1977; granted 29 May 1979. Verified: 31 conductors for ten
  lanes with a shared common, sixty without; two-conductor bus with a module per lane, address
  codes, power carried on the bus. Not verified: whether any Omega product used it.
- US 8,602,815 B2 (titanium deckplate; filed 6 September 2011, granted 10 December 2013;
  inventors Stockinger, Ryerson, Anderson) and US 11,192,016 B2 (component detection; priority
  21 February 2014, granted 7 December 2021; inventor Stockinger), both read on Google Patents.
- Richmond Hill Aquatic Club (Ontario), "Timing system physical setup at Richvale" (Word file,
  author metadata dated November-December 2025): an ARES 21 pool with a fixed deck harness and a
  portable backup harness of six chained junction boxes run to the console's HA1 input.
- World Aquatics Facilities Rules 2021-2025, FR 2.3.2.2 and FR 2.3.4.1; NCAA Swimming and Diving
  Rules 2025-26 and 2026-27, Rule 1, Section 4, Art. 4 note on below-deck conduit.

Not found: any independent (non-vendor) technical description of deck plates beyond the
patents; any Seiko manual for its lane boxes (seiko-lane-box.md rests on catalogues, product pages and
equipment lists).
-->

Deck cabling, in swimming timing, is the wiring between the equipment at each lane and the
[timing console](../timers/index.md). At each end of a racing pool a lane can have a
touchpad, up to three backup pushbuttons, a relay judging platform and a lane speaker, and the
console has to receive each lane's signals separately so that it can tell which lane produced
them. Facilities do this in one of two ways. An on-deck harness is laid along the pool edge for a
meet and packed away afterwards. An in-deck system runs permanent cable through conduit under
the deck to a deck plate set flush beside each starting block, with a wall plate or a
distribution box where the console plugs in.[^arch][^manual][^swconcept] This page covers both
schemes and the parts that join them to the console.

The equipment that plugs into this cabling has its own overviews: the
[touchpads overview](../touchpad/index.md), the
[pushbuttons overview](../semi-automatic/pushbutton/index.md), the
[relay take-off platforms overview](../relay-judging/index.md) and the
[external-speakers overview](../external-speaker/index.md).

## History and development

The difficulty of wiring a pool was recognised early. A patent filed in 1977 by SSIH, then
the Swiss holding company behind Omega, sets out the problem in numbers: if every starting
device, touchpad and hand button has its own wire back to the timer, a ten-lane pool needs at
least 31 conductors when the devices share one common wire, and sixty when they cannot, and
every one of the connectors has to stay watertight.[^ssih] The patent's answer was a single
two-wire cable along the deck with a small electronic module at each lane. Each device was
given an address code, the timer sent timing pulses down the line, and a module signalled a
touch by pulling the line during its device's slot. The same cable powered the modules.[^ssih]

Both approaches stayed in use. The Colorado Time Systems (CTS) on-deck harness that served the
System 6 console was still described in its manual as a multi-conductor cable, plugged into
the console with a 50-pin connector.[^f870][^f897] Daktronics and Swiss Timing built their
harnesses as chains of lane modules, closer to the 1977 design: the
[OmniSport 2000](../timers/omnisport-2000.md) chains one module per lane and joins the chain
to the console with a four-pin plug, and the [Quantum Aquatics](../timers/quantum.md) timer reads a chain of addressed
modules over a powered data bus.[^manual][^concept] CTS moved to a networked design with its
[Gen7 Serial Timer](../timers/gen7-serial.md), whose deck plates and serial harnesses are
nodes on a powered bus and can report what is plugged into them.[^f1034][^patentdetect]

## On-deck harnesses

An on-deck harness, also called a mobile harness or a cable harness, is a portable cable laid
beside the pool on the deck, with a place at each lane for that lane's equipment to plug in. It needs no construction work,
so it suits pools without in-deck wiring and temporary pools, and it can stand in when fixed
wiring fails. One Ontario club's setup notes for a pool timed with an
[ARES 21](../timers/ares-21.md) describe that arrangement: a fixed deck harness for
normal use, and a portable harness of six junction boxes chained together and run to the
console if the fixed wiring breaks.[^rhac] The cost is loose cable on a wet deck, which
Daktronics advises routing away from foot traffic and covering with a mat.[^manual]

The three main manufacturers build their harnesses differently:

- [Colorado Time Systems cable harness](cts-cable-harness.md): a multi-conductor cable with a
  pod at each lane. On a System 6 the touchpads and the first backup button plug into a primary
  harness, and the second and third buttons into a separate B and C backup-button harness. Near-
  and far-end harnesses have their own inputs on the console, and a second set of inputs allows
  a backup timer to be connected.[^f870] The Gen7 Serial uses [serial harnesses](gen7-serial-cable-harness.md) instead, which
  can be linked end to end so that one console takes a primary harness and a backup harness
  across as many as 20 lanes.[^f1034]
- [Daktronics lane module](daktronics-lane-module.md): every module is identical and can go in
  any lane. Each has jacks for a touchpad and three buttons and a lane cable to the next module,
  and the console works out which lane a module is from where it sits in the chain. A lane
  extension cable of 25, 50, 100 or 200 ft (7.6, 15.2, 30.5 or 61 m) joins the nearest module to
  the console. Daktronics points out that a failed lane can be fixed by swapping its module
  rather than replacing the whole harness.[^manual]
- [Quantum Mobile Harness](quantum-mobile-harness.md): one Swiss Timing module per lane, its
  case printed with a lane number that is also stored in the module. Up to ten modules chain
  from one cable at each pool end, with a terminator plugged into the last.[^harness]

## In-deck systems

An in-deck system takes the cable off the deck. Conduit runs under the deck between junction
boxes: those set into the deck are called deck boxes, those in or on a wall are wall boxes, and
each carries a connection plate.[^manual] During a meet the only loose cables are the short
leads from each touchpad, button or platform to the plate beside its lane, and the console's
cables to the wall plate.

### Deck plates

A deck plate is set flush into the deck at each lane, usually under or beside the starting
block, and carries the jacks for that lane's equipment. CTS places the deck box under the
block's platform, between the end wall and the block legs, and asks for 3 in of clear space
around it. With a two-legged block the box is centred both side to side, halfway between the
legs, and front to back, halfway from the coping to them; with a single-post block it is
centred front to back in the same way and lined up with the post's mounting plate.[^arch][^archg7] Each CTS plate arrives pre-wired with up to 200 ft (61 m) of cable and potted, and
is screwed to the tile over a 4 × 4 × 6 in (10.2 × 10.2 × 15.2 cm) PVC box. The finished floor
must sit level with the box's top edge to within a quarter of an inch.[^arch] At the two outside
lanes the plates also take the start-system connection.[^arch]

The deck box itself is ordinary electrical stock, and the makers name the same models. The site
worksheet in CTS's System 6 guidelines offers the Carlon [E989NNR](carlon-e989nnr.md), the shallower
Carlon [E987](carlon-e987.md) and the Scepter [JB446](scepter-jb446.md) as examples.[^arch] The
E989NNR also appears in CTS's later pool layouts, in a Daktronics specification and in ALGE's
installation manual for the [SWT-DP](alge-swt-dp.md), which offers the Cantex
[5133707](cantex-5133707.md) as an alternative.[^archg7][^dakspec][^swtdp]

Each manufacturer lays out the plate differently:

- CTS has made three styles. The standard plate is a connection hub screwed over the deck box.
  The [QuickConnect deck plate](cts-quickconnect-deck-plate.md) moves the hub onto the starting
  block and leaves only a military-style connector in the deck, joined to the hub by one short
  cable. CTS requires it for relay platforms with speedlights.[^arch][^f881] The
  [Titanium Deckplate](cts-titanium-deckplate.md) has titanium jacks on a domed top so that
  water runs off between the contacts, and it can replace the older 7.5 in square
  [DP-7](cts-dp-7-deck-plate.md). It comes in a passive version and an intelligent version
  for the Gen7 Serial bus.[^tdpsheet][^patentplate][^f1034]
- [Daktronics deck plates](daktronics-deck-plate.md) come in three kinds. A lane plate has jacks
  for the touchpad, three buttons, a lane speaker and a remote strobe. A start plate serves the
  horn start and the auxiliary speaker. Bulkhead plates come in pairs: the deck
  carries one and the bulkhead the other, and jumper cables link the two. The lane cables end at a lane interface behind
  the wall plate.[^manual][^t7000]
- [Swiss Timing deck plates](swiss-timing-deck-plate.md) are 153 mm square. Each carries jacks
  for a touchpad, a relay platform, three buttons and loudspeakers, wired for both a primary and
  a secondary timer. The same plate serves as a lane plate or a start plate.[^swconcept]

### Conduit and wiring

The conduit sizes limit how many deck boxes one run can serve. The two editions of CTS's
architectural guidelines agree that a 2 in run can take up to 12 boxes, but disagree on smaller
conduit. The System 6 edition allows four boxes on a 1 in run. The later Gen7 Legacy edition
allows four on 1.5 in and only two on 1 in, and it also recommends draining the
conduit.[^arch][^archg7] The Gen7 Legacy edition's conduit drawing shows why the limit falls with
the conduit size: each plate's cable runs the whole way back to the wall box, so eight boxes on
one 2 in run put eight cables in it, and smaller conduit is split into more runs, two of four
boxes on 1.5 in and four of two on 1 in.[^archg7] This page treats the later edition, the more conservative of
the two, as current. CTS keeps all in-deck wiring under 5 V, grounded at the
console.[^arch] Swiss Timing asks for ducts at least 75 mm across. That leaves room for twenty
lane cables of 6.3 mm plus four cables of 4 × 0.5 mm², the load it expects on the last duct
into the timing room of a ten-lane pool timed by two finish systems. For the lane runs it
recommends shielded, untwisted control cable of 6 × 0.5 mm².[^swconcept]

Bulkheads need their wiring planned when they are built. CTS asks architects to have the
bulkhead manufacturer provide conduit and boxes, and accepts a cable tray above the water line
as an alternative.[^arch]

### Wall plates and distribution boxes

At the other end of the conduit the cabling ends at a panel where the console connects. CTS
uses a [wall plate](cts-wall-plate.md): a 15 × 15 in (38.1 × 38.1 cm) aluminium panel, pre-wired,
set flush into a 12 × 12 × 6 in (30.5 × 30.5 × 15.2 cm) box 18–36 in (45.7–91.4 cm) above the
floor. CTS's later layouts and the Daktronics specification both name a Carlon
[E989R](carlon-e989r.md) for that box.[^archg7][^dakspec] It also takes the scoreboard, start system, speaker and microphone, and diving judging
terminal connections.[^arch] Daktronics makes several wall plates, including single-ended and
double-ended versions.[^manual] Swiss Timing terminates each deck plate's cable in an
[ODB10-SW](odb10-sw.md) distribution box in the timing room. The box holds up to four racks:
primary and secondary for the finish end and for the far end.[^odb10][^swconcept]

## How the timer identifies each lane

The console has to know which lane every signal came from. The designs differ:

<figure class="wiki-figure wiki-figure--wide">
<svg class="wiki-diagram" viewBox="0 0 640 452" role="img" aria-labelledby="dc-title dc-desc" xmlns="http://www.w3.org/2000/svg" font-size="10">
<title id="dc-title">Four ways a timing console identifies each lane</title>
<desc id="dc-desc">Four schematic sketches of how a timing console learns which lane a signal came from, and where the start system connects in each. One: a CTS System 6 multi-conductor harness, one conductor per lane pod, with the starter on a conductor of its own, plugged into a start connector on the primary harness. Two: a chain of identical Daktronics lane modules, where the console counts each module's place in the chain; the starter's cable runs straight to the console, and in-deck systems add a start-location deck plate. Three: Swiss Timing Quantum modules that each store their own lane number, chained with a terminator on the last, up to ten per pool end and remappable in software; the starter plugs into the timer's START1 or START2 input. Four: CTS Gen7 Serial nodes on a powered serial bus, each of a set type with its own keyed, colour-coded connector: a timer node for the console, a start node for the starter, and lane nodes, with lanes mapped to the near and far ends in the console setup.</desc>
<rect x="6" y="6" width="312" height="216" rx="4" class="wiki-diagram__box" style="fill: none"/>
<text x="16" y="24" font-size="11">1. Multi-conductor harness (CTS System 6)</text>
<text x="16" y="210" font-size="10">The lane is the conductor the signal arrives on.</text>
<rect x="16" y="80" width="54" height="36" rx="3" class="wiki-diagram__box"/>
<text x="43" y="101.5" text-anchor="middle" font-size="10">Console</text>
<rect x="16" y="36" width="54" height="22" rx="3" class="wiki-diagram__box wiki-diagram__box--note"/>
<text x="43" y="50.5" text-anchor="middle" font-size="9">Starter</text>
<line x1="70" y1="84" x2="104" y2="84" class="wiki-diagram__dim"/>
<line x1="104" y1="84" x2="104" y2="58" class="wiki-diagram__dim"/>
<rect x="86" y="36" width="36" height="22" rx="3" class="wiki-diagram__box"/>
<text x="104" y="50.5" text-anchor="middle" font-size="9">Start</text>
<line x1="70" y1="47" x2="86" y2="47" class="wiki-diagram__dim"/>
<line x1="70" y1="90" x2="138" y2="90" class="wiki-diagram__dim"/>
<line x1="138" y1="90" x2="138" y2="140" class="wiki-diagram__dim"/>
<rect x="125" y="140" width="26" height="20" rx="3" class="wiki-diagram__box"/>
<text x="138" y="153.5" text-anchor="middle" font-size="10">1</text>
<line x1="70" y1="95" x2="176" y2="95" class="wiki-diagram__dim"/>
<line x1="176" y1="95" x2="176" y2="140" class="wiki-diagram__dim"/>
<rect x="163" y="140" width="26" height="20" rx="3" class="wiki-diagram__box"/>
<text x="176" y="153.5" text-anchor="middle" font-size="10">2</text>
<line x1="70" y1="100" x2="214" y2="100" class="wiki-diagram__dim"/>
<line x1="214" y1="100" x2="214" y2="140" class="wiki-diagram__dim"/>
<rect x="201" y="140" width="26" height="20" rx="3" class="wiki-diagram__box"/>
<text x="214" y="153.5" text-anchor="middle" font-size="10">3</text>
<line x1="70" y1="105" x2="252" y2="105" class="wiki-diagram__dim"/>
<line x1="252" y1="105" x2="252" y2="140" class="wiki-diagram__dim"/>
<rect x="239" y="140" width="26" height="20" rx="3" class="wiki-diagram__box"/>
<text x="252" y="153.5" text-anchor="middle" font-size="10">4</text>
<line x1="70" y1="110" x2="290" y2="110" class="wiki-diagram__dim"/>
<line x1="290" y1="110" x2="290" y2="140" class="wiki-diagram__dim"/>
<rect x="277" y="140" width="26" height="20" rx="3" class="wiki-diagram__box"/>
<text x="290" y="153.5" text-anchor="middle" font-size="10">5</text>
<text x="130" y="51" font-size="9" class="wiki-diagram__muted">The starter has its own conductor.</text>
<text x="138" y="178" font-size="9" class="wiki-diagram__muted">Each lane pod has its own conductor.</text>
<rect x="328" y="6" width="312" height="216" rx="4" class="wiki-diagram__box" style="fill: none"/>
<text x="338" y="24" font-size="11">2. Chain of identical modules (Daktronics)</text>
<text x="338" y="210" font-size="10">The lane is the module's place in the chain.</text>
<rect x="338" y="80" width="54" height="36" rx="3" class="wiki-diagram__box"/>
<text x="365" y="101.5" text-anchor="middle" font-size="10">Console</text>
<rect x="338" y="36" width="54" height="22" rx="3" class="wiki-diagram__box wiki-diagram__box--note"/>
<text x="365" y="50.5" text-anchor="middle" font-size="9">Starter</text>
<line x1="365" y1="58" x2="365" y2="80" class="wiki-diagram__dim"/>
<text x="400" y="51" font-size="9" class="wiki-diagram__muted">The start cable runs straight to the console.</text>
<line x1="392" y1="98" x2="445" y2="98" class="wiki-diagram__face"/>
<rect x="445" y="86" width="30" height="24" rx="3" class="wiki-diagram__box"/>
<text x="460" y="101.5" text-anchor="middle" font-size="10">M</text>
<line x1="475" y1="98" x2="483" y2="98" class="wiki-diagram__face"/>
<text x="460" y="128" text-anchor="middle" font-size="9" class="wiki-diagram__muted">lane 1</text>
<rect x="483" y="86" width="30" height="24" rx="3" class="wiki-diagram__box"/>
<text x="498" y="101.5" text-anchor="middle" font-size="10">M</text>
<line x1="513" y1="98" x2="521" y2="98" class="wiki-diagram__face"/>
<text x="498" y="128" text-anchor="middle" font-size="9" class="wiki-diagram__muted">lane 2</text>
<rect x="521" y="86" width="30" height="24" rx="3" class="wiki-diagram__box"/>
<text x="536" y="101.5" text-anchor="middle" font-size="10">M</text>
<line x1="551" y1="98" x2="559" y2="98" class="wiki-diagram__face"/>
<text x="536" y="128" text-anchor="middle" font-size="9" class="wiki-diagram__muted">lane 3</text>
<rect x="559" y="86" width="30" height="24" rx="3" class="wiki-diagram__box"/>
<text x="574" y="101.5" text-anchor="middle" font-size="10">M</text>
<line x1="589" y1="98" x2="597" y2="98" class="wiki-diagram__face"/>
<text x="574" y="128" text-anchor="middle" font-size="9" class="wiki-diagram__muted">lane 4</text>
<rect x="597" y="86" width="30" height="24" rx="3" class="wiki-diagram__box"/>
<text x="612" y="101.5" text-anchor="middle" font-size="10">M</text>
<text x="612" y="128" text-anchor="middle" font-size="9" class="wiki-diagram__muted">lane 5</text>
<text x="420" y="166" font-size="9" class="wiki-diagram__muted">Every module is identical.</text>
<text x="420" y="178" font-size="9" class="wiki-diagram__muted">In-deck systems add a start deck plate.</text>
<rect x="6" y="228" width="312" height="216" rx="4" class="wiki-diagram__box" style="fill: none"/>
<text x="16" y="246" font-size="11">3. Addressed modules (Swiss Timing Quantum)</text>
<text x="16" y="432" font-size="10">The lane is the number stored in the module.</text>
<rect x="16" y="302" width="54" height="36" rx="3" class="wiki-diagram__box"/>
<text x="43" y="323.5" text-anchor="middle" font-size="10">Console</text>
<rect x="16" y="258" width="54" height="22" rx="3" class="wiki-diagram__box wiki-diagram__box--note"/>
<text x="43" y="272.5" text-anchor="middle" font-size="9">Starter</text>
<line x1="43" y1="280" x2="43" y2="302" class="wiki-diagram__dim"/>
<text x="78" y="273" font-size="9" class="wiki-diagram__muted">The starter plugs into the timer's START inputs.</text>
<line x1="70" y1="320" x2="123" y2="320" class="wiki-diagram__face"/>
<rect x="123" y="308" width="30" height="24" rx="3" class="wiki-diagram__box"/>
<text x="138" y="323.5" text-anchor="middle" font-size="10">1</text>
<line x1="153" y1="320" x2="161" y2="320" class="wiki-diagram__face"/>
<rect x="161" y="308" width="30" height="24" rx="3" class="wiki-diagram__box"/>
<text x="176" y="323.5" text-anchor="middle" font-size="10">2</text>
<line x1="191" y1="320" x2="199" y2="320" class="wiki-diagram__face"/>
<rect x="199" y="308" width="30" height="24" rx="3" class="wiki-diagram__box"/>
<text x="214" y="323.5" text-anchor="middle" font-size="10">3</text>
<line x1="229" y1="320" x2="237" y2="320" class="wiki-diagram__face"/>
<rect x="237" y="308" width="30" height="24" rx="3" class="wiki-diagram__box"/>
<text x="252" y="323.5" text-anchor="middle" font-size="10">4</text>
<line x1="267" y1="320" x2="279" y2="320" class="wiki-diagram__face"/>
<rect x="279" y="311" width="22" height="18" rx="3" class="wiki-diagram__box wiki-diagram__box--note"/>
<text x="290" y="323.5" text-anchor="middle" font-size="9">T</text>
<text x="290" y="346" text-anchor="middle" font-size="9" class="wiki-diagram__muted">terminator</text>
<rect x="98" y="360" width="200" height="30" rx="3" class="wiki-diagram__box wiki-diagram__box--note"/>
<text x="198" y="373" text-anchor="middle" font-size="9">Software can run modules 3 and 5</text>
<text x="198" y="385" text-anchor="middle" font-size="9">as lanes 1 and 2.</text>
<text x="16" y="412" font-size="9" class="wiki-diagram__muted">Each pool end takes up to ten modules.</text>
<rect x="328" y="228" width="312" height="216" rx="4" class="wiki-diagram__box" style="fill: none"/>
<text x="338" y="246" font-size="11">4. Networked nodes (CTS Gen7 Serial)</text>
<text x="338" y="432" font-size="10">The lane is the node's identity, mapped in the setup.</text>
<rect x="338" y="302" width="54" height="36" rx="3" class="wiki-diagram__box"/>
<text x="365" y="323.5" text-anchor="middle" font-size="10">Console</text>
<line x1="426" y1="294" x2="628" y2="294" class="wiki-diagram__face"/>
<line x1="392" y1="331" x2="407" y2="331" class="wiki-diagram__face"/>
<text x="508" y="286" text-anchor="middle" font-size="9" class="wiki-diagram__muted">powered serial bus</text>
<line x1="426" y1="294" x2="426" y2="320" class="wiki-diagram__dim"/>
<rect x="407" y="320" width="38" height="22" rx="3" class="wiki-diagram__box"/>
<text x="426" y="334.5" text-anchor="middle" font-size="9">Timer</text>
<text x="426" y="356" text-anchor="middle" font-size="9" class="wiki-diagram__muted">console</text>
<line x1="470" y1="294" x2="470" y2="320" class="wiki-diagram__dim"/>
<rect x="451" y="320" width="38" height="22" rx="3" class="wiki-diagram__box"/>
<text x="470" y="334.5" text-anchor="middle" font-size="9">Start</text>
<text x="470" y="356" text-anchor="middle" font-size="9" class="wiki-diagram__muted">starter</text>
<line x1="514" y1="294" x2="514" y2="320" class="wiki-diagram__dim"/>
<rect x="495" y="320" width="38" height="22" rx="3" class="wiki-diagram__box"/>
<text x="514" y="334.5" text-anchor="middle" font-size="9">Lane</text>
<text x="514" y="356" text-anchor="middle" font-size="9" class="wiki-diagram__muted">lane 1</text>
<line x1="558" y1="294" x2="558" y2="320" class="wiki-diagram__dim"/>
<rect x="539" y="320" width="38" height="22" rx="3" class="wiki-diagram__box"/>
<text x="558" y="334.5" text-anchor="middle" font-size="9">Lane</text>
<text x="558" y="356" text-anchor="middle" font-size="9" class="wiki-diagram__muted">lane 2</text>
<line x1="602" y1="294" x2="602" y2="320" class="wiki-diagram__dim"/>
<rect x="583" y="320" width="38" height="22" rx="3" class="wiki-diagram__box"/>
<text x="602" y="334.5" text-anchor="middle" font-size="9">Lane</text>
<text x="602" y="356" text-anchor="middle" font-size="9" class="wiki-diagram__muted">lane 3</text>
<text x="407" y="384" font-size="9" class="wiki-diagram__muted">Each node type has its own keyed,</text>
<text x="407" y="396" font-size="9" class="wiki-diagram__muted">colour-coded connector, and the console</text>
<text x="407" y="408" font-size="9" class="wiki-diagram__muted">maps lanes to the near and far ends.</text>
</svg>
<figcaption>The four designs in the table below, drawn schematically and not to scale, with the point where each one takes the start system: a dedicated conductor per lane, position in a chain of identical modules, a number stored in each module, and typed nodes on a network mapped in the console's setup.</figcaption>
</figure>


| Design | How the lane is identified | Example |
|---|---|---|
| Multi-conductor harness or plate wiring | The conductors the signal arrives on | CTS System 6 cable harness and legacy deck plates[^f870] |
| Chain of identical modules | The module's position in the chain | Daktronics lane modules[^manual] |
| Chain of addressed modules | A lane number stored in each module, mapped to a lane in software | Swiss Timing Quantum Mobile Harness and ODB10-SW circuits[^sw][^programmer] |
| Networked nodes | Node identity, mapped near-end and far-end in the console's setup | CTS Gen7 Serial deck plates and harnesses[^f1034] |

The addressed designs let the operator reassign lanes. Quantum's pool setup can, for example,
make modules 3 and 5 act as lanes 1 and 2 so that two swimmers can race in the central lanes.[^sw]
The networked CTS deck plates also check what is plugged in. A Gen7 Serial deck plate recognises
the type of device in each jack and flags missing or mismatched inputs, and it measures the
current through each speedlight. This works only on in-deck systems, not on
harnesses.[^f1034] CTS's patent on this describes the plate sending a voltage step into the
attached device and matching the response against stored signatures.[^patentdetect]

The start system plugs in at a different point in each design. On a CTS System 6 it goes into a start connector on the primary harness.[^f870] A Daktronics console on an on-deck chain takes the start cable directly, and an in-deck system adds a start-location deck plate for the horn start and the auxiliary speakers.[^manual] A Swiss Timing Quantum timer has its own START1 and START2 inputs.[^concept] On the Gen7 Serial bus the starter has a node of its own. CTS makes separate nodes for the timer, the starter, the scoreboard and the bulkheads, each keyed and colour-coded so that a cable fits only the node meant for it; see the [Gen7 serial connect hubs](gen7-serial-connect-hubs.md).[^f1034][^hubsds]

## Connectors

Lane equipment plugs in with banana plugs, usually a dual plug with a ground side. Daktronics
puts a tab on the ground side of the plug, and that side goes into the black jack. A touchpad plugged in the
wrong way round can register touches nobody made.[^manual] Banana plugs are not keyed, so CTS's
detection patent notes that a touchpad can end up in a speaker jack.[^patentdetect] Each
manufacturer labels its jacks so that devices go in the right place:

- CTS deck plates have TOUCHPAD, BUTTON A (RJP), BUTTON B and BUTTON C. The harness pods have
  PRIME and BUTTON.[^ctsmeter]
- Daktronics lane modules have TOUCHPAD and BUTTON 1–3, and its lane deck plates have TP and
  B1–B3. On both, a relay platform shares the third button jack.[^manual]
- Swiss Timing uses colours: yellow for the touchpad, white for the starting block and red for
  a pushbutton.[^harness]

## Care and maintenance

CTS names corroded connectors as the most common cabling fault.[^f870] The manufacturers'
advice is broadly the same: keep the contacts greased and clean, and keep pool water off them.

- CTS: put dielectric grease in each harness or deck-plate jack before use, so that a little is
  pushed out when a plug goes in. After use, clean each jack with isopropyl alcohol and a cotton
  pipe cleaner, rinse with fresh water, and grease it again. Hang harnesses up to dry instead of
  bagging them. Diluted lime-scale remover is kept for badly scaled jacks and plugs, and CTS forbids
  it on wall plates, speedlight connectors and the 50-pin console connectors.[^f897] The titanium plate needs
  only a check for debris before each use.[^f1023] An unused QuickConnect plate gets a terminator
  plug if some plates are in use, to stop electrolysis between its contacts, and a cover plug
  otherwise.[^f881]
- Daktronics: at each setup and teardown, brush any corrosion off the connections and coat the
  plugs with silicone lubricant.[^manual]
- Swiss Timing: pot each deck plate's terminations in resin, seal the plate to the floor with
  silicone, and keep silicone paste on the external contacts. Plugging in wipes the paste off,
  so it has to be reapplied after each competition. Plates and harness modules are cleaned and
  regreased weekly and after every use.[^swconcept][^sw]

Each manufacturer also has a way to test the cabling before a meet. CTS's test meter plugs into
each jack and should read 4.5–5 V.[^ctsmeter] The OmniSport 2000 has a lane-module test that
shows each touch and button press by lane.[^manual] The Quantum software lights each module
green once it is communicating.[^sw]

## Governing-body requirements

The rules state what the wiring must achieve, not how it is built. World
Aquatics asks that automatic officiating equipment leave no exposed wires on the deck where
that is possible. It also requires each lane's equipment to be connected independently, so that
one lane can be controlled and maintained without affecting the others.[^frules] The NCAA rule
on automatic timing equipment adds a note that pools should have conduit below the deck for the
wiring of starting, timing and judging equipment.[^ncaa]

## Products

The deck-cabling articles on this wiki are listed below, grouped by manufacturer. Each page
covers the product itself, and this page is the shared overview they refer back to.

| Article | Manufacturer | Type | Installation |
|---|---|---|---|
| [SWT3 swim terminal](alge-swt3.md) | ALGE-Timing | Bus lane terminal | On-deck |
| [SWT swim terminal](alge-swt.md) | ALGE-Timing | Bus lane terminal of the SWIM 2000, five inputs, no lane number | On-deck |
| [SWT2 swim terminal](alge-swt2.md) | ALGE-Timing | Second-generation lane terminal for the TM-SWIM | On-deck |
| [SWT-DP swim terminal](alge-swt-dp.md) | ALGE-Timing | Lane terminal fixed in the deck, with speaker output | In-deck |
| [SWT-END terminator](alge-swt-end.md) | ALGE-Timing | Plug that closes the last terminal on a swim terminal bus | On-deck |
| [S4-SWIM lane box](alge-s4-swim.md) | ALGE-Timing | Eight-lane switch box of the Timer S4 | On-deck |
| [FIN1 finish adapter](alge-fin1.md) | ALGE-Timing | Two-lane adapter for the S4-SWIM | On-deck |
| [Cable 078](alge-cable-078.md) | ALGE-Timing | Cable from the S4-SWIM to each FIN1 | On-deck |
| [MC8 push-button cable](alge-mc8.md) | ALGE-Timing | Eight-lane push-button cable for the Timy | On-deck |
| [SWIM-FIX](alge-swim-fix.md) | ALGE-Timing | Under-deck box of the Timer S4 system | In-deck |
| [ALGE swimming cable sets](alge-swim-cable-sets.md) | ALGE-Timing | Terminal and speaker cable sets | On-deck |
| [Colorado Time Systems cable harness](cts-cable-harness.md) | Colorado Time Systems | Multi-conductor lane harness | On-deck |
| [Gen7 Serial cable harness](gen7-serial-cable-harness.md) | Colorado Time Systems | Serial lane harness | On-deck |
| [QuickConnect deck plate](cts-quickconnect-deck-plate.md) | Colorado Time Systems | Deck connector and block-mounted hub (discontinued) | In-deck |
| [Titanium Deckplate](cts-titanium-deckplate.md) | Colorado Time Systems | Deck plate (passive and intelligent) | In-deck |
| [TDPS-200](cts-tdps-200.md) | Colorado Time Systems | Titanium start deck plate | In-deck |
| [DP-7 deck plate](cts-dp-7-deck-plate.md) | Colorado Time Systems | Deck plate | In-deck |
| [Gen7 serial connect hubs](gen7-serial-connect-hubs.md) | Colorado Time Systems | Bus connection hubs | In-deck |
| [Colorado Time Systems wall plate](cts-wall-plate.md) | Colorado Time Systems | Wall plate | In-deck |
| [Wall plate cover](cts-wall-plate-cover.md) | Colorado Time Systems | Lockable cover for a wall plate | In-deck |
| [Daktronics lane module](daktronics-lane-module.md) | Daktronics | Lane module harness | On-deck |
| [Daktronics lane extension module](daktronics-lane-extension-module.md) | Daktronics | Harness lead to the console | On-deck |
| [Daktronics deck plates](daktronics-deck-plate.md) | Daktronics | Deck plates | In-deck |
| [Daktronics lane interface](daktronics-lane-interface.md) | Daktronics | Unit where the in-deck lane cables end | In-deck |
| [Daktronics wall plate](daktronics-wall-plate.md) | Daktronics | Wall plate | In-deck |
| [Seiko lane box](seiko-lane-box.md) | Seiko | Per-lane box wired in a line to the printing timer | On-deck |
| [Seiko start box](seiko-start-box.md) | Seiko | Box that joins the starter to a row of lane boxes | On-deck |
| [Seiko lane box terminator](seiko-lane-box-terminator.md) | Seiko | Part that closes a row of lane boxes | On-deck |
| [Seiko CB-70 converter](seiko-cb-70-converter.md) | Seiko | Three-to-one converter for backup timing | Not stated |
| [Seiko connector box](seiko-connector-box.md) | Seiko | Signal and power panel built to suit the venue | Fixed panel |
| [SST lane harness](sst-lane-harness.md) | Superior Swim Timing | Lane harness for 6, 8 or 10 lanes | On-deck |
| [Quantum Mobile Harness](quantum-mobile-harness.md) | Swiss Timing | Addressed lane module harness | On-deck |
| [Quantum harness cable](quantum-harness-cable.md) | Swiss Timing | Harness-to-console cable | On-deck |
| [Quantum harness terminator](quantum-harness-terminator.md) | Swiss Timing | Bus terminator | On-deck |
| [PowerTime swimming harness](powertime-swimming-harness.md) | Swiss Timing | Pushbutton harness, one start and eight lanes | On-deck |
| [PowerTime extension boxes](powertime-extension-boxes.md) | Omega Electronics | Input boxes, one start and two, four or eight stops | On-deck |
| [StartTime loudspeaker harness](omega-2850-616-loudspeaker-harness.md) | Omega Electronics | Cables from the StartTime to two or four loudspeakers | On-deck |
| [2850.617 harness cable](omega-2850-617-harness-cable.md) | Omega Electronics | StartTime cable for four loudspeakers | On-deck |
| [2850.717 harness cable](omega-2850-717-harness-cable.md) | Omega Electronics | StartTime cable for two loudspeakers | On-deck |
| [Swiss Timing deck plate](swiss-timing-deck-plate.md) | Swiss Timing | Deck plate | In-deck |
| [ODB10-SW](odb10-sw.md) | Swiss Timing | Distribution box | In-deck |
| [ODB10](odb10.md) | Swiss Timing | ARES-era distribution box, discontinued | In-deck |
| [Deckplate adapter](swiss-timing-deckplate-adapter.md) | Swiss Timing | Tuchel adapter for a start deck plate | In-deck |
| [Swiss Timing wall socket](swiss-timing-wall-socket.md) | Swiss Timing | Poolside wall socket | In-deck |

### Junction boxes and cable

Third-party installation hardware that the timing makers name in their installation documents:

| Article | Manufacturer | Type | Named by |
|---|---|---|---|
| [E989NNR](carlon-e989nnr.md) | Carlon | 4 × 4 × 6 in deck box | CTS, Daktronics, ALGE-Timing |
| [E989R](carlon-e989r.md) | Carlon | 12 × 12 × 6 in wall box | CTS, Daktronics |
| [E987](carlon-e987.md) | Carlon | 4 × 4 × 4 in deck box | CTS |
| [5133707](cantex-5133707.md) | Cantex | 4 × 4 × 6 in deck box | ALGE-Timing |
| [JB446](scepter-jb446.md) | IPEX (Scepter) | 4 × 4 × 6 in deck box | CTS |
| [ÖLFLEX CLASSIC 110 CY](olflex-classic-110-cy.md) | Lapp | Screened control cable, speaker supply | ALGE-Timing |

### Related accessories

Items listed under [swimming cables and accessories](../accessories/index.md):

| Article | Manufacturer | Type | Installation |
|---|---|---|---|
| [1865 start cable](../accessories/quantum-start-cable.md) | Swiss Timing | Box-to-timer start cable | In-deck |

## See also

- [Touchpads](../touchpad/index.md): the finish sensors this cabling carries
- [Pushbuttons](../semi-automatic/pushbutton/index.md): the backup buttons on each lane
- [Relay take-off platforms](../relay-judging/index.md): the relay judging equipment on the blocks
- [External speakers](../external-speaker/index.md): the lane speakers wired through the same plates
- [Timers](../timers/index.md): the timing consoles the cabling connects to
- [Equipment](../../index.md): the equipment reference

## References

[^arch]: Colorado Time Systems, Architectural Guidelines: A Guide for Designing Competitive Aquatic Facilities (deck plates and wall plates).
[^archg7]: Colorado Time Systems, Gen7 Legacy Architectural Guidelines (©2026), deck plates and conduit.
[^dakspec]: [Daktronics, Section 11480 specification (SL-06027)](https://www.centaurproducts.com/wp-content/uploads/2021/07/sl06027-9.doc), 2.05–2.06; dealer copy.
[^swtdp]: [ALGE-Timing, Installation Manual SWT-DP](https://alge-timing.com/downloads/userGuides/Swimming-SWT-DP-Installation-BE.pdf) (Version E25-05-13).
[^f870]: Colorado Time Systems, Swimming 6 for the System 6 Sports Timer Software User Guide (F870 Rev. 20241107), wiring systems.
[^f1034]: [Colorado Time Systems, Gen7 Serial Timer User Guide (F1034)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7SerialTimerUserGuide_F1034.pdf).
[^f897]: [Colorado Time Systems, Cleaning Deck Plates, Cable Harnesses and Wall Plates (F897 Rev. 201111)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/CleaningDP-CH.pdf).
[^f1023]: [Colorado Time Systems, Cleaning Wall Plates and Titanium Deck Plates (F1023 Rev. 201602)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/Cleaning_titanium_deck_plates_F1023.pdf).
[^f881]: [Colorado Time Systems, Quick Connect Deck Plate Instructions (F881 Rev. 1204)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Other/QuickConnectDeckplateInstr.pdf).
[^ctsmeter]: [Colorado Time Systems, Test Meter Instructions (F696 Rev. 0205)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Misc/Maintenance/TestMeterInstr.pdf) (harness-pod and deck-plate receptacle names).
[^tdpsheet]: [Colorado Time Systems, Titanium Deckplate (TDP)](https://www.coloradotime.com/titanium-deckplate/) (titanium jacks, domed top, retrofit of DP-7 plates).
[^hubsds]: [Colorado Time Systems, Gen7 Serial Connect Hubs](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Gen7_Connect_Hubs.pdf) (datasheet REV 09/22).
[^patentplate]: [US Patent 8,602,815 B2, Swimming pool deckplate for horizontal surfaces with integrated slopes around electrical contacts](https://patents.google.com/patent/US8602815B2/en).
[^patentdetect]: [US Patent 11,192,016 B2, Apparatus and method for the detection of timing components in swimming pools](https://patents.google.com/patent/US11192016B2/en).
[^manual]: [Daktronics, OmniSport 2000 Timing Console Operation Manual (ED-13312, Rev 16, 23 May 2019)](https://www.daktronics.com/web-documents/customer-service-manuals/ed13312.pdf), deck cabling.
[^t7000]: [Daktronics, T-7000 Series Touchpads Installation & Maintenance Manual (DD1953274)](https://www.daktronics.com/web-documents/customer-service-manuals/dd1953274.pdf) (lane interface troubleshooting).
[^swconcept]: [Swiss Timing, Swimming Concept: Quantum / OSB with footrest (0017.509.02, v4.9, January 2017)](https://web.archive.org/web/20230315150625/https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/0017.509.02.pdf).
[^concept]: [Swiss Timing, Quantum Concept Swimming User's Manual (3480.508.02, v1.4, July 2015)](https://web.archive.org/web/20230315150630/https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3480.508.02.pdf).
[^harness]: [Swiss Timing, Quantum Mobile Harness User's Manual (3480.500.02, v1.1, August 2019)](https://web.archive.org/web/20230315150623/https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3480.500.02.pdf).
[^programmer]: [Swiss Timing, Programmer AQ User's Manual (3480.501.02, v1.1, January 2019)](https://web.archive.org/web/20230315150625/https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3480.501.02.pdf).
[^odb10]: [Swiss Timing, ODB10-SW User's Manual (3494.501.02, v1.7, December 2018)](https://web.archive.org/web/20230315150617/https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3494.501.02.pdf).
[^sw]: [Swiss Timing, Quantum-Swimming User's Manual (3480.509.02, v1.4, October 2019)](https://www.swisstiming.com/pdfs/3480.509.02.pdf).
[^ssih]: [US Patent 4,156,870, Sports timing system](https://patents.google.com/patent/US4156870A/en) (SSIH Management Services; filed 1977, granted 1979).
[^rhac]: [Richmond Hill Aquatic Club, Timing system physical setup at Richvale](https://www.gomotionapp.com/canrhac/UserFiles/Image/QuickUpload/timing-system-physical-setup-at-richvale_095620.docx) (2025).
[^frules]: [World Aquatics, Facilities Rules 2021–2025](https://resources.fina.org/fina/document/2022/02/08/77c3058d-b549-4543-8524-ad51a857864e/210805-Facilities-Rules_clean.pdf), FR 2.3.2.2 and FR 2.3.4.1.
[^ncaa]: [NCAA, Swimming and Diving Rules Book](https://ncaaorg.s3.amazonaws.com/championships/sports/swimdive/rules/PRXSW_RulesBook.pdf), Rule 1, Section 4, Art. 4 (note on below-deck conduit).
