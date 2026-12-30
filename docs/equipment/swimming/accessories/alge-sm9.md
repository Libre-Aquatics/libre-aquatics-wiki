---
title: ALGE SM9 start microphone
description: "The SM9 is the ALGE-Timing start microphone that straps to a blank pistol and plugs straight into a timer's start channel. It replaced the SM8."
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: SM9
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`SM9`'
  - label: Type
    value: 'Start microphone'
  - label: Connection
    value: '2 m cable with banana plugs to start channel C0, or to a speech amplifier'
  - label: Output
    value: 'Active low, 3–10 V DC, max. 100 mA'
  - label: Dimensions
    value: '147 mm long, 20 mm max. diameter'
  - label: Weight
    value: 'About 100 g with cable'
  - label: Power
    value: 'From the timing channel''s pull-up; no battery'
  - label: Introduced
    value: 'By September 2023 (product page archived)'
  - label: Status
    value: 'Current'
  - label: Manual
    value: '[Startmicrophone SM9 manual (E23-11-14)](https://alge-timing.com/downloads/userGuides/SM9_BE.pdf)'
maintenance:
  - task: Look over every connection and plug, and have an authorised electrician replace any damaged lead
    intervals: [before-use]
    cite: [manual]
---

<!--
Research notes, ALGE SM9 start microphone.

Surfaced 2026-11-19 while building out alge-sm8.md. Built out 2026-12-09.

ALGE-Timing, Startmicrophone SM9 manual, Version E23-11-14 (4 pp.; PDF made 14 November 2023 with
PDFMaker from Word), filed under sources/vendors/alge-timing/start-systems/, read in full and its
page layout checked with PyMuPDF (the drawings on pp. 3-4 are images with no labels the extraction
lost). Verified from it: turns the report of a 6 mm (indoor) or 9 mm (outdoor) blank pistol into a
timing impulse and is meant to ignore other loud noise near the start. Plugs by banana plugs into
channel C0 of an ALGE timer, which must provide a pull-up or the SM9 does not work; takes its power
over that two-wire line, so it has no battery. Can instead go into one green-black banana pair of a
speech amplifier, with the start cable on the other pair. Fixed with the supplied Velcro strap (or a
cable tie) to the barrel, or held on a tripod with its head as near the muzzle as possible. The
start is normally far from the timer, so the cable is extended or joined to the fixed stadium start
line. Active-low output, 3 to 10 V DC, max 100 mA switching current; -20 to +60 C; 147 mm long with
its protective grommet, 20 mm max diameter, about 100 g including the 2 m cable; CE. Delivery: the
microphone with strap and cable. Page headers read "Bedienungsanleitung" though the text is English.
General section has cleaning instructions (dry soft cloth, no detergent, never submerge or hose) but
no interval. The safety page asks for connections and plugs to be checked before use, which is a task (30 December 2026).

ALGE product page 4820 (read 2026-11-19 and again 2026-12-09): "New" badge; one-line description of
the shot producing an impulse that starts the timer; bullets for banana-plug cable, no SV4/SM
needed, and not suitable for the SU3; the only technical data row is the 2 m cable; sport listed is
athletics only; accessories SV4-S, SV5-BT, BANG2; downloads are the leaflet (English SM9_PE.pdf,
German SM9_PD.pdf) and the manual (SM9_BE.pdf, German SM9_BD.pdf, not fetched). No price.
SV4/SM product page: SV4/SM suits SM8 or older; for the SM9 use the SV4-S.

Wayback Machine: the availability API returned a capture of page 4820 dated 29 September 2023 as the
one closest to 1 January 2020, so the page was online by then. The CDX listing could not be fetched,
so an earlier capture is not ruled out. Verified only to that extent.

