---
title: ALGE TdC 4000
seoTitle: ALGE TdC 4000 timing computer
description: "The TdC 4000 Timedata Computer is an ALGE timing computer with a built-in printer, sold in the 1980s and 1990s as the successor to the TdC 2000."
tags:
  - Equipment
  - Timing
infoboxTitle: TdC 4000
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`TdC 4000`'
  - label: Type
    value: 'Timing computer with printer'
  - label: Timing inputs
    value: 'Start, finish and one intermediate channel'
  - label: Resolution
    value: '1/1000 s; results to 1 s, 1/10, 1/100 or 1/1000 s'
  - label: Memory
    value: 'Up to 950 start and finish times'
  - label: Connection
    value: 'DIN photocell and supply sockets, banana start and stop sockets, two DIN display-board outputs, 15-pin D-sub data socket'
  - label: Power
    value: 'Six D-size cells (NiCd or alkaline); NLG4 mains charger or 9–16 V DC'
  - label: Predecessor
    value: '[TdC 2000](equipment/swimming/timers/alge-tdc-2000.md)'
  - label: Succeeded by
    value: '[TdC 8000](equipment/swimming/timers/alge-tdc-8000.md)'
  - label: Status
    value: 'Discontinued; listed as a past product by 2001'
  - label: Manual
    value: '[German manual D-92-01-27 (archived)](https://web.archive.org/web/20050529134251/http://www.alge-timing.com:80/alge/download/manual/tdc4000/TdC4000-BD.pdf)'
maintenance: none
---

<!--
Research notes, ALGE TdC 4000. Surfaced 2026-11-22 while building out
equipment/common/scoreboard/alge-gaz4.md. Built out 2026-12-08.

Primary documents (fetched from the Wayback Machine 2026-12-08, filed in sources/ with partial hand
transcriptions; both are image-only scans made by ALGE on 30 October 2003):
- timers-consoles/alge-tdc4000-manual-d-92-01-27.de (TdC4000-BD.pdf, 44 pp., German). ALGE's own
  general manual, version D-92-01-27. Read pages 1, 3-13, 25-28, 30-39 and 44.
  Panel legend: needle meter for supply, photocell alignment and line test; 3-digit start-bib
  display with an L when started; 8-digit time display that shows the rank in the hour digits for
  about 5 s after a finish; 3-digit finish-bib display; 2-digit finish-memory counter (18 places);
  function keys A-F, NEXT, STOP; dead-time selector; Automatik/Memory switch; numeric keypad with
  yes (.) and NO; metal-paper printer; up/manual/down start-bib switch with 100/10/1 keys; START and
  CLEAR keys. Rear: four identical parallel DIN sockets (supply, RLS 1 photocell, synchronizing
  other timers such as the Timer S3), green banana start pair (potential-free contact, e.g. STS 3),
  red banana stop pair for an intermediate (RLS 1 via LA 3, or a hand switch), two identical DIN
  data outputs (V24, 2400 baud) for a GAZ board where turning the plug 180 degrees picks running or
  winner time, Q 34 headset socket, printer switch, 15-pin data socket.
  2.1: mains 220 V 50 Hz through the NLG4; six 1.5 V D cells (33 x 60 mm) as backup, to be removed
  if the unit is stored; or NiCd cells charged by the NLG4 in 14 h with the unit off, then about
  12 h of use even in cold; or a 12 V battery of 5 Ah on cable 005-02 with red and black clips.
  2.2: connection diagrams for STS3 / STS3/D, RLS1 over 100 m via LA3 and cable 001-10, RLS1 under
  100 m on cable 002-80, impulse converter IU (start pistol) on 002-150, RLS1 or triple RLS1/3
  (athletics) finish on 001-10, intermediate via LA3, hand switch HT 023-2, GAZ on cable 010-01 up
  to 1000 m, Q34 with LA 3 or speech amplifier SV 3 at the start. 2.3: line test, loop resistance
  up to 2000 ohm. 2.4: paper roll "Bosch RMP", 60 mm wide, 40 mm diameter, about 25 m or 6000
  lines, sold in fours; black edge stripe near the end; keep dry; switch printer off on a jam.
  2.5: dead time for the start gate fixed at about 1 s; finish and intermediate dead time 2 ms,
  30 ms, 120 ms, 1 s or 2 s. 3: precision 1 s to 1/1000 s; programs Split (skiing, cross-country,
  luge, bob, canoe; 250 bibs), Sequential (laps, relays), Rally (time-out, e.g. car rally, show
  jumping), Split-Sequential, Split extended and Split-Sequential extended (950 bibs, one run, not
  storable), Special programs "as of 25.3.1986": Parallel (two courses, red and blue; red course
  needs cable 003-10) and Speed (km/h, mph, m/s). Groups up to 60. 4: B-key functions: rank on/off,
  immediate start-time print, assign one start time to several bibs, AUTO-START / AUTO-ZIEL, GAZc
  running or winner time, handicap, speed skiing (100 m per FIS rule), running tenths on/off.
  5: RLS1 reflex photocell (5 V, 25 mA, 1.5-25 m to reflector, 100 m cable max, RLS1/E battery
  version, RLS1/3 triple beam), STS3 start gate (contact closes at about 20 degrees, built-in
  speech amplifier on a 9 V battery, Q34 socket; STS3/A self-resetting for the SF2 self timer;
  STS3/D second contact). 6: range 23:59:59.999; +/-3 x 10^-6 from -20 to 60 C; 9.216 MHz quartz;
  -25 to +50 C; memory up to 950 start and finish times; 25 keys; inputs active low on 6-pin DIN
  45322, 2000 ohm line, switching about 1.2 V; external 9-16 V, at least 4 Ah, or NLG 4; outputs:
  5 V for RLS1, two 5-pin DIN 45327 board outputs (ch 1 running, ch 2 last stopped time), 15-pin
  Centronics-type parallel output, 5-pin DIN 41524 headset (load over 25 ohm); about 300 mA without
  printer and 800 mA printing. 6.1: two serial outputs and one serial input, no handshake, RS-232C
  compatible, 2400 baud 8N1; channel 1 sends the running time every 1/10 s; records carry bib,
  identifier A/B/C/D (intermediate 1, intermediate 2, run, total), time and rank; channel 2 sends
  stopped times once ("previously twice"); 8-bit parallel output mirrors the printer, works with
  the printer off.
