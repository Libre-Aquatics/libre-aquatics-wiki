---
title: ALGE MT1 mobile timing
seoTitle: ALGE MT1 mobile timing device
description: >-
  The MT1 is an ALGE-Timing pocket timer set by GPS that uploads times over the mobile network.
  Its one documented aquatic layout is whitewater canoeing.
tags:
  - Equipment
  - Timing
infoboxTitle: MT1
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`MT1-F`'
  - label: Type
    value: Mobile timing device with cellular upload
  - label: Channels
    value: '2 (C0 and C1)'
  - label: Connection
    value: 'Banana sockets, USB-C'
  - label: Dimensions
    value: '74 × 34 × 22 mm'
  - label: Weight
    value: 235 g
  - label: Power
    value: 'Internal Li-ion battery, 3.6 V, 10.4 Wh; charged over USB-C'
  - label: Manual
    value: MT1 manual, Version E25-04-10
    href: 'https://alge-timing.com/downloads/userGuides/MT1-BE.pdf'
maintenance:
  - task: Inspect every connection and plug for damage
    intervals: [before-use]
    cite: [manual]
    note: A damaged connection wire has to be replaced at once, by an authorized electrician.
---

<!--
Research notes, ALGE MT1. Stub created 2026-12-11; built out 2026-12-30.

Scope: no ALGE source read ties the MT1 to pool or open water swimming. Checked: the swimming, open
water, rowing, flatwater and whitewater canoeing pages, the swimming and rowing sections of the
general catalogue (D-250107), the 2026 aquatic catalogue and the rowing catalogue. Whitewater
canoeing is the only aquatics page with an MT1 schematic. The page stays among the swimming timers
because the ALGE-Results, Timing Points and Connector pages depend on it.

Maintenance: the manual (all sections), leaflet, catalogue and product page were checked. The safety
page asks for the connections and plugs to be checked before use, which is the one task. Cleaning has
a method but no interval.

Discrepancies between ALGE's own documents:
  - The product page's sport list has rowing and flatwater canoeing but not whitewater canoeing,
    while the sport pages show the reverse.
  - Memory: 7,000 (leaflet, catalogue, firmware V20.45) or 6,700 (manual, product page).
  - Battery: 3.6 V and 10.4 Wh (manual) or 3.7 V and 2.9 Ah (product page).
  - Reactivating a sleeping SIM: up to 10 minutes (manual) or 30 (product page FAQ, which limits the
    question to Design1).
  - Impulse price: the platform manual gives 1 TP in Europe and a country list elsewhere, then a
    flat 1 TP worldwide for Design2.
  - The manual dates the GPS switch-off on battery to firmware V21.C1, which the public log does
    not list; the log has the energy-saving mode at V22.11 (11 January 2022).
  - The whitewater drawing labels its photocells PR1a-RB and PR1a-RS; the catalogue's sets have
    neither suffix.

FIS: number ALG.091.23, timer group, external printer, 1/10,000 s, review 2031. The .23 ending is
probably the year; inferred.

Dealer: Vola (France) lists the MT1 as A1-41. Not cited.

Not established: introduction date (declaration of conformity 26 September 2019; first customer
firmware 2 March 2020; Spanish manual PDF created 16 July 2020); when Design2 began (its Quectel
modem enters the log in July 2022; hardware "Ref5" in March 2023; serials from 230499xxx); any use
at a swimming or open water event. The Wayback Machine refused automated access on 2026-12-29, so
archived product pages were not checked.

Sources, all read 2026-12-29 and 2026-12-30:
  - Manual E25-04-10, https://alge-timing.com/downloads/userGuides/MT1-BE.pdf; Spanish edition
    MT1-BES.pdf (undated on its cover)
  - Leaflet V D-230727, https://alge-timing.com/downloads/leaflets/MT1_PE.pdf
  - Product page, https://alge-timing.com/en/product/2192/mt1
  - Firmware log, https://alge-timing.com/alge/download/uC/Change_MT1.txt
  - Whitewater canoeing page and its MT1 schematic
  - ALGE-Results manual E25-01-27; Time.NET Connector manual E23-11-14; Time.NET 2 log
  - General catalogue, English, D-250107 (held)
  - OPTIc3 manual E25-10-14, 10.2.2 (held)
  - FIS homologated list and FIS Timing Booklet Alpine 2.67 (16 June 2026), section 5
