---
title: Daktronics SW-2000 series
seoTitle: Daktronics SW-2000 LED scoreboards
description: >-
  The SW-2000 series is a Daktronics family of modular LED scoreboards for swimming,
  track and multisport scoring, with 10-inch digits.
tags:
  - Equipment
  - Scoring
  - Timing
  - Swimming
infoboxTitle: Daktronics SW-2000 series
infobox:
  - label: Manufacturer
    value: '[Daktronics](vendors/daktronics.md)'
  - label: Type
    value: Modular LED scoreboard
  - label: Models
    value: 'SW-21xx timing displays; SW-22xx multisport displays'
  - label: Digits
    value: '10 in (254 mm)'
  - label: Construction
    value: Aluminum cabinets; removable front panels
  - label: Power
    value: '120 V or 230 V AC, according to model'
  - label: Introduced
    value: By March 2000
  - label: Status
    value: Restricted sale to some existing venues (2024)
  - label: Manual
    value: Aquatics/Track LED Scoreboards (DD3043167 Rev 04, 2021)
    href: 'https://www.daktronics.com/web-documents/customer-service-manuals/dd3043167.pdf'
maintenance:
  - task: Disconnect display power after use
    intervals: [after-use]
    cite: [manual, legacy]
    note: Both manuals require the display to be disconnected whenever it is idle.
---

<!--
Research notes, Daktronics SW-2000 series. Stub created 2026-12-22 while rewriting swimming/timers/omnisport-1000.md; built out 2026-12-31.

