---
title: ALGE SV4 speech amplifier
description: >-
  The SV4 is the ALGE-Timing belt-worn speech amplifier that lets a starter talk to the timing
  operator over the two-wire start line, made since 1998 in versions with and without a
  start-microphone socket.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: SV4
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`SV4-S`, `SV4/SM`'
  - label: Type
    value: 'Speech amplifier'
  - label: Connection
    value: 'Banana plugs to a two-wire line; DIN sockets for a headset and (SV4/SM) a start microphone'
  - label: Dimensions
    value: '120 × 73 × 40 mm (manuals); 125 × 75 × 40 mm (product pages)'
  - label: Weight
    value: 'About 100 g without battery (manuals); 186 g (product pages)'
  - label: Power
    value: 'One 9 V alkaline battery'
  - label: Earlier models
    value: '`SV4`, `SV4-SM` (1998)'
  - label: Status
    value: 'Current'
  - label: Manual
    value: '[SM8, SV4 and headset manual (E101007)](https://alge-timing.com/downloads/userGuides/SM8-SV4-HS2-BE.pdf)'
maintenance:
  - task: Pull out the headset, microphone and any other lead after the event
    intervals: [after-use]
    cite: [m1998, m2004, m2010]
---

<!--
Research notes, ALGE SV4 speech amplifier.

Surfaced 2026-11-19 while building out alge-sm8.md. Already named as SV4/SM or SV4-S on
alge-bang.md, alge-stb1.md and alge-e-start.md research notes.

What the held documents say:
  - ALGE-Timing, Start Gun, Start Microphone, Speech Amplifier, Headset manual E101007 (2010,
    sources/vendors/alge-timing/start-systems/): two types, SV4-S and SV4-SM (with a DIN socket for
    a start microphone such as the SM8). Headset DIN socket, banana sockets for the two-wire speech
    line (which can share a cable with the start line), earpiece volume (+6 dB to -20 dB), talk
    button and three-position talk switch, belt clip. Switches on when a headset is plugged in;
    feeds the start microphone from its battery; unplug everything after the event. 9 V alkaline,
    about 150 h at 20 C and 25 h at -20 C including the microphone; beeps every 3 s below 5.5 V.
    Polarity of the line right when the LED blinks. 120 x 73 x 40 mm, about 100 g without battery.
    Headsets then were HS2-2 and HS2-1.
  - ALGE-Timing, Communication System manual E250108 (2025): same SV4-S text with HS4-1/HS4-2
    headsets; adds the SV5-BT, a Bluetooth/USB-C successor-type amplifier with a Li-Ion battery,
    with which HS4 headsets cannot be used.
  - ALGE product pages (read 2026-11-19): SV4/SM is for the E-Start as a start device and for old
    start microphones SM8 or older; SV4-S has two banana pairs and is the one to use with the SM9;
    both 125 x 75 x 40 mm, 186 g, 9 V, 150 h, delivered with a 000-05 banana cable; sports listed
    include aquatics.
  - ALGE, Start Devices for Track and Field V1510.1 (2015) and 2017 general catalogue: SV4/SM with
    SM8 and HS3-2; one two-wire line carries impulse and voice. 2017 catalogue also shows an SV4-S
    in the SSD1 start-door drawing.
  - BANG2 manual E23-11-14: SV4-S or SV4/SM can connect to the BANG2 banana sockets for talk to
    the timing operator.
  - Timer S4 manual E-06-04-18: an SV3 amplifier works over a single pair of wires; SV3/SM6 pair
    for a start microphone. Predecessor, inferred.
Not established: introduction date, price, the SV5-BT's relation to the SV4 beyond sharing a role.