-->

The MT1 is a hand-sized timer made by [ALGE-Timing](../../../vendors/alge-timing.md) of Lustenau,
Austria. It sets its clock by GPS, records impulses on two channels, and sends each time over the
mobile network to the [ALGE-Results](../../../software/meet-management/alge-results.md) web
platform.[^manual] ALGE sells it mainly for skiing, cycling and motor sport.[^product] In aquatics,
its documented use is whitewater canoeing.[^whitewater] ALGE's swimming and open water pages show
other timers.[^swimming][^openwater]

See the [timers overview](index.md) for the shared background on timing consoles.

## Role in the timing system

An MT1 does the work of a cable or radio link on a long course. One unit stands at the start and
another at the finish, each with its own GPS-set clock, and the platform subtracts one time of day
from the other. Extra units can cover intermediate points.[^leaflet][^results]

A lane timer such as the [Timy3](alge-timy.md) has a different job. The MT1 has two inputs, C0 and
C1, and identifies competitors by bib number.[^manual] The sources do not describe
lanes, heats of swimmers or touchpads for it.

## Use in aquatic sports

This section separates the aquatic uses that ALGE documents from those it does not.

| Sport | What ALGE publishes |
|---|---|
| Whitewater canoeing | A complete MT1 layout[^whitewater] |
| Rowing, flatwater canoeing | Named on the MT1 product page, but the layouts on both sport pages use the [TED2](../accessories/alge-ted2.md) radio or cables[^product][^rowing][^canoe] |
| Open water swimming | No mention; the layout uses a Timy3 WP, contact mats and an [IDCam](../../common/photo-finish/alge-idcam.md)[^openwater] |
| Pool swimming | No mention[^swimming][^catalogue] |

The whitewater layout has three MT1 units, at the start, an intermediate point and the finish. Each
is wired to a [PR1a](../accessories/alge-pr1a.md) photocell across the course. An
[ASC3](../starter/alge-asc3.md) start clock counts the paddlers off, and the finish unit is also
connected to a PC that runs an IDCam and [D-LINE](../../common/scoreboard/alge-d-line.md)
boards.[^whitewater] The parts list adds the [REF-C](../accessories/alge-ref-c.md) reflector,
[TRI128](../accessories/alge-tri128.md) tripod and [B-S1](../accessories/alge-b-s1.md)
holder.[^whitewater]

Synchronization would limit the MT1 at an indoor pool, although ALGE does not discuss that case. It gives no time stamps until its clock is
synchronized, and GPS is the standard method. It can take the time from the server instead, but
ALGE puts that accuracy at about 0.05 s and advises it for tests only.[^manual]

## Design and hardware

The case is splash-proof plastic inside a removable silicone cover, with a 12-key membrane keypad
and a 128 × 64 pixel OLED display. The GPS and mobile antennas are internal.[^leaflet]

The quartz clock corrects itself for temperature and age while it receives GPS. On battery the GPS
shuts down after synchronization, so this correction needs external power. Units should be kept at
least 30 cm apart to avoid disturbing each other's reception.[^manual]

There are two hardware versions. The first, which ALGE calls Design1, uses 2G and 3G networks.
Design2 uses 2G, LTE-M and NB-IoT, and its serial numbers start at 230499xxx.[^manual]
The firmware log has named modems by [Quectel](../../../vendors/quectel.md) since July 2022.[^firmware] ALGE warns
that Design1 units will stop working as 2G and 3G networks close, and refers owners to their dealer
for replacement hardware.[^product]

## Operation

The operator keys in or confirms a bib before each impulse. In memo mode the impulse comes first and
the bib is added afterwards, for finishes where the next competitor cannot be identified in time.
One impulse can be duplicated when two competitors cross together. A channel can be blocked while an
impulse may be false, or disabled during breaks.[^manual]

