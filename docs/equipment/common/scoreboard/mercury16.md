---
title: Colorado Time Systems Mercury16
description: >-
  The Mercury16 is a discontinued Colorado Time Systems LED matrix display of the late 1990s
  and early 2000s, sold in indoor red or green and outdoor Sun Series red forms and driven by
  DisplayLink software.
tags:
  - Equipment
  - Scoring
  - Timing
infoboxTitle: Mercury16
infobox:
  - label: Manufacturer
    value: Colorado Time Systems
  - label: Type
    value: Single-color LED matrix display
  - label: Models
    value: Mercury16 (indoor, red or green); Outdoor Sun Series Mercury16 (red)
  - label: Pixel
    value: Four diodes (indoor) or five red diodes (Sun Series); 16 shades, per Colorado Time Systems
  - label: Module
    value: 32 × 8 pixels, about 4 × 1 ft
  - label: Power
    value: 115 VAC ±10% at 2.5 A per module, or 230 VAC ±10% at 1.3 A, 50–60 Hz
  - label: Software
    value: '[DisplayLink](software/display/displaylink.md)'
  - label: Introduced
    value: Announced April 1996
  - label: Status
    value: Out of production; last marketed 2004
  - label: Manual
    value: Myriad/Mercury16 Display Manual (F853 Rev. 0100)
maintenance:
  - task: Play one of the animations kept in the DisplayLink Plus library to check the video picture
    intervals: [before-use, start-of-season, end-of-season]
    cite: [checklist]
  - task: Load a swimming template and run a simulated event on the timer to check the data path
    intervals: [before-use, start-of-season, end-of-season]
    cite: [checklist]
  - task: Install any newer release of the DisplayLink software
    intervals: [monthly, start-of-season, end-of-season]
    cite: [checklist]
  - task: Check the data-cable connectors and wiring for corrosion, broken wires or fraying
    intervals: [start-of-season, end-of-season]
    cite: [checklist]
  - task: Inspect the fibre data connectors for damage and replace any that are damaged
    intervals: [start-of-season, end-of-season]
    cite: [checklist]
  - task: Carry out the cleaning and checks the display manual sets out, such as air filters, voltages and communication
    intervals: [start-of-season, end-of-season]
    cite: [checklist]
  - task: Have IT staff clean the inside of the PC
    when: Where DisplayLink runs on a desktop PC
    intervals: [end-of-season]
    cite: [checklist]
---

<!--
Research notes, Mercury16. Stub created on the Myriad pass; built out to a full article
2026-10-19.

What this page relies on, and how far each source goes.

F853, Myriad/Mercury16 Display Manual Rev. 0100 (January 2000), held under
sources/vendors/colorado-time-systems/scoreboards-displays/. A single manual for the Myriad,
the Mercury16 and the Mercury16 Sun Series.
- What it shares with the Myriad: power, circuit loading, Ethernet and RS-232 inputs, Unistrut
  mounting, the 15 lb module and troubleshooting. These are written up on myriad.md and
  summarized here, not repeated.
- The only model split: the environmental table rates Myriad and Mercury16 at 0-50 C and the
  Sun Series at -10 to 70 C, all at 90% humidity and 0-3000 m.
- Its introduction calls DisplayLink the program for Myriad, Mercury16, Outdoor Mercury16 and
  later CTS displays.
- Section 1.11.3: bent vinyl-clad aluminium trim, L or C section, can bring the display to the
  width of an existing 4009 scoreboard when the two are installed together.
- Section 1.1 rates the display for indoor or outdoor use; poolside and outdoor installs need
  a ground-fault-protected circuit.

F837, DisplayLink 3.6 Users Guide for Myriad and Mercury Matrix Display Systems, Rev. 0404, under
sources/vendors/colorado-time-systems/software/. The two held copies (-2) are byte-identical. Its
introduction names the same three displays.