ALGE-Timing, Startmicrophone SM9 leaflet (English, one page, no version string; PDF made in
CorelDRAW on 10 March 2025 per its metadata), downloaded 2026-12-09 and filed as
sources/vendors/alge-timing/catalogs-brochures/alge-sm9-leaflet-2025.pdf with a .txt beside it.
Says the SM9 is for pistol-started sports and lists athletics, triathlon, cycling, speed skating,
short track and cross-country skiing (the same list the 2017 catalogue gave the SM8, plus short
track). Its prose describes the SM9 as connected to a speech amplifier, which runs a two-wire banana
cable to the timer carrying both impulse and voice. Its diagram shows a revolver (labelled as not
supplied by ALGE) with the SM9, an SV5-BT, a Bluetooth headset labelled HS-BT1, and the banana pair
to the timer. A large photo on the same page is captioned as an e-Start with a headset and an SU3,
not the SM9. Discrepancy: the leaflet presents the speech amplifier as the normal route, while the
manual and product page treat a direct connection as normal and the amplifier as optional. Flagged
in the text.

Cross-checks in held documents:
  - SU3 manual E-23-11-02: external start devices (e-Start, SM8) go into a 5-pin DIN socket with
    11 V out. Explains the SM9's mismatch physically; ALGE does not give the reason, so the text
    states only the connector difference.
  - Swimming Timing System manual E24-08-29 (TM-SWIM): the main unit lists a banana "Start" input
    beside the SU3 socket; the e-Start section says it replaces starting guns. No start microphone
    anywhere in it.
  - Timy3 general manual E25-03-10: banana pairs for start channel C0 and stop channel C1. Neither
    it nor the TM-SWIM manual says whether those inputs have the pull-up the SM9 needs, so
    compatibility is not asserted.
  - Communication System manual E250108: SV4-S has a banana socket for the two-wire speech line that
    can be combined with the impulse line; HS-BT1 Bluetooth headset section (stubbed as
    alge-hs-bt1.md). No SM9 mention.
  - BANG2 manual E23-11-14 lists the SM8 with SV4/SM and headset as a cable start device; no SM9.
  - No SM9 in the 2017 general catalogue, the 2013 or June 2026 aquatics catalogues, or any other
    held ALGE document. Grep hits in periodicals and DSV format files are unrelated strings.
Dead ends: no SM9 on distributor sites found; no release announcement; no swimming use documented.
Inferred: SM9 succeeds the SM8 (ALGE calls the SM8 old and the numbering follows).

Sources:
  - ALGE-Timing, Startmicrophone SM9 manual, Version E23-11-14 (alge-timing.com/downloads/userGuides/SM9_BE.pdf)
  - ALGE-Timing, Startmicrophone SM9 leaflet, 2025 (alge-timing.com/downloads/leaflets/SM9_PE.pdf)
  - ALGE-Timing product pages SM9 (alge-timing.com/en/product/4820/sm9) and SV4/SM (alge-timing.com/en/product/2128/sv4/sm)
  - Wayback Machine capture of the SM9 page, 29 September 2023
  - ALGE-Timing, Start Unit SU3 manual E-23-11-02; Swimming Timing System manual E24-08-29; Timy3
    general manual E25-03-10; Communication System manual E250108; BANG2 manual E23-11-14
-->

The SM9 is a start microphone made by [ALGE-Timing](../../../vendors/alge-timing.md) of Lustenau,
Austria. It is strapped to a blank-firing pistol, and the sound of the shot makes it send an
electrical impulse that starts the timing device.[^manual][^sm9] It plugs by banana plugs into the
timer's start channel and takes its power over that same line. Unlike the [SM8](alge-sm8.md), it
does not need a speech amplifier to feed it.[^manual][^sm9] ALGE offers it
for sports started with a pistol, naming athletics, cross-country skiing, cycling, short track,
speed skating and triathlon.[^leaflet] It is ALGE's current start microphone and takes the place of the
SM8.[^sv4sm]

See the [start-systems overview](../starter/index.md) for the shared background that applies to every start
system.

## Naming and product line

This section covers the SM9's place among ALGE's start microphones. ALGE's earlier microphones
were the [SM6](alge-sm6.md), the [SM7](alge-sm7.md) and the SM8, each of which drew its power from
a speech amplifier or a start unit through a DIN plug. ALGE's SV4/SM speech amplifier page now
calls the SM8 and earlier models old start microphones and directs SM9 users to the SV4-S
instead.[^sv4sm]

