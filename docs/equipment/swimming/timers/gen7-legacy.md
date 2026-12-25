---
title: Colorado Time Systems Gen7 Legacy Timer
description: "Colorado Time Systems Gen7 Legacy Timer (GEN7-TMR-L): reuse of existing CTS deck wiring, software, specifications, installation, and the Serial timer compared."
updated: 2026-12-11
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Colorado Time Systems Gen7 Legacy Timer
infobox:
  - label: Manufacturer
    value: Colorado Time Systems
  - label: Part number
    value: '`GEN7-TMR-L`'
  - label: Type
    value: Swim timing console
  - label: Interface
    value: 'Windows laptop or tablet, over Ethernet'
  - label: Connection
    value: Existing CTS multi-pin lane harnesses
  - label: Lanes
    value: Up to 12 (in-deck or on-deck)
  - label: Dimensions
    value: 4.90 × 14.23 × 13.07 in (12.5 × 36.1 × 33.2 cm)
  - label: Weight
    value: 11.0 lb (5.0 kg)
  - label: Power
    value: 12 VDC; internal NiMH battery
  - label: Certifications
    value: 'cULus, FCC, RoHS'
  - label: Manual
    value: CTS F1058
    href: >-
      https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7LegacyTimerUserGuide_F1058.pdf
maintenance:
  - task: Look over the back-panel connectors on the timer. Clean them with alcohol on a cotton swab, never with Lime-A-Way
    intervals: [before-use, start-of-season, end-of-season]
    cite: [checklist, f1058]
    supplies: [isopropyl-alcohol, cotton-swabs]
    note: The guide asks for the inspection every time a harness is plugged in.
  - task: Clean the back-panel connectors with isopropyl alcohol (90% or stronger) on a cotton swab, as the manual describes, then coat them with Strikehold spray
    intervals: [monthly, start-of-season, end-of-season]
    cite: [checklist]
    supplies: [isopropyl-alcohol-90, cotton-swabs, strikehold]
  - task: Install any newer firmware and software CTS has released
    intervals: [monthly, start-of-season, end-of-season]
    cite: [checklist]
  - task: Clean the unit, and its keyboard inserts where it has them, following the manual
    intervals: [start-of-season, end-of-season]
    cite: [checklist]
  - task: Check every cable and in-deck connector for corrosion. Clean a corroded jack with rubbing alcohol, rinse and dry it, then grease it
    intervals: [before-use]
    cite: [f1058]
    supplies: [isopropyl-alcohol, cotton-swabs, dielectric-grease]
---

<figure class="wiki-figure">
  <a href="/assets/gen7-serial-timer.webp">
    <img src="/assets/gen7-serial-timer.webp" srcset="/assets/gen7-serial-timer-480.webp 480w, /assets/gen7-serial-timer-800.webp 800w, /assets/gen7-serial-timer.webp 1200w" sizes="(max-width: 600px) 100vw, 400px" fetchpriority="high" width="1200" height="870" alt="A light grey Gen7 timing console seen from the front left: a low wedge-shaped case with a curved top, a narrow slot along the top edge, and a front face carrying a circular vent, two rows of small status lights, the GEN7 TIMER logo and a round power button." />
  </a>
  <figcaption>A Gen7 Serial Timer. The Legacy console is built in the same case, to the same dimensions and weight, and is indistinguishable from this angle; the two differ in how they cable to the deck.</figcaption>
</figure>

<!-- TODO: needs source: a photograph of a Gen7 Legacy Timer rear panel. The front
     panel is common to both consoles and is now photographed, lit and unlit, on the
     Gen7 Serial Timer page; the rear multi-pin lane connectors are the only externally
     visible difference, and no picture of them is held. This page reuses the Serial
     timer's front view meanwhile, which the caption explains.
Maintenance checklist (3 December 2026): the CTS checklist (September 2024) "Timers and controllers (System 6, Gen7, WTTC)" rows and the user guide's Routine Maintenance appendix (connector, case and cable care, plus touchpad plugs) were read.
-->