Sources:
  - ALGE-Timing, Start Gun, Start Microphone, Speech Amplifier, Headset manual, Version E101007 (alge-timing.com/downloads/userGuides/SM8-SV4-HS2-BE.pdf)
  - ALGE-Timing, Communication System manual, Version E250108 (alge-timing.com/downloads/userGuides/ALGE-CommunicationSystem_BE.pdf)
  - ALGE-Timing product pages SV4/SM (alge-timing.com/en/product/2128/sv4/sm) and SV4-S (alge-timing.com/en/product/2127/sv4-s), read 2026-11-19
  - ALGE-Timing, Start Devices for Track and Field, V1510.1, 2015 (splitsecond.com.au/brochures/Athletics-Start-Devices-KE.pdf)

Built out 2026-12-08. Added from the Wayback Machine (filed in sources/vendors/alge-timing/
start-systems/ and catalogs-brochures/, PyMuPDF text):
  - Speech Amplifier SV4 and Headset Q34 manual E-98-06-30 (sv4-be.pdf) and German D-98-06-30:
    earliest SV4 document. A second amplifier sits at the other end of the line. Q34 headset with
    a 2 or 5 m cord that may not be extended. Three models: SV4; SV4-SM with a socket for a start
    microphone (SM7 given as the example), which it powers; SV4-S with a switch and button. Turns
    on when the headset is plugged in; the middle switch position does not turn it off, so unplug
    every cable after the race. Volume +6, 0 and -20 dB. 9 V alkaline; about 150 h at 20 C and
    25 h at -20 C for the SV4 and SV4-SM with the SM7; beeps every 3 s below 5.5 V (about 10%
    left); battery change steps; about 120 x 73 x 40 mm, about 100 g without battery.
  - SM8, SV4/SM and Q34 manual E 2004-02-12 (and German twin): voice runs over the start wire between
    starter and timing operator (an OPTIc given as the timing device); knocking in the earphone
    when the battery is low; unplug headset and SM8 after the competition; two-wire cable such as a KT 300
    reel; polarity right when the microphone's LED blinks. SM8 socket pins: 1 open-collector
    output (12 V, 50 mA, about 100 ms low), 3 ground, 4 6-15 V at 0.6 mA from the SV4/SM, 5 5 V at
    0.4 mA from an OCD1. Headset socket pins 1 microphone, 2 ground, 3 earphone. Switch: up on,
    middle microphone off, down push to talk.
  - SM8 leaflets (2003 and 2010 PDFs, archived 2006 and 2014): start-gun sports include swimming;
    voice and start impulse on one two-wire cable; 2003 with the Q34, 2010 with the HS2-2 (outdoor,
    ear protection) and HS2-1 (indoor, one ear free).
Maintenance checklist (8 December 2026): the 1998, 2004, 2010 and 2025 manuals all say to unplug
the headset and microphone after the event; no battery-change interval is given. The 2010 manual's
cleaning advice (soft cloth only) has no interval.
-->

The SV4 is a small battery-powered speech amplifier made by
[ALGE-Timing](../../../vendors/alge-timing.md). The starter wears it on a belt with a headset
plugged in, and it carries their voice to the timing operator, and the operator's voice back,
over a two-wire line.[^m1998][^m2010] That line can be the same pair of wires that carries the
start impulse, so one cable reel serves both.[^m2004][^leaf2010] The SV4/SM version also powers an
[SM8](alge-sm8.md) start microphone on the starter's gun and passes its impulse to the
timer.[^m2004] ALGE's leaflets list swimming among the sports started this way.[^leaf2003][^leaf2010]

## Role on deck

At a start with a pistol, the starter's SV4/SM sits between the headset, the start microphone and
the cable back to the timing desk. The microphone turns the shot into a start impulse, and the
amplifier lets the starter and the operator speak over the same line before and after the
start.[^m2004][^m2010] ALGE's manuals name a [KT 300](alge-kt-cable-reels.md) cable reel for that
line.[^m2004][^m2010] At the other end sits a second amplifier or a timer with a speech input, such
as the [Timer S4](../timers/alge-timer-s4.md) or an [OPTIc](../../common/photo-finish/alge-optic.md)
photo-finish system.[^m1998][^m2010] The [BANG2](../external-speaker/alge-bang.md) start speaker
takes an SV4 on its banana sockets for the same purpose.[^bang2]

