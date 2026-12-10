---
title: ALGE Timer S3
seoTitle: ALGE Timer S3 bench timer
description: "The Timer S3 is a late-1980s ALGE-Timing two-clock bench timer whose optional eight-lane module timed swimming with touchpads, replaced by the Timer S4."
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Timer S3
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: 'Not published'
  - label: Type
    value: 'Multi-sport timer with two clocks'
  - label: Timing inputs
    value: 'Start and stop; eight lane inputs as an option'
  - label: Resolution
    value: '1/100 s; 1/1000 s in some programs'
  - label: Memory
    value: '12 times per clock; 18 in eight-lane mode'
  - label: Display
    value: 'Eight-digit LCD'
  - label: Connection
    value: 'DIN sockets for display board, printer, photocells, headset and loudspeaker; banana start and stop sockets'
  - label: Power
    value: 'Six D cells; external 12 V battery or ALGE charger'
  - label: Succeeded by
    value: '[Timer S4](equipment/swimming/timers/alge-timer-s4.md)'
  - label: Status
    value: 'Discontinued; first program version 1986, not on ALGE''s 2001 product list'
  - label: Manual
    value: '[Timer S3 manual (English, archived)](https://web.archive.org/web/20040715114840/http://www.alge-timing.com/alge/download/manual/s3/s3-be.pdf)'
maintenance:
  - task: Take the batteries out of the timer
    intervals: [end-of-season]
    cite: [manual]
    when: Also before a long period out of use
  - task: Fit a new set of six D alkaline cells
    intervals: [start-of-season]
    cite: [manual]
    supplies: [d-batteries]
---

<!--
Research notes, ALGE Timer S3. Surfaced 2026-11-07 while building out alge-timer-s4.md. Built
out 2026-12-08.

Primary documents, fetched from the Wayback Machine 2026-12-08 and filed in
sources/vendors/alge-timing/timers-consoles/ (all three are image-only scans, so the .txt beside
each is a partial hand transcription read from rendered pages):
- alge-timer-s3-manual-e-undated (s3-be.pdf, 24 pp.; PDF made 17 October 2001; no version line).
  All pages read. Two clocks (A and B) with 12 memories each, one microcomputer chip, eight
  selectable modes. Controls: mode and power rotary switch, line-test and synchronous-start
  toggle, red start-stop and yellow next buttons, timer A/B switch, analogue level meter (battery,
  photocell alignment, line state), eight-digit LCD in hours to hundredths, hundredths blanked
  while running. Rear: two parallel DIN sockets for RLS1 photocells, ALGE charger or 12 V battery
  and other timers (Timer S1, S1-II or S3 named); countdown loudspeaker socket (turn the plug for
  30 or 60 s intervals, difference and countdown modes only); headset socket (K158 in English, Q34
  in German); printer P3 socket; GAZ display-board socket (turn the plug for running or stopped
  time); red banana stop sockets (hand switch or RLS1/E); green banana start sockets (STS3 start
  gate); five-step dead-time switch. Modes: difference (A start clock, B finish clock, time of day,
  no reset), split, sequential, rally (time-out from the button, e.g. rallies and show jumping);
  expanded programs: speed (distance set by the mode switch, 3/5/10/30 m, km/h or m/s, up to 999
  km/h), time-of-day printer (SZ start, ZZ finish, ZW intermediate, numbering 1-9999, 1/1000 s),
  parallel (1/1000 s, red and blue course letters, reset after 30 s), countdown clock (up to 100
  min, default 99:59.99), all-seconds (up to 9999 s), split-sequential. Line resistance at most
  2000 ohm. Power: six D alkaline cells; remove at season end, new set at season start, because
  leaking cells damage the electronics; with the P3 printer, NiCd D cells, which take 14 h to charge from
  the charger or a 12 V battery; a 12 V battery of about 5 Ah runs a full day. Technical data
  (p. 21): 23 h 59 min 59.99 s; +/-0.005 s/h at 20 C, +/-0.05 s/h at -15 C; quartz 6240 Hz;
  operating -25 to +65 C; memory 2 x 12; inputs two 6-pin DIN plus banana; outputs GAZ and printer
  on 5-pin DIN 45327 (V24), audio DIN 41524, loudspeaker DIN 41529; supply 6 D alkaline or NiCd,
  external 12 V or 9-16 V charger; about 0.1 A at 7.5-16 V; alkaline life 80-100 h without
  printer, 4 Ah NiCd 10 h with printer. Serial (p. 23): two outputs without handshake, 2400 baud,
  +/-5 V, 1 start bit, 7 ASCII bits, no parity, 2 stop bits; record = three-digit number, five
  blanks, time, CR; display-board socket pin 3 final times and pin 5 running times. Eight-channel
  mode (p. 24): a built-in module for 8 lanes or points, swimming given as the typical use, with
  touch pads, hand switches or other closing contacts on inputs K1-K8 and a start pistol with
  sensor or a contact on the start input; finish order printed with lane and time; other uses
  given are acceleration tests, pursuit cycling and speed skating; works only in time-of-day mode, sub-mode A prints
  at once (P3 needed), sub-mode B holds times in memory; 18 memory locations. P3 printer:
  electrosensitive dot matrix on metallized paper, powered from the S3, about 800 mA.