CTS product pages, fetched from the Internet Archive with curl on 2026-10-19 (WebFetch is
blocked there).
- aquaticproducts/mercury16/, capture 19 February 2003, titled for the Mercury 16 and the
  Outdoor SunSeries Mercury 16:
  - Display and pixels: 16 shades. Indoor boards in red or green, each pixel four same-colour
    LEDs. The outdoor board is red, built to be read in direct sun, with five red LEDs per
    pixel.
  - Construction: LED clusters on a conformal-coated board, 8 x 8 pixel modules a foot square,
    four to a 32 x 8 block of about 4 x 1 ft, sizes quoted in pixels. The example board is
    64 x 40.
  - Software: DisplayLink included; add-ons ScheduleLink, GameLink Console, Template Editor
    and animation libraries.
  - Pitches advertising revenue as a way for the board to pay for itself.
  - Links to an architectural guidelines manual.
- stadiumproducts/outdoor_mercury16/, capture 29 February 2004: the same text recast for the
  outdoor board. It calls the board "16 shades of red", visible in direct sunlight.
- aquaticproducts/mercury16/customers.asp, capture 2 March 2004, aquatic customers:
  - University of Southern California, Los Angeles: 128 x 88, Outdoor SunSeries;
  - Salt Lake City Parks and Recreation, Salt Lake City UT: 96 x 80, red;
  - Ben Davis High School, Indianapolis IN: 128 x 88, red;
  - East Grand Rapids High School, East Grand Rapids MI: 160 x 88, red;
  - Ann Arbor Pioneer High School, Ann Arbor MI: 96 x 80, red.
  No dates. No green board appears on the list.
- stadiumproducts/outdoor_mercury16/customers.asp, capture 12 November 2004:
  - All City Stadium, Denver CO: 128 x 64, a city stadium shared by ten high schools;
  - Firefighter Combat Challenge, Baltimore MD: 64 x 64, a board that travels with the
    event;
  - Loyola Blakefield High School, Towson MD: 96 x 48, football and lacrosse stadium.
- Page footers: Colorado Display Systems, "a division of Colorado Time Systems", at
  coloradodisplay.com; copyright 2002 Colorado Time Systems, LLC. The wiki has no page for
  Colorado Display Systems yet (it is mentioned in the scoreboards overview's notes).

Naming. The indoor and outdoor boards were sold on separate pages, and the outdoor one is called
both Outdoor Mercury16 (F853, F837) and Outdoor Sun Series Mercury 16 (CTS web). With the same
five-red-diode pixel and the -10 to 70 C rating, these are taken as one product. That is
inferred, not stated.

Advertising (sources/periodicals/), all CTS copy:
- Swimming World, April 1996 (199604 line 1314), repeated July 1996 and September 1996: CTS
  "introduces" a new series of indoor LED full-matrix displays, each supplied with
  DisplayLink. DisplayLink is called a Windows program for graphics and animation that works
  with CTS timing gear and Hy-Tek meet software; September adds LSA meet software.
- Swimming World, March 1997 to September 1998: "Myriad and Mercury Displays" as a pair.
- Swimming Technique, January 1999: an image captioned Mercury 16 LED Display. Swimming World,
  March 1999, and Swimming Technique, July 1999: "multi-color Mercury 16 and Myriad", which
  sits awkwardly with the single-colour pixel CTS described on its own site; the article
  attributes it as advertising wording.
The Myriad page records that the advertising runs to April 2001 and that the web pages lasted
to 2004-2005. The Mercury captures here run to November 2004.

LSA: the September 1996 advert names LSA meet management software. That is Lab Software
Associates of Wilton, Connecticut, and its LSA SwimMeet/SwimTeam programs; both have stub pages.

Dead ends: no part numbers for any Mercury16 board or module; no price; no independent press
coverage of a Mercury16 installation found. The CTS troubleshooting page for Mercury and
Myriad is live (cited on myriad.md).
Still open: when the last board was sold; whether a green board was ever installed at a pool.
Maintenance checklist (3 December 2026): the CTS checklist (September 2024) LED Matrix rows were applied, being the checklist section written for matrix boards; F853 was searched and has fault-finding but no intervals.
-->

The Mercury16 is a discontinued LED matrix display made by
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) (CTS). Besides scores and
times it can show text, graphics and animation. CTS announced it in 1996 as a new series of
indoor full-matrix boards, each sold with the company's
[DisplayLink](../../../software/display/displaylink.md) software.[^sw9604] Every pixel is a cluster of
diodes in a single color, and CTS gave the board 16 shades, which is where the name comes
from.[^webmerc] A red-only outdoor version, the Outdoor Sun Series Mercury16, was sold for
stadiums and outdoor pools.[^webmerc][^weboutdoor] The two-color [Myriad](myriad.md), introduced
the following year, shares its manual, modules and software.[^f853][^sw9701]

