---
title: ALGE Printer P5
description: "The P5 is an ALGE-Timing thermal printer, built in versions for different timers, that prints each timing impulse on SWIM 2000, TM-SWIM and Timer S4 systems."
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Printer P5
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`P5-5`, `P5-8`, `P5-9`, `P5-25`'
  - label: Type
    value: 'Thermal printer'
  - label: Speed
    value: 'Up to 6 lines a second'
  - label: Paper
    value: 'Thermal roll, 57 mm wide, 49 mm diameter'
  - label: Interface
    value: 'RS-232, 2400 baud as delivered'
  - label: Power
    value: 'From the timing device, or 5–15 V DC external (`PS12A`)'
  - label: Dimensions
    value: '90 × 157 × 64 mm; about 350 g without paper'
  - label: Predecessor
    value: '[P4](equipment/swimming/accessories/alge-p4.md)'
  - label: Succeeded by
    value: '[P6-8](equipment/swimming/accessories/alge-p6-8.md) on the TM-SWIM'
  - label: Status
    value: 'Earliest manual 2002; the 2018 manual was still on ALGE''s site in 2026'
  - label: Manual
    value: '[Printer P5 manual (E181221, archived)](https://web.archive.org/web/20260124151727/https://alge-timing.com/downloads/userGuides/P5-BE.pdf)'
maintenance:
  - task: Look over every connection and plug, and have an authorised electrician replace any damaged lead
    intervals: [before-use]
    cite: [m2018]
---

<!--
Research notes, ALGE Printer P5. Surfaced 2026-11-11 while building out
equipment/swimming/timers/alge-swim-2000.md. Built out 2026-12-08.

Primary documents, fetched from the Wayback Machine 2026-12-08 and filed in
sources/vendors/alge-timing/printers/ (text layers, PyMuPDF):
- alge-p5-printer-manual-d2002-12-13.de (P5-BD.pdf, 5 pp.), Version D-2002-12-13: the earliest
  edition found. Same content as the 2003 English one.
- alge-p5-printer-manual-e2003-06-26 (P5-BE.pdf, 8 pp.), Version E-2003-06-26. Fixed print head,
  roller in the hood; up to 6 lines a second, 4 on internal battery power. Types: P5-5 (Timer S4,
  SWIM2000, OPTIc, StartJudge), P5-8 (Comet), P5-25 (Timy), P5-9 (PC). Not usable with the Timer
  S3 or Selftimer SF2 because the printer interface differs. Host notes: the Timy powers a P5-25
  but runs only a short time without external supply; the Timer S4, SWIM 2000 and StartJudge SJ
  power a P5-5; the OPTIc cannot, so external supply; a P5-8 works with a Comet only if the Comet
  has external supply; a P5-9 on a PC needs external supply. Paper: ALGE paper recommended,
  recognised by the ALGE logo on the back; 57 mm wide, 49 mm diameter, about 25 m (75 ft) a roll.
  Data: thermal graphics printer; 21 characters a line in the standard font; 16 x 20 dot
  characters, 1.9 x 2.0 mm; 8 dots/mm; 0.125 mm dots; one paper-feed key; supply socket 6-15 V DC;
  cable about 1 m; supply from the timer or external 5-15 V DC; about 20 mA standby and 1.5 A
  while printing a line; -20 to 55 C; 90 x 157 x 64 mm; about 0.350 kg without paper; RS-232,
  2400 baud from the factory (needed for ALGE devices), 4800 to 38400 to order; 8N1 ASCII. Pins:
  P5-5 1 ground, 3 RXD, 4 supply 6-15 V; P5-8 1 RXD, 2 ground, 7 supply 10-15 V; P5-25 12 and 24
  ground, 20 RXD, 23 supply 6-15 V; P5-9 RXD, ground and bridged handshake pins.
