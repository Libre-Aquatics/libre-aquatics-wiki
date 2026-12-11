---
title: ALGE Comet
seoTitle: ALGE Comet handheld timer
description: "The Comet is an ALGE-Timing handheld timer and terminal from around 1990 whose interchangeable programs cover timing, judges' scoring and display control."
tags:
  - Equipment
  - Timing
infoboxTitle: Comet
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`Comet`'
  - label: Type
    value: 'Handheld timer and terminal'
  - label: Timing inputs
    value: 'Four channels (two starts, two stops)'
  - label: Resolution
    value: '1 s to 1/1000 s'
  - label: Memory
    value: '950 times, 4000 as an option'
  - label: Display
    value: 'Two lines of 16 characters'
  - label: Connection
    value: '8-pin DIN RS-232 socket, two DIN photocell and supply sockets, banana start sockets'
  - label: Power
    value: 'Four AA cells (alkaline or NiCd); PS12 charger or 12 V battery'
  - label: Status
    value: 'Discontinued; a current product in 2001, not listed by ALGE in 2018'
  - label: Manual
    value: '[Comet manual (E-2004-05-13, archived)](https://web.archive.org/web/20040715132126/http://www.alge-timing.com/alge/download/manual/comet/comet-be.pdf)'
maintenance: none
---

<!--
Research notes, ALGE Comet. Surfaced 2026-11-22 while building out
equipment/common/scoreboard/alge-gaz4.md. Built out 2026-12-08.