- alge-timer-s3-manual-d89-12-22.de (s3-bd.pdf, 31 pp.), V: 89-12-22. Read: contents, pp. 13-18,
  23-28. Test program shows the PROM version, the example being E6.1 for the first version of
  1986. Special versions sold as extras, software holding only the program ordered: eight lanes
  (an add-on module with banana sockets; start, intermediate and all eight stop impulses can arrive
  together, swimming the example; can be fitted later to any S3; times recalled best first;
  printer gives lane and 1/1000 s), show jumping (E-PROM exchange, separate manual), COMBAT
  defence-shooting program (shots counted by the IU start microphone or impulse converter, 4-6 s
  random delay), automatic timing (up to 99 measuring points, needs the P3), S3 with thousandths.
  Cells: 6 x UM-1 alkaline or 6 x SAFT VR4D with printer. Accuracy range -15 to +50 C. STS3/A
  and STS3/D start-gate variants; SF2 self timer named.
- alge-timer-s3-showjumping-manual-e-undated (s3-reiten-be.pdf, 15 pp.): cover and element list
  only read.
The CDX also lists brochure/Multisport/D-S3F-PE.pdf; it is a leaflet for a basketball display
board model D-S3F, not for this timer, and was not filed.

Held corroboration: Timer S4 manual E-06-04-18 (S4 descends from the S3, used for over ten years
worldwide; program 0 is familiar to S3 split users; the 18-channel time-of-day mode works like the
Hour Print program of the S3 8K); Comet Parallel Display manual E-93-06-03 (repeats an S3's
display; cables 076-10 with supply and 075-10 without, from the S3's score-board socket); GAZ4
manuals and GAZ5 E120911 (S3 among the sources; switch position 0); 2017 catalogue p. 42 (IDCam
supports Timer S4 and Timer S3); FIS list 22 October 2010 (ALG.004.97, with external printer,
valid until 2011; no current row); ALGE 2001 history page (current products list Timer S4, not
S3). TimingGuys forum 2007: 2400 baud, no parity, 7 data, 2 stop bits; agrees with the manual.
Not established: launch and end dates beyond the 1986 PROM example, price, dimensions, weight,
what the S3 8K was, whether the English manual predates the German one.
-->

The Timer S3 is a bench timer made by [ALGE-Timing](../../../vendors/alge-timing.md) with two
independent clocks, each holding twelve stored times, and an eight-digit liquid-crystal
display.[^manual] Its programs cover start and finish timing by time of day, split and lap
timing, speed and parallel racing, and it drives a printer and an ALGE display board. An
eight-lane module, sold as an extra, let it time swimming with touchpads.[^manual][^manualde] The
[Timer S4](alge-timer-s4.md) replaced it.[^s4]

## Role in the timing system

The S3 sits at the timing desk and takes impulses from photocells, start gates, hand switches and,
with the eight-lane module, touchpads. It keeps the times in memory and can send each one to a
[P3](../accessories/alge-p3.md) printer and an ALGE display board.[^manual] Two S3 units can also
be used apart from each other, one at the start and one at the finish, after their clocks have
been started together.[^manual]

The general background on timing consoles is on the [timers overview](index.md).

## History

The German manual is dated December 1989. Its test program shows the version of the timer's
program memory, and the example it gives is version E6.1, the first, from 1986.[^manualde] The
English manual carries no date.[^manual] Both manuals list earlier ALGE timers, the
[Timer S1](alge-timer-s1.md) and S1-II, among the devices that can share the S3's photocell
socket.[^manual]

ALGE's 2006 Timer S4 manual describes the S4 as the descendant of the S3. It says the S3 had been
used around the world for more than ten years.[^s4] ALGE's 2001 history page lists the Timer S4
among its current products and does not mention the S3.[^hist2001] ALGE's 2017 catalogue still lists the S3 among the timers its
[IDCam](../../common/photo-finish/alge-idcam.md) camera supports.[^cat2017]

## Design and hardware

The front panel has a rotary switch that turns the timer on and selects the program, a red
start-stop button, a yellow "next" button for calling up stored times, and a switch that selects
clock A or clock B. A spring-loaded toggle runs a line test or starts both clocks together. An
analogue meter shows the battery state, the alignment of a photocell and the condition of the
start line, whose resistance may be at most 2000 ohms.[^manual] The display reads to the
hundredth of a second, and the hundredths are blank while a clock is running.[^manual] Its handle is
set at an angle with two thumbscrews.[^manual]

A five-step switch on the back sets the dead time after a stop impulse, during which the timer
ignores further impulses. The manual's examples are a long setting for alpine skiing and a value
found by trial for cross-country skiing. The dead time on the start input is fixed at about one
second.[^manual]

### Power

The S3 runs on six D cells. Alkaline cells last 80 to 100 hours without a printer. The P3 printer
draws about 800 mA, so with it attached ALGE specifies nickel-cadmium D cells. A 4 Ah set lasts
about 10 hours, and the cells charge in the timer in about 14 hours.[^manual] The German edition
names the cells as UM-1 alkaline or SAFT VR4D nickel-cadmium.[^manualde] An external 12 V
battery or an ALGE charger can run the unit through either photocell socket. ALGE says a battery
of about 5 Ah lasts a full day.[^manual]

## Connectivity

The connections are on the back panel:[^manual][^manualde]

- two identical DIN sockets in parallel, for [RLS1](../accessories/alge-rls1.md) photocells, an
  external supply, or a cable to a second timer
- a display-board socket and a printer socket, both carrying the serial data and the supply for
  the device
- a socket for the starter's headset, the [K158](../accessories/alge-k158.md) in the English
  manual and the [Q34](../accessories/alge-q34.md) in the German one
- a loudspeaker socket for the start countdown, whose plug is turned round to choose a 30 or 60
  second start interval
- green banana sockets for a start device, such as the [STS3](../accessories/alge-sts3.md) start
  gate, and red banana sockets for a hand switch or an externally powered photocell on the stop
  input

Turning the display-board plug round selects whether the board shows the running time or only the
stopped times.[^manual]

### Serial data

Both data outputs run at 2400 baud without handshaking, at ±5 V. Each character has 7 data bits,
no parity bit and 2 stop bits. Each record carries a three-digit number and the time, and ends in
a carriage return. Tenths and hundredths are sent only for a stopped time.[^manual] A 2007
discussion on the TimingGuys forum gives the same format and says it differs from the S4's 4800
baud with 8 data bits.[^forum]

The S3's display data can drive ALGE's [GAZ4](../../common/scoreboard/alge-gaz4.md) and
[GAZ5](../../common/scoreboard/alge-gaz5.md) boards.[^gaz4][^gaz5] A
[Comet](alge-comet.md) running its Parallel Display program can repeat the S3's display, connected
to the S3's display-board socket with cable `075-10`, or `076-10` if the S3 is to power the
Comet.[^pd]

## Software and operation

The rotary switch selects four basic programs:[^manual]

- Difference: clock A records start times and clock B finish times, both running as time of day
  after a synchronized start. The net time is worked out afterwards. This mode cannot be reset
  from the buttons.
- Split: the two clocks time two competitors who overlap on the course. A second start impulse
  starts the clock that is free.
- Sequential: each stop impulse records a lap and restarts the clock from zero.
- Rally: as split, but the clock can be halted from the start-stop button for a time-out, as when a
  show-jumping fence is knocked down.

Holding buttons while switching on selects the expanded programs:[^manual][^manualde]

- Speed: two photocells a fixed distance apart, chosen from 3, 5, 10 or 30 m by the rotary switch,
  give the speed in km/h or m/s, up to 999 km/h.
- Time-of-day printer: every impulse is printed as a time of day to the thousandth of a second,
  marked as start, intermediate or finish, with a running number.
- Parallel: two courses timed against each other to the thousandth of a second, printed with the
  course letter.
- Countdown clock: counts down from a time of up to 100 minutes, with a signal at zero.
- All seconds: shows times up to 9999 seconds without minutes and hours.
- Split-sequential: lap times and the total time for one competitor at once.

The German manual also lists programs sold on their own program chip: show jumping, a
defence-shooting program that counts shots with the [IU](../accessories/alge-iu.md) impulse
converter, an automatic program for up to 99 timing points per competitor, and a version that
times to the thousandth.[^manualde] The show-jumping program had its own manual.[^showjump]

### Eight-lane mode

An add-on module with eight banana inputs, K1 to K8, let the S3 time eight lanes or points. ALGE
gives swimming as the typical use, with touchpads or hand switches on the lane inputs and a start
pistol with a sensor or a contact on the start input.[^manual] The German manual says the start,
intermediate and all eight finish impulses can arrive at the same moment, and that the module can
be fitted later to any S3.[^manualde] Its other examples are acceleration tests, pursuit
cycling and speed skating.[^manual]

The mode works only with time-of-day timing. In one form each finish is printed at once on the P3
with its lane number. In the other the times stay in memory and are called up one at a time,
which suits a display board.[^manual] The German edition says the stored times come back in order,
fastest first, and that the printer gives the lane number and the time to the
thousandth.[^manualde] The eight-lane mode has 18 memory places in all.[^manual]

## Approvals

The International Ski Federation's 2010 list of homologated timing equipment includes the S3,
used with an external printer, under `ALG.004.97`, valid until 2011.[^fis2010]

## Documentation discrepancies

The documents disagree on these points:

- Dead-time settings: the switch is described as having five steps, but the English manual gives
  four values in one place (2 ms, 120 ms, 1 s, 2 s), five in another (adding 30 ms) and six in a
  third (adding 400 ms).[^manual] The German manual also gives five steps.[^manualde]
- Temperature for the lower accuracy figure: the English data sheet gives ±0.05 s an hour at
  −15 °C, and the German one gives it for −15 to +50 °C.[^manual][^manualde]
- Headset: the English manual names the K158 and the German manual the Q34 for the same
  socket.[^manual][^manualde]
- Memory: 2 × 12 times in the technical data, and 18 places in the eight-lane mode.[^manual]

## Care and maintenance

ALGE says to take the batteries out when the timer will not be used for a long time, and above all
at the end of the season, because leaking cells can ruin the electronics. A fresh set goes in at
the start of the next season.[^manual] The P3 printer is to be kept away from water and high
humidity.[^manual]

## Specifications

| Item | Value |
|---|---|
| Clocks | Two (A and B), each with 12 memories |
| Range | 23:59:59.99 |
| Resolution | 1/100 s; 1/1000 s in the parallel and time-of-day print programs |
| Time base | Quartz, 6240 Hz; ±0.005 s/h at 20 °C, ±0.05 s/h at −15 °C |
| Display | Eight-digit LCD |
| Inputs | Start and stop on two DIN sockets and on banana sockets; eight lane inputs as an option |
| Outputs | Display board and printer (V24, DIN 45327); headset (DIN 41524); loudspeaker (DIN 41529) |
| Serial | 2400 baud, 7 data bits, no parity, 2 stop bits, no handshake |
| Power | Six D cells, alkaline or NiCd; external 12 V or 9–16 V ALGE charger |
| Consumption | About 0.1 A at 7.5–16 V |
| Battery life | Alkaline 80–100 h without printer; 4 Ah NiCd about 10 h with printer |
| Operating temperature | −25 to +65 °C |

Source: the English manual's technical data.[^manual] The held documents give no dimensions or
weight.

## Part numbers and accessories

This section lists the parts the manuals name for the S3.

| Part | Description |
|---|---|
| [`P3`](../accessories/alge-p3.md) | Electrosensitive printer powered by the timer[^manual] |
| [`RLS1`](../accessories/alge-rls1.md), `RLS1/E` | Photocell powered by the timer, and a version with its own supply[^manual] |
| [`STS3`](../accessories/alge-sts3.md), `STS3/II` | Start gate, and a version with two switches for backup timing[^manual] |
| [`K158`](../accessories/alge-k158.md) | Telephone headset[^manual] |
| [`IU`](../accessories/alge-iu.md) | Impulse converter for counting shots[^manualde] |
| [`075-10`](../../common/accessories/alge-cable-075.md), [`076-10`](../../common/accessories/alge-cable-076.md) | Cables to a Comet repeating the display[^pd] |

## See also

- [Timer S4](alge-timer-s4.md): the successor
- [Timer S1](alge-timer-s1.md): an earlier ALGE timer named in the manual
- [TdC 4000](alge-tdc-4000.md) and [Comet](alge-comet.md): ALGE timers of the same period
- [Timers](index.md): the timing-console overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer

## References

[^manual]: [ALGE, Timer Model S3](https://web.archive.org/web/20040715114840/http://www.alge-timing.com/alge/download/manual/s3/s3-be.pdf) (manual, undated; archived 2004).
[^manualde]: [ALGE, Betriebsanleitung Timer S3](https://web.archive.org/web/20050529132927/http://www.alge-timing.com/alge/download/manual/s3/s3-bd.pdf) (V: 89-12-22; in German; archived).
[^showjump]: [ALGE, Timer S3 with special program for show jumping](https://web.archive.org/web/20040715153948/http://www.alge-timing.com/alge/download/manual/s3/s3-reiten-be.pdf) (manual; archived).
[^s4]: [ALGE-Timing, Timer S4 manual](https://alge-timing.com/downloads/userGuides/s4-be.pdf) (Version E-06-04-18), 1 and 3.4.2.
[^pd]: [ALGE, Comet Paralleldisplay manual](https://web.archive.org/web/20030428005649/http://alge-timing.com/alge/download/manual/comet/comet-paralleldisplay-be.pdf) (Version E-93-06-03; archived), 1.1.
[^gaz4]: [ALGE-Timing, Display board GAZ4](https://alge-timing.com/downloads/userGuides/gaz4-be.pdf) (manual, Version E100930).
[^gaz5]: [ALGE-Timing, GAZ5 manual](https://alge-timing.com/downloads/userGuides/GAZ5-BE.pdf) (Version E120911).
[^hist2001]: [ALGE-Timing, history page](https://web.archive.org/web/20010515053846/http://alge-timing.com:80/alge/history-e.htm) (archived May 2001).
[^cat2017]: [ALGE-Timing, The Sports Timing Experts](https://www.alge-timing.fi/images/ALGE-yleisesite_eng.compressed.pdf) (general catalogue, 2017), p. 42.
[^fis2010]: [FIS, Homologated Timing Equipment](https://reliableracing.com/downloads/homologated%20timing%20devices%20FIS.pdf) (list valid as of 22 October 2010).
[^forum]: [TimingGuys, ALGE timing software vs S4](https://timingguys.com/topic/alge-timing-software-vs-s4) (forum thread, March 2007).