Held and read in full, with the appendix drawings rendered because most have no text:
- SW-2000 manual ED-12156 Rev 14, 15 May 2015 (https://www.daktronics.com/web-documents/customer-service-manuals/ed12156.pdf).
- Aquatics/Track display manual DD3043167 Rev 04, 3 August 2021 (https://www.daktronics.com/web-documents/customer-service-manuals/dd3043167.pdf). Also covers the SW-31xx.
- SW-2108 and SW-2210 sheets SL-04195 and SL-04202, 21 March 2024.
- Aquatics Solutions brochure DD1565872 Rev 07, June 2018, pp. 4–5 and 13.
- United ISD agenda packet, 20 July 2011 (https://meetings.boardbook.org/Documents/DownloadPDF/11798631?org=2029): a funding request, not proof of purchase.
  Reproduces sheets SL-04206 (SW-2101, 2009) and SL-04193 (auxiliary modules, 2010).

Dates on drawings: model sheets 129639, 130101 and 130102, 27 March 2000; SW-2009 added 11 April 2000; indoor suffixes changed from -9 and -10 to -13 and -14
on 25 July 2002; G3 digit pattern 2 June 2003. Address drawing 87409 for an LED aquatics scoreboard, same project number P1153, 22 October 1996. Drawing 131226
(April 2000) calls the multisport boards MS-22xx.

Conflicts:
- Load: about 100 W per module on 129639 and the 2009 SW-2101 sheet; 200 W on the module drawings and the 2010 sheet.
- SW-2210: 12 ft 1 in and 450 lb in the 2018 brochure; 12 ft 10 in on the drawing and the 2024 sheet, which gives 440 lb.
- Outdoor color: the 2015 manual text says red only, but its own parts list has an outdoor amber digit, as do the 2009 and 2010 sheets.
- Third-party control of the multisport row: drawing 130102 says Daktronics controllers only; the address tables give it addresses for CTS and Omega, and
  drawing 130979 says CTS works except for the degree-of-difficulty digits.
- Module links: 12-pin in the 2015 text, five-pin on its later drawings and in the 2021 manual.

Maintenance: neither manual gives a cleaning or inspection interval. Switching off when idle is the only scheduled task, entered as after-use. No supplies named.

Parts named in the two manuals have their own pages, linked from the parts table. Related part numbers share one page where only length, color or voltage
differs.
-->

The SW-2000 series is a family of modular LED scoreboards made by
[Daktronics](../../../vendors/daktronics.md) for swimming and track timing. Its
SW-21xx boards show numeric results; SW-22xx assemblies add scoring functions for
other aquatic sports. The displays use 10 in (254 mm) digits, with separate modules
for team scores, event and heat numbers, and record times.[^legacy][^brochure]

Daktronics drew up the model range in March 2000, and an address sheet for an LED aquatics scoreboard under the same project number is dated October
1996.[^legacy] The manual was still being revised in August 2021.[^manual]

## Role in the timing system

The board receives results from a [timing console](../../swimming/timers/index.md).
Its fixed digit positions show lane, place and time; they do not form a general
text or video screen. A single-row board can display one result at a time, while
larger assemblies provide separate rows for several lanes.[^legacy]

The modules can be ordered together as a system. An independent school funding
request from 2011 includes an outdoor single-row `SW-2101`, a separate `SW-2006`
event/heat module and an [OmniSport 2000](../../swimming/timers/omnisport-2000.md).
That record documents a proposed purchase, not a completed installation.[^procurement]

See the [scoreboards overview](index.md) for shared background on numeric and
matrix displays.

## Design and construction

The cabinets are aluminum. Digit panels detach from the front, exposing the LED
boards, wiring and enclosed driver assembly. Each driver controls the digits in
its module; power and signal pass between modules through internal cables. A
horizontal assembly also has a cable joining its left and right groups.[^manual][^legacy]

Unpowered caption holders carry removable labels above or below the digit rows.
The labels lift out of their guides for a change of sport. Multisport layouts
reuse selected digits for diving awards and totals, or for water polo clocks,
scores and penalties.[^manual]

Daktronics sheets of 2009, 2010 and 2024 offer red digits, amber digits or alternating rows of both, indoors and
outdoors.[^procurement][^eight][^ten] The 2015 manual describes outdoor boards as red only, although its parts list includes an amber outdoor
digit.[^legacy] The LEDs of each digit are encased in a protective gel.[^manual]

## Models and dimensions

The individual modules have different display functions.[^legacy]

| Module | Function |
|---|---|
| [SW-2001](daktronics-sw-2001.md) | One row of lane, place and time |
| [SW-2002](daktronics-sw-2002.md) | Two timing rows |
| [SW-2003](daktronics-sw-2003.md) | Timing/multisport row with an additional digit for judged events |
| [SW-2004](daktronics-sw-2004.md) | One row of team scores |
| [SW-2005](daktronics-sw-2005.md) | Two rows of team scores |
| [SW-2006](daktronics-sw-2006.md) | Event and heat numbers |
| [SW-2007](daktronics-sw-2007.md) | Record time |
| [SW-2008](daktronics-sw-2008.md) | Length count and record time |
| [SW-2009](daktronics-sw-2009.md) | Two additional team scores |

Complete board numbers identify the layout. For the multi-row models, the final
two digits give the lane count in a vertical arrangement; adding ten identifies
the corresponding horizontal arrangement. The latter has two groups of timing
rows beside each other.[^legacy]

| Rows | Timing, vertical | Timing, horizontal | Multisport, vertical | Multisport, horizontal |
|---|---|---|---|---|
| One | [SW-2101](daktronics-sw-2101.md) | Not applicable | Not listed in the configuration drawing | Not applicable |
| Six | [SW-2106](daktronics-sw-2106.md) | [SW-2116](daktronics-sw-2116.md) | [SW-2206](daktronics-sw-2206.md) | [SW-2216](daktronics-sw-2216.md) |
| Eight | [SW-2108](daktronics-sw-2108.md) | [SW-2118](daktronics-sw-2118.md) | [SW-2208](daktronics-sw-2208.md) | [SW-2218](daktronics-sw-2218.md) |
| Ten | [SW-2110](daktronics-sw-2110.md) | [SW-2120](daktronics-sw-2120.md) | [SW-2210](daktronics-sw-2210.md) | [SW-2220](daktronics-sw-2220.md) |

The suffix identifies installation type and nominal supply: `-11` is outdoor
120 V, `-12` outdoor 230 V, `-13` indoor 120 V and `-14` indoor 230 V. Until July 2002 the indoor suffixes were `-9` and `-10`.[^legacy] The cabinet
label also identifies the particular assembly and its electrical rating.[^legacy][^manual]

The 2024 sheets give the eight-row `SW-2108` as 9 ft 11 in high, 9 ft wide and
6 in deep (3.02 m × 2.74 m × 152 mm), weighing 340 lb (154 kg). The ten-row
multisport `SW-2210` is 12 ft 10 in × 9 ft × 6 in (3.91 m × 2.74 m × 152 mm),
weighing 440 lb (200 kg). The 2018 brochure instead lists the latter's height as
12 ft 1 in and its weight as 450 lb (204 kg); the configuration drawing agrees
with the later sheet's 12 ft 10 in height.[^eight][^ten][^brochure][^legacy]

The [SW-31xx](daktronics-sw-31xx.md) compact displays use 5 in digits and form a
separate family.[^brochure]

## Connection to the timer

Compatibility depends on the driver generation and the console output.[^manual][^legacy]

The older driver uses an address plug and a separate protocol plug. The 2015
manual assigns protocol 1 to several Daktronics and Omega timers and to
[FinishLynx](../../../vendors/lynx-system-developers.md) photo-finish systems, and protocol 2 to
[Colorado Time Systems](../../../vendors/colorado-time-systems.md). The
[OmniSport 1000](../../swimming/timers/omnisport-1000.md) and
[OmniSport 6000](../../swimming/timers/omnisport-6000.md) have different settings
for a single-row board and a multi-row board. An OmniSport 2000 needs address plugs but no protocol plug. The same manual gives
settings for the Omega [PowerTime](../../swimming/timers/powertime.md), a slower 2400 baud table for CTS consoles with software version 2.0 or
older, and a connection for the Daktronics [All Sport 4000](../scoreboard-control/all-sport-4000.md) controller, which can run the auxiliary modules but not the lane boards.[^legacy]

The 2021 manual describes a newer driver with two rotary address switches.
Its tables cover OmniSport 2000, CTS, [ARES 21](../../swimming/timers/ares-21.md),
[Quantum](../../swimming/timers/quantum.md), [OSM6](../../swimming/timers/osm6.md),
[Scan'O'Vision](../photo-finish/scan-o-vision.md) and FinishLynx.
An OmniSport 2000 single-row display uses address 40; the first row of a multi-row
assembly uses 41. The older plug instructions and the rotary-switch instructions
apply to different hardware.[^manual]

The CTS wiring drawing shows two arrangements: retaining the existing CTS signal
box and cable, or using a Daktronics junction box and the dedicated
[`0A-1240-0038` adapter cable](../accessories/daktronics-0a-1240-0038.md).
It identifies [System 5](../../swimming/timers/system-5.md) and
[System 6](../../swimming/timers/system-6.md) connections. It also states that CTS
cannot operate the multisport row's degree-of-difficulty digits in diving mode;
the water polo horn requires the appropriate address.[^legacy][^manual]

For `SW-2108`, the 2024 sheet also names
[Gen7 Legacy](../../swimming/timers/gen7-legacy.md) and explicitly excludes
[Gen7 Serial](../../swimming/timers/gen7-serial.md). Third-party control must be
specified with the order. That sheet permits a new board for an existing
OmniSport owner or with third-party control. The `SW-2210` sheet instead limits
new purchases to venues already equipped with an OmniSport console. Both sheets mark the OmniSport 2000 itself as
discontinued.[^eight][^ten]

Wired installations use shielded signal cable and a junction box. The newer
manual also describes an optional [Gen VI radio](../scoreboard-control/gen-vi-radio.md)
receiver inside the board, paired with a radio-equipped OmniSport 2000. The
radio connects to the newer driver's six-pin `J21`; older hardware uses an
adapter harness. The manual advises keeping the console 20–500 ft (6–152 m) from an indoor board and 20–1500 ft (6–457 m) from an outdoor
one.[^manual]

When a board is switched on without a running console, its digits step through a self-test pattern. With a console running, the
board shows the console's data within a few seconds.[^manual]

## Installation and mounting

The manual distinguishes vertical wall mounting, indoor horizontal wall mounting,
indoor corner brackets and outdoor steel-beam mounting. Simple corner brackets
support a single vertical group; a horizontal board across a corner needs a
separately engineered supporting frame. Outdoor footings and support beams also
require an engineer's design.[^manual]

Indoor boards have a power/signal plate and a power cord. Outdoor boards use an
enclosed load center. The manufacturer assigns electrical installation to
qualified personnel and requires grounding under the applicable codes. Where a project has its own drawings,
they override the manual.[^manual]

## Care and maintenance

Daktronics requires power to be disconnected while the display is idle and before
service. The older manual relates prolonged operation to reduced component life;
the newer manual also calls for outdoor systems' control consoles to be
disconnected from both power and the signal junction box while unused, because lightning surges can damage
them.[^legacy][^manual]

Internal electronics are for qualified service personnel. After access, the front
panels must be secured so their openings do not admit moisture or debris. The
manual's troubleshooting distinguishes a loss of power or data from an individual
digit fault, an incorrect address and a failed connection between modules.[^manual]

Replacement parts vary with the installed hardware. The 2015 text describes
12-pin connections between modules, while its revised drawings and the 2021
manual show five-pin connections. The older and newer manuals also list different
drivers. The board's assembly information and the part's own label therefore
matter when identifying a replacement.[^legacy][^manual]

## Specifications

Ratings belong to the particular module or complete assembly.[^manual]

| Item | Documented value |
|---|---|
| Main digit height | 10 in (254 mm) |
| Cabinet material | Aluminum |
| Typical timing-module width | 9 ft (2743 mm) |
| Nominal cabinet depth | 6 in (152 mm) |
| One-row digit cabinet height | 14 in (356 mm), excluding captions |
| Two-row digit cabinet height | 28 in (711 mm), excluding captions |
| Legacy mounting weights | One-row module 45 lb; two-row module 80 lb |
| SW-2108, 2024 sheet | 480 W, 4 A at 120 V AC |
| SW-2210, 2024 sheet | 610 W, 5.1 A at 120 V AC |
| Operating range, 2024 sheets | −22–122 °F (−30–50 °C) |

Dimensions and legacy mounting weights come from the manual drawings; the
electrical loads and temperature limits above apply to the two 2024 model sheets.
The general module drawing says approximately 100 W per module, while individual
electrical drawings list 200 W for several modules. A 2009 sheet gives the `SW-2101` a narrower operating range of 32–122 °F (0–50 °C).[^procurement] The manual directs installers
to the actual display label for its maximum load.[^manual][^legacy][^eight][^ten]

## Part numbers and accessories

The manuals identify these components; the list spans more than one hardware
generation.[^legacy][^manual]

| Part | Documented role |
|---|---|
| [`0P-1150-0127`](../accessories/daktronics-0p-1150-0127.md) | Legacy coated LED driver |
| [`0A-1782-0100`](../accessories/daktronics-0a-1782-0100.md) | LED driver listed in the 2021 manual |
| [`0A-1153-0187`](../accessories/daktronics-0a-1153-0187.md) | Legacy address/protocol plug kit |
| [`0A-1009-0038`](../accessories/daktronics-0a-1009-0038.md) | Phone-jack signal junction box |
| [`W-1077`](../accessories/daktronics-w-1077.md) | One-pair, 22 AWG shielded signal cable |
| [`0A-1240-0038`](../accessories/daktronics-0a-1240-0038.md) | CTS-to-Daktronics signal adapter |
| [`W-2913`](../accessories/daktronics-w-2913.md) | Radio adapter harness for a legacy driver |
| [`0A-1153-0177`](../accessories/daktronics-0a-1153-0177.md) | Load center for outdoor boards |
| [`0A-1153-0105`, `0A-1153-0106`](../accessories/daktronics-0a-1153-0105.md) | Power/signal plates, 120 V and 230 V |
| [`0P-1110-0011`](../accessories/daktronics-0p-1110-0011.md) | Signal surge card |
| [`A-1489`](../accessories/daktronics-a-1489.md) | Power surge protector |
| [`S-1035`](../accessories/daktronics-s-1035.md) | 15 A circuit breaker |
| [`T-1066`](../accessories/daktronics-t-1066.md) | 16 V transformer |
| [`0A-1152-0332`](../accessories/daktronics-0a-1152-0332.md) | 120 V horn |
| [`0A-1153-0032`](../accessories/daktronics-0a-1153-0032.md) | Address plug set by cutting wires |
| [10 in digits](../accessories/daktronics-10-in-digits.md) | Red and amber replacement digits |
| [5 in digits](../accessories/daktronics-5-in-digits.md) | Replacement digits for the SW-31xx |
| [`W-1340`, `W-1236`, `W-1238`, `W-1237`, `W-1381`](../accessories/daktronics-signal-cords.md) | Signal cords, 10–100 ft (3–30.5 m) |
| [`W-1234`](../accessories/daktronics-w-1234.md) | Two-pair, 22 AWG shielded signal cable |
| [`0L-40683`](../accessories/daktronics-0l-40683.md) | Phone-plug cable |
| [`W-1267`](../accessories/daktronics-w-1267.md) | Nine-pin serial cable |
| [`0A-1065-0173`](../accessories/daktronics-0a-1065-0173.md) | Signal converter for a computer |
| [`0A-1010-0026`](../accessories/daktronics-0a-1010-0026.md) | 16-pin junction box for the All Sport 4000 |
| [`0A-1065-0026`](../accessories/daktronics-0a-1065-0026.md) | Cord from the All Sport 4000 to that box |

Caption holders, additional score modules, indoor corner mounting hardware and
advertising panels are separate options. Their number and position depend on
the assembly.[^manual][^eight][^ten]

## See also

- [SW-88](daktronics-sw-88.md): an earlier Daktronics swimming display
- [Scoreboards](index.md): the shared display overview
- [OmniSport 2000](../../swimming/timers/omnisport-2000.md): a timing console used with the series
- [Daktronics](../../../vendors/daktronics.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^legacy]: [Daktronics, SW-2000 manual (ED-12156 Rev 14, 2015)](https://www.daktronics.com/web-documents/customer-service-manuals/ed12156.pdf).
[^manual]: [Daktronics, Aquatics/Track display manual (DD3043167 Rev 04, 2021)](https://www.daktronics.com/web-documents/customer-service-manuals/dd3043167.pdf).
[^brochure]: Daktronics, Aquatics Solutions (DD1565872 Rev 07, June 2018), pp. 4–5, 13.
[^eight]: [Daktronics, SW-2108 specifications (SL-04195, March 2024)](https://www.daktronics.com/web-documents/hspr-documents/sl04195.pdf).
[^ten]: [Daktronics, SW-2210 specifications (SL-04202, March 2024)](https://www.daktronics.com/web-documents/hspr-documents/sl04202.pdf).
[^procurement]: [United ISD, Scoreboard funding request (July 2011)](https://meetings.boardbook.org/Documents/DownloadPDF/11798631?org=2029).