The SM9's product page was online by September 2023, carrying a "New" label, and its manual is
version E23-11-14, from November 2023.[^wb][^sm9][^manual] ALGE does not give a release date. A
one-page leaflet was published in 2025.[^leaflet]

## Design and hardware

The SM9 is a slim cylinder 147 mm long, including the protective grommet where the cable leaves
it, and at most 20 mm across. A fixed 2 m cable ends in a pair of banana plugs, and the microphone
weighs about 100 g with the cable. It is delivered with a Velcro strap for fixing it to the
gun.[^manual]

There is no battery. The SM9 takes its power from the timing channel it is plugged into, which must
have a pull-up; without one the microphone does not work. When it detects a shot it pulls the line
low. The output is rated for 3–10 V DC and up to 100 mA of switching current.[^manual] ALGE writes
that the microphone has to respond to the report of a blank shot while ignoring other loud sounds
near the start.[^manual]

This differs from the SM8, which had a DIN plug, took a separate 6–15 V supply from the host, and
switched an open-collector output rated at 12 V and 50 mA.[^sm8]

## Operation

This section describes how the SM9 is set up and used. The microphone is fastened to the barrel of
the starting pistol with its Velcro strap, or with a cable tie. It can also be held on a stand such
as a tripod, with its head placed as near the muzzle as possible. ALGE
recommends a 6 mm blank pistol indoors and a 9 mm blank pistol outdoors.[^manual] The 2025 leaflet
shows a revolver and notes that the gun is not an ALGE product.[^leaflet]

The banana plugs go into start channel C0 on an ALGE timer. Because the starter normally
stands a long way from the timer, the 2 m cable is lengthened with an extension or joined to the
start line of a fixed installation.[^manual]

A speech amplifier can sit at the starter's end of the same line. The SM9 then plugs into one
green-black banana pair on the amplifier, and the start line into the other, so that one two-wire
cable carries both the start impulse and the conversation between the starter's headset and the
timing operator.[^manual][^leaflet] ALGE's product page lists the [SV4-S](alge-sv4.md) and
[SV5-BT](alge-sv5-bt.md) speech amplifiers and the [BANG2](../external-speaker/alge-bang.md) speaker as
accessories for the SM9.[^sm9] The leaflet's diagram shows the SM9 with an SV5-BT and an
[HS-BT1](alge-hs-bt1.md) Bluetooth headset.[^leaflet]

The sources differ on how the SM9 is normally connected. The manual describes plugging it straight
into the timer as the standard setup and the speech amplifier as an option, and the product page
states that no SV4/SM amplifier is needed. The leaflet's text instead describes the microphone as
connected to the speech amplifier, with the amplifier's cable running on to the timer.[^manual][^sm9][^leaflet]

## Use in swimming

No ALGE source documents the SM9 in swimming. The product page lists athletics as its only sport,
the leaflet's list of sports does not include swimming, and ALGE's June 2026 aquatics catalogue
shows no start microphone in any of its systems.[^sm9][^leaflet][^cat2026] ALGE's swimming systems
are started with the [E-START](../starter/alge-e-start.md), which the TM-SWIM manual presents as a
replacement for the starting gun.[^swim]

ALGE states that the SM9 is not suitable for the [SU3](../starter/alge-su3.md), the start unit at the
starter's position in its [TM-SWIM](../timers/alge-tm-swim.md) pool system.[^sm9] The SU3 takes an
external start device such as the SM8 or the E-START on a five-pin DIN socket that supplies 11 V,
whereas the SM9 ends in banana plugs.[^su3] The TM-SWIM main unit and the
[Timy3](../timers/alge-timy.md) both have a banana start input, but neither manual says whether
that input provides the pull-up the SM9 needs.[^swim][^timy3]

See the [start-systems overview](../starter/index.md) for how swimming starts are signalled and the rules
that apply to them.

## Connections

