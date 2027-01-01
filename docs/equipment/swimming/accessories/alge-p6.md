---
title: ALGE P6 printer
description: >-
  The P6 is an ALGE-Timing thermal printer with versions for swimming consoles, other timers
  and PCs. Its connection and power source depend on the version.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: P6
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`P6-5`, `P6-9`, `P6-25`; also [`P6-8`](equipment/swimming/accessories/alge-p6-8.md) and [`P6-USB`](equipment/swimming/accessories/alge-p6-usb.md)'
  - label: Type
    value: Thermal printer
  - label: Speed
    value: Up to 6 lines/s (P6 manual); 5 lines/s (swimming manual)
  - label: Connection
    value: RS-232 or USB-C, depending on version
  - label: Paper
    value: 57 mm thermal roll (P6 manual); 63 mm (swimming manual)
  - label: Dimensions
    value: 90 × 157 × 64 mm (P6 manual; other sources differ)
  - label: Weight
    value: About 0.35 kg without paper (P6 manual)
  - label: Power
    value: From the host or an external DC supply, depending on version
  - label: Manual
    value: Printer P6 manual, Version E23-11-06
    href: 'https://alge-timing.com/downloads/userGuides/P6_BE.pdf'
maintenance:
  - task: Inspect the plugs and connections, and arrange immediate replacement of damaged leads by an authorised electrician
    intervals: [before-use]
    cite: [manual]
---

<!--
Research notes, ALGE P6 printer. Stub created 2026-12-30; built out 2026-12-31.
The original stub covered P6-5, P6-9 and P6-25; P6-8 and P6-USB retain separate pages.

Primary sources:
- Printer P6 manual, E23-11-06, 8 pages, read completely from the held extraction in
  sources/vendors/alge-timing/printers/. Page 4 rendered because its USB package and power
  diagrams are images. https://alge-timing.com/downloads/userGuides/P6_BE.pdf
  Verified: fixed head and cover-mounted roller; paper-feed control; five connection versions;
  incompatible S3 and SF2 interfaces; RS-232 ASCII 8N1, 2400 baud standard and five higher
  rates to order. Shared specifications: 21 standard characters per line, 16 × 20 dots,
  1.9 × 2.0 mm characters, 8 dots/mm, 0.125 mm dots; 57 mm paper, 49 mm roll diameter,
  approximately 23 m per roll; approximately 1 m cable; 20 mA standby, 1.5 A during a line;
  -20 to 55 C; 90 × 157 × 64 mm; approximately 0.350 kg excluding paper.
  Pin assignments verified on p5: P6-5 1 ground, 3 RXD, 4 supply 6–15 V;
  P6-25 12/24 ground, 20 RXD, 23 supply 6–15 V; P6-9 3 RXD, 5 ground, bridges 4/6 and 7/8;
  P6-8 1 RXD, 2 ground, 7 supply 10–15 V. General supply row says 5–15 V but socket row
  says 6–15 V. These are not reconciled. Commands support text attributes, four fonts,
  graphics, RLE, stored logos, feed, reverse feed, reset and sleep. Cutter commands and
  a cutter-fault reply are listed, but a cutter fitted to every version is not established.
  Status letters P/H/T/K/M/U/A/X cover paper, head position, head temperature above 70 C or
  below 0 C, voltage, cutter and readiness. Low-head-temperature reply versus -20 C ambient
  rating is unexplained. Page 4 diagrams label PS12A, PS-KP and cable 328-2; cable stub added.
  Declaration dated 31 March 2022 applies to manufacture from 1 April 2022, not necessarily
  the launch. Safety p2 requires a connection/plug check before use and immediate professional
  replacement of damaged leads. Exterior cleaning uses a soft cloth, without a stated interval;
  detergents, wet wiping, immersion and hose cleaning are excluded. No other care interval found.
- Swimming Timing System manual, E24-08-29, 48 pages, complete extraction read.
  https://alge-timing.com/downloads/userGuides/Swimming-BE.pdf
  Verified: p15 places printer and console in the timing room; section 5.4 gives the P6-8
  chronological race log, 12 V console supply, 3 mm characters, 24 characters per line,
  5 lines/s, 63 mm paper, 160 × 89 × 67 mm and 0.2 kg. These conflict with the P6 manual.
  Power conflicts too: P6 manual p4 marks the P6-8 (TM-Swim and Comet) as external supply only.
  Cleaning is occasional dry wiping; no fixed interval. Product-specific figures are retained
  as a separate attributed set, not treated as corrections to the family manual.
- https://alge-timing.com/en/product/2370/p6-8
  Verified: 8-pin plug, 1.5 m cable, 12 V external-supply socket; -20 to +50 C;
  180 × 90 × 65 mm; 400 g/0.88 lb. Accessories RTP and PS12A. Size, weight, cable length and
  temperature differ from the P6 manual. Page names TM as well as TM-SWIM; no separate TM claim
  is used here because swimming use is established specifically for TM-SWIM.