- timers-consoles/alge-tdc4000-alpine-skiing-instructions (TdC4000-BE.pdf, 27 pp., English). Only
  page 1 and the panel drawing are ALGE's; the rest is an undated 24-page alpine-skiing guide by
  Precision Sports Timing of Montreal, ALGE's exclusive Canadian agent. It refers the reader to
  "the 4000 general instruction manual" for the B key. Read pages 1-7 and 23-27. Facts used:
  difference timing; clock keeps running until switched off; 1/1000 s data truncated to 1/100 s
  for the run time (the guide calls this the FIS method); prompts for the FIS F value so formula
  changes need no new chip; parallel printer slows the timer and stops it on a jam; dead-time
  screw 1-6, 6 = 2 s; display board: power before signal, banana jacks, two modes by plug
  orientation, 12-24 V; yearly EPROM update sold by the agent (USD 150 installed, FOB Montreal).
  Radio Shack 26-1412 paper named as a substitute; not used.
Held before:
- TdC 8000 plus manuals (1998, 2002), TdC 8001 manual (2003): the 8000 descends from the TdC 4000,
  which they say was used worldwide for over 14 years. TdC 8001 brochure 2003: the TdC 4000 series
  hands over to the 8001.
- GAZ4 manuals E-98-06-22, E-04-03-02, E100930; GAZ5 E120911; D-LINE/D-SAT E240226: identifiers
  A-D from a TdC 4000; GAZ5 names cable 010-01 for the TdC 4000 and says to turn the plug if the
  board does not run.
- 2017 catalogue p. 42: IDCam supports TdC 4000.
- FIS homologated timing equipment list (valid 22 October 2010): TdC 4000 ALG.001.97, valid to 2011.
  The FEI 2017 jumping list does not include it.