If the network drops, the MT1 keeps the times and sends them once it reconnects. A network search on
Design2 takes about 12 minutes, or up to 45 minutes where reception is poor.[^manual] The built-in
SIM roams between providers. It is switched off when a unit is idle and unassigned, and comes back
when the unit is edited or assigned to an event on the platform.[^leaflet][^manual]

Uploading is prepaid in [Timing Points](../../../software/meet-management/alge-timing-points.md).
A new MT1 includes 2,000 points. Creating an event costs 150, and each impulse sent from a Design2
unit costs one.[^results] Offline use is possible too, with the times read over USB.[^leaflet]

## Connections

This section covers the ways times leave the MT1.

- ALGE-Results: automatic upload over the mobile network. The platform also sets the unit's name,
  time zone, delay and pulse-hold time.[^manual]
- PC by USB-C: a virtual serial port that speaks the protocol of the Timy and
  [TdC 8000](alge-tdc-8000.md) series. On Windows 7 and older it needs a
  [USB driver](../../../software/timing/alge-mt1-usb-driver.md).[^manual]
- [Time.NET 2](../../../software/meet-management/alge-time-net.md): reads the MT1 by USB or through
  ALGE-Results, both since November 2020.[^timenet]
- [Time.NET Connector](../../../software/timing/alge-time-net-connector.md): fetches times from
  the platform for other software. It can also relay the start time to a Timy3 standing at the finish,
  through cable [`205-02`](../../common/accessories/alge-cable-205.md).[^connector]
- [OPTIc3](../../common/photo-finish/alge-optic3.md) photo-finish camera: start times through the
  Connector.[^optic3]
- Other timers: a synchronization pulse on C0 at the full minute.[^manual]
- Printer: the [P6-USB](../accessories/alge-p6-usb.md), supported since firmware V23.41 of April
  2023.[^firmware]

The company dbnetsoft sells its own
[MT1 Exchange](../../../software/timing/dbnetsoft-mt1-exchange.md) program, which does a similar job
to the Connector.[^dbnetsoft] Firmware is loaded with ALGE's
[Firmware Updater](../../../software/timing/alge-firmware-updater.md).[^product]

## FIS homologation

The International Ski and Snowboard Federation (FIS) lists the MT1 with an external printer as a
homologated timer, number ALG.091.23, at a precision of 1/10,000 s and due for review in
2031.[^fis] The listing covers the timer and not the mobile link. FIS does not homologate wireless
timing, and apart from force majeure it allows timing without a start-to-finish cable only at
competition levels 3 and 4.[^fisbook]

## History

ALGE does not give a launch date. The declaration of conformity is dated 26 September
2019,[^manual] and the firmware log begins with V20.32 of 2 March 2020, described as the first
version for customers.[^firmware] The newest version listed in December 2026 is V26.92, dated 22
September 2026, which mostly reworks how the unit finds and recovers its mobile connection.[^firmware]

## Care and maintenance

The connections and plugs should be inspected before each use. A damaged connection wire has to be
replaced immediately, and only by an authorized electrician.[^manual]

The manual allows only a smooth cloth on the outside of the case. It warns against detergents,
immersion, hoses and pressure washers, and does not say how often to clean the unit.[^manual]

## Specifications

ALGE's documents disagree on the memory size and battery rating, and the table gives both versions.

| | |
|---|---|
| Timing channels | 2, banana sockets[^manual] |
| Resolution | 1/100,000 s[^manual] |
| Time base | Self-calibrating TCXO quartz[^manual] |
| Synchronization | GPS, mobile network or external impulse[^manual] |
| Memory | 6,700 times (manual) or 7,000 (leaflet)[^manual][^leaflet] |
| Mobile networks | Design1: 2G, 3G; Design2: 2G, LTE-M, NB-IoT[^manual] |
| Display | OLED, 37 × 20 mm, 128 × 64 pixels[^leaflet] |
| Battery | Li-ion, 3.6 V, 10.4 Wh (manual) or 3.7 V, 2.9 Ah (product page)[^manual][^product] |
| Running time, one impulse a minute | 24 h at 25 °C; 14 h at −20 °C[^manual] |
| Charging time | About 2.5 h at 25 °C[^manual] |
| Operating temperature | −20 to +65 °C[^manual] |
| Dimensions | 74 × 34 × 22 mm[^manual] |
| Weight | 235 g[^manual] |