## History and models

The earliest SV4 manual, from June 1998, describes three models: the plain SV4, the SV4-SM with a
socket for a start microphone, and the SV4-S with a switch and push button. Its example microphone
is the [SM7](alge-sm7.md).[^m1998] By 2004 ALGE wrote the microphone version as SV4/SM and paired
it with the SM8.[^m2004] The 2010 manual offers two types, the SV4-S and the SV4/SM.[^m2010] On
ALGE's product pages the SV4/SM is meant for the [E-START](../starter/alge-e-start.md) and older
start microphones up to the SM8, and the SV4-S, with two pairs of banana sockets, is the one to use
with the [SM9](alge-sm9.md).[^pp]

The headset changed over the same period, from the [Q34](alge-q34.md) of 1998 and 2004 to the
[HS2-2 and HS2-1](alge-hs2.md) in 2010 and the [HS4 headsets](alge-hs4-1.md) in the 2025
manual.[^m1998][^m2004][^leaf2010][^m2025] The 2025 manual also introduces the
[SV5-BT](alge-sv5-bt.md), an amplifier with a rechargeable battery for Bluetooth and USB-C
headsets, with which HS4 headsets cannot be used.[^m2025] An earlier amplifier, the
[SV3](alge-sv3.md), appears in the 2006 Timer S4 manual.[^s4]

## Design and controls

The SV4 is a handheld box with a belt clip.[^m1998] Its controls are:[^m1998][^m2010]

- a volume control for the headset earpiece, from +6 dB (twice the normal level) to −20 dB
  (a twentieth of it)
- a three-position switch for the headset microphone: on, off, or on only while the lever is held
  down
- on the SV4/SM, an LED that blinks when the line is connected with the right polarity

The amplifier has no power switch. It turns on when a headset is plugged in, and stays on until
everything is unplugged; the off position of the microphone switch does not turn it
off.[^m1998][^m2025]

## Connectivity

The headset plugs into a 5-pin DIN socket, which carries the microphone, the earphone and a common
ground.[^m2004][^m2025] Banana sockets take the two-wire line.[^m1998] The SV4/SM has a second DIN
socket for the start microphone, which receives the microphone's open-collector impulse and supplies
it with 6–15 V at a fraction of a milliamp. Another pin of that socket takes a stabilized 5 V
supply from an [OCD1](alge-ocd1.md) instead.[^m2004] ALGE's product pages say both versions come with
a [`000-05`](../../common/accessories/alge-cable-000.md) banana cable.[^pp]

## Power

A single 9 V alkaline battery in a compartment on the underside runs the amplifier and, on the
SV4/SM, the start microphone. ALGE gives about 150 hours at 20 °C and about 25 hours at −20 °C,
with the microphone included.[^m1998][^m2010] The 1998 manual says it beeps every three seconds
when the battery falls below 5.5 V, about a tenth of its capacity. The 2004 and later manuals
describe a knocking sound in the earphone instead.[^m1998][^m2004][^m2025]

## Documentation discrepancies

The documents disagree on these points:

- Size and weight: 120 × 73 × 40 mm and about 100 g without the battery in the manuals, and
  125 × 75 × 40 mm and 186 g on the product pages.[^m1998][^m2010][^pp]
- Low-battery warning: a beep every three seconds in 1998, and a knocking sound in the earphone from
  2004.[^m1998][^m2004]
- Model names: SV4-SM in 1998, and SV4/SM from 2004, with both forms in the 2010
  manual.[^m1998][^m2004][^m2010]

## Care and maintenance

Every edition of the manual says to unplug the headset and the start microphone when the event is
over, because the amplifier stays on and drains its battery while anything is
connected.[^m1998][^m2004][^m2010] The 2010 manual asks for the case to be cleaned with a soft
cloth only.[^m2010]

## Specifications