- Website archive: 2001 history page lists the TdC 4000 under important past products, not among
  current ones; the 2018 About page marks it as no longer produced.
Inference only: the 8000 manual's "over 14 years" from 1998 points to the mid-1980s, and the program
list is dated March 1986; neither is a launch date, so no Introduced row.
Discrepancies (in the text): program memory 64 kbit (doubling to 128) on ALGE's cover page in both
languages, 128 kbit (to 256) in the German description; dead-time settings six on the panel legend
(1 ms to 2 s) and five in 2.5 (2 ms to 2 s); speed program measuring base fixed at 10 m in the
program summary but entered from 1 to 199 m in 3.7.2; external battery at least 4 Ah in the data,
5 Ah in 2.1; the Canadian guide calls the paper thermal, ALGE calls the printer a metal-paper
printer.
Maintenance checklist (8 December 2026): both documents checked; they give storage advice (remove
alkaline cells, keep paper dry, avoid condensation) but no task with an interval. maintenance: none.
Not established: dimensions, weight, launch and end dates, case construction, swimming use (no held
document shows the TdC 4000 timing swimming).
-->

The TdC 4000 Timedata Computer is a timing computer made by
[ALGE-Timing](../../../vendors/alge-timing.md). It combines a quartz clock, start and finish
keypads, numeric displays and a built-in printer, and it takes impulses from photocells, start
gates and push buttons. ALGE presents it as the second generation after the
[TdC 2000](alge-tdc-2000.md) of 1979, and it was followed by the [TdC 8000](alge-tdc-8000.md).[^de][^m98]
Its programs are written for skiing, luge and bobsleigh, canoeing, relays, car rallies, show
jumping, parallel slalom, cycling and athletics. None of the held documents shows it timing
swimming.[^de]

## Role in the timing system

The TdC 4000 records the time of day of each start and finish impulse against a bib number and
works out the run time as the difference. Because its clock keeps running until the unit is
switched off, a time recorded against the wrong bib is printed rather than lost, and the operator
can reassign it afterwards.[^de][^psten] It prints each result, ranks the field, adds up runs and
calculates race points, and it sends times to ALGE display boards and to a computer.[^de]

The general background on timing consoles is on the [timers overview](index.md).

## History

ALGE says it brought out the TdC 2000 in October 1979 and calls the TdC 4000 its further
developed second generation.[^de] The German manual's program list is dated 25 March 1986, and
the manual itself is version D-92-01-27.[^de] ALGE's 1998 manual for the TdC 8000 describes that
unit as descended from the TdC 4000 and says the older model had been used around the world for
more than 14 years.[^m98]

By 2001, ALGE's history page listed the TdC 4000 among its important past products rather than
its current ones, and its 2018 history marks it as no longer produced.[^hist2001][^about2018]
ALGE's 2003 TdC 8001 brochure says the TdC 4000 series has handed over to the new model.[^br8001]

## Design and hardware

The front panel is laid out in colour-coded areas: green for the start and red for the finish.
A gray display shows the time for the bib entered at the finish.[^psten] The four displays are:

- a 3-digit start-bib display, marked with an L once that bib has started
- an 8-digit display of the time to the hundredth of a second, which shows the rank in its
  hour digits for about five seconds after each finish
- a 3-digit finish-bib display
- a 2-digit counter for an 18-place finish memory[^de]

The start side has a CLEAR key, a START key that also starts the internal clock, and a three-way
switch that steps the start bib up or down automatically or leaves it to be keyed in with 100, 10
and 1 keys. The finish side has a numeric keypad with yes and no keys, eight function keys
(A–F, NEXT and STOP), an Automatik/Memory switch and a dial that sets the dead time.[^de] In the
Memory position the finish times are stored in order of arrival so that bunched finishers can be
matched to their bibs afterwards.[^de]

A needle meter shows the supply voltage, the photocell alignment and the result of a line test.
The line test checks a two-wire start cable for a short circuit and for a loop resistance above
the 2000 Ω limit.[^de]

### Printer

