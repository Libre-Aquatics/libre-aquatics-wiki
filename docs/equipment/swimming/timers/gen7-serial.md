---
title: Colorado Time Systems Gen7 Serial Timer
description: "The CTS Gen7 Serial Timer: connect-hub cabling, specifications, laptop setup and software updates, and how the console compares with the Gen7 Legacy timer."
updated: 2026-12-12
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Colorado Time Systems Gen7 Serial Timer
infobox:
  - label: Manufacturer
    value: Colorado Time Systems
  - label: Part number
    value: '`GEN7-TMR`'
  - label: Type
    value: Swim timing console
  - label: Interface
    value: 'Windows laptop or tablet, over Ethernet'
  - label: Dimensions
    value: 4.90 × 14.23 × 13.07 in (12.5 × 36.1 × 33.2 cm)
  - label: Weight
    value: 11.0 lb (5.0 kg)
  - label: Power
    value: 12 VDC; internal NiMH battery
  - label: Certifications
    value: 'cULus, FCC, RoHS'
  - label: Manual
    value: CTS F1034
    href: >-
      https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7SerialTimerUserGuide_F1034.pdf
maintenance:
  - task: Look over the back-panel connectors on the timer. Clean them with alcohol on a cotton swab, never with Lime-A-Way
    intervals: [before-use, start-of-season, end-of-season]
    cite: [checklist, f1034]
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
    cite: [f1034]
    supplies: [isopropyl-alcohol, cotton-swabs, dielectric-grease]
---
<!--
Maintenance checklist (3 December 2026): the CTS checklist (September 2024) "Timers and controllers (System 6, Gen7, WTTC)" rows and the user guide's Routine Maintenance appendix (connector, case and cable care, plus touchpad plugs) were read.
-->

<figure class="wiki-figure">
  <a href="/assets/gen7-serial-timer.webp">
    <img src="/assets/gen7-serial-timer.webp" srcset="/assets/gen7-serial-timer-480.webp 480w, /assets/gen7-serial-timer-800.webp 800w, /assets/gen7-serial-timer.webp 1200w" sizes="(max-width: 600px) 100vw, 400px" fetchpriority="high" width="1200" height="870" alt="A light grey Gen7 timing console seen from the front left: a low wedge-shaped case with a curved top, a narrow slot along the top edge, and a front face carrying a circular vent, two rows of small status lights, the GEN7 TIMER logo and a round power button." />
  </a>
  <figcaption>A Gen7 Serial Timer, seen from the front left. Both Gen7 consoles are built in this case, to the same dimensions and weight.</figcaption>
</figure>

The Gen7 Serial Timer (part number `GEN7-TMR`) is a [swimming timing console](index.md)
made by [Colorado Time Systems](../../../vendors/colorado-time-systems.md)
(CTS). It is the central unit of the company's Gen7 swim-timing platform: it
collects the finish signals from each lane's [touchpad](../touchpad/index.md) and backup pushbuttons, runs
the race clock, and drives the scoreboard. Unlike earlier consoles, the Gen7 timer
has no built-in display or keypad; it is operated from a Windows laptop or tablet
connected over Ethernet.[^f1034][^datasheet][^product]

## Role in the timing system

In a Gen7 installation the timer is the head end that everything on the deck
connects back to. Each lane's touchpad, pushbuttons, and relay-judging platform run
through in-deck plates and cable harnesses to the timer; the starter's console and
speaker also connect to it. The timer measures the elapsed time for every lane and
sends results to the scoreboard. A separate computer running CTS's [Gen7 Swimming](../../../software/timing/gen7-swimming.md)
software is the operator's interface, and third-party meet-management software
supplies start lists and receives results, but the console does the timing
itself.[^f1034]

Under World Aquatics rules, competition times are recorded to a hundredth of a
second, and championship swimming is timed by fully automatic officiating equipment,
touchpads at both ends of each lane, backed up by pushbuttons, of which this
timer is the central component.[^warules] The Gen7 platform also covers diving and
water polo through other components; this article concerns the swim-timing console.[^datasheet]