The Gen7 Legacy Timer (part number `GEN7-TMR-L`) is a [swim timing console](index.md) made by
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) (CTS). It
is one of the two consoles in the company's Gen7 swim-timing platform: it collects the
finish signals from each lane's touchpad and backup pushbuttons, runs the race clock,
and drives the scoreboard, and it is operated from a Windows laptop or tablet connected
over Ethernet rather than from a built-in keypad.[^f1058][^product] The Legacy console
cables to the deck through a facility's existing CTS lane hardware and display boards,
so it can replace an older CTS console without rewiring the pool.[^f1058][^blog]

## Role in the timing system

The Legacy timer occupies the same place in a timing system as the
[Gen7 Serial Timer](gen7-serial.md): it is the head end that the deck equipment
connects back to. Each lane's touchpad, pushbuttons, and relay-judging platform run
through deckplates or cable harnesses to the timer; the starter's console and speaker
also connect to it. The timer measures the elapsed time for every lane and sends
results to the scoreboard. A separate computer running CTS's [Gen7 Swimming](../../../software/timing/gen7-swimming.md) software is
the operator's interface, and third-party meet-management software supplies start lists
and receives results, but the console does the timing itself.[^f1058]

What separates the two Gen7 consoles is the deck cabling. The Serial timer drives
CTS's newer connect-hub bus; the Legacy timer instead drives a facility's existing
multi-pin CTS lane harnesses and display boards, which lets it stand in for an older
CTS console, described by CTS as "a direct replacement for any existing CTS Timing
Console", while keeping the Gen7 software interface.[^f1058][^blog] It supports
in-deck and on-deck systems of up to 12 lanes.[^product]

Under World Aquatics rules, competition times are recorded to a hundredth of a second,
and championship swimming is timed by fully automatic officiating equipment, touchpads
at both ends of each lane, backed up by pushbuttons, of which this timer is the central
component.[^warules]

## Design and hardware

The console shares the Gen7 enclosure: a sealed unit about 4.9 in tall and 14 in wide,
weighing 11 lb, with no screen or keypad other than a power button.[^f1058] A lighted
bar and a row of indicators on the front convey the timer's state:[^f1058]

| LED pattern | Meaning |
|---|---|
| Blank | Not ready |
| Slow sweep | Booting |
| Pulsing | Ready for a race |
| Fast sweep | Running a race |

Additional front indicators show wired and wireless scoreboard data, network link, USB
traffic, timing-event data, charging, and power. A charging light glows blue while the
battery charges and is dark when charging is complete or the unit is unplugged; the
charging chip lights the indicator red if it detects a battery fault.[^f1058]

The timer runs from a 12 VDC supply or an internal 7.2 V, 10,000 mAh nickel-metal-hydride
battery. The specifications appendix in the user guide rates the battery for up to about
six hours of normal use.[^f1058] CTS's Legacy datasheet and product page give a higher
figure of about eight hours; the appendix rating is the more specific and conservative of
the two.[^legacyds]