## Part numbers and accessories

| Part | Description |
|---|---|
| `MT1-F` | Timer[^product] |
| [`USB-AC`](../../common/accessories/alge-usb-ac.md) | USB cable, supplied[^product] |
| [`PS-USB`](../../common/accessories/alge-ps-usb.md) | Power supply, supplied[^product] |
| [`P6-USB`](../accessories/alge-p6-usb.md) | Thermal printer[^leaflet] |
| [`PR1a`](../accessories/alge-pr1a.md) | Photocell[^product] |
| [`000-05`](../../common/accessories/alge-cable-000.md) | Banana cable, listed for the whitewater layout[^whitewater] |
| [`023-02`](../semi-automatic/pushbutton/alge-023-02.md) | Push button, whose product page lists the MT1[^pushbutton] |

## See also

- [Timy](alge-timy.md): ALGE's hand-held timer, used in its swimming systems
- [TED2](../accessories/alge-ted2.md): ALGE's long-range radio for time stamps
- [Timers](index.md): the timers overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [ALGE-Timing, Mobile Timing MT1 manual](https://alge-timing.com/downloads/userGuides/MT1-BE.pdf) (Version E25-04-10, April 2025).
[^leaflet]: [ALGE-Timing, Mobile Timing MT1 leaflet](https://alge-timing.com/downloads/leaflets/MT1_PE.pdf) (V D-230727, July 2023).
[^product]: [ALGE-Timing, MT1](https://alge-timing.com/en/product/2192/mt1) (product page, as of December 2026).
[^whitewater]: [ALGE-Timing, Whitewater Canoeing](https://alge-timing.com/en/sports/aquatics/whitewater-canoeing) (MT1 schematic and parts list).
[^rowing]: [ALGE-Timing, Rowing](https://alge-timing.com/en/sports/aquatics/rowing) (schematics).
[^canoe]: [ALGE-Timing, Flatwater Canoeing](https://alge-timing.com/en/sports/aquatics/flatwater-canoeing) (schematics).
[^openwater]: [ALGE-Timing, Open Water Swimming](https://alge-timing.com/en/sports/aquatics/open-water-swimming) (schematic and parts list).
[^swimming]: [ALGE-Timing, Swimming](https://alge-timing.com/en/sports/aquatics/swimming) (schematics and parts lists).
[^catalogue]: [ALGE-Timing, general catalogue](https://alge-timing.com/downloads/leaflets/ALGE-Catalog_KE.pdf) (version D-250107), pp. 90–105.
[^results]: [ALGE-Timing, ALGE-Results Platform manual](https://alge-timing.com/downloads/userGuides/ALGE-Results-BE.pdf) (Version E25-01-27), sections 5 and 7.
[^connector]: [ALGE-Timing, Time.NET Connector manual](https://alge-timing.com/downloads/userGuides/Time.NET%20Connector-BE.pdf) (Version E23-11-14).
[^timenet]: [ALGE-Timing, Time.NET 2 history](https://alge-timing.com/alge/download/software/HistoryTimeNET2.txt), version 2.0.7634.26265.
[^optic3]: ALGE-Timing, Photo Finish OPTIc3 manual (Version E25-10-14), 10.2.2.
[^firmware]: [ALGE-Timing, History file for MT1](https://alge-timing.com/alge/download/uC/Change_MT1.txt).
[^dbnetsoft]: [dbnetsoft, ALGE-Timing MT1 Exchange](https://www.dbnetsoft.com/software/alge-mt1-exchange/).
[^pushbutton]: [ALGE-Timing, 023-02](https://alge-timing.com/en/product/2122/023-02) (product page).
[^fis]: [FIS, Homologated timing equipment](https://www.fis-ski.com/DB/information/homologated-timing-equipment.html).
[^fisbook]: [FIS, Timing Booklet Alpine, Para Alpine](https://assets.fis-ski.com/f/252177/x/7e6bba2b44/timing_booklet_alpine_para_alpine.pdf) (Version 2.67, June 2026), section 5.