- alge-p5-printer-manual-i081017.it (P5-BI.pdf, 5 pp.), Versione I081017: roll about 23 m; P5-8
  for the Comet with external supply; dimensions and weight as above.
- alge-p5-printer-manual-e181221 (userGuides/P5-BE.pdf, Wayback 2026-01-24, 8 pp.),
  Version-E181221: P5-5 now for Timer S4, SWC, OPTIc, StartJudge; P5-8 for Comet (external
  supply), TdC and TM-SWIM; P5-25 Timy; P5-9 PC (external supply); still not for S3 or SF2. Roll
  about 23 m. Full control-code list (wide, underline, inverse, height x1-x4, four fonts,
  graphics and run-length graphics, logo, feed and reverse feed, sleep, cutter commands, feed-speed
  limits 8-40 mm/s) and one-character status replies (P paper out, H head up, T head over 70 C,
  K head below 0 C, M voltage high, U voltage low, A cutter fault, X ready again). Safety page:
  clean the outside only with a soft cloth; no detergents, no immersion, no wet cloth, no hose.
Held corroboration: SWIM2000 manual E-020222 (schematic labels the printer at the SWC "Drucker
P5"; printer baud 2400 standard, 4800-19200 option; u marks times inside the block time on the
online printer); Split Second Timing swimming page (SWIM 2000 includes a P5 as a live backup
record); ALGE swimming catalogue V1.113, 2013 (P5 prints every TMS impulse with competition and
lap numbers, competition name, sex, and start, block, touchpad and button times); ALGE general
catalogue 2017 (accessory entry: fast, quiet thermal printer, -20 to +50 C, plugs for the
TimeManager, Timy3 W or ASC3, powered by the host or a PS12A; TM-SWIM entry: protocol printer
P5-8, 5 lines a second); SwimTime change log V2.5.4.1 (V1.7.12.1, 11 December 2017, adds a 5/100 s
wait for P5 printouts; later fixes for missing lines and rounding; backup times printed); Comet
manual E-2004-05-13 (cable 058-02 carries data and supply to a P5-5 printer).
Maintenance checklist (8 December 2026): all four editions checked; cleaning advice only, no task
with an interval. The safety page asks for connections and plugs to be checked before use, which is a task (30 December 2026).
Not established: launch and end dates (earliest edition December 2002), paper part number, whether
the P5-8's TdC and TM-SWIM use came with a hardware change, why the TM-SWIM moved to the P6-8.
-->

The Printer P5 is a small thermal printer made by
[ALGE-Timing](../../../vendors/alge-timing.md). It prints each time a timer sends it, which gives a
paper record of the race as it happens.[^m2018] ALGE built it in four versions that differ only in
the cable and plug for the device they connect to.[^m2003][^m2018] In swimming it is the online
printer of the [SWIM 2000](../timers/alge-swim-2000.md) and [TM-SWIM](../timers/alge-tm-swim.md)
systems, and it also connects to the [Timer S4](../timers/alge-timer-s4.md).[^ss][^cat2013][^m2018]

## Role in the timing system

On a swimming system the P5 prints every impulse the timing console receives: starts, touchpad
finishes, block signals and backup buttons.[^cat2013] Split Second, an Australian ALGE dealer,
describes the SWIM 2000's P5 as a live backup record of the race.[^ss] ALGE's 2013 swimming
catalogue says the TM-SWIM's printout carries the competition and lap numbers, the event name and
the sex of the race with each time.[^cat2013] The SWIM 2000 manual marks with a `u` any time that
arrived inside the block time, which the system does not count as a touch.[^swim2000]

Its only control is a paper-feed key.[^m2018]

## History and lineage

The earliest P5 manual found is the German edition of December 2002, followed by an English one in
June 2003, an Italian one in October 2008 and an English one in December 2018.[^m2003][^m2018] ALGE
still hosted the 2018 edition on its download site in January 2026.[^m2018]