## Role in the facility

This section places the Mercury16 in a CTS installation; the architecture common to every CTS
matrix display is covered in the [scoreboards overview](index.md). The Mercury16 is an output
device. A dedicated computer running DisplayLink takes results from a CTS timing console or a
meet-management program and lays them out on the board, alongside graphics, messages and
animations.[^f837][^sw9604] CTS marketed the board on that flexibility. Its product page showed the
same 64 × 40 board laid out for three different sports, and suggested that selling advertising
space on it could cover its cost.[^webmerc]

## Models

This section covers the two forms CTS sold. The manuals and the web pages name them
differently.[^f853][^f837][^webmerc]

| | Mercury16 | Outdoor Sun Series Mercury16 |
|---|---|---|
| Use | Indoor | Outdoor, readable in direct sun[^weboutdoor] |
| LED color | Red or green[^webmerc] | Red[^webmerc] |
| Diodes per pixel | Four[^webmerc] | Five[^webmerc] |
| Shades | 16[^webmerc] | 16[^webmerc] |
| Operating temperature | 0–50 °C[^f853] | −10 to 70 °C[^f853] |

CTS called the outdoor board Outdoor Mercury16 in its manuals and Outdoor Sun Series Mercury 16 on
its website. The specification table in the manual heads it Mercury16 Sun Series.[^f853][^f837][^webmerc]
No source says outright that these are one product. They share the five-red-diode pixel and the
wider temperature rating, and are treated as one here. The aquatic product page sold both
boards. A separate page for the outdoor board sat in the stadium section of the CTS
site.[^webmerc][^weboutdoor]

## Design and hardware

This section covers how the board is built. A pixel is a cluster of LEDs. Clusters sit on a
circuit board 8 pixels square and about a foot on a side, conformal-coated against pool air or
weather.[^webmerc][^weboutdoor] Four of these boards make a module of 32 × 8 pixels, about
4 ft wide and 1 ft high. Modules are joined to any rectangle a facility needs, so a board's size
is given in pixels across by pixels high rather than as a model number.[^webmerc] The 8 × 8
boards are made to be replaced individually.[^webmerc]

Each module, with its share of the Unistrut mounting frame, weighs about 15 lb. A module draws
2.5 A at 115 V or 1.3 A at 230 V. The manual budgets 2 A per box and no more than four boxes across
on one circuit, so a wider board needs more circuits.[^f853] Data arrives over an Ethernet link from the DisplayLink
computer, and an RS-232 port takes a scoreboard feed.[^f853] The manual calls for a
ground-fault-protected circuit for any outdoor or poolside installation.[^f853]

These figures are common to the Mercury16 and the Myriad, and the [Myriad](myriad.md) article
covers the mounting frame, circuit planning and service procedures in more detail.

## Installations

This section lists the boards CTS named. Its archived customer pages, from 2004, list these
Mercury16 installations, with no dates:[^webcust][^webocust]

| Customer | Location | Size | Board |
|---|---|---|---|
| University of Southern California | Los Angeles, California | 128 × 88 | Outdoor Sun Series |
| East Grand Rapids High School | East Grand Rapids, Michigan | 160 × 88 | Red |
| Ben Davis High School | Indianapolis, Indiana | 128 × 88 | Red |
| Salt Lake City Parks and Recreation | Salt Lake City, Utah | 96 × 80 | Red |
| Ann Arbor Pioneer High School | Ann Arbor, Michigan | 96 × 80 | Red |
| All City Stadium | Denver, Colorado | 128 × 64 | Outdoor Sun Series |
| Loyola Blakefield High School | Towson, Maryland | 96 × 48 | Outdoor Sun Series |
| Firefighter Combat Challenge | Baltimore, Maryland | 64 × 64 | Outdoor Sun Series |