| Item | Value |
|---|---|
| Versions | SV4-S; SV4/SM with a start-microphone socket |
| Line | Two-wire, banana sockets; can be shared with the start impulse |
| Headset socket | 5-pin DIN |
| Earpiece volume | +6 dB to −20 dB |
| Battery | 9 V alkaline |
| Battery life | About 150 h at 20 °C, about 25 h at −20 °C, start microphone included |
| Size | About 120 × 73 × 40 mm (manuals); 125 × 75 × 40 mm (product pages) |
| Weight | About 100 g without battery (manuals); 186 g (product pages) |

Sources: the 1998 and 2010 manuals and the product pages.[^m1998][^m2010][^pp]

## Part numbers and accessories

This section lists the parts the SV4 documents name.

| Part | Description |
|---|---|
| `SV4-S` | Amplifier with switch and push button[^m2010] |
| `SV4/SM` | Amplifier with a start-microphone socket[^m2010] |
| [`SM8`](alge-sm8.md), [`SM7`](alge-sm7.md) | Start microphones for the SV4/SM[^m2004][^m1998] |
| [`Q34`](alge-q34.md), [`HS2-2`, `HS2-1`](alge-hs2.md), [`HS4-1`](alge-hs4-1.md) | Headsets of successive periods[^m1998][^leaf2010][^m2025] |
| [`000-05`](../../common/accessories/alge-cable-000.md) | Banana cable supplied with the amplifier[^pp] |
| [`KT 300`](alge-kt-cable-reels.md) | Cable reel for the two-wire line[^m2004] |

## See also

- [SM8](alge-sm8.md) and [SM9](alge-sm9.md): the start microphones it serves
- [SV5-BT](alge-sv5-bt.md) and [SV3](alge-sv3.md): ALGE's other speech amplifiers
- [BANG](../external-speaker/alge-bang.md): the start speaker system it can talk through
- [Swimming accessories](index.md): the accessories overview

## References

[^m1998]: [ALGE, Speech Amplifier SV4 and Headset Q34](https://web.archive.org/web/20040715165103/http://www.alge-timing.com/alge/download/manual/sv4/sv4-be.pdf) (manual, Version E-98-06-30; archived).
[^m2004]: [ALGE-Timing, Startmicrophone SM8, Speech Amplifier SV4/SM, Headset Q34](https://web.archive.org/web/20040715161611/http://www.alge-timing.com/alge/download/manual/SM8/SM8-SV-Q34-BE.pdf) (Version E 2004-02-12; archived).
[^m2010]: [ALGE-Timing, Start Gun, Start Microphone, Speech Amplifier, Headset](https://alge-timing.com/downloads/userGuides/SM8-SV4-HS2-BE.pdf) (manual, Version E101007).
[^m2025]: [ALGE-Timing, Communication System manual](https://alge-timing.com/downloads/userGuides/ALGE-CommunicationSystem_BE.pdf) (Version E250108), 2 and 3.
[^leaf2003]: [ALGE-Timing, Startmicrophone SM8, Speech Amplifier SV4-SM, Headset Q34](https://web.archive.org/web/20060115042703/http://www.alge-timing.com/alge/download/brochure/SM8+SV4+Q34/Startmikrophon%20SM8-PE.pdf) (leaflet, 2003; archived).
[^leaf2010]: [ALGE-Timing, Startmicrophone SM8, Speech Amplifier SV4-SM, Headset HS2-X](https://web.archive.org/web/20140628205120/http://www.alge-timing.com/alge/download/brochure/SM8+SV4+HS2-2/SM8-PE.pdf) (leaflet, 2010; archived).
[^pp]: ALGE-Timing product pages [SV4/SM](https://alge-timing.com/en/product/2128/sv4/sm) and [SV4-S](https://alge-timing.com/en/product/2127/sv4-s), read November 2026.
[^bang2]: [ALGE-Timing, Speaker System BANG2 manual](https://alge-timing.com/downloads/userGuides/BANG2-BE.pdf) (Version E23-11-14).
[^s4]: [ALGE-Timing, Timer S4 manual](https://alge-timing.com/downloads/userGuides/s4-be.pdf) (Version E-06-04-18).
