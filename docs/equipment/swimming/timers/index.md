---
title: Timers
seoTitle: Swim timing consoles
description: "Swim timing consoles: how the timer links touchpads, start system and scoreboard, its history, and the CTS, Daktronics, Swiss Timing and ALGE consoles."
tags:
  - Equipment
  - Timing
  - Swimming
---

A swim timing console, or timer, is the head end of a
timing system: the unit that collects the finish
signals from each lane's [touchpad](../touchpad/index.md) and backup
pushbuttons, runs the race clock,
receives the start pulse from the [start system](../starter/index.md), and
drives the scoreboard.

## History and development

The current platform from
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) (CTS), Gen7,
replaced the earlier [System 5](system-5.md) and [System 6](system-6.md) consoles;
CTS first announced Gen7 in April 2017, beginning with the Serial in-deck system, and
launched it more broadly later that year.[^launch2][^launch] Where those consoles were self-contained
units operated from a built-in keypad, the Gen7 timers move the operator interface
to a Windows laptop or tablet connected over Ethernet and keep all timing data on
the console itself, so a race finishes even if the interface drops.[^f1058]

CTS's earlier timers were the [Systems 60A to 8000A](cts-60a.md) of 1972, the
[Printing Timer](cts-printing-timer.md) of 1974, the [Swimming II](cts-swimming-ii.md) of 1978 and the
[Swimming III](cts-swimming-iii.md) of 1981. The [Swim IV](swim-iv.md), introduced in 1989, came before
the System 5 and is still named in later CTS display-software manuals.[^dl37] The
[System 4000](system-4000.md), named in other CTS manuals, belongs to the same generation and is
[probably the same console](swim-iv.md#relationship-to-the-system-4000).

Daktronics' last console, the [OmniSport 2000](omnisport-2000.md), succeeded the
company's [OmniSport 1000](omnisport-1000.md) of the 1980s and
[OmniSport 6000](omnisport-6000.md) of the 1990s; the lineage is covered in the OmniSport 2000 article's
[history section](omnisport-2000.md#history-and-predecessors).

Some systems move the console onto a laptop altogether. The
[SST timing software](../../../software/timing/sst-timing-software.md) from
[Superior Swim Timing](../../../vendors/superior-swim-timing.md) runs the operator screen and
scoreboards on a computer, while a USB [SST timer](sst-timer.md) box measures the times.

## How a swim timing console works

In a fully automatic officiating setup the console is the
component that actually measures each lane's time; the operator's computer and any
meet-management software sit alongside it but do not do the timing.

## Governing-body requirements

Under World Aquatics rules, competition times are recorded to a hundredth of a
second, and championship swimming is timed by automatic officiating equipment,
touchpads at both ends of each lane, backed up by pushbuttons, reporting to a
console of this kind.[^warules]

## Products

This section catalogs the swim timing consoles made by Colorado Time Systems,
Daktronics, Swiss Timing and ALGE-Timing, followed by those of other makers.

Gen7 ships in two consoles that share the same enclosure, software, and price-list
accessories but differ in how they cable to the deck:

| Product | Part number | Deck cabling | Lanes | Status |
|---|---|---|---|---|
| [Gen7 Serial Timer](gen7-serial.md) | `GEN7-TMR` | Connect-hub bus: keyed, colour-coded, wet-pluggable titanium connectors | Up to 20 | Current |
| [Gen7 Legacy Timer](gen7-legacy.md) | `GEN7-TMR-L` | A facility's existing CTS multi-pin lane harnesses and display boards | Up to 12 | Current |

The two are aimed at different installations. The Serial timer is built around CTS's
newer connect-hub cabling and suits new construction; the Legacy timer is a direct
replacement for an existing CTS console that drives a facility's current multi-pin
lane hardware and scoreboards without rewiring the deck.[^blog]

CTS timers from before the System 5 are known mainly from magazine advertisements:

| Product | Part number | Deck cabling | Lanes | Status |
|---|---|---|---|---|
| [Swimming IV](swim-iv.md) | Not published | Not documented here | Not documented here | Advertised 1989–1993 |
| [Swimming III](cts-swimming-iii.md) | Not published | Touchpads | 6, 8 or 10 | Advertised 1981–1985 |
| [Swimming II](cts-swimming-ii.md) | `302SW` | Touchpads or push buttons | 6, 8 or 10 | Advertised 1978–1979 |
| [Printing Timer](cts-printing-timer.md) | Not published | Touchpads or push buttons | 6, 8 or 10 | Advertised 1974–1979 |
| [Systems 60A to 8000A](cts-60a.md) | `60A`, `80A`, `600A`, `800A`, `6000A`, `8000A` | Touchpads | 6 or 8 | Advertised 1972–1974 |

Separate from its consoles, CTS also makes the
[Dolphin Wireless Stopwatch Timing System](../semi-automatic/dolphin.md), in which each
lane timer holds a wireless stopwatch reporting to a base unit on the meet computer. Its
[Dolphin Starter Unit](../starter/dolphin-starter-unit.md) can start every watch
together, either by hand or from an electronic start system.

The last Daktronics aquatics console, which the company is retiring, is the multi-sport
[OmniSport 2000](omnisport-2000.md), which times swimming and also runs diving,
water polo, track, and pace clock programs from swappable sport inserts. Consoles
shipped from June 2013 carry an Ethernet jack and are marketed as the OmniSport
2000e.

| Product | Part number | Deck cabling | Lanes | Status |
|---|---|---|---|---|
| [OmniSport 2000](omnisport-2000.md) | `0A-1240-0096` (2000e kit) | On-deck lane modules or in-deck deck plates | Up to 10 | Supported; Pro software interfaces discontinued |

Swiss Timing sells its console under the Omega name as
[Quantum Aquatics](quantum.md), either as a single timer or as a primary and secondary pair
with a switch between them. Its predecessor was [ARES 21](ares-21.md).

| Product | Part number | Deck cabling | Lanes | Status |
|---|---|---|---|---|
| [Quantum Aquatics](quantum.md) | `3480.911` (Primary); `3480.912` (Primary & Secondary) | [Mobile harness](../deck-cabling/quantum-mobile-harness.md) or in-deck plates to an [ODB10-SW](../deck-cabling/odb10-sw.md) | Up to 10 per pool end | Current |
| [ARES 21](ares-21.md) | `3330.900` | Harness to the IF-ARES interface | Up to 10 | Dated 1995 by Swiss Timing; replaced by Quantum |
| [OSM6](osm6.md) | None published | Omega lane harness of numbered connection modules | Up to 10 | In use by 1983; used at the 1984 Games; discontinued |
| [OSM-5](osm-5.md) | `OSM-5 (6)-A`, `(8)-A`, `(10)-A` systems | Single-cord deck harness | Up to 10 | Advertised 1975–1982; discontinued |
| [OSM-4](osm-4.md) | None published | Not documented here | 6–10 | Shown 1973; discontinued |
| [OSM-3](osm-3.md) | None published | Not documented here | 8–10 (display) | Advertised 1974; discontinued |
| [Swim-O-Matic](swim-o-matic.md) | None published | Touchpads | Not documented here | Used at the 1960 Games with buttons; advertised with touchpads in 1973; the name later printed by the OSM6 |

[ALGE-Timing](../../../vendors/alge-timing.md) sells its console as the
[TM-SWIM](alge-tm-swim.md), which runs the race itself while the SwimTime program on a PC
displays it. Older ALGE swim timers are known from fewer documents, and no source found states
how they succeeded one another.

| Product | Part number | Deck cabling | Lanes | Status |
|---|---|---|---|---|
| [TM-SWIM](alge-tm-swim.md) | `TM-SWIM` | RS485 bus of [SWT3 terminals](../deck-cabling/alge-swt3.md), one per end | Up to 16 per side | Current |
| [SWC](alge-swc.md) | `SWC` | Controller of the SWIM 2000: lane terminals on start-side and turn-side buses | Up to 12 | Tested 1999; replaced by the TM-SWIM by 2007 |
| [SWIM 2000](alge-swim-2000.md) | None published | RS485 buses of [SWT terminals](../deck-cabling/alge-swt.md) to the [SWC](alge-swc.md) | Up to 12 | Listed 2000; documented 2002; replaced by the TM-SWIM by 2007 |
| [Timer S4](alge-timer-s4.md) | `S4` | [S4-SWIM lane box](../deck-cabling/alge-s4-swim.md) and [FIN1 adapters](../deck-cabling/alge-fin1.md) | 8 | Documented 1994–2006; FIS-homologated |

The other ALGE timers covered here are hand-held or multi-sport timers and timing computers:

| Product | Part number | Deck cabling | Lanes | Status |
|---|---|---|---|---|
| [Timy](alge-timy.md) | `TIMY3 WP-F`, `TIMY3 W-F`; earlier Timy2 and Timy | [MC8 push-button cable](../deck-cabling/alge-mc8.md) or WTN radio | Up to 8 | Timy3 sold for swimming in 2026 |
| [Timer S3](alge-timer-s3.md) | Not published | Touchpads or hand switches on an optional eight-lane module | Up to 8 with the module | First program version 1986; replaced by the Timer S4 |
| [Self Timer SF2](alge-sf2.md) | `SF2` | Not documented here | Not documented here | Current in 2001 |
| [Timer S1](alge-timer-s1.md) | `S1`, `S1-II` | Not documented here | Not documented here | Earlier than the S3; dates not established |
| [TdC 8000](alge-tdc-8000.md) | `TdC 8000`, `TdC 8000 plus`, `TdC 8001` | None; multi-sport timing computer with ten channels | Not a lane timer | In use by 1998; TdC 8001 in the 2017 catalogue, not listed in 2026 |
| [MT1](alge-mt1.md) | `MT1-F` | None; GPS-set timer with two inputs that uploads times over the mobile network | Not a lane timer | Sold in 2026; documented for whitewater canoeing, not swimming |
| [TdC 4000](alge-tdc-4000.md) | `TdC 4000` | None; multi-sport timing computer with start, finish and intermediate inputs | Not a lane timer | In use by 1986; listed as a past product by 2001 |
| [TdC 2000](alge-tdc-2000.md) | `TdC 2000` | Not documented here | Not documented here | Introduced 1978 or 1979; discontinued |
| [Comet](alge-comet.md) | `Comet` | None; handheld timer and terminal with four timing inputs | Not a lane timer | Manuals from 1990; current in 2001, not listed in 2018 |

The PowerTime timers are hand-held, and for swimming they run the
[TOP-8](../../../software/timing/top-8.md) program:

| Product | Part number | Deck cabling | Lanes | Status |
|---|---|---|---|---|
| [Power Time III](powertime-iii.md) | Not found | Not established | Not established | On the FIS timer list, June 2026 |
| [PowerTime II](powertime-ii.md) | `3361.900` | [Swimming harness](../deck-cabling/powertime-swimming-harness.md) of pushbutton boxes | Up to 8 | Dates not established |
| [PowerTime](powertime.md) | `3361.601` | [Swimming harness](../deck-cabling/powertime-swimming-harness.md) of pushbutton boxes | 8 | Listed by February 1998; succeeded by the PowerTime II |
| [OGM5005](omega-ogm5005.md) | `OGM5005` | Not established | Not established | Listed in 2001 for land and snow sports; no swimming use found |
| [OTR7](omega-otr7.md) | `OTR7` | Not established | Not established | On the FIS timer list, October 2010 |

Seiko's printing timers for swimming are briefcase-style consoles:

| Product | Part number | Deck cabling | Lanes | Status |
|---|---|---|---|---|
| [PT-9000](seiko-pt-9000.md) | `PT-9000`, `PT-9000X` | [Seiko lane boxes](../deck-cabling/seiko-lane-box.md) | 10 | Current |
| [PT-8000](seiko-pt-8000.md) | `PT-8000`, `PT-8000X` | Seiko lane boxes | 10 | On Seiko's website by October 2011; discontinued |
| [PT-7000](seiko-pt-7000.md) | `PT-7000` | Seiko lane boxes | 10 | Made 1998–2010 |
| [PT-6000](seiko-pt-6000.md) | `PT-6000` | Not documented here | Not documented here | Advertised as new in 1991; discontinued |

Timers from other makers:

| Product | Part number | Deck cabling | Lanes | Status |
|---|---|---|---|---|
| [Kyroscope](kyroscope.md) | Not published | [Touch pads](../touchpad/kyroscope-touch-pads.md) or push buttons | 4, 6 or 8 | Advertised 1969–1976 |
| [Kyrosplit](kyrosplit.md) | Not published | Touch pads | Up to 8 | Advertised 1976–1979 |
| [Kyroprinter](kyroprinter.md) | Not published | Touch pads | Not documented here | Advertised 1976–1980 |
| [Kyroscope Mark II](kyroscope-mark-ii.md) | Not published | Not documented here | 4, 6, 8 or 10 | Advertised 1980–1982 |
| [Tec-Timer](kyrotech-tec-timer.md) | Not published | Not documented here | 10 | Dates not established |
| [Data-Time](data-time.md) | Not published | [Touch pads](../touchpad/data-time-touch-pads.md) or push buttons | 6 or 8 | Advertised 1970–1975 |
| [Daktronics Swimmaster 100](daktronics-swimmaster-100.md) | Not published | Touchpads | Up to 9 | Advertised 1981–1984 |
| [Chronomix CC721](chronomix-cc721.md) | `CC721` | Push buttons on a nine-lane cable | 9 | Advertised 1980–1981 |
| [Chronomix Compusport 834](chronomix-compusport-834.md) | `CC834` | Touchpads | Up to 9 | Advertised 1981–1983 |
| [Chronomix Compusport 727](chronomix-compusport-727.md) | `CC727` | Push buttons | 9 | Advertised 1986 |
| [Chronomix Compusport 737](chronomix-compusport-737.md) | `CC737` | Not documented here | Not documented here | Offered for swimming in 1991 |
| [Champion MC 301](mct-champion-mc-301.md) | `MC 301` | Push buttons on lane modules | 8 | Advertised 1984 |
| [University of Michigan Automatic Judging and Timing System](avionic-timing-system.md) | Models `AJ`, `AJT1`, `AJT` | Finish pads hinged to the starting blocks | 6 at Michigan | Tried 1961; advertised 1964–1969 |
| [STS Judge-Aid](sts-judge-aid.md) | Not published | Not documented here | Not documented here | Advertised 1971–1975 |
| [ZES99](zes99.md) | Not published | Not documented here | Not documented here | Maker not established |
| [STC-1](time-drops-stc-1.md) | `STC-1` | None; radio buttons and adapters from [Time Drops](../../../vendors/time-drops.md) | Up to 12 | Current |
| [SST timer](sst-timer.md) | `SST-4P-V3`; `SST-4P-D-V2` (with Daktronics) | [SST](../deck-cabling/sst-lane-harness.md) or Colorado harnesses; Daktronics on the second model | Up to 10 | Current; sold since 2012 or earlier |

Each article covers one console in full (its specifications, connections, and
part-number variants) and how it differs from the others; this page is the shared
overview they refer back to.

## See also

- [Start systems](../starter/index.md): the starter's equipment that
  triggers the timer
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md),
  [Daktronics](../../../vendors/daktronics.md) and
  [Swiss Timing](../../../vendors/swiss-timing.md): the manufacturers
- [Equipment](../../index.md): the equipment reference

## References

[^warules]: [World Aquatics, Swimming Technical Rules](https://resources.fina.org/fina/document/2023/01/04/65961a45-bde5-4217-b666-ca1f5dc2d1f0/1_Swimming-Technical-Rules.04.01.2023.pdf), competition times are recorded to a hundredth of a second, timed by automatic officiating equipment.
[^launch]: [Aquatics International, Colorado Time Systems Launches Gen7](https://www.aquaticsintl.com/products/colorado-time-systems-launches-gen7_o) (December 2017).
[^launch2]: [Aquatics International, Colorado Time System Introduces Gen7 Swim Timing and Scoring](https://www.aquaticsintl.com/products/colorado-time-system-introduces-gen7-swim-timing-and-scoring_o) (April 2017; Serial in-deck system, up to 20 lanes).
[^f1058]: [Colorado Time Systems, Gen7 Legacy Timer User Guide (F1058)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7LegacyTimerUserGuide_F1058.pdf).
[^blog]: [Colorado Time Systems, Serial or Legacy, Which Gen7 Timer is Right for You?](https://coloradotime.com/blog/serial-or-legacy-which-gen7-timer-is-right-for-you).
[^dl37]: Colorado Time Systems, DisplayLink 3.7 Users Guide (F888 Rev. 0404), template data sources (System 6, System 5 and Swim IV sports timers).