ALGE's earlier printers were the [P3](alge-p3.md), which ran from the Timer S3, and the
[P4](alge-p4.md), which the 2006 Timer S4 manual still names as that timer's printer.[^s3][^s4] The
P5 cannot be used with the
[Timer S3](../timers/alge-timer-s3.md) or the [SF2](../timers/alge-sf2.md) self timer, because
their printer interface is different.[^m2003][^m2018] On the TM-SWIM, ALGE's current swimming
system, the [P6-8](alge-p6-8.md) has taken over the job.

## Design and hardware

The print head is fixed and the paper roller sits in the hinged hood. Changing paper means opening
the hood, dropping in a roll, threading the end through the tear-off slot and closing the
hood.[^m2003][^m2018] ALGE recommends its own paper, which carries the ALGE logo on the
back.[^m2003]

The printer prints up to six lines a second.[^m2018] The 2003 manual says this falls to four lines
a second when the printer runs on battery power.[^m2003] It prints 21 characters a line in its
standard font, and accepts commands for wide, tall, underlined and inverse text, smaller fonts,
graphics and a stored logo.[^m2018] It reports faults to the host as single characters, for
example for paper out, an open head, a head that is too hot or too cold, or a supply voltage out of
range.[^m2018]

## Connectivity

Each version has a cable of about one metre with the plug its host needs:[^m2003][^m2018]

| Version | Connects to | Power |
|---|---|---|
| `P5-5` | Timer S4, SWIM 2000 or [SWC](../timers/alge-swc.md), [OPTIc](../../common/photo-finish/alge-optic.md), [Start Judge](../starter/alge-start-judge.md) | From the timer, except on the OPTIc |
| `P5-8` | [Comet](../timers/alge-comet.md); also the TdC and TM-SWIM in 2018 | External with the Comet |
| `P5-25` | [Timy](../timers/alge-timy.md) | From the Timy, though ALGE says the Timy then needs external power |
| `P5-9` | A PC's serial port | External |

The printer takes 5–15 V DC from its host or from a separate supply, and has its own supply socket
for this.[^m2018] ALGE's 2017 catalogue names the [PS12A](alge-ps12a.md) as that
supply.[^cat2017] It draws about 20 mA on standby and about 1.5 A while it prints a
line.[^m2018] A [Comet](../timers/alge-comet.md) connects to a P5-5 through cable
[`058-02`](../../common/accessories/alge-cable-058.md), which carries both data and
supply.[^comet]

The data input is RS-232 with 8 data bits, no parity and 1 stop bit. The printer is set at the
factory to 2400 baud, which ALGE's timers need, and can be ordered for rates up to
38,400 baud.[^m2018] ALGE's SwimTime software added a short wait before each line sent to a P5 in
December 2017, and later versions fixed missing lines and rounding in P5 printouts.[^swimtime]

## Documentation discrepancies

The documents disagree on these points:

- Length of a paper roll: about 25 m in the 2003 manual, and about 23 m in the 2008 and 2018
  editions.[^m2003][^m2018]
- Print speed: up to six lines a second in every manual, five lines a second in ALGE's 2017
  catalogue entry for the TM-SWIM, and four on battery power in the 2003 manual.[^m2018][^cat2017][^m2003]
- Hosts of the P5-8: the Comet alone in 2003 and 2008, and the Comet, TdC and TM-SWIM in
  2018.[^m2003][^m2018] The Comet's own manual pairs it with a P5-5 on cable 058-02 instead.[^comet]
- Operating temperature: −20 to 55 °C in the manuals and −20 to +50 °C in the 2017
  catalogue.[^m2018][^cat2017]

## Care and maintenance

ALGE asks for the connections and plugs to be looked over before use, and for an authorised
electrician to replace any damaged lead at once.[^m2018]

ALGE says to clean the outside of the printer with a soft cloth only. It warns against detergents,
a wet cloth, immersion and hosing down.[^m2018] The manuals do not say how often to clean it.