The first five appear on the aquatic customer page and the last three on the stadium page. CTS
described the Denver board as serving a city stadium shared by ten high schools, and the
Firefighter Combat Challenge board as travelling with that event around the United
States.[^webocust] No green board appears on either list.

The manual also allows for a Mercury16 hung beside an existing CTS [4009](4009.md) scoreboard.
Vinyl-clad trim then widens the matrix display to match the 4009.[^f853]

## Software

DisplayLink came with every Mercury16.[^sw9604][^webmerc] The 1996 advertisements called it a
Windows program written by CTS for graphics and animation. They said it worked with CTS timing
equipment and with meet-management software from [Hy-Tek](../../../vendors/hy-tek.md) and,
from September 1996, from [LSA](../../../software/meet-management/lsa-swimmeet.md).[^sw9604][^sw9609] CTS sold
four additions for the board:[^webmerc]

- [ScheduleLink](../../../software/display/schedulelink.md), for running advertisements and messages
  to a timetable
- the [GameLink console](../scoreboard-control/gamelink-console.md), so more than one person
  can keep score
- a [template editor](../../../software/display/standalone-template-editor.md), for arranging where
  names, times and graphics appear
- libraries of ready-made animations

The [DisplayLink](../../../software/display/displaylink.md) article covers the program itself.

## History and marketing

This section traces the line through CTS's own advertising, which is the only dated source. In
April 1996 CTS advertised a new series of indoor full-matrix LED displays under the name
Mercury.[^sw9604] The two-color Myriad followed in January 1997. From March 1997 the
advertisements offered the two boards together.[^sw9701][^sw9703] The name Mercury 16 appears
in CTS advertising from early 1999.[^st9901] That year's copy described the Mercury 16 and
Myriad together as multi-color displays.[^sw9903] The phrase is CTS's advertising, and it does
not match the single-color pixel the company described on its own website.[^webmerc]

The product pages were still online in late 2004.[^webocust] CTS's 2004 DisplayLink 3.6 guide
names the Mercury16 and the Outdoor Mercury16, while the later guides of the same revision speak
only of matrix display systems.[^f837] By the 2008 catalogue CTS's matrix line was a different
product, and the [Myriad](myriad.md) article sets out the evidence for when both boards left the
catalogue.

## Compared with the Myriad

The Mercury16 and the Myriad share a manual, module size, mounting method, power figures and
control software.[^f853] They differ in the pixel. The Mercury16 uses four diodes of one color
for 16 shades, or five red diodes outdoors. The Myriad mixes four red and five green diodes for
what CTS called 256 shades.[^webmerc][^webmyriad] The Mercury16 came first, by about nine months,
and was the only one of the two sold in an outdoor version.[^sw9604][^sw9701][^webmerc]

## Care and maintenance

CTS's 2024 maintenance checklist has a section for LED matrix displays. Before use the video is
checked with a stored DisplayLink Plus animation and the data path with a swimming template and a
simulated event. The DisplayLink software is updated monthly; at the start and end of a season the
data and fibre connectors are inspected and the display is cleaned and checked as its manual
describes; and a DisplayLink desktop PC is cleaned inside at the end of the season.[^checklist]
The F853 display manual is a troubleshooting guide and sets no schedule.[^f853]

## Specifications

Figures marked as CTS's are from the company's product pages and advertising rather than from a
technical document.