Fetched from the Wayback Machine 2026-12-08 and filed in sources/vendors/alge-timing/
timers-consoles/ (text layers extracted with PyMuPDF unless noted):
- alge-comet-manual-e2004-05-13 (comet-be.pdf, 11 pp.): general manual. Storage 950 times
  (expandable to 4000) with bibs; precision 1 s to 1/1000 s; four time channels; one synchronizing
  or start plug set; battery-backed RAM; two photocell sockets; RS-232 for a computer ("e.g. ALGE
  8001"); drives a GAZ4; calculator program for run, total, Nordic and alpine points. Power: four
  AA (R6) alkaline cells 2 Ah: 60/53/46 h at +20/0/-20 C, 33/29/26 h with one photocell, 15/13/11 h
  with two; four NiCd AA 0.5 Ah: 12/10/9, 7/6/5, 5/4/3 h; NiCd charged from a PS12 in about 14 h;
  changing between alkaline and NiCd needs an adjustment by an ALGE dealer; external 12 V car
  battery or PS12. Sync: cable 004 joins all timers (e.g. TdC 8001, Comet, start clock), same time
  of day entered, key A on the Comet starts them. Technical data: 23:59:59.999; +/-0.005 s/h at
  20 C, +/-0.05 s/h from -15 to 50 C; 9.216 MHz; working -20 to 45 C; storage -40 to 65 C; 16-key
  membrane keypad; 2 x 16 character display; inputs start 1 (key A), start 2, stop 1 (key C),
  stop 2; 5 V output; external supply; 27-33 mA, plus 25 mA per photocell it powers. RS-232/V.24:
  +/-5 V out, +/-12 V in; 8N1; hardware handshake (RTS-CTS bridge if unused), XON/XOFF optional;
  2400 baud, 4800 optional; 23-byte records with LF CR. 8-pin socket: TXD, GND, RXD, CTS, RTS,
  start line 1, 6-15 V DC in, n.c. Cables: 000 two-core start, 002 photocell start, 024-02 start
  hand switch, 001 stop, 003 intermediate stop, 020-02 stop hand switch, 015 start and stop, 004
  sync, 056-02 Comet Memotimer to TdC 8001, 058-02 data and supply for printer P5-5, 064-01 and
  065-02 Comet to Comet, 066-02 to a 25-pin PC port, 067-02 to a 9-pin PC port, 030-10 and 060-10
  to a display board with or without supply, 073-05 to video generator VG2, 075-10 and 076-10 from a
  TdC 8001 to a Parallel Display Comet, 005-02 12 V battery. Cable code: first number the type,
  second the length. Sockets: 11 RS-232 (PC, P5-5 printer, scanner, TdC 8001, GAZ4, junction box),
  12 photocells, hand button, start microphone, contact tape, PS12, Teledata RX; 13 start gate,
  start microphone via SV4/SM, or output to a Timer S4, TdC 8001 or relay (horn). Software list:
  Ballspeed, Bib Memory, Calculator, Commander, Game-Info, Parallel-Display, Memoscan, Memotimer,
  Skitest, Speed (1-99 m), Stopscan, Stopwatch, Tennis, Terminal, Time/Temperature (two versions);
  sold singly or in combinations of five or six programs.
- alge-comet-manual-d2004-05-07.de (comet-bd.pdf, 12 pp.): German twin. Differences: example
  computer "TdC 4000 or PC" where the English says 8001; terminal for the GAZc where the English
  says GAZ4; external supply 9-16 V; supply on a 6-pin DIN socket; Nordic is the successor of the
  +/- Timer program.
- Program manuals: Nordic V 90-12-10 (image-only, partial hand transcription; cross-country and
  biathlon start lists, countdown start mode, stop mode, biathlon penalty times); Memotimer V
  91-02-26 (one Comet per timing point, time of day with bib, backup timing); Commander E-92-08-26
  (numbers to a GAZc board); Memo-HP E-92-12-01 (bib entered before the impulse, immediate RS-232
  output); Parallel Display E-93-06-03 (repeats a TdC 4000, Timer S3, Timer S4 or SF2 display;
  cables 076-10 with supply and 075-10 without, from the TdC 4000 data out 2 or the S3 board
  socket; with the Timer S4 swimming program it shows each lane and time, section 4.3); Terminal
  E-95-10-19 (up to 10 Comets on a junction box to a PC, e.g. ski-jumping judges); Stopwatch
  D-96-02-07 (two switchable timers, so two competitors at once; 950 or 4000 times); Skitest
  E-96-11-12 (ski and wax tests, 150 snow and air records, 750 times or 3750 with large RAM, one
  competitor on course, output to board, P4 printer or PC); Speed E-98-04-02 (either direction;
  km/h, m/s or mph; 1-255 m; 1200-9600 baud; output to board, P4A printer or PC); Training
  E-01-07-18 (up to four competitors and four timing points, speed at each, TED radio option,
  ComToFile PC software).
- website-archive/alge-comet-page-2001-05-23 (comet-e.htm, May 2001): "The Handy Terminal";
  memory 4000; programs including Stop1, Stop Scan, Memo 1, Memo Scan (scanner or transponder
  input), Gameinfo (scores and game time, soccer given as the example; offence time for basketball or water polo),
  Soccer, Tennis, Wasserpolo (water polo board, time and score), Calculator (also Gundersen start
  times), Bib Memory (up to 9999 bibs), Terminal (judges' marks in boxing, diving, figure skating,
  gymnastics and ski jumping), Speed 1-240 m with 4000 speeds stored. Connections: one banana start socket,
  two DIN photocell and supply sockets, one DIN RS-232 socket. External supply 12 V battery or
  ALGE charger 9-16 V.
Held before: GAZ4 manuals E-98-06-22, E-04-03-02, E100930 (030-10 three-wire, the board powers
the Comet; 060-10 two-wire, for KT300/KT500 reels, no supply; Commander for points and counting);
GAZ4 leaflet 2003 (Comet for points and ratings, and as a counter); GAZ5 E120911; 2017 catalogue
p. 42 (IDCam supports the Comet); FIS list 22 October 2010: COMET ALG.003.97 "with external
printer", valid until 2011. Not in the FEI 2017 jumping list. ALGE history pages: 2001 lists the
Comet among current computers for sports timing; the 2018 product list omits it.
Maintenance checklist (8 December 2026): general and program manuals and the 2001 page checked;
battery figures and charging time only, no task with an interval. maintenance: none.
Not established: dimensions, weight, launch and end dates (the earliest program manual is dated
December 1990), housing material, whether the Wasserpolo program ever had a manual (none found in
the archived download folder).
-->

The Comet is a handheld timer and terminal made by
[ALGE-Timing](../../../vendors/alge-timing.md). It has a 16-key keypad, a two-line text display,
four timing inputs and a serial port, and its behaviour depends on which of ALGE's programs is
loaded. The programs cover timing with bib numbers, speed measurement, judges' scoring terminals
and the control of ALGE display boards.[^manual][^web2001] ALGE's 2001 website calls it "The Handy
Terminal".[^web2001] Its aquatics uses are as a water polo scoreboard and shot-clock controller,
as a terminal for diving judges, and as a repeater for the swimming results of a
[Timer S4](alge-timer-s4.md).[^web2001][^pd]

## Role in the timing system

A Comet can be a timer on its own, with bibs and times stored in memory and sent to a computer
later; the Training program's manual pairs it with ALGE's
[Com to File](../../../software/timing/alge-com-to-file.md) PC software for this.[^training] It can also be one of several units placed at the start, the intermediate points and the
finish of a course, each recording the time of day.[^manual][^memo] Other programs turn it into a
keypad for a display board, a scoring terminal for judges on a network, or a second display
that repeats what a larger ALGE timer is showing.[^manual][^pd][^terminal]

The general background on timing consoles is on the [timers overview](index.md).

## History

The earliest held Comet manual, for the Nordic program, is dated December 1990, and the Memotimer
manual February 1991.[^nordic][^memo] ALGE revised the general manual in May 2004.[^manual] Its
2001 history page lists the Comet among its current computers for sports timing. The list of
important products on its 2018 About page names the TdC and Timy lines but not the
Comet.[^hist2001][^about2018] ALGE's 2017 catalogue still
lists the Comet among the timers its [IDCam](../../common/photo-finish/alge-idcam.md) photo-finish
camera supports.[^cat2017]

## Design and hardware

The Comet is operated from a 16-key membrane keypad and shows prompts and times on a display of
two lines of 16 characters.[^manual] Its RAM is battery-backed. It stores 950 times with their
bibs as standard, and 4000 with the memory option.[^manual] ALGE's 2001 web page gives 4000 as
the memory without mentioning an option.[^web2001]

The clock runs from a 9.216 MHz quartz crystal. ALGE gives an accuracy of ±0.005 s an hour at
20 °C and ±0.05 s an hour from −15 to 50 °C. The range is 23:59:59.999, and the precision can be
set from 1 s to 1/1000 s.[^manual] It works from −20 to 45 °C and can be stored from −40 to
65 °C.[^manual]

### Power

The Comet runs on four AA cells, either alkaline cells as standard or nickel-cadmium cells as an
option. ALGE says a change from one to the other needs a small adjustment by an ALGE
dealer.[^manual] The unit draws 27–33 mA, plus about 25 mA for each photocell it powers, which
sets these running times:[^manual]

| Load | Alkaline, +20 °C | Alkaline, −20 °C | NiCd, +20 °C | NiCd, −20 °C |
|---|---|---|---|---|
| Comet alone | 60 h | 46 h | 12 h | 9 h |
| With one photocell | 33 h | 26 h | 7 h | 5 h |
| With two photocells | 15 h | 11 h | 5 h | 3 h |

The nickel-cadmium cells charge in about 14 hours from the [PS12](../accessories/alge-ps12.md)
mains charger. The PS12 can also run the Comet directly, and so can a 12 V car battery connected through cable
[`005-02`](../../common/accessories/alge-cable-005.md).[^manual]

## Connectivity

The Comet's sockets are numbered on the unit. The general manual lists what each program
connects to them.[^manual]

- Socket 11, an 8-pin DIN socket, carries the RS-232 interface. It connects a computer, a
  [P5](../accessories/alge-p5.md) printer, a barcode scanner, a display board, a TdC 8001 or a
  junction box, depending on the program.[^manual]
- Sockets 12 are two DIN sockets for ALGE photocells, hand buttons, start microphones, contact
  tapes, a radio receiver, and the PS12 charger.[^manual][^web2001]
- Socket 13 is a pair of banana sockets for a start gate or a start microphone on an
  [SV4](../accessories/alge-sv4.md) amplifier. In some programs it works as an output to a Timer
  S4, a TdC 8001 or a relay for a horn.[^manual]

Of the four timing inputs, start 1 and stop 1 can also be triggered from the keypad, with keys A
and C. The sockets also supply 5 V for photocells.[^manual]

### Serial interface

The RS-232 interface runs at 2400 baud as standard, with 4800 baud as an option. It uses 8 data
bits, no parity and one stop bit, and sends 23-byte records ending in a line feed and carriage
return.[^manual] It uses RTS and CTS for hardware handshaking, which can be bridged when not
needed, and XON/XOFF is an option.[^manual] The Speed program can be set to rates from 1200 to
9600 baud.[^speed]

### Cables

ALGE's cable numbers give the type first and the length second.[^manual] The general manual lists
the following cables for the Comet, among others:[^manual]

- start cables `000` (two-core, for example from a start gate) and
  [`002`](../../common/accessories/alge-cable-002.md) (from a photocell, with supply)
- stop cables [`001`](../../common/accessories/alge-cable-001.md) (finish) and
  [`003`](../../common/accessories/alge-cable-003.md) (intermediate)
- [`004`](../../common/accessories/alge-cable-004.md), which joins several timers so that they can
  be started together
- [`030-10`](../../common/accessories/alge-cable-030.md) and
  [`060-10`](../../common/accessories/alge-cable-060.md) to a display board, with and without
  supply
- [`066-02`](../../common/accessories/alge-cable-066.md) and
  [`067-02`](../../common/accessories/alge-cable-067.md) to a PC with a 25-pin or 9-pin serial port

On a [GAZ4](../../common/scoreboard/alge-gaz4.md) board, cable `030-10` has three wires and lets
the board power the Comet. Cable `060-10` has two wires, does not carry power, and is meant for
long runs on [KT cable reels](../accessories/alge-kt-cable-reels.md).[^gaz4]

### Synchronizing several timers

When a Comet is used with other timers, such as a TdC 8001 and a start clock, they are joined
with cable `004`. The same time of day is entered on each unit, and key A on the Comet starts them
all together.[^manual]

## Software and operation

This section summarizes the programs ALGE sold. Each program could be bought on its own or in one
of ALGE's combinations of five or six programs.[^manual] Most have their own manual.

### Timing and speed

- Stopwatch: two timers that can be switched between, so that two competitors can be on the
  course at once, with bib entry and memory. Variants take the bib from a barcode scanner or
  transponder, or allow the same bib to be timed more than once.[^stopwatch][^web2001]
- Memotimer: records the time of day against a bib at one timing point, so that a race can be
  timed with one Comet at each point or used as a backup. Bibs can be entered after the finish.
  Memo-HP differs in that the bib is entered before the impulse and each time is sent out at
  once.[^memo][^memohp]
- Nordic: cross-country and biathlon timing, with start lists, a countdown for interval starts,
  laps and biathlon penalty times.[^nordic][^web2001]
- Skitest: an unattended program for ski and wax tests that stores snow and air conditions with
  each run.[^skitest]
- Speed and Ballspeed: speed in either direction between two photocells, in mph, m/s or km/h,
  and the speed of a ball.[^speed][^manual]
- Training: up to four competitors on the course and four timing points, with a speed at each
  point and results exported to a PC.[^training]
- Calculator: run times, total times and race points, and start times for a Gundersen
  start.[^manual][^web2001]
- Bib Memory: records bib numbers at the finish for later transfer to a computer.[^manual]

### Display boards and scoring

- Commander: enters numbers such as points, lengths and heights on an ALGE display
  board.[^commander][^manual]
- Game-Info, Soccer, Tennis and a water polo program: drive score and time boards. ALGE's 2001
  page says Game-Info can also run the attack clock in basketball or water polo, and lists a
  separate water polo program for time and score.[^web2001]
- Time/Temperature: alternates the time of day and the temperature on a display board every five
  seconds.[^manual]
- Terminal: links up to ten Comets through a junction box to a PC, which collects the judges'
  marks, works out the results and drives the display boards. The manual's example is ski
  jumping. ALGE's 2001 page lists figure skating, gymnastics, diving and boxing as
  well.[^terminal][^web2001]
- Parallel Display: connects to the serial output of a TdC 4000, [Timer S3](alge-timer-s3.md), Timer S4 or SF2 self
  timer and repeats its display, for an announcer for example. With the Timer S4's swimming
  program it shows the lane and time of each swimmer.[^pd]

## Approvals

The International Ski Federation's 2010 list of homologated timing equipment includes the Comet,
used with an external printer, under `ALG.003.97`, valid until 2011.[^fis2010] The FEI's 2017 list
of approved show-jumping timers does not include it.[^fei]

## Documentation discrepancies

The documents disagree on these points:

- Speed program range: 1 to 99 m in the 2004 general manual, 1 to 240 m on the 2001 web page and
  1 to 255 m in the Speed manual.[^manual][^web2001][^speed]
- Memory: 950 times as standard and 4000 as an option in the general manuals, 4000 without
  qualification on the 2001 web page, and 750 (3750 with the larger RAM) in the Skitest
  manual.[^manual][^web2001][^skitest]
- Example devices: the English general manual names a TdC 8001 as a computer for the RS-232 port
  and the GAZ4 as the board it drives. The German edition names a TdC 4000 and the
  [GAZc](../../common/scoreboard/alge-gazc.md).[^manual][^manualde]

## Care and maintenance

The manuals give battery running times and the charging time but no care task with an
interval.[^manual] ALGE asks for used cells to be recycled.[^manual]

## Specifications

| Item | Value |
|---|---|
| Inputs | Start 1 (also key A), start 2, stop 1 (also key C), stop 2 |
| Range | 23:59:59.999 |
| Time base | 9.216 MHz quartz; ±0.005 s/h at 20 °C, ±0.05 s/h from −15 to 50 °C |
| Resolution | 1 s to 1/1000 s |
| Memory | 950 times, 4000 as an option; battery-backed |
| Keypad | 16-key membrane |
| Display | 2 × 16 characters |
| Interface | RS-232, 2400 baud (4800 optional), 8N1, RTS/CTS handshake |
| Power | Four AA cells (alkaline 2 Ah or NiCd 0.5 Ah); external 12 V or PS12 |
| Consumption | 27–33 mA, plus about 25 mA per photocell |
| Working temperature | −20 to 45 °C |
| Storage temperature | −40 to 65 °C |

Source: the 2004 general manual.[^manual] The held documents give no dimensions or weight.

## Part numbers and accessories

This section lists the parts the manuals name for the Comet.

| Part | Description |
|---|---|
| `Comet` | The unit, with programs chosen at purchase[^manual] |
| [`PS12`](../accessories/alge-ps12.md) | Mains charger and power supply[^manual] |
| [`005-02`](../../common/accessories/alge-cable-005.md) | Cable from a 12 V battery[^manual] |
| [`004`](../../common/accessories/alge-cable-004.md) | Synchronizing cable between timers[^manual] |
| [`030-10`](../../common/accessories/alge-cable-030.md), [`060-10`](../../common/accessories/alge-cable-060.md) | Display-board cables, with and without supply[^manual][^gaz4] |
| [`066-02`](../../common/accessories/alge-cable-066.md), [`067-02`](../../common/accessories/alge-cable-067.md) | RS-232 cables to a PC[^manual] |
| [`001`](../../common/accessories/alge-cable-001.md), [`002`](../../common/accessories/alge-cable-002.md), [`003`](../../common/accessories/alge-cable-003.md) | Photocell stop, start and intermediate cables[^manual] |
| [`P5`](../accessories/alge-p5.md) | Printer, on its data and supply cable[^manual] |

## See also

- [TdC 4000](alge-tdc-4000.md) and [TdC 8000](alge-tdc-8000.md): the larger ALGE timing computers
  of the same period
- [Timer S4](alge-timer-s4.md): the ALGE timer whose swimming results the Parallel Display program
  repeats
- [GAZ4](../../common/scoreboard/alge-gaz4.md): the display board the Comet most often drives
- [Timers](index.md): the timing-console overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [ALGE-Timing, Comet manual](https://web.archive.org/web/20040715132126/http://www.alge-timing.com/alge/download/manual/comet/comet-be.pdf) (Version E-2004-05-13; archived).
[^manualde]: [ALGE-Timing, Comet](https://web.archive.org/web/20050529132617/http://www.alge-timing.com/alge/download/manual/comet/comet-bd.pdf) (manual, Version D-2004-05-07; in German; archived).
[^web2001]: [ALGE-Timing, Comet: The Handy Terminal](https://web.archive.org/web/20010523113725/http://www.alge-timing.com/alge/comet-e.htm) (archived May 2001).
[^nordic]: [ALGE, Comet Nordic manual](https://web.archive.org/web/20040917222509/http://www.alge-timing.com/alge/download/manual/comet/Comet-Nordic-BE.pdf) (V 90-12-10; archived).
[^memo]: [ALGE, Comet Memotimer manual](https://web.archive.org/web/20061025011209/http://www.alge-timing.com/alge/download/manual/comet/comet-memotimer-be.pdf) (V 91-02-26; archived).
[^memohp]: [ALGE, Comet Memo-HP](https://web.archive.org/web/20030425134901/http://alge-timing.com/alge/download/manual/comet/comet-memo-hp-be.pdf) (Version E-92-12-01; archived).
[^commander]: [ALGE, Comet Commander manual](https://web.archive.org/web/20040715163246/http://www.alge-timing.com/alge/download/manual/comet/comet-commander-be.pdf) (Version E-92-08-26; archived).
[^pd]: [ALGE, Comet Paralleldisplay manual](https://web.archive.org/web/20030428005649/http://alge-timing.com/alge/download/manual/comet/comet-paralleldisplay-be.pdf) (Version E-93-06-03; archived), 1.1 and 4.3.
[^terminal]: [ALGE, Comet Terminal manual](https://web.archive.org/web/20040715143142/http://www.alge-timing.com/alge/download/manual/comet/comet-terminal-be.pdf) (Version E-95-10-19; archived).
[^stopwatch]: [ALGE, Comet Stoppuhr](https://web.archive.org/web/20041014221831/http://www.alge-timing.com/alge/download/manual/comet/comet-stopwatch-bd.pdf) (manual, Version D-96-02-07; in German; archived).
[^skitest]: [ALGE, Comet Skitest manual](https://web.archive.org/web/20030429031310/http://alge-timing.com/alge/download/manual/comet/comet-skitest-be.pdf) (Version E-96-11-12; archived).
[^speed]: [ALGE, Comet Speed manual](https://web.archive.org/web/20030401081120/http://www.alge-timing.com/alge/download/manual/comet/comet-speed-e.pdf) (Version E-98-04-02; archived).
[^training]: [ALGE-Timing, Comet Training manual](https://web.archive.org/web/20040715150942/http://www.alge-timing.com/alge/download/manual/comet/comet-training-be.pdf) (Version E-01-07-18; archived).
[^gaz4]: [ALGE-Timing, Display board GAZ4](https://alge-timing.com/downloads/userGuides/gaz4-be.pdf) (manual, Version E100930).
[^hist2001]: [ALGE-Timing, history page](https://web.archive.org/web/20010515053846/http://alge-timing.com:80/alge/history-e.htm) (archived May 2001).
[^about2018]: [ALGE-Timing, About](https://web.archive.org/web/20180904071141/https://alge-timing.com/AlgeTiming_V2/en/about.html) (archived September 2018).
[^cat2017]: [ALGE-Timing, The Sports Timing Experts](https://www.alge-timing.fi/images/ALGE-yleisesite_eng.compressed.pdf) (general catalogue, 2017), p. 42.
[^fis2010]: [FIS, Homologated Timing Equipment](https://reliableracing.com/downloads/homologated%20timing%20devices%20FIS.pdf) (list valid as of 22 October 2010).
[^fei]: [FEI, Timing devices approved for use at FEI Jumping Events](https://inside.fei.org/system/files/List_approved_timing_0.pdf) (November 2017).