"Serial" distinguishes this model from the
[Gen7 Legacy Timer](gen7-legacy.md) (`GEN7-TMR-L`). The Serial timer drives Gen7's
newer connect-hub cabling, while the Legacy timer is built to drive a facility's
existing older multi-pin lane hardware and scoreboards.[^blog]

## Design and hardware

The console is a sealed unit about 4.9 in tall and 14 in wide, weighing 11 lb, with
no screen or buttons other than a power button.[^datasheet] A lighted bar and a row
of indicators on the front convey the timer's state:[^f1034]

| LED pattern | Meaning |
|---|---|
| Blank | Not ready |
| Slow sweep | Booting |
| Pulsing | Ready for a race |
| Fast sweep | Running a race |

Additional front indicators show wired and wireless scoreboard data, network link,
Wi-Fi, USB traffic, timing-event data, charging, and power. A charging light glows
blue while the battery charges and is dark when charging is complete or the unit is
unplugged; the charging circuit lights the indicator red if it detects a battery
fault.[^f1034]

<div class="wiki-figure-row">
<figure class="wiki-figure">
  <a href="/assets/gen7-serial-timer-front-panel.webp">
    <img src="/assets/gen7-serial-timer-front-panel.webp" srcset="/assets/gen7-serial-timer-front-panel-480.webp 480w, /assets/gen7-serial-timer-front-panel-800.webp 800w, /assets/gen7-serial-timer-front-panel.webp 1200w" sizes="(max-width: 600px) 100vw, 400px" loading="lazy" decoding="async" width="1200" height="404" alt="The front panel of a Gen7 Serial Timer with its indicators dark: a wide, shallow, curved grey face with a circular vent left of center, two rows of five small indicator lights labelled with a lightning bolt, circle, square, diamond and W above and network, display, Wi-Fi, B and T below, the GEN7 TIMER logo at the right, and a round metal power button." />
  </a>
  <figcaption>The front panel with its indicators dark, showing the ten indicator lights and the symbols that label them.</figcaption>
</figure>
<figure class="wiki-figure">
  <a href="/assets/gen7-serial-timer-front-panel-lit.webp">
    <img src="/assets/gen7-serial-timer-front-panel-lit.webp" srcset="/assets/gen7-serial-timer-front-panel-lit-480.webp 480w, /assets/gen7-serial-timer-front-panel-lit-800.webp 800w, /assets/gen7-serial-timer-front-panel-lit.webp 1200w" sizes="(max-width: 600px) 100vw, 400px" loading="lazy" decoding="async" width="1200" height="432" alt="The same front panel with a single indicator lit: the leftmost light of the top row, under a lightning-bolt symbol, glows bright blue, while the other nine lenses stay dark and the power button is unlit." />
  </a>
  <figcaption>The same panel with the timer switched off and its power supply connected. The one lit indicator is the charging light, under the lightning-bolt symbol, which glows blue while the battery is charging correctly.</figcaption>
</figure>
</div>