The printer is under a cover held by two quick-release fasteners. ALGE describes it as a printer
for metallized paper. The Canadian guide calls the paper thermal, and says the printer slows the
timer because the timer waits for it.[^de][^psten] ALGE specifies a roll 60 mm wide and 40 mm in
diameter, about 25 m or 6000 lines, with a black stripe that marks the end of the roll.[^de] A rear
switch turns the printer off when the paper runs out or jams. Timing continues, and the stored
times print with the results later.[^de]

### Timing and memory

The clock runs from a 9.216 MHz quartz time base. ALGE gives its accuracy as ±3 × 10⁻⁶ from −20 to
60 °C, and the unit works from −25 to +50 °C.[^de] The range is 23:59:59.999. Results can be set to
1 s, 1/10, 1/100 or 1/1000 s. The Canadian guide notes that at 1/100 s the timer still measures
to the thousandth and truncates the run time, which it gives as the FIS method.[^de][^psten]

The memory holds up to 950 start and finish times.[^de] Programs are held in a plug-in EPROM.
ALGE's Canadian agent offered a new EPROM each year to TdC 4000 owners.[^de][^psten]

### Power

Six D-size cells sit in a battery tray under the printer cover. They can be alkaline cells as a
backup supply or nickel-cadmium cells.[^de] The [NLG4](../accessories/alge-nlg4.md) mains charger
runs the timer from 220 V and recharges the nickel-cadmium cells in 14 hours with the unit
switched off. ALGE says a charged set lasts about 12 hours, even in the cold.[^de] An external 12 V
battery connects on cable [`005-02`](../../common/accessories/alge-cable-005.md). The supply input
accepts 9–16 V. The unit draws about 300 mA, rising to about 800 mA while printing.[^de]

## Connectivity

This section lists the rear-panel sockets and what ALGE connects to them.

- Four identical DIN sockets wired in parallel. They take the external supply, an
  [RLS1](../accessories/alge-rls1.md) photocell for the finish, intermediate photocells on special
  cables, and other timers to be started in step, such as the [Timer S3](alge-timer-s3.md).[^de]
- A green pair of banana sockets for a start device with a potential-free contact, such as the
  [STS3](../accessories/alge-sts3.md) start gate.[^de]
- A red pair of banana sockets for an intermediate time, from a photocell through an
  [LA3](../accessories/alge-la3.md) adapter or from a hand push button.[^de]
- Two identical DIN data outputs for display boards.[^de]
- A headset socket for the [Q34](../accessories/alge-q34.md).[^de]
- A printer on/off switch and a 15-pin D-sub data socket.[^de]

The DIN inputs are active low and switch at about 1.2 V. They also supply 5 V for a photocell.[^de]
A photocell close to the timer connects on stop cable
[`001-10`](../../common/accessories/alge-cable-001.md) or start cable
[`002`](../../common/accessories/alge-cable-002.md). For start distances over 100 m, an LA3
adapter puts the photocell on the two-wire line. Parallel slalom needs cable
[`003-10`](../../common/accessories/alge-cable-003.md) for the red course.[^de]

### Display boards

The two display-board outputs carry serial data at 2400 baud and also supply 9–16 V. Turning the
DIN plug half a turn selects which channel reaches the board. Channel 1 sends the running time ten
times a second. Channel 2 sends each stopped time once, and can be limited to the winner's
time.[^de] Each record carries the bib number, an identifier letter, the time and the rank. The
letters A, B, C and D mark the first and second intermediate, the run and the total
time.[^de][^gaz4]

The German manual connects a GAZ board on cable [`010-01`](../../common/accessories/alge-cable-010.md)
over up to 1000 m of line, and has a menu setting for the [GAZc](../../common/scoreboard/alge-gazc.md).[^de]
ALGE's later [GAZ4](../../common/scoreboard/alge-gaz4.md), [GAZ5](../../common/scoreboard/alge-gaz5.md)
and [D-LINE](../../common/scoreboard/alge-d-line.md) manuals still list the TdC 4000 as a data
source.[^gaz4][^gaz5][^dline] The Canadian guide says the board should be powered before the
timer's signal is connected, and that running time shows only with the finish switch at
Automatik.[^psten]

### Computer interface