- https://alge-timing.com/en/product/4525/p6-usb
  Verified: USB-C version for MT1, TED2 and SJ2; external supply recommended for battery hosts;
  USB-CC cable and printer designated P6-USB-F in supplied package. Same size, weight and
  temperature as P6-8 product page. Accessories RTP, PS12A and PS-KP. P6-USB-F is already covered
  by the P6-USB page's research comment, rather than being assumed a different printer.
- https://alge-timing.com/en/news/detail/4527 (12 July 2023)
  Verified dated announcement of P6-USB availability for MT1 Design2 and TED2, with PS12A/PS-KP
  recommended. It does not date the other P6 variants. Unrelated discontinued display and paper
  names in this newsletter were not used as P6 accessories or treated as part of its lineage.
- https://alge-timing.com/en/product/2168/rtp
  Verified RTP paper accessory, 57 mm width and 30 m length; own stub preserves remaining data
  and its discrepancy with the manual's approximate 23 m roll.
- https://www.zs-timing.com/wp-content/uploads/2026/01/LISTINO-PREZZI-ARTICOLI-ALGE-TIMING-02-2026.pdf
  Primary evidence of a distributor's listing, dated 1 February 2026: P6-8 and P6-USB on p2.
  This corroborates distribution, not independent testing of manufacturer specifications.

Research limits: independent searches found dealer catalogues and republished ALGE material,
not an independent technical test. Family page /en/product/2369/printer-p6 was not read. No verified introduction dates for P6-5/8/9/25, end-of-sale dates,
or evidence explaining specification differences. P6-5/9/25 swimming installations not established.
-->

The P6 is a family of thermal printers made by
[ALGE-Timing](../../../vendors/alge-timing.md) for timing devices and computers. The five
versions have different host connections: `P6-5`, `P6-8`, `P6-9`, `P6-25` and
`P6-USB`.[^manual] In swimming, the [P6-8](alge-p6-8.md) prints a running record from the
[TM-SWIM](../timers/alge-tm-swim.md) timing console.
The swimming manual has the console supply its power.[^swim]

## Role in the timing system

The P6-8's swimming log identifies the event and heat alongside the start, split and finish
times. Signals received between races appear as times of day. ALGE places the printer beside
the console in the timing room.[^swim] Other versions connect to a PC or to ALGE devices
through serial or USB-C connections.[^manual]

ALGE's declaration of conformity covers all five versions manufactured from 1 April 2022.
That date describes the declaration's scope, rather than establishing a launch date for each
version.[^manual] A company announcement dated 12 July 2023 states that the
[P6-USB](alge-p6-usb.md) was available for the [MT1](../timers/alge-mt1.md) and
[TED2](alge-ted2.md).[^news] A distributor's February 2026 price list includes both the P6-8
and P6-USB.[^dealer]

## Design and construction

The paper roller is attached to the cover, while the thermal head stays in place. A replacement
roll sits inside the opened printer with its free end led through the tear-off opening before
the cover closes. A button advances the paper.[^manual]

The P6 manual specifies 21 characters per line in the standard font and a maximum speed of six
lines per second. Its standard character occupies a 16 × 20-dot matrix. The swimming manual
specifies 24 characters per line and five lines per second for the P6-8.[^manual][^swim]

## Operation and status reporting

Commands from the host select the font, character height, underlining, inverse text and wider
printing. Four fonts are listed. The command set also supports graphics, compressed graphics,
stored logos, paper movement, initialisation and a sleep state.[^manual]

The printer can return a single character to report its condition. `P` indicates exhausted
paper, `H` an open head, and `T` or `K` a head-temperature limit. Supply-voltage faults use `M`
and `U`; `X` signals readiness after a fault is resolved. The manual also lists `A` for a cutter
fault, although it does not establish that every P6 version has a cutter.[^manual]

## Connection to the timer

The version suffix identifies the host connection described in the P6 manual.[^manual]

| Version | Host |
|---|---|
| `P6-5` | [Timer S4](../timers/alge-timer-s4.md), [SWC](../timers/alge-swc.md), [OPTIc](../../common/photo-finish/alge-optic.md) or [Start Judge](../starter/alge-start-judge.md) |
| [`P6-8`](alge-p6-8.md) | TM-SWIM or [Comet](../timers/alge-comet.md) |
| `P6-9` | A computer's RS-232 port, with external power |
| `P6-25` | [Timy](../timers/alge-timy.md) |
| [`P6-USB`](alge-p6-usb.md) | USB-C hosts, including MT1 and TED2 |

The [Timer S3](../timers/alge-timer-s3.md) and [SF2](../timers/alge-sf2.md) have incompatible
printer interfaces. The P6 manual excludes both.[^manual]

Serial versions leave the factory set to 2400 baud. They receive ASCII with eight data bits,
one stop bit and no parity. ALGE lists 4800, 9600, 19,200, 28,800 and 38,400 baud as ordering
options.[^manual]

The pin assignments differ between versions.[^manual]

| Version | Data input | Ground | Supply or bridged contacts |
|---|---|---|---|
| `P6-5` | Pin 3 | Pin 1 | Pin 4: 6–15 V DC |
| `P6-25` | Pin 20 | Pins 12 and 24 | Pin 23: 6–15 V DC |
| `P6-9` | Pin 3 | Pin 5 | Pins 4 and 6 joined; pins 7 and 8 joined |
| `P6-8` | Pin 1 | Pin 2 | Pin 7: 10–15 V DC |