## Specifications

| Item | Value |
|---|---|
| Printing | Thermal, graphics capable; fixed head |
| Speed | Up to 6 lines a second |
| Characters | 21 a line in the standard font; 16 × 20 dots, 1.9 × 2.0 mm; 8 dots/mm |
| Paper | Thermal roll, 57 mm wide, 49 mm diameter, about 23 m long |
| Interface | RS-232, 8N1; 2400 baud as delivered, 4800–38,400 baud to order |
| Supply | 5–15 V DC from the timer or an external source |
| Current | About 20 mA standby, about 1.5 A while printing |
| Operating temperature | −20 to 55 °C |
| Dimensions | 90 × 157 × 64 mm |
| Weight | About 0.35 kg without paper |

Source: the 2018 manual.[^m2018]

## Part numbers and accessories

This section lists the parts named with the P5.

| Part | Description |
|---|---|
| `P5-5` | Printer with the plug for the Timer S4, SWIM 2000, SWC, OPTIc and Start Judge[^m2018] |
| `P5-8` | Printer with the plug for the Comet, TdC and TM-SWIM[^m2018] |
| `P5-9` | Printer with a cable for a PC serial port[^m2018] |
| `P5-25` | Printer with the plug for the Timy[^m2018] |
| [`PS12A`](alge-ps12a.md) | External power supply[^cat2017] |
| [`058-02`](../../common/accessories/alge-cable-058.md) | Data and supply cable from a Comet[^comet] |

## See also

- [P6-8](alge-p6-8.md): the TM-SWIM's later protocol printer
- [P4](alge-p4.md) and [P3](alge-p3.md): the earlier ALGE printers
- [TM-SWIM](../timers/alge-tm-swim.md) and [SWIM 2000](../timers/alge-swim-2000.md): the swimming
  systems it prints for
- [Swimming accessories](index.md): the accessories overview

## References

[^m2018]: [ALGE-Timing, Printer P5 manual](https://web.archive.org/web/20260124151727/https://alge-timing.com/downloads/userGuides/P5-BE.pdf) (Version E181221; archived January 2026).
[^m2003]: [ALGE-Timing, Printer P5](https://web.archive.org/web/20030713132559/http://www.alge-timing.com/alge/download/manual/p5/P5-BE.pdf) (manual, Version E-2003-06-26; archived).
[^swim2000]: [ALGE-Timing, SWIM2000 Manual](https://web.archive.org/web/20030323112316/http://alge-timing.com/alge/download/manual/swim2000/swim2000-be.pdf) (Version E-020222; archived).
[^ss]: [Split Second Timing, Swimming](https://www.splitsecond.com.au/swimming.htm).
[^cat2013]: [ALGE-Timing, The Specialist for Swimming](https://www.freker.se/dokument/ALGE%20Swimming-KE-1.PDF) (catalogue V1.113, 2013), p. 6.
[^cat2017]: [ALGE-Timing, The Sports Timing Experts](https://www.alge-timing.fi/images/ALGE-yleisesite_eng.compressed.pdf) (general catalogue, 2017).
[^comet]: [ALGE-Timing, Comet manual](https://web.archive.org/web/20040715132126/http://www.alge-timing.com/alge/download/manual/comet/comet-be.pdf) (Version E-2004-05-13; archived), cable list.
[^swimtime]: [ALGE-Timing, History file for SwimTime](https://alge-timing.com/alge/download/software/Change_SwimTime.txt) (version 2.5.4.1, April 2025), V1.7.12.1.
[^s3]: [ALGE, Timer Model S3](https://web.archive.org/web/20040715114840/http://www.alge-timing.com/alge/download/manual/s3/s3-be.pdf) (manual, undated; archived 2004), part III d.
[^s4]: [ALGE-Timing, Timer S4 manual](https://alge-timing.com/downloads/userGuides/s4-be.pdf) (Version E-06-04-18), 4.1.