The 15-pin socket carries an 8-bit parallel output with the same data as the printer, a copy of
both serial channels and a serial input. The parallel output works with the printer turned off,
and a connected device cannot request data from it.[^de] The serial lines are RS-232C compatible,
with 8 data bits, no parity and no handshake.[^de] ALGE's 2017 catalogue lists the TdC 4000 among
the timers its [IDCam](../../common/photo-finish/alge-idcam.md) photo-finish camera
supports.[^cat2017]

## Software and operation

This section describes the programs and the basic workflow.

At switch-on the timer prints its name and the number of stored runs, and asks whether to clear
them. It then asks for the precision and the program.[^de] The programs are:

- Split, with intermediate times, for up to 250 bibs and several stored runs
- Sequential, for lap racing and relays
- Rally, where a hand switch stops and restarts the clock for a time-out
- Split-Sequential, for laps with an intermediate time
- extended versions of Split and Split-Sequential for up to 950 bibs in a single run that cannot
  be stored
- special programs for parallel races on two courses, and for speed in km/h, mph or m/s[^de]

Starts can be grouped, with up to 60 groups.[^de] Timing is either difference timing (each
impulse recorded as time of day, for single starts) or absolute timing (from zero, for mass
starts).[^de][^psten] The B key opens further functions:

- rank display on or off
- immediate printing of start times
- one start time for several bibs, for pair starts in cross-country skiing
- automatic bib stepping at the start and the finish
- handicap calculation
- a speed-skiing mode over a fixed 100 m base[^de]

The Canadian guide says these functions were developed for World Cup timing.[^psten] The race-point
calculation asks for the FIS F value, so a change to the constant does not need a new
program chip.[^psten]

## Approvals

The International Ski Federation's 2010 list of homologated timing equipment includes the TdC 4000
under `ALG.001.97`, valid until 2011.[^fis2010] The FEI's 2017 list of approved show-jumping timers
does not include it.[^fei]

## Documentation discrepancies

The German manual and the English document disagree on these points, and in places the German
manual disagrees with itself:

- Program memory: ALGE's cover page in both languages gives 64 kbit, expandable to 128 kbit. The
  German device description gives 128 kbit, expandable to 256 kbit.[^de][^psten]
- Dead time: the panel legend lists six settings from 1 ms to 2 s. The setup section lists five,
  from 2 ms to 2 s. The Canadian guide says the sixth position is 2 s.[^de][^psten]
- Speed program: the program summary gives a fixed 10 m measuring base, while the program itself
  asks for a distance between 1 and 199 m.[^de]
- External battery: the technical data give at least 4 Ah, while the power section names a 12 V
  battery of 5 Ah.[^de]
- Paper: ALGE calls the printer a metal-paper printer. The Canadian guide calls the paper
  thermal.[^de][^psten]

## Care and maintenance

The manuals give storage advice but no care task with an interval. ALGE says alkaline cells should
be taken out if the timer will not be used for a long time, because leaking cells damage the
electronics, and that the paper must be kept dry.[^de] The Canadian guide warns against
condensation when equipment is brought indoors.[^psten]

## Specifications

| Item | Value |
|---|---|
| Inputs | Start, finish and intermediate; active low, switching at about 1.2 V; line up to 2000 Ω |
| Range | 23:59:59.999 |
| Time base | 9.216 MHz quartz; ±3 × 10⁻⁶ from −20 to 60 °C |
| Resolution | 1/1000 s; output 1 s to 1/1000 s |
| Memory | Up to 950 start and finish times; 18-place finish memory |
| Bibs | 250 (950 in the extended programs) |
| Controls | 25 keys, a rotary switch, two toggle switches, two on/off switches, a test key |
| Display-board outputs | Two 5-pin DIN, serial 2400 baud, with 9–16 V supply |
| Data socket | 15-pin D-sub: 8-bit parallel, two serial outputs, one serial input |
| Headset | 5-pin DIN, for a load over 25 Ω |
| Power | Six D-size cells; external 9–16 V; NLG4 charger |
| Consumption | About 300 mA; about 800 mA when printing |
| Working temperature | −25 to +50 °C |