The timer runs from a 12 VDC supply or an internal 7.2 V, 10,000 mAh
nickel-metal-hydride battery. CTS rates that battery for up to about six hours of
normal use on a small (roughly ten-node) in-deck system or cable harnesses, dropping
to about three hours on a large (roughly sixty-node) system.[^f1034] The rear-panel
connectors are listed under [Connectivity](#connectivity).

## Connectivity

<figure class="wiki-figure wiki-figure--panorama">
  <a href="/assets/gen7-serial-timer-rear-panel.webp">
    <img src="/assets/gen7-serial-timer-rear-panel.webp" srcset="/assets/gen7-serial-timer-rear-panel-480.webp 480w, /assets/gen7-serial-timer-rear-panel-800.webp 800w, /assets/gen7-serial-timer-rear-panel.webp 1200w" sizes="(max-width: 600px) 100vw, 520px" loading="lazy" decoding="async" width="1200" height="392" alt="The rear panel of a Gen7 Serial Timer: three round multi-pin sockets and two start jacks along the left, two USB-B sockets, a USB-A socket and an Ethernet socket across the top, a pair of yellow speaker jacks and a harness socket in a box marked IN DECK, two further harness sockets in a box marked ON DECK with NEAR END and FAR END, and a 12 VDC 7 A power inlet at the right." />
  </a>
  <figcaption>The rear panel, with its connectors grouped and labelled on the case: START at the left, the IN DECK block around the speaker jacks, the ON DECK block divided into NEAR END and FAR END, and the 12 VDC inlet at the right.</figcaption>
</figure>

The table gives each rear-panel connector under the name the user guide uses for it, reading
across the top row and then the bottom, with ratings taken from the guide's
specifications appendix.[^f1034]

| Connector | What plugs in | Rating |
|---|---|---|
| Gen7 Scoreboard Data (three, marked with a green circle, a blue square and a black diamond) | Scoreboards on wired data links; the timer's settings assign a pool to the blue and black outputs | RS-485 differential pair, 3 V, 300 mA maximum, each with short-circuit-protected 12 V power at up to 2.5 A |
| CTS Expansion Port | A PC, by USB B | Bidirectional, powered by the PC |
| Meet Management | The meet-management computer, by USB B | Bidirectional, powered by the PC |
| USB (type A) | A USB device | Bidirectional, 5 V, 500 mA |
| Ethernet | The interface computer, directly or through a network | 1 Gbit maximum, isolated |
| Start (two jacks) | The start system's start signal, on an [`R-INF-SJxx`](../accessories/cts-r-inf-sj-start-jumper-cable.md) start jumper | Start input, 3.3 V at 1.7 mA |
| Speaker (two yellow jacks in the IN DECK block) | The start system's speaker audio, by [`R-LSI-xx`](../accessories/cts-r-lsi-speaker-cable.md) | For CTS start systems and speakers only |
| In Deck | An in-deck system, through one [`R-015-715-xx`](../accessories/cts-r-015-715-cable.md) cable to a timer node | 12 V at up to 2.5 A, short-circuit protected |
| On Deck Near End; On Deck Far End | A serial cable harness for each end of the pool | 12 V at 200 mA for both together, short-circuit protected |
| Power (12 VDC, 7 A) | An [`R-920-05x`](../accessories/cts-r-920-055-power-supply.md) supply | 12 V, 7 A maximum; also charges the battery |

The Serial timer has no RS-232 output. All three wired scoreboard sockets are RS-485, where the
[Gen7 Legacy Timer](gen7-legacy.md#connectivity) keeps an RS-232 socket for older
scoreboards.[^f1034][^f1058] A meet-management program that expects a serial port reaches the
timer through the Meet Management USB socket, which the computer treats as a virtual serial
port (see [Meet-management software](#meet-management-software)). The word Serial in the model
name refers to the serial cable harnesses and the connect-hub bus.[^blog]

The Serial timer uses CTS's connect-hub cabling. Connect hubs for
the timer, start system, scoreboard, and bulkhead are uniquely keyed and
colour-coded so each component can only be plugged into the right place, and they
use corrosion-resistant titanium connectors that are wet-pluggable: they purge
water while making the connection, so bulkhead connections no longer have to be kept
dry.[^datasheet] CTS holds a patent on this networked-node approach, in which the
connection points have "spatial awareness" that simplifies configuring the
system.[^patentnode]

Lane signals reach the timer through titanium deckplates (CTS cites a separate
patent for their domed, corrosion-limiting design and integrated starter-light
connection), wired back through near-end and far-end serial harnesses that can be
chained far enough to carry both a primary and a backup harness across 20 lanes.[^datasheet][^f1034]
Connect hubs and plates can be mounted in the deck or in wallplates, and CTS notes
that outdoor floorplates can replace older deck "tombstones."[^datasheet]

The start system connects either directly to the timer (separate cables for the
start signal and the speaker) or through a start node in the wall or deck; the timer
has an integrated start and speaker input.[^f1034] Scoreboard outputs drive LED
numeric and LED video displays.[^datasheet] How meet-management software connects to the
timer is covered under [Meet-management software](#meet-management-software) below.

## Software and operation

The operator's laptop or tablet runs Gen7 Swimming software and reaches the timer
over the same network, by cabled Ethernet, Wi-Fi, or a direct cable. On start-up the
software discovers the timer automatically (or by a manually entered IP address);
when several timers share a network, each timer's coloured "case lights" help tell
them apart. The operator then creates or opens a meet and session, choosing a
governing body and the course configuration.[^f1034]

The timer and its computer must share one network. The Gen7 software finds the timer
by Zeroconf auto-discovery (UDP port 5353) and controls it over an encrypted,
authenticated channel (TCP port 7105), with a separate SSH channel (TCP 22) used for
diagnostics; a timer given a static IP address (set over USB with CTS's
[Gen7 NetworkConfig](../../../software/timing/gen7-networkconfig.md) utility) can instead be entered manually, and if no
DHCP server is present the timer self-assigns an address in the 169.254.x.x range so a
laptop can be cabled straight to it. The SSH login permits no remote root access, and each
timer's login password is assigned randomly at the factory and shared with no other
unit.[^f1034]

During a session the main screen shows the timer's state, *Ready for Start*, the
running time, and *Finished*, with a toolbar for printing, race data, diagnostics,
and settings. Because the layout is defined in software, a facility can change the
course configuration without moving cables, switch off unused inputs and lanes to
save power, and run up to four courses at once from one timer using separate
computers.[^datasheet][^f1034] The software also adds several meet-running options: an
"Event 0" test-race mode that runs a full test without affecting meet data, running only
even or odd heats or only one gender's events, and a per-lane distance setting that lets
one or more lanes finish in fewer lengths than the rest of the race, which CTS describes
as intended for merging time-trial events.[^blog]

Two features address reliability. A pre-meet diagnostic screen checks the health of
the whole system and can flag connections that are corroding or wired incorrectly;
CTS holds a patent on detecting and identifying timing components by their
electrical signature.[^patentdetect][^datasheet] Two of its functions depend on the Serial
deckplates and are not in the [Legacy timer's](gen7-legacy.md) guide. Input detection
identifies what is plugged into each deckplate socket, greying out missing inputs and
marking mismatched ones in orange; it works on in-deck systems only, not with cable
harnesses. A speedlight test fires the near-end and far-end starting lights without a
start signal while the deckplates measure the current through each, reporting lights that
work, lights that are damaged and lanes with none.[^f1034]

The second feature is a race-finish safeguard, which logs all timing data on the timer
itself. If the laptop or tablet interface drops, the
timer keeps running and will finish the race, with the raw data available for
replay. A second timer can still be added for redundancy, but is not required as it was
with a System 6 console.[^datasheet][^f1034][^blog]

## Updating the software and firmware

Updates reach a Gen7 timer through the operator's computer. CTS's datasheet contrasts this
with the System 6, which it lists as updating over Ethernet only: on Gen7, the laptop or
tablet connects by Ethernet and passes the update to the timer.[^datasheet] The Gen7
Swimming installer is offered under the Gen7 tab of CTS's software page.[^f1034] CTS's
update guide, dated November 2020, gives this order of work:[^f1049]

1. Prepare the equipment. Link the computer to the timer by Ethernet or wirelessly, run both
   from AC power, and remove any USB cable from the timer. After pressing the power button,
   wait for the LEDs in the logo sweep to pulse slowly for 30 seconds.
2. Run the MSI installer on the computer, which requires Administrator privileges.
3. Open Gen7 Swimming and connect to the timer. The software reports the pending updates, and
   its Update screen estimates the time they will take, which CTS puts at up to 30 minutes
   on larger Serial systems.
4. Click Update. The software applies everything in sequence: the timer's internal software
   and firmware as one batch, then the Serial nodes as a second. The connection may drop and
   return while this runs.
5. Check that every device's Version column matches its Latest column, then turn the timer
   off and restart it.

A Power Controller update works differently. The timer switches itself off
when the update succeeds, and has to be turned back on before the software is restarted and
the remaining updates continue.[^f1049]

The Available Timers window, which opens when the software starts, shows each timer's firmware
version and displays Update(s) Req'd when updates are pending.[^f1034] CTS's maintenance
checklist marks updating timer firmware and software as a monthly task, repeated at the
start of a season and before extended storage.[^checklist]

## Meet-management software

Third-party meet-management programs supply start lists to the timer and record the
results it returns. The console does the timing itself. The meet-management
computer can connect to the Gen7 in four ways:

- By USB directly to a port on the timer, where the computer sees it as a virtual serial
  (COM) port.
- By USB to the Gen7 interface laptop, through CTS's [USB Connect](../../common/accessories/cts-usb-connect.md) coupler (part `USB2USB`),
  which simulates a null-modem serial link over USB.
- Over the network by file sharing, in which the meet-management computer and the Gen7
  laptop read and write a shared Windows folder, enabled as the meet-management
  file-export option in the software settings.
- Over the network by a UDP link, which carries the swimmers' names from the
  meet-management software to the Gen7 for the scoreboard, along with team scores and
  full event results, and is described below.

The first three connections carry the event sequence into the timer and the race results
back out, and they exchange the same data, so the choice among them is practical. The two USB options depend
on whether the meet-management computer is within cable reach of the timer or of the
laptop; file sharing serves a computer that is on the network but beyond USB reach of
both. Over any of the three the meet-management software downloads the event sequence to
the timer, so the console matches the meet program, and reads back each race's
results.[^f1034] With Hy-Tek Meet Manager the timer appears as a USB serial port; Meet
Manager is then set to its Colorado Time Systems interface to open it.[^hytek] [Swimtopia
Meet](../../../software/meet-management/meet-maestro.md), formerly Meet Maestro, detects the timer automatically and imports each race's touchpad, pushbutton,
reaction, and split times.[^swimtopia] That support left its beta phase in June 2026.[^stnotes]

The fourth connection, the UDP link, feeds display data the other way, to the Gen7 for the
operator's screen and the scoreboard. Since Gen7 Swimming v2023 the console can take
swimmers' names from the meet-management program and show them on screen and on an LED
video board. This removes the need for a direct link between the meet-management computer
and the computer running [DisplayLink Plus](../../../software/display/displaylink-plus.md) (DL+),
and requires DL+ v4.6.0 or
later. The names can be pre-loaded from SCB files on a USB drive or sent live over the UDP
connection. The live feed also carries team scores and complete event results, added in
Gen7 Swimming v2026 with DL+ v4.7.0. The UDP
link runs between the meet-management computer and whichever of the Gen7 timer or the Gen7
computer shares its subnet; it cannot cross subnets. Once the operator sends an initial
start list, the link becomes bidirectional, and the Gen7 requests a fresh start list
whenever the event or heat changes. Of the meet-management programs, CTS notes that only
Hy-Tek Meet Manager supports this UDP data, over UDP Ethernet on port 60287, and that it
needs Hy-Tek's Alpha Scoreboard licence. Name integration also requires an RS-485 link to
the DL+ computer rather than RS-232.[^f1034]

## Compared with earlier consoles

Both Gen7 timers replace CTS's earlier [System 5](system-5.md) and System 6 consoles. CTS first
announced the Gen7 platform, beginning with the Serial in-deck system, in April 2017,
and gave it a wider launch that December.[^launch2][^launch] Where System 6 was a
self-contained console operated from its own keypad and ran one course at a time,
the Serial timer moves the interface to a Windows computer, lets one timer run
multiple and simultaneous courses, recovers from an interface failure without a
second backup timer, connects to meet-management software over USB or by network file
sharing, and accepts an integrated start and speaker input.[^datasheet][^f1034] CTS claims
the multi-course ability for the Serial timer only; the Legacy datasheet and user guide do
not mention it.[^datasheet][^legacyds][^f1058] Within the Gen7 line, the
Serial timer suits new installations built around connect-hub cabling, while the
[Gen7 Legacy Timer](gen7-legacy.md) reuses existing multi-pin lane hardware.[^blog] The
Legacy article carries a
[side-by-side table of the two consoles](gen7-legacy.md#compared-with-system-6-and-the-serial-timer).
Both
Gen7 consoles remain current products, sold by CTS and stocked by independent
aquatic-equipment dealers.[^dealer]

## Care and maintenance

CTS's 2024 checklist lists the Gen7 with its other timers: the back-panel connectors are
inspected before use, cleaned with alcohol and coated with Strikehold monthly, and the firmware
and software are kept current. The case is cleaned at the start and end of a season.[^checklist]
The user guide asks for the back-panel connectors to be looked at each time a harness is plugged
in, and warns against steel wool and Lime-A-Way on them. Cable and in-deck connectors are checked
for corrosion before use and cleaned with rubbing alcohol and silicone grease, the case takes a
neutral detergent and no solvents, and switching the touchpads off between sessions cuts down
on corrosion.[^f1034]

## Specifications

| | |
|---|---|
| Dimensions (H × W × L) | 4.90 × 14.23 × 13.07 in (12.45 × 36.14 × 33.20 cm) |
| Weight | 11.0 lb (5.0 kg) |
| Operating temperature | 0–45 °C (storage −20–70 °C) |
| Humidity / altitude | 90% non-condensing; 0–3000 m |
| Power | 12 VDC, 7.5 A Class 2 supply |
| Battery | 7.2 V, 10,000 mAh NiMH; ~6 h (small system) to ~3 h (large system) |
| Scoreboard outputs | Three RS-485 (3 V, 300 mA); built-in wireless scoreboard link |
| Data | Gigabit Ethernet (isolated); USB; start input 3.3 V |
| Certifications | cULus, FCC, RoHS |
| Patents | US 10,137,353; US 11,192,016 (system); US 8,602,815 (deckplate) |

## Installation and safety

<figure class="wiki-figure">
  <a href="/assets/gen7-serial-timer-underside.webp">
    <img src="/assets/gen7-serial-timer-underside.webp" srcset="/assets/gen7-serial-timer-underside-480.webp 480w, /assets/gen7-serial-timer-underside-800.webp 800w, /assets/gen7-serial-timer-underside.webp 1200w" sizes="(max-width: 600px) 100vw, 400px" loading="lazy" decoding="async" width="1200" height="1027" alt="The underside of a Gen7 Serial Timer: a plain grey panel with a rubber foot at each corner, a sticker reading No serviceable parts inside at the top left, a sticker reading Warranty void if removed at the bottom right, and a central rating label giving the model GEN7-TMR, a 12 VDC 7 A rating, and FCC, UL and CE marks. The serial number and MAC address fields are blank." />
  </a>
  <figcaption>The underside, with the rating label and the two warranty stickers. The serial number and MAC addresses have been removed from the photograph.</figcaption>
</figure>

The Gen7 timer is made for indoor or outdoor pools and must be installed to the
electrical code for its location (in the United States, the National Electrical
Code), and kept far enough from the water that it is not splashed.[^f1034] A unit
brought in from the cold should be allowed to reach room temperature before use to
avoid internal condensation. There are no user-serviceable parts inside; opening the
enclosure voids the warranty.[^f1034]

## Part numbers and accessories

- `GEN7-TMR`, Gen7 Timer.
- [`R-920-05x`](../accessories/cts-r-920-055-power-supply.md), power supply (regional plug variants).
- `R-600-302`, laptop for the user interface.
- [`R-470-117`](../../../software/timing/gen7-swimming.md), Gen7 Swimming software (`R-470-118`, software maintenance).
- `USB2USB`, CTS USB-Connect coupler, linking a meet-management computer to the
  interface laptop over a simulated serial connection.
- [Connect hubs](../deck-cabling/gen7-serial-connect-hubs.md) (timer, starter, scoreboard, bulkhead),
  [titanium deckplates](../deck-cabling/cts-titanium-deckplate.md),
  wallplates, and connection cables and harnesses (up to 20 lanes).
- `TP-GEN7-6` / `TP-GEN7-8` / `TP-GEN7-10`, 6-, 8-, and 10-lane touchpad systems
  (harness, pushbuttons, meter, and vacuum pump; touchpads sold separately).

## See also

- [Timers](index.md): the timing-console overview and the Gen7 comparison table
- [Gen7 Legacy Timer](gen7-legacy.md): the multi-pin console in the same platform
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^f1034]: [Colorado Time Systems, Gen7 Serial Timer User Guide (F1034)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7SerialTimerUserGuide_F1034.pdf) (Rev 202603).
[^f1049]: [Colorado Time Systems, Gen7 Software Updates (F1049)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7_Software_Updates_F1049.pdf), v1.6.0, November 2020.
[^checklist]: [Colorado Time Systems, Maintenance Checklist, September 2024](https://www.coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Maintenance-Checklist.pdf), timers and controllers.
[^datasheet]: [Colorado Time Systems, Gen7 Serial Swimming datasheet](https://web.archive.org/web/20260409172128/https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Gen7_Serial_Swimming.pdf), archived; CTS has withdrawn the original.
[^product]: [Colorado Time Systems, Gen7 Swim Timing (Serial)](https://coloradotime.com/products/gen7-swim-timing-serial).
[^blog]: [Colorado Time Systems, Serial or Legacy, Which Gen7 Timer is Right for You?](https://coloradotime.com/blog/serial-or-legacy-which-gen7-timer-is-right-for-you).
[^patentnode]: [US Patent 10,137,353 B2, System for timing and scoring aquatic sports in pools](https://patents.google.com/patent/US10137353B2/en) (assignee Everlast Climbing Industries, dba Colorado Time Systems; inventor Chris Stockinger et al.).
[^patentdetect]: [US Patent 11,192,016 B2, Apparatus and method for the detection of timing components in swimming pools](https://patents.google.com/patent/US11192016B2/en) (assignee Everlast Climbing Industries, dba Colorado Time Systems).
[^warules]: [World Aquatics, Swimming Rules](https://resources.fina.org/fina/document/2023/01/04/65961a45-bde5-4217-b666-ca1f5dc2d1f0/1_Swimming-Technical-Rules.04.01.2023.pdf), competition times are recorded to a hundredth of a second, timed by automatic officiating equipment.
[^launch]: [Aquatics International, Colorado Time Systems Launches Gen7](https://www.aquaticsintl.com/products/colorado-time-systems-launches-gen7_o) (December 2017).
[^launch2]: [Aquatics International, Colorado Time System Introduces Gen7 Swim Timing and Scoring](https://www.aquaticsintl.com/products/colorado-time-system-introduces-gen7-swim-timing-and-scoring_o) (April 2017; Serial in-deck system, up to 20 lanes).
[^hytek]: [Hy-Tek / ACTIVE, Interface with Colorado Gen 7 Timer](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Interface-with-Colorado-Gen-7-Timer).
[^swimtopia]: [Swimtopia, CTS System 6 or Gen7 Timing Consoles](https://help.swimtopia.com/hc/en-us/articles/360056845272-CTS-System-6-or-Gen7-Timing-Consoles-Integration-Setup-and-Running-Your-Meet) (help article, November 2026).
[^stnotes]: [Swimtopia, Release Notes](https://help.swimtopia.com/hc/en-us/articles/360002898732) (entry of 22 June 2026).
[^dealer]: Dealer listings: [Recreonics, CTS Gen7 Legacy Swim Timing](https://www.recreonics.com/product/colorado-time-gen7-legacy-swim-timing/); [Team Aquatic Supplies, CTS Gen7 Legacy Timing](https://team-aquatic.com/products/coloroda-time-system-gen7-legacy-timing).
[^legacyds]: [Colorado Time Systems, Gen7 Legacy Swimming datasheet](https://coloradotime.com/hubfs/PDFs/data%20sheets/Gen7_Legacy_Swimming.pdf).
[^f1058]: [Colorado Time Systems, Gen7 Legacy Timer User Guide (F1058)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Gen7/Gen7LegacyTimerUserGuide_F1058.pdf).