| | |
|---|---|
| Type | Single-color LED matrix display |
| Pixel | Four diodes, red or green (indoor); five red diodes (Sun Series)[^webmerc] |
| Palette | 16 shades, per CTS[^webmerc] |
| Sub-assembly | 8 × 8 pixels, about 1 ft square[^webmerc] |
| Module | 32 × 8 pixels, about 4 × 1 ft[^webmerc] |
| Module weight | About 15 lb including framework[^f853] |
| Configurations | Built to order; 64 × 64 to 160 × 88 among installations CTS listed[^webcust][^webocust] |
| Environmental | 0–50 °C (indoor), −10 to 70 °C (Sun Series); 90% humidity; 0 to 3000 m[^f853] |
| Power | 115 VAC ±10% at 2.5 A per module, or 230 VAC ±10% at 1.3 A, 50–60 Hz[^f853] |
| Circuit loading | 2 A per box, four boxes maximum across one circuit[^f853] |
| Data in | Ethernet link at 5 V; RS-232 scoreboard port at ±12 V[^f853] |
| Software | DisplayLink, supplied with the display[^sw9604][^webmerc] |

## Part numbers and accessories

No part number for a Mercury16 board or module has been found. CTS quoted boards by size in
pixels.[^webmerc] The manual names the Unistrut framework, the 8 × 8 boards and their faceplates,
vinyl-clad trim, and the optional [HWPM 110 and HWPM 220](hwpm.md).[^f853]

## See also

- [Myriad](myriad.md): the two-color board sold beside it, and its manual partner
- [4009](4009.md): the CTS scoreboard it could be installed beside
- [DisplayLink](../../../software/display/displaylink.md): the program that drove it
- [ScheduleLink](../../../software/display/schedulelink.md): the scheduling add-on
- [Scoreboards](index.md): the display overview, with the shared matrix architecture
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^f853]: Colorado Time Systems, Myriad/Mercury16 Display Manual (F853 Rev. 0100); CTS no longer hosts it.
[^f837]: Colorado Time Systems, DisplayLink 3.6 Users Guide, for Myriad and Mercury Matrix Display Systems (F837 Rev. 0404, ©2004).
[^webmerc]: [Colorado Time Systems, Full Matrix Boards: Mercury 16 and Outdoor SunSeries Mercury 16](https://web.archive.org/web/20030219123738/http://www.coloradotime.com/aquaticproducts/mercury16/) (archived February 2003).
[^weboutdoor]: [Colorado Time Systems, Outdoor Sun Series Mercury 16 Scoreboards](https://web.archive.org/web/20040229233948/http://www.coloradotime.com/stadiumproducts/outdoor_mercury16/) (archived February 2004).
[^webcust]: [Colorado Time Systems, Mercury 16 Scoreboard Aquatic Center Customers](https://web.archive.org/web/20040302075049/http://www.coloradotime.com/aquaticproducts/mercury16/customers.asp) (archived March 2004).
[^webocust]: [Colorado Time Systems, Outdoor Sun Series Mercury 16 Customers](https://web.archive.org/web/20041112001544/http://www.coloradotime.com/stadiumproducts/outdoor_mercury16/customers.asp) (archived November 2004).
[^webmyriad]: [Colorado Time Systems, Myriad Full Matrix Boards](https://web.archive.org/web/20021219011601/http://www.coloradotime.com/aquaticproducts/myriad/) (archived December 2002).
[^sw9604]: Colorado Time Systems advertisement, *Swimming World*, April 1996 (Mercury displays introduced, DisplayLink included).
[^sw9609]: Colorado Time Systems advertisement, *Swimming World*, September 1996 (adds LSA meet management software).
[^sw9701]: Colorado Time Systems press release, *Swimming World*, January 1997 (Myriad announcement).
[^sw9703]: Colorado Time Systems advertisement, *Swimming World*, March 1997 (Myriad and Mercury displays offered together).
[^st9901]: Colorado Time Systems advertisement, *Swimming Technique*, January–March 1999 (Mercury 16 LED display).
[^sw9903]: Colorado Time Systems advertisement, *Swimming World*, March 1999 (multi-color Mercury 16 and Myriad).
[^checklist]: [Colorado Time Systems, Maintenance Checklist](https://www.coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Maintenance-Checklist.pdf) (September 2024).