Source: the German manual's technical data.[^de] The held documents give no dimensions or weight.

## Part numbers and accessories

This section lists the parts the manuals name for the timer.

| Part | Description |
|---|---|
| `TdC 4000` | The timer[^de] |
| [`NLG4`](../accessories/alge-nlg4.md) | Mains charger, 220 V[^de] |
| [`005-02`](../../common/accessories/alge-cable-005.md) | Clip cable for running the timer from a 12 V battery[^de] |
| [`RLS1`](../accessories/alge-rls1.md) | Reflex photocell, also in battery and triple-beam versions[^de] |
| [`STS3`](../accessories/alge-sts3.md) | Start gate, also in self-resetting and two-contact versions[^de] |
| [`LA3`](../accessories/alge-la3.md) | Photocell adapter for the two-wire line[^de] |
| [`001-10`](../../common/accessories/alge-cable-001.md), [`002`](../../common/accessories/alge-cable-002.md), [`003-10`](../../common/accessories/alge-cable-003.md) | Photocell cables for the finish, start and second course[^de] |
| [`010-01`](../../common/accessories/alge-cable-010.md) | Display-board cable[^de][^gaz5] |
| [`Q34`](../accessories/alge-q34.md) | Headset[^de] |

## See also

- [TdC 2000](alge-tdc-2000.md) and [TdC 8000](alge-tdc-8000.md): the ALGE timing computers before
  and after it
- [Timer S3](alge-timer-s3.md): the ALGE timer the manual shows started in step with it
- [GAZ4](../../common/scoreboard/alge-gaz4.md): the display board most often paired with it
- [Timers](index.md): the timing-console overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^de]: [ALGE, Timedata Computer TdC 4000](https://web.archive.org/web/20050529134251/http://www.alge-timing.com:80/alge/download/manual/tdc4000/TdC4000-BD.pdf) (manual, V: D-92-01-27; in German; archived).
[^psten]: [ALGE and Precision Sports Timing, TdC 4000 Operating Instructions, Alpine Skiing](https://web.archive.org/web/20040715123415/http://www.alge-timing.com/alge/download/manual/tdc4000/TdC4000-BE.pdf) (archived).
[^m98]: [ALGE, TdC 8000 plus manual](https://web.archive.org/web/20040715155526/http://www.alge-timing.com/alge/download/manual/tdc8000/tdc8000-be.pdf) (Version E-98-11-18; archived), 1.
[^br8001]: [ALGE, For all Times: TdC 8001](https://web.archive.org/web/20040715152631/http://www.alge-timing.com/alge/download/brochure/TdC8001/TdC8001-PE.pdf) (brochure, July 2003; archived).
[^hist2001]: [ALGE-Timing, history page](https://web.archive.org/web/20010515053846/http://alge-timing.com:80/alge/history-e.htm) (archived May 2001).
[^about2018]: [ALGE-Timing, About](https://web.archive.org/web/20180904071141/https://alge-timing.com/AlgeTiming_V2/en/about.html) (archived September 2018).
[^gaz4]: [ALGE, Display Board GAZ4](https://www.splitsecond.com.au/manuals/gaz4-be.pdf) (manual, Version E-98-06-22).
[^gaz5]: [ALGE-Timing, Display Board GAZ5](https://alge-timing.com/downloads/userGuides/gaz5-be.pdf) (manual, Version E120911).
[^dline]: [ALGE-Timing, Manual D-LINE / D-SAT](https://alge-timing.com/downloads/userGuides/D-LINE-BE.pdf) (Version E240226).
[^cat2017]: [ALGE-Timing, The Sports Timing Experts](https://www.alge-timing.fi/images/ALGE-yleisesite_eng.compressed.pdf) (general catalogue, 2017), p. 42.
[^fis2010]: [FIS, Homologated Timing Equipment](https://reliableracing.com/downloads/homologated%20timing%20devices%20FIS.pdf) (list valid as of 22 October 2010).
[^fei]: [FEI, Timing devices approved for use at FEI Jumping Events](https://inside.fei.org/system/files/List_approved_timing_0.pdf) (November 2017).