The SM9 has a single two-wire connection.[^manual]

| Connection | Goes to | Notes |
|---|---|---|
| Banana plug pair, 2 m cable | Start channel C0 on an ALGE timer | Channel must have a pull-up; the line powers the microphone |
| Banana plug pair, 2 m cable | One green-black banana pair of a speech amplifier | The start line goes into the amplifier's other pair |

## Care and maintenance

ALGE asks for the connections and plugs to be looked over before use, and for an authorised
electrician to replace any damaged lead at once.[^manual]

## Specifications

| Specification | Value |
|---|---|
| Trigger | Report of a 6 mm (indoor) or 9 mm (outdoor) blank pistol |
| Output | Active low, 3–10 V DC, max. 100 mA switching current |
| Supply | From the timing channel's pull-up, over the two-wire cable |
| Cable | 2 m, banana plugs |
| Operating temperature | −20 to +60 °C |
| Length | 147 mm including grommet |
| Diameter | 20 mm max. |
| Weight | About 100 g including cable |
| Mounting | Velcro strap or cable tie on the barrel; or a tripod |

Figures are from the November 2023 manual.[^manual] The product page gives only the cable
length.[^sm9]

## Part numbers and accessories

This section lists the SM9's companion parts.[^sm9][^leaflet][^sv4sm]

| Item | Part number | Article |
|---|---|---|
| Start microphone | `SM9` | This article |
| Speech amplifier | `SV4-S` | [SV4 speech amplifier](alge-sv4.md) |
| Bluetooth speech amplifier | `SV5-BT` | [SV5-BT](alge-sv5-bt.md) |
| Bluetooth headset | `HS-BT1` | [HS-BT1](alge-hs-bt1.md) |
| Speaker start system | `BANG2` | [BANG](../external-speaker/alge-bang.md) |
| Predecessor | `SM8` | [SM8](alge-sm8.md) |

## See also

- [SM8](alge-sm8.md), [SM7](alge-sm7.md) and [SM6](alge-sm6.md): ALGE's earlier start microphones
- [E-START](../starter/alge-e-start.md): ALGE's electronic starting device, used in its swimming systems
- [SV4 speech amplifier](alge-sv4.md) and [SV5-BT](alge-sv5-bt.md): the speech amplifiers the SM9 can share a line with
- [Start systems](../starter/index.md): the start-systems overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [ALGE-Timing, Startmicrophone SM9 manual](https://alge-timing.com/downloads/userGuides/SM9_BE.pdf) (Version E23-11-14).
[^sm9]: [ALGE-Timing, SM9](https://alge-timing.com/en/product/4820/sm9) (product page, as of December 2026).
[^leaflet]: [ALGE-Timing, Startmicrophone SM9](https://alge-timing.com/downloads/leaflets/SM9_PE.pdf) (leaflet, 2025).
[^wb]: [ALGE-Timing, SM9](https://web.archive.org/web/20230929033753/https://alge-timing.com/en/product/4820/SM9) (product page, archived 29 September 2023).
[^sv4sm]: [ALGE-Timing, SV4/SM](https://alge-timing.com/en/product/2128/sv4/sm) (product page, as of November 2026).
[^sm8]: [ALGE-Timing, Start Gun, Start Microphone, Speech Amplifier, Headset](https://alge-timing.com/downloads/userGuides/SM8-SV4-HS2-BE.pdf) (manual, Version E101007).
[^su3]: [ALGE-Timing, Start Unit SU3 manual](https://alge-timing.com/downloads/userGuides/SU3_BE.pdf) (Version E-23-11-02).
[^swim]: [ALGE-Timing, Swimming Timing System Manual](https://alge-timing.com/downloads/userGuides/Swimming-BE.pdf) (Version E24-08-29).
[^timy3]: [ALGE-Timing, Timy3 General manual](https://alge-timing.com/downloads/userGuides/Timy3-Allgemein-BE.pdf) (Version E25-03-10).
[^cat2026]: [ALGE-Timing, Aquatic Sports](https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf) (catalogue, June 2026).