The rear panel carries the connectors that distinguish this console from the Serial
model: a separate legacy-scoreboard output and eight multi-pin lane connectors in four
pairs, near-end and far-end for lanes 1–10 and near-end and far-end for lanes 11 and 12,
alongside the ports both Gen7 consoles share.[^f1058] Each is listed under
[Connectivity](#connectivity).

## Connectivity

The table lists the rear-panel connectors as the user guide labels them, with the ratings
from its specifications.[^f1058]

| Connector | What plugs in | Rating |
|---|---|---|
| Start System | The start system, on the start jumper cable that matches it: [`R-SJ-xx`](../accessories/cts-r-sj-start-jumper-cable.md) for a Championship, [`R-INF-SJxx`](../accessories/cts-r-inf-sj-start-jumper-cable.md) for the Infinity, Infinity Pro and Championship Elite (see [CTS cable harness](../deck-cabling/cts-cable-harness.md#connection-to-the-timer)) | Start input, 3.3 V at 1.7 mA |
| Lanes 1–10 Near End; Lanes 11 & 12 Near End (two connectors each) | The near-end cable harness, or the near-end cable of an in-deck system | Timing inputs, 3.6 V at 1.8 mA each |
| Lanes 1–10 Far End; Lanes 11 & 12 Far End (two connectors each) | The far-end harness, or an in-deck system's far-end cable | Timing inputs, 3.6 V at 1.8 mA each |
| Legacy Scoreboard | A scoreboard on the older RS-232 link | RS-232, ±12 V, 60 mA maximum |
| Gen7 Scoreboard Data (two connectors) | A scoreboard on an RS-485 link | RS-485 differential pair, 3 V, 300 mA maximum, each with short-circuit-protected 12 V power at up to 2.5 A |
| CTS Expansion Port | A PC, by USB B | Bidirectional, powered by the PC |
| Meet Management USB | The meet-management computer, by USB B | Bidirectional; seen by the computer as a virtual COM port |
| USB (type A) | A USB device | 5 V, 500 mA |
| Ethernet | The interface computer, directly or through a network | 1 Gbit, isolated |
| Power | The [`R-920-055`](../accessories/cts-r-920-055-power-supply.md) power supply | 12 V, 8 A maximum; also charges the battery |

Lane equipment reaches the timer through the cable harness. The touchpads, buttons and
relay platforms connect to the harness or deckplates at each lane, and the harness's
near-end and far-end cables go into whichever of the timer's lane connectors are
free.[^f1058] The only serial port in the conventional sense is the RS-232 legacy
scoreboard output; meet-management software reaches the timer over USB as a virtual COM
port, or by sharing files over a network.[^f1058] The "Serial" in the name of the
[Gen7 Serial Timer](gen7-serial.md) marks that model's newer connect-hub deck cabling,
not an RS-232 port.[^blog]

The Legacy timer's lane inputs are the multi-pin connectors used by existing CTS timing
harnesses, not the keyed connect hubs of the Serial model. The specifications list 98
timing inputs across eight connectors (primary, backup, near end, and far end), each at
3.6 V and 1.8 mA, which together carry the touchpad, pushbutton, and relay-judging
signals for up to 12 lanes.[^f1058]

Scoreboard connections reflect the console's compatibility with older displays. The rear
panel provides an RS-232 output (±12 V, 60 mA) for a legacy scoreboard and two RS-485
differential-pair outputs (3 V, 300 mA, with short-circuit-protected 12 V power), and the
timer has a built-in 2.4 GHz wireless link for wireless scoreboards, a function that on
a System 6 console required a separate WA-1 or WA-2 adapter. CTS lists the Legacy timer
as driving LED numeric and LED video displays.[^f1058][^blog]

The start system reaches the timer by one of three routes: a single start-signal cable
straight to the timer, separate starter and speaker cables into a deckplate, or the start
pod on a primary cable harness, which carries its own start input.[^f1058] How meet-management
software connects to the timer is covered under
[Meet-management software](#meet-management-software) below.

## Software and operation

The operator's laptop or tablet runs the same Gen7 Swimming software as the Serial timer
and reaches the console over the same network, by cabled Ethernet, Wi-Fi, or a direct
cable. On start-up the software discovers the timer automatically (or by a manually
entered IP address); when several timers share a network, each timer's coloured "case
lights" help tell them apart. The operator then creates or opens a meet and session,
choosing a governing body and the course configuration.[^f1058]

The timer and its computer must share one network. Discovery, the encrypted control
channel, the diagnostic SSH login, and the self-assigned address used when no DHCP
server is present all work as they do on the
[Serial timer](gen7-serial.md#software-and-operation), which lists the ports
involved.[^f1058]

During a session the main screen shows the timer's state, *Ready for Start*, the
running time, and *Finished*, with a toolbar for printing, race data, diagnostics, and
settings.[^f1058] The software adds several meet-running options: an "Event 0" test-race
mode that runs a full test without affecting meet data, running only even or odd heats or
only one gender's events, and a per-lane distance setting that lets one or more lanes
finish in fewer lengths than the rest of the race, which CTS describes as intended for
merging time-trial events.[^blog]

Two features address reliability. A diagnostics screen tests every input, in a real-time
mode with the pool empty and a pre-meet mode while someone walks the deck triggering each
pad, button and relay platform, and reports each one as open, closed, shorted or corroded;
the scoreboard can also show each input's state during the walk.[^f1058][^legacyds] These
tests match the Serial timer's, but two Serial functions are missing from the Legacy user
guide: input detection, in which Serial deckplates identify what is plugged into each
socket, and a speedlight test, in which the deckplates measure the current through each
starting light.[^f1058][^f1034]

The second feature is a race-finish safeguard, which logs all timing data on the timer
itself. If the laptop or tablet interface drops, the timer keeps running and will finish the race, with the raw data
available for replay. A second timer can still be added for redundancy, but it is not
required as it was with a System 6 console.[^f1058][^blog]

## Updating the software and firmware

The Legacy user guide describes the same Available Timers window as the Serial guide: it
shows each timer's firmware version and displays Update(s) Req'd when updates are
pending.[^f1058] CTS's update guide covers Gen7 as a whole and does not name the Legacy timer.
Its [procedure](gen7-serial.md#updating-the-software-and-firmware) treats Serial systems as a
special case, adding a second batch of node updates and a longer run time, so a Legacy timer
would be expected to take only the internal batch. That is an inference from the guide's
wording, not a CTS statement.[^f1049] CTS's maintenance checklist groups the Gen7 with its
other timers and marks firmware and software updates as a monthly task, repeated at the start
of a season and before extended storage.[^checklist]

## Meet-management software

Meet-management software supplies start lists to the timer and records the results it
returns; the console does the timing itself. The Legacy timer offers the same four
connections as the
[Gen7 Serial Timer](gen7-serial.md#meet-management-software), where they are described
in full: USB straight to a port on the timer, USB to the interface laptop through CTS's
[`USB2USB`](../../common/accessories/cts-usb-connect.md) coupler, a shared Windows folder over the network, and a UDP link that carries
the swimmers' names to the console for the operator's screen and the scoreboard, along
with team scores and full event results. The first three are interchangeable in what they exchange, so the
choice among them comes down to what the meet-management computer can reach.[^f1058]
Hy-Tek Meet Manager opens the timer as a USB serial port through its Colorado Time
Systems interface, and it is the only program CTS records as supporting the UDP
data.[^f1058][^hytek] [Swimtopia Meet](../../../software/meet-management/meet-maestro.md), formerly Meet Maestro, detects the timer on its own and imports
each race's touchpad, pushbutton, reaction, and split times.[^swimtopia] That support
left its beta phase in June 2026.[^stnotes]

One requirement is particular to this console. Name integration reaches
[DisplayLink Plus](../../../software/display/displaylink-plus.md) over RS-485, so on the Legacy
timer it must run through one of the RS-485 scoreboard outputs rather than the RS-232
legacy output, which does not support it.[^f1058]

## Compared with System 6 and the Serial timer

CTS presents the Legacy timer as a direct replacement for its [System 5](system-5.md) and System 6
consoles, one that does not require changing the deck cabling. Where System 6 was a
self-contained console operated from its own keypad, connected to meet-management
software over a serial link, and needed a second timer as its only backup, the Legacy
timer moves the interface to a Windows computer, connects to meet-management software
over USB or network file sharing, recovers from an interface failure on its own, and
carries a built-in wireless scoreboard link that System 6 required an adapter to
provide.[^blog]

Within the Gen7 line, the Legacy timer and the [Gen7 Serial Timer](gen7-serial.md) share
the same enclosure, Gen7 software, meet-management connections, input tests and
race-finish safeguard; the difference is the deck cabling, and with it two Serial-only
diagnostic functions. The Serial timer uses CTS's connect-hub bus with keyed, colour-coded,
wet-pluggable titanium connectors and titanium deckplates, and its cabling supports up to
20 lanes; the Legacy timer reuses a facility's existing multi-pin CTS harnesses and
display boards for up to 12 lanes, and adds an RS-232 legacy-scoreboard output the Serial
model does not carry.[^f1058][^blog] The connect-hub patent (US 10,137,353) covers the
Serial model's connect-hub cabling, which the Legacy timer does not use; the
titanium-deckplate patent (US 8,602,815) covers a deck component used in CTS in-deck
installations, including Legacy in-deck systems. CTS names the component-detection patent
(US 11,192,016) for the Serial system only; its Legacy datasheet and user guide name no
patents.[^patentnode][^patentplate][^patentdetect][^serialds] Both
Gen7 consoles remain current products, sold by CTS and stocked by independent
aquatic-equipment dealers.[^dealer]

The table sets the two Gen7 consoles side by side, from the CTS user guide and datasheet
for each.[^f1058][^legacyds][^f1034][^serialds][^blog]

| | Gen7 Serial Timer | Gen7 Legacy Timer |
|---|---|---|
| Part number | `GEN7-TMR` | `GEN7-TMR-L` |
| Deck cabling | CTS connect-hub bus: keyed, colour-coded, wet-pluggable titanium connect hubs and deckplates | A facility's existing CTS multi-pin lane harnesses and deckplates |
| Lanes | Up to 20 | Up to 12, in-deck or on-deck |
| Lane connectors on the timer | One in-deck connection; on-deck near-end and far-end connections | Eight multi-pin connectors in four pairs: near and far end for lanes 1–10, near and far end for lanes 11 and 12 |
| Scoreboard outputs | RS-485 (three); built-in wireless scoreboard link | RS-485 (two), RS-232 for a legacy scoreboard; built-in 2.4 GHz wireless |
| Displays listed by CTS | LED numeric and LED video | LED numeric and LED video |
| Operator interface | Windows laptop or tablet over Ethernet | Windows laptop or tablet over Ethernet |
| Meet-management link | USB to the timer or to the interface laptop, or Windows file sharing over the network; a UDP network link for names, team scores and results | Same |
| Diagnostics | Real-time and pre-meet input tests (open, closed, shorted, corroded); input detection on in-deck deckplates; speedlight current test | Real-time and pre-meet input tests (open, closed, shorted, corroded) |
| Battery | 7.2 V, 10,000 mAh NiMH; about 6 h on a small system, about 3 h on a large one | 7.2 V, 10,000 mAh NiMH; about 6 h in the user guide, about 8 h in the datasheet |
| Case | 4.90 × 14.23 × 13.07 in, 11.0 lb | Same case, dimensions and weight |
| Patents named by CTS | US 10,137,353 (connect hubs); US 11,192,016 (component detection); US 8,602,815 (deckplate) | None named in the Legacy datasheet or user guide |
| Typical use | New installations wired for connect hubs | Replacing a System 5 or System 6 console without rewiring the deck |

## Care and maintenance

CTS's 2024 checklist lists the Gen7 with its other timers: the back-panel connectors are
inspected before use, cleaned with alcohol and coated with Strikehold monthly, and the firmware
and software are kept current. The case is cleaned at the start and end of a season.[^checklist]
The user guide asks for the back-panel connectors to be looked at each time a harness is plugged
in, and warns against steel wool and Lime-A-Way on them. Cable and in-deck connectors are checked
for corrosion before use and cleaned with rubbing alcohol and silicone grease, the case takes a
neutral detergent and no solvents, and switching the touchpads off between sessions cuts down
on corrosion.[^f1058]

## Specifications

| | |
|---|---|
| Dimensions (H × W × L) | 4.90 × 14.23 × 13.07 in (12.45 × 36.14 × 33.20 cm) |
| Weight | 11.0 lb (5.0 kg) |
| Operating temperature | 0–45 °C (storage −20–70 °C) |
| Humidity / altitude | 90% non-condensing; 0–3000 m |
| Power | 12 VDC, 7.5 A Class 2 supply (R-920-055) |
| Battery | 7.2 V, 10,000 mAh NiMH; up to ~6 h normal use |
| Lanes | Up to 12 (in-deck or on-deck) |
| Timing inputs | 98 inputs across 8 connectors (primary/backup, near/far end), 3.6 V @ 1.8 mA |
| Scoreboard outputs | RS-232 (±12 V, 60 mA); two RS-485 (3 V, 300 mA); built-in 2.4 GHz wireless |
| Data | Gigabit Ethernet (isolated); USB; start input 3.3 V @ 1.7 mA |
| Certifications | cULus, FCC, RoHS |
| Patents | None named by CTS for this console |

## Installation and safety

The Gen7 timer is made for indoor or outdoor pools and must be installed to the
electrical code for its location (in the United States, the National Electrical Code),
and kept far enough from the water that it is not splashed.[^f1058] A unit brought in from
the cold needs to warm up somewhere dry until it reaches the temperature of the room,
which keeps condensation from forming inside it. Replacing a fuse or similar servicing must be done only with
the unit disconnected from power; there are no other user-serviceable parts inside, and
opening the enclosure voids the warranty.[^f1058]

## Part numbers and accessories

- `GEN7-TMR-L`, Gen7 Timer with legacy connections.
- `R-920-05x`, power supply (regional plug variants).
- `R-600-302`, laptop for the user interface.
- [`R-470-117`](../../../software/timing/gen7-swimming.md), Gen7 Swimming software (`R-470-118`, software maintenance).
- `USB2USB`, CTS USB-Connect coupler, linking a meet-management computer to the
  interface laptop over a simulated serial connection.

## See also

- [Timers](index.md): the timing-console overview and the Gen7 comparison table
- [Gen7 Serial Timer](gen7-serial.md): the connect-hub console in the same platform
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^f1058]: [Colorado Time Systems, Gen7 Legacy Timer User Guide (F1058)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7LegacyTimerUserGuide_F1058.pdf) (Rev 202603).
[^f1049]: [Colorado Time Systems, Gen7 Software Updates (F1049)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7_Software_Updates_F1049.pdf), v1.6.0, November 2020.
[^checklist]: [Colorado Time Systems, Maintenance Checklist, September 2024](https://www.coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Maintenance-Checklist.pdf), timers and controllers.
[^product]: [Colorado Time Systems, Gen7 Swim Timing (Legacy)](https://coloradotime.com/products/gen7-swim-timing-legacy).
[^blog]: [Colorado Time Systems, Serial or Legacy, Which Gen7 Timer is Right for You?](https://coloradotime.com/blog/serial-or-legacy-which-gen7-timer-is-right-for-you).
[^patentdetect]: [US Patent 11,192,016 B2, Apparatus and method for the detection of timing components in swimming pools](https://patents.google.com/patent/US11192016B2/en) (assignee Everlast Climbing Industries, dba Colorado Time Systems).
[^patentnode]: [US Patent 10,137,353 B2, System for timing and scoring aquatic sports in pools](https://patents.google.com/patent/US10137353B2/en) (assignee Everlast Climbing Industries, dba Colorado Time Systems; connect-hub networked-node system).
[^patentplate]: [US Patent 8,602,815 B2, Swimming pool deckplate for horizontal surfaces with integrated slopes around electrical contacts](https://patents.google.com/patent/US8602815B2/en) (assignee Everlast Climbing Industries, dba Colorado Time Systems; titanium deckplate).
[^warules]: [World Aquatics, Swimming Rules](https://resources.fina.org/fina/document/2023/01/04/65961a45-bde5-4217-b666-ca1f5dc2d1f0/1_Swimming-Technical-Rules.04.01.2023.pdf), competition times are recorded to a hundredth of a second, timed by automatic officiating equipment.
[^hytek]: [Hy-Tek / ACTIVE, Interface with Colorado Gen 7 Timer](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Interface-with-Colorado-Gen-7-Timer).
[^swimtopia]: [Swimtopia, CTS System 6 or Gen7 Timing Consoles](https://help.swimtopia.com/hc/en-us/articles/360056845272-CTS-System-6-or-Gen7-Timing-Consoles-Integration-Setup-and-Running-Your-Meet) (help article, November 2026).
[^stnotes]: [Swimtopia, Release Notes](https://help.swimtopia.com/hc/en-us/articles/360002898732) (entry of 22 June 2026).
[^dealer]: Dealer listings: [Recreonics, CTS Gen7 Legacy Swim Timing](https://www.recreonics.com/product/colorado-time-gen7-legacy-swim-timing/); [Team Aquatic Supplies, CTS Gen7 Legacy Timing](https://team-aquatic.com/products/coloroda-time-system-gen7-legacy-timing).
[^legacyds]: [Colorado Time Systems, Gen7 Legacy Swimming datasheet](https://coloradotime.com/hubfs/PDFs/data%20sheets/Gen7_Legacy_Swimming.pdf), which states 8-hour battery life; also the [Gen7 Swim Timing (Legacy) product page](https://coloradotime.com/products/gen7-swim-timing-legacy).
[^f1034]: [Colorado Time Systems, Gen7 Serial Timer User Guide (F1034)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7SerialTimerUserGuide_F1034.pdf).
[^serialds]: [Colorado Time Systems, Gen7 Serial Swimming datasheet](https://web.archive.org/web/20260409172128/https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Gen7_Serial_Swimming.pdf), archived.