The two manuals disagree on power for the P6-8. The P6 manual lists that version, for both the
TM-SWIM and the Comet, as needing an external supply, while the swimming manual feeds it from the
TM-SWIM at 12 V. The P6 manual also requires external power for the P6-USB, whose product page
recommends an external supply when using battery-powered hosts.[^manual][^swim][^usb]

## Documentation discrepancies

The P6 manual, swimming-system manual and product pages give different specifications. The
product pages cover the P6-8 and P6-USB individually; their figures should not be assumed to
describe the other versions.[^manual][^swim][^product][^usb]

| Item | P6 manual, E23-11-06 | Swimming manual, E24-08-29, P6-8 | P6-8 and P6-USB product pages |
|---|---|---|---|
| Paper width | 57 mm | 63 mm | Not stated |
| Print speed | Up to 6 lines/s | 5 lines/s | Not stated |
| Characters per line | 21 in standard font | 24 | Not stated |
| Dimensions | 90 × 157 × 64 mm | 160 × 89 × 67 mm | 180 × 90 × 65 mm |
| Weight | About 0.35 kg without paper | 0.2 kg | 400 g/0.88 lb |
| Operating temperature | −20–55 °C | Not stated for printer | −20–50 °C |

The P6 manual also gives different voltage limits within its own specification: 5–15 V DC in
the general supply row, 6–15 V DC at the power socket, and 10–15 V DC at the P6-8's supply pin.
It does not explain those differences.[^manual]

## Care and maintenance

Before use, ALGE requires inspection of the plugs and connections. Damaged leads require
immediate replacement by an authorised electrician.[^manual]

For the exterior, the P6 manual permits a soft cloth and excludes detergents, wet wiping,
immersion and hose cleaning. It gives no cleaning interval. The swimming manual specifies
occasional wiping with a dry cloth for the P6-8.[^manual][^swim]

## Specifications

These are the family figures in the P6 manual; the conflicting product-specific figures are
listed above.[^manual]

| Item | Value |
|---|---|
| Print method | Thermal, with text and graphics commands |
| Standard characters | 16 × 20 dots; 1.9 × 2.0 mm |
| Print density | 8 dots/mm |
| Paper roll | 57 mm wide, 49 mm diameter, about 23 m long |
| Serial format | RS-232, ASCII, 8N1; 2400 baud as supplied |
| Cable length | About 1 m, depending on version |
| Current draw | About 20 mA on standby; about 1.5 A during a printed line |
| Dimensions | 90 × 157 × 64 mm |
| Weight | About 0.35 kg without paper |

## Part numbers and accessories

This section lists the printer versions and the accessories named for them.

- `P6-5`, `P6-9` and `P6-25` are the serial versions covered by the connection tables above.[^manual]
- [P6-8](alge-p6-8.md) is the swimming-system version; [RTP thermal paper](../../common/accessories/alge-rtp.md)
  and the [PS12A](alge-ps12a.md) supply are listed accessories.[^product]
- [P6-USB](alge-p6-usb.md) is supplied with a [USB-CC](../../common/accessories/alge-usb-cc.md)
  cable. Its product page names RTP paper, PS12A and the [PS-KP](../../common/accessories/alge-ps-kp.md)
  battery supply.[^usb]
- [Cable 328-2](../../common/accessories/alge-cable-328.md) connects the PS-KP to the printer
  in the P6 manual's power diagram.[^manual]

ALGE's RTP product page specifies a 30 m roll, compared with approximately 23 m in the P6
manual. Both give a paper width of 57 mm.[^paper][^manual]

## See also

- [ALGE Printer P5](alge-p5.md): the earlier thermal-printer family
- [ALGE P6-8 printer](alge-p6-8.md) and [ALGE P6-USB printer](alge-p6-usb.md): the separately documented versions
- [Swimming accessories](index.md): the accessories overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [ALGE-Timing, Printer P6 manual](https://alge-timing.com/downloads/userGuides/P6_BE.pdf) (E23-11-06).
[^swim]: [ALGE-Timing, Swimming Timing System](https://alge-timing.com/downloads/userGuides/Swimming-BE.pdf) (E24-08-29), §5.4.
[^news]: [ALGE-Timing, ALGE-News 07/2023](https://alge-timing.com/en/news/detail/4527) (12 July 2023).
[^dealer]: [ZS Timing, ALGE-Timing Price List 2026](https://www.zs-timing.com/wp-content/uploads/2026/01/LISTINO-PREZZI-ARTICOLI-ALGE-TIMING-02-2026.pdf), p. 2.
[^product]: [ALGE-Timing, P6-8](https://alge-timing.com/en/product/2370/p6-8).
[^usb]: [ALGE-Timing, P6-USB](https://alge-timing.com/en/product/4525/p6-usb).
[^paper]: [ALGE-Timing, RTP](https://alge-timing.com/en/product/2168/rtp).
