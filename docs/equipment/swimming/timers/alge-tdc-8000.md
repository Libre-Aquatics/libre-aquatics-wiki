---
title: ALGE TdC 8000
description: >-
  The TdC 8000 is an ALGE-Timing briefcase timing computer with a built-in printer, made in TdC
  8000, TdC 8000 plus and TdC 8001 versions for skiing, equestrian, cycling and other sports.
tags:
  - Equipment
  - Timing
infoboxTitle: TdC 8000
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`TdC 8000`'
  - label: Models
    value: 'TdC 8000, TdC 8000 plus, TdC 8001'
  - label: Type
    value: 'Timing computer with printer'
  - label: Timing channels
    value: 'Ten, `c0`–`c9`'
  - label: Resolution
    value: '1/10,000 s internally; results to 1/1000 s'
  - label: Connection
    value: 'Photocell DIN sockets, banana sockets, two RS232/RS485 DIN sockets, display-board socket, 25-pin multichannel socket'
  - label: Dimensions
    value: '450 × 320 × 150 mm'
  - label: Weight
    value: '7.5 kg'
  - label: Power
    value: 'Internal 7.2 V, 4.5 Ah battery (NiCd in the manuals, NiMH in 2017); mains charger or 11–16 V DC'
  - label: Status
    value: 'TdC 8000 and 8000 plus discontinued; TdC 8001 sold in 2017, not listed by ALGE in 2026'
  - label: Manual
    value: '[TdC 8001 manual (E-2003-01-03, archived)](https://web.archive.org/web/20040715142656/http://www.alge-timing.com/alge/download/manual/tdc8001/TdC8001_BE.pdf)'
maintenance: none
---

<!--
Research notes, ALGE TdC 8000 / 8000 plus / 8001. Surfaced 2026-11-22 while building out
equipment/common/scoreboard/alge-gaz4.md. Built out 2026-12-08.

Fetched from the Wayback Machine on 2026-12-08 and filed in sources/ (each read for its TdC
material; the three manuals in full for chapters 1-2 and 7-8, the program chapters by heading and
by a sentence-level diff between editions):
- timers-consoles/alge-tdc8000-plus-manual-e98-11-18 (archived as manual/tdc8000/tdc8000-be.pdf,
  113 pp., PDF made 7 October 1999). Page 1 says "TdC 8000 plus" though the file name and body say
  TdC 8000. 1: successor to a TdC 4000 that ALGE says served 14-plus years; bigger memory, more flexible
  software, alphanumeric display, about 18,000 times for up to four races, 80C167 processor,
  separate start and finish keyboards for two operators. Charger NLG8. 8.3: RS485 "no function",
  30 kBaud. 8: technical data as below.
- timers-consoles/alge-tdc8000-plus-manual-e021206 (TdC8000+BE.pdf, 113 pp., December 2002):
  same text as 1998, same NLG8 charger.
- timers-consoles/alge-tdc8001-manual-e2003-01-03 (TdC8001_BE.pdf, 117 pp., January 2003): same
  text with lettered panel labels, NG13 charger (230 V/50 Hz and 115 V/60 Hz types; about 12 h to
  charge; unit must be switched on to charge; open-circuit about 15 V), external 12 V battery of
  at least 5 Ah on cable 005-02, and a new Speed Skating program 12. Programs: 1 Split, 3 Split
  Sequential, 4 Parallel Diff, 5 Parallel Net, 6 Dual Timer, 7 Speed, 8 Speed Skiing, 9 Carving,
  10 (101, 102) 10-Channel-Timer, 11 (111-124) Show Jumping, 12 Speed Skating, 13 (131) Cycling,
  14 (141) Agility, 15 TdC Test. 2.1.4: six 1.2 V 4.5 Ah NiCd cells; warning at 6.2 V, power-down
  at 5.8 V to keep memory, time stays synchronized. 2.2: thermal printer (the text calls it "the
  Timy printer"), fixed head, roll in the hood, 6 lines/s on external power and 4 on battery, print,
  buffer and off modes, red edge stripe near roll end. 2.4: six languages chosen by holding a key
  at switch-on. 2.5: four races, 9,999 bibs per race, 256 heats per race; race 1+2 share 9,999
  times, race 3+4 share 8,067; 2.5.1 says about 8,600 per pair. 2.7: internal resolution
  1/10,000 s; display precision 1 s to 1/1000 s. 2.8: absolute and difference timing. 2.9: up to
  99 groups. 2.10: TEST shows channel and battery voltages and extender current (cut at 1 A); line
  test of a start cable (maximum 2000 ohm loop). 2.11: sync by internal clock on the minute or by
  START key / c0 impulse. 7: MC18 multichannel and OC18 opto-isolated channel boxes on the
  multichannel socket, c10-c17 inactive; OC18 has a 9 V battery. 8: range 23:59:59.9999; TCXO
  11.520 MHz; +/-2.5 ppm (+/-0.009 s/h) over -25 to +50 C; ageing +/-1 ppm/year; adjustment
  +/-0.1 ppm at 25 C; three 8-digit 12.7 mm LCDs and a 4 x 40 info LCD; 80C167; NiCd 7.2 V 4.5 Ah;
  about 80 mA idle and 500 mA printing; charging 11-16 V DC; inputs 10 kohm to +5 V, trigger
  below 1 V on the falling edge; 5 V output 120 mA total; 8 ohm speaker output 24 Vpp; lockable
  case, aluminium front panel; 450 x 320 x 150 mm; 7.5 kg. 8.1: pinouts. 8.2: RS232 9600 baud
  default (2400-19200), ASCII time records, menu commands and result queries; PC cable 067-02
  (9-pin) or 066-03 (25-pin). 8.3: RS485 "no function". 8.4: display-board output 2400 baud
  default, two channels selected by turning the plug 180 degrees.
- catalogs-brochures/alge-tdc8000-brochure-1999 (tdc8000-pe.pdf, 6 pp., PDF 30 December 1999;
  pp. 1-4 image only, read from rendered pages): ALGE's "most rugged and weather resistant printing
  timers ever produced" claim; memory 2 x 10,000 with IDs; NLG8 charger; RS232 for PC and for
  boards plus RS485; sample printout headed "TdC 8000 PLUS ENG V 98.33 98-03-19"; speed skating,
  dog agility, track cycling and lap timing listed as in development.
- catalogs-brochures/alge-tdc8001-brochure-2003 (TdC8001-PE.pdf, PDF 7 July 2003): same claims;
  ALGE says the TdC 4000 series has handed over to the 8001; memory 2 x 10,000; mains 230 or
  115 V; 7.5 kg / 16 lb; diagram page still headed TdC 8000.
- software/alge-tdc8000p-tdc8001-firmware-change-log-v19.71 ("History file for TDC8000p/TDC8001",
  Change_TDC8001.txt): V13.31 (27 March 2013) to V19.71 (18 July 2019). 13.31: RS485 user menu 63
  drives GAZ and DMV boards and takes delayed WTN times at 38400 baud; warnings for delayed radio
  times over 0.8 s; groups raised from 40 to 99. 13.A1 (October 2013): message when a WTN on the
  25-pin socket holds a radio impulse. 15.31 (March 2015): WTN can act as time-out channel in the
  riding programs. 15.A1 (October 2015): wireless E-Start as start trigger; pulse source WTN, TED
  or cable.
Held before:
- catalogs-brochures/alge-general-catalogue-2017: pp. 6-9 TdC 8001 (separate start and finish
  keypads, real-time clock battery about 10 years, NiMH 7.2 V 4.5 Ah, charger PS12 at 100-240 V,
  2 x 10,000 times, buffer of 9,999 for mass arrivals, RS232 PC and RS232/RS485 board interfaces,
  radio, +/-0.1 ppm at 25 C, 450 x 320 x 150 mm, 7.5 kg; sports including alpine and
  Nordic skiing and biathlon, motor sport, canoe slalom on white water, mountain biking, equestrian,
  dog agility and speed skating); p. 36 TdC 8000/8001 25-pin D-sub to WTN; p. 42 IDCam supports the
  TdC 8001, 8000 and 4000; pp. 78-85 equestrian; p. 141 speed skating. Whether PS12 is the PS12A
  is not established, so it is not linked.
- website-archive/alge-company-pages-2026-11-24: 2001 history page lists the TdC 8000 among
  current products; the 2018 About page lists TdC 4000/8000/8000+/8001 and marks all but the 8001
  as no longer produced.
- reference/fis-homologated-timing-equipment-2010-10-22: TdC 8000 ALG.002.97 valid to 2011; TdC
  8001 ALG.003T.10 valid to 2025. reference/fei-approved-timing-devices-jumping-2017-11-21: TdC
  8001 22020007A and TdC 8000 22020050A as stand-alone timers.
- GAZ4 manuals E-98-06-22 and E100930 (cable 010-10 or banana cable 000-10, same as TdC 4000);
  D-LINE/D-SAT E240226 (show-jumping points from a TdC8001); D-RTNM E23-10-31; E-Start E23-10-31
  (powered from a TdC); Timy3 general E25-03-10 (sync with a TdC8001); WTN E26-02-18 5.1.1 (cable
  280-xx, menu 63 WIRELESS TN, RS232 via 293-02); WTN leaflet; USB-WTN E200228 (cable 302-02).
Web: alge-timing.com Timing devices category (read 2026-12-08) has no TdC product page.
Maintenance checklist (8 December 2026): the three manuals, both brochures and the 2017 catalogue
were checked. They give charging instructions and battery thresholds but no care task with an
interval. So maintenance: none.
Discrepancies: groups: the 2003 manual allows 99, while firmware 13.31 (2013) says it raised
the limit from 40 to 99; the 1999 brochure lists dog agility both as included and as in
development; banana pair (i) is RS485 in the panel legend and display board in 8.1.6. Memory (18,000; 2 x 8,600; 2 x 10,000); charger NLG8 / NG13 / PS12; NiCd (manuals)
against NiMH (2017); frequency figure +/-2.5 ppm over temperature against +/-0.1 ppm at 25 C (the
2017 catalogue gives only the latter, as "frequency deviation"); "TdC 8000 plus" on manual covers
whose text says TdC 8000; RS485 "no function" in 1998-2003 against RS485 board and WTN use from
2013.
Not established: launch date (the FIS number ends in 97, the 1998 printout is V 98.33; neither is a
launch date); how the 8000 and 8000 plus differ in hardware; end of sale of the 8001; swimming use
(no held document shows the TdC timing swimming).
-->

The TdC 8000 is a timing computer made by [ALGE-Timing](../../../vendors/alge-timing.md): a
briefcase holding ten timing channels, a thermal printer, three numeric displays, an
alphanumeric display and separate keypads for the start and the finish. ALGE built it as the
successor to the [TdC 4000](alge-tdc-4000.md) and sold it as the TdC 8000, the TdC 8000 plus
and, by 2003, the TdC 8001.[^m8001][^m98][^br8001] It is a multi-sport timer. Its programs
cover alpine and Nordic skiing, show jumping, cycling, speed skating, dog agility and general
timing, and none of the held ALGE documents shows it timing swimming.[^m8001][^cat2017]

## Role in the timing system

The TdC takes impulses from photocells, start gates, push buttons and other contacts, stores the
time of day of each one against a bib number, and prints and ranks the results. It drives ALGE
display boards directly and sends times to a PC.[^m8001] Because the start and finish keypads are
separate, one operator can enter start numbers while another handles the finish.[^m8001]

From 2013 its firmware could also take impulses by radio from ALGE's
[WTN](../accessories/alge-wtn.md) network, through a WTN unit on the 25-pin socket.[^fwlog][^wtn]

The general background on timing consoles is on the [timers overview](index.md).

## Models and naming

This section covers the three names under which ALGE sold the timer.

ALGE's 1999 brochure and its 2001 website call the timer the TdC 8000. The English manuals of
1998 and 2002 have "TdC 8000 plus" on the cover but say TdC 8000 throughout the text, and a sample
printout in the 1999 brochure is headed "TdC 8000 PLUS" with firmware dated March 1998.[^m98][^m02][^br1999][^about2001]
The held documents do not say how the 8000 and 8000 plus differ.

The TdC 8001 manual of January 2003 repeats the 8000 plus manual almost word for word. It
relabels the panel with letters, names a different mains charger and adds a speed-skating
program.[^m8001][^m02] ALGE's 2003 brochure says the TdC 4000 series has handed over to the TdC
8001.[^br8001] One firmware line, recorded in a single history file "for TDC8000p/TDC8001", served
the 8000 plus and the 8001 from 2013 to 2019.[^fwlog]

## Design and hardware

The case is a lockable briefcase with a removable lid and an aluminium front panel. It measures
450 × 320 × 150 mm and weighs 7.5 kg.[^m8001][^cat2017] ALGE's brochures describe the TdC as
"one of the most rugged and weather resistant printing timers ever produced".[^br1999][^br8001]

The front panel has an 8-digit start display, two 8-digit finish displays (running time and the
finish bib) and a 4-line, 40-character information display. A start keypad sits on one side and a
finish keypad on the other, with a function keypad between them. The panel also carries a meter
for the supply and for photocell alignment, and a printer with its paper roll in the hood.[^m8001]

The printer is a thermal unit with a fixed head. It prints 6 lines a second on external power
and 4 on the battery. A buffer mode holds output while the paper is changed and prints it
afterwards, and a red stripe on the paper edge warns that the roll is nearly finished.[^m8001]
The manual's printer section calls it "the Timy printer".[^m8001]

### Timing and memory

The timer runs from a temperature-compensated crystal oscillator at 11.520 MHz. The manuals give
±2.5 ppm (about ±0.009 s an hour) from −25 to +50 °C, ageing of ±1 ppm a year and adjustment to
±0.1 ppm at 25 °C. The range is 23:59:59.9999.[^m8001] Internally it resolves 1/10,000 s, and
results can be shown and printed to 1 s, 1/10, 1/100 or 1/1000 s.[^m8001]

Up to four races can be held in memory at once, each holding bibs numbered to 9999 and as many as 256
heats.[^m8001] The documents give the capacity differently; see the discrepancies section below.

### Power

The manuals give a 7.2 V, 4.5 Ah pack of six nickel-cadmium cells. ALGE's 2017 catalogue gives
the same voltage and capacity for a nickel-metal-hydride pack.[^m8001][^cat2017] The unit draws
about 80 mA when idle and about 500 mA while printing.[^m8001]

It charges only while switched on, from a mains charger or from any 12 V battery of at least
5 Ah on cable [`005-02`](../../common/accessories/alge-cable-005.md); the charging input accepts 11–16 V DC.[^m8001]
The charger is the [NLG8](../accessories/alge-nlg8.md) in the 8000 plus manuals and the
[NG13](../accessories/alge-ng13.md) in the 8001 manual, which says a full charge takes about 12
hours. The 2017 catalogue names a 100–240 V charger.[^m98][^m8001][^cat2017] A warning appears
at 6.2 V. At 5.8 V the timer goes into a power-down mode that keeps the memory and the clock
synchronized until power returns.[^m8001]

## Connectivity

This section lists the sockets on the panel and what ALGE connects to them.

- Four DIN sockets for photocells, each carrying three channels and accepting the external supply.
  The two finish sockets are identical and carry channels 0–2. The other two carry channels 3–5
  and 6–8.[^m8001]
- A row of banana sockets for all ten channels, `c0`–`c9`, with four shared grounds.[^m8001]
- A headset socket with volume control. The headset line carries channel 9 and a speech link to
  the start.[^m8001][^cat2017]
- Two identical DIN sockets for RS232 and RS485, and a DIN socket for display boards.[^m8001]
- A pair of banana sockets that the technical data and the 2017 catalogue give as a
  display-board output; the panel legend in the same manual calls them RS485.[^m8001][^cat2017]
- A loudspeaker socket for an 8 Ω speaker, used for example in show jumping.[^m8001]
- A 25-pin multichannel socket for the [MC18](../accessories/alge-mc18.md) multichannel box or
  the [OC18](../accessories/alge-oc18.md), which isolates the channel inputs from high voltages on
  the timing cables.[^m8001] The same socket takes a WTN unit on cable
  [`280-03`](../../common/accessories/alge-cable-280.md).[^wtn][^wtnleaflet]

### Display boards

The display-board output runs at 2400 baud by default and has two channels, chosen by turning the
plug half a turn. Channel 1 repeats the timer's displays, and channel 2 adds rankings.[^m8001]
The [GAZ4](../../common/scoreboard/alge-gaz4.md) manuals connect a TdC 8000 on data cable
[`010-10`](../../common/accessories/alge-cable-010.md), or on a banana cable to the timer's
display-board sockets, the same way as a TdC 4000.[^gaz4-98][^gaz4-10] Later ALGE manuals show a
TdC 8001 feeding the [D-LINE](../../common/scoreboard/alge-d-line.md) and
[D-RTNM](../../common/scoreboard/alge-d-rtnm.md) boards, and the 2017 catalogue pairs it with the
D-LINE or [GAZ5](../../common/scoreboard/alge-gaz5.md).[^dline][^cat2017]

### Computer interface

The RS232 port runs at 9600 baud by default (2400–19200). It sends every time as a line of ASCII
text, answers queries about the settings, accepts menu changes, and returns ranking lists and
protocols on request.[^m8001] The PC cable is [`067-02`](../../common/accessories/alge-cable-067.md)
for a 9-pin serial port or [`066-03`](../../common/accessories/alge-cable-066.md) for a 25-pin
port.[^m8001] The USB-WTN manual shows a TdC 8001 joined to a PC through a
[USB-WTN](../../common/accessories/alge-usb-wtn.md) adapter on cable
[`302-02`](../../common/accessories/alge-cable-302.md).[^usbwtn]

### RS485 and radio

The 1998–2003 manuals list the RS485 interface as having "no function".[^m98][^m8001] Firmware
13.31 of March 2013 put it to use: a menu selects whether it drives GAZ or DMV display boards or
takes delayed times from a WTN radio network at 38,400 baud.[^fwlog] With a WTN unit on the
multichannel socket and menu 63 set to wireless, a WTN station that missed an impulse is sent it
again over RS485.[^wtn] Later versions let a WTN take the time-out channel in the show-jumping
programs (2015) and accepted an [E-START W](../starter/alge-e-start.md) as the start trigger
(October 2015).[^fwlog]

## Software and operation

This section describes the programs and the basic workflow.

The programs are numbered. They include Split and Split Sequential for runs with up to eight
intermediate times; two parallel-slalom programs; a dual timer for two courses; speed and speed
skiing; carving; a 10-channel timer with finish inputs for up to nine lanes; show jumping in
thirteen variants; speed skating (TdC 8001 only); road cycling; dog agility; and a self-test
program.[^m8001][^m98] Show jumping and agility have separate manuals.[^m8001]

At switch-on the operator picks a program, decides which races to clear, and selects a race, the
precision, and absolute timing (from zero, for mass starts) or difference timing (time of day for
each impulse, for single and group starts).[^m8001] Up to 99 groups of consecutive bib numbers
can be set for group starts and rankings.[^m8001] The timer can be synchronized with
other timers through channel 0, either on the next full minute or by a manual start, and a test
key shows the channel voltages and checks the resistance of a start cable.[^m8001] The display
language is chosen by holding a number key at switch-on, from German, English, French, Italian,
Spanish and Finnish.[^m8001]

## Approvals

The International Ski Federation's 2010 list of homologated timing equipment includes the TdC
8000 (`ALG.002.97`, valid until 2011) and the TdC 8001 (`ALG.003T.10`, valid until 2025).[^fis2010]
The FEI's 2017 list of timers approved for international show jumping includes both, as
stand-alone timers.[^fei] ALGE's 2017 catalogue says the show-jumping software covers all FEI
jumping competitions.[^cat2017]

## History

ALGE's 2001 website lists the TdC 8000 among its current timing computers.[^about2001] The 1998
manual edition and the March 1998 firmware shown in the 1999 brochure show that it
existed by late 1998.[^m98][^br1999] That brochure lists speed skating among programs still in
development, and speed skating appears as a program in the TdC 8001 manual of
2003.[^br1999][^m8001]

The 8001 remained in ALGE's 2017 general catalogue as the company's "universal timer", and its
firmware was updated until July 2019.[^cat2017][^fwlog] ALGE's 2018 product history marks the TdC
4000, 8000 and 8000 plus as no longer produced, but not the 8001.[^about2018] ALGE's timing-device
listing, as of December 2026, has no TdC model.[^algeweb]

## Documentation discrepancies

ALGE's documents disagree on these points:

- Memory: the manuals' introduction gives about 18,000 times; their memory chapter gives 9,999
  times for races 1 and 2 together and 8,067 for races 3 and 4, and about 8,600 for either race
  of a pair when the other is empty. The technical data give about 2 × 8,600. The 1999 and 2003
  brochures and the 2017 catalogue give about 2 × 10,000.[^m8001][^br1999][^br8001][^cat2017]
- Battery: nickel-cadmium in the manuals and brochures, nickel-metal-hydride in the 2017
  catalogue, at the same 7.2 V and 4.5 Ah.[^m8001][^cat2017]
- Charger: the NLG8 in the 8000 plus manuals and the 1999 brochure, the NG13 in the 8001 manual,
  and a 100–240 V charger in the 2017 catalogue.[^m98][^br1999][^m8001][^cat2017]
- Frequency accuracy: the manuals give ±2.5 ppm over the working temperature range and ±0.1 ppm
  as the adjustment at 25 °C. The 2017 catalogue gives only the ±0.1 ppm figure, as the frequency
  deviation.[^m8001][^cat2017]
- Banana sockets: the TdC 8001 manual's panel legend labels one pair RS485, while its technical
  data and the 2017 catalogue give the same pair as the display-board output.[^m8001][^cat2017]
- Name: the 1998 and 2002 manuals carry "TdC 8000 plus" on the cover and "TdC 8000" in the
  text.[^m98][^m02]

## Care and maintenance

The manuals cover charging and the battery thresholds but give no care task with an interval.
The OC18 box has its own 9 V battery, changed by unscrewing the cover.[^m8001]

## Specifications

| Item | Value |
|---|---|
| Timing channels | 10 (`c0` start, `c1` finish, `c2`–`c9` intermediate) |
| Range | 23:59:59.9999 |
| Time base | TCXO 11.520 MHz; ±2.5 ppm from −25 to +50 °C; ageing ±1 ppm a year |
| Resolution | 1/10,000 s internal; output 1 s to 1/1000 s |
| Memory | Four races, bibs to 9999, 256 heats per race; total varies by document |
| Displays | Three 8-digit LCDs, 12.7 mm; one 4 × 40 character LCD |
| Printer | Thermal, 6 lines/s (external power) or 4 lines/s (battery) |
| Processor | 80C167 |
| Interfaces | RS232 (9600 baud default), RS485, display-board output (2400 baud default), 25-pin multichannel |
| Inputs | 10 kΩ to +5 V, triggered below 1 V on the falling edge |
| Outputs | 5 V stabilized, 120 mA total; 8 Ω speaker |
| Battery | 7.2 V, 4.5 Ah (NiCd; NiMH in 2017) |
| Consumption | About 80 mA; about 500 mA when printing |
| Charging input | 11–16 V DC |
| Working temperature | −25 to +50 °C |
| Dimensions | 450 × 320 × 150 mm |
| Weight | 7.5 kg |

Sources: the TdC 8001 manual's technical data, with the battery type from the 2017
catalogue.[^m8001][^cat2017]

## Part numbers and accessories

This section lists the parts ALGE names for the timer.

| Part | Description |
|---|---|
| `TdC 8000`, `TdC 8000 plus`, `TdC 8001` | The timer[^m98][^m8001] |
| [`NLG8`](../accessories/alge-nlg8.md) | Mains charger in the TdC 8000 plus manuals[^m98] |
| [`NG13`](../accessories/alge-ng13.md) | Mains charger in the TdC 8001 manual, in 230 V and 115 V types[^m8001] |
| [`005-02`](../../common/accessories/alge-cable-005.md) | Battery cable for running or charging the timer from a 12 V car battery[^m8001] |
| [`MC18`](../accessories/alge-mc18.md) | Multichannel box with all ten channels on banana sockets[^m8001] |
| [`OC18`](../accessories/alge-oc18.md) | Opto-isolated channel box[^m8001] |
| [`067-02`](../../common/accessories/alge-cable-067.md), [`066-03`](../../common/accessories/alge-cable-066.md) | RS232 cables to a PC with a 9-pin or 25-pin port[^m8001] |
| [`010-10`](../../common/accessories/alge-cable-010.md) | Data cable to a GAZ4 display board[^gaz4-98] |
| [`280-03`](../../common/accessories/alge-cable-280.md) | 25-pin cable to a WTN radio unit[^wtn][^wtnleaflet] |
| [`302-02`](../../common/accessories/alge-cable-302.md) | Cable to a USB-WTN adapter[^usbwtn] |

## See also

- [TdC 4000](alge-tdc-4000.md) and [TdC 2000](alge-tdc-2000.md): the earlier ALGE timing computers
- [Timy](alge-timy.md): ALGE's hand-held printing timer
- [WTN](../accessories/alge-wtn.md): the radio network the later firmware supports
- [Timers](index.md): the timing-console overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^m8001]: [ALGE, TdC 8001 manual](https://web.archive.org/web/20040715142656/http://www.alge-timing.com/alge/download/manual/tdc8001/TdC8001_BE.pdf) (Version E-2003-01-03; archived).
[^m98]: [ALGE, TdC 8000 plus manual](https://web.archive.org/web/20040715155526/http://www.alge-timing.com/alge/download/manual/tdc8000/tdc8000-be.pdf) (Version E-98-11-18; archived).
[^m02]: [ALGE, TdC 8000 plus manual](https://web.archive.org/web/20030723222123/http://www.alge-timing.com/alge/download/manual/TdC8000+/TdC8000+BE.pdf) (Version 021206; archived).
[^br1999]: [ALGE, TdC 8000 brochure](https://web.archive.org/web/20030331062921/http://www.alge-timing.com/alge/download/brochure/tdc8000/tdc8000-pe.pdf) (December 1999; archived).
[^br8001]: [ALGE, For all Times: TdC 8001](https://web.archive.org/web/20040715152631/http://www.alge-timing.com/alge/download/brochure/TdC8001/TdC8001-PE.pdf) (brochure, July 2003; archived).
[^fwlog]: [ALGE-Timing, History file for TDC8000p/TDC8001](https://alge-timing.com/alge/download/uC/Change_TDC8001.txt) (V 13.31–19.71, 2013–2019).
[^cat2017]: [ALGE-Timing, The Sports Timing Experts](https://www.alge-timing.fi/images/ALGE-yleisesite_eng.compressed.pdf) (general catalogue, 2017), pp. 6–9 and 36.
[^wtn]: [ALGE-Timing, Wireless Timing Network WTN manual](https://alge-timing.com/downloads/userGuides/WTN-BE.pdf) (Version E26-02-18), 5.1.1 and 7.3.1.
[^wtnleaflet]: [ALGE-Timing, Wireless Timing Network WTN](https://alge-timing.com/downloads/leaflets/WTN-PE.pdf) (leaflet, undated).
[^usbwtn]: [ALGE-Timing, USB-WTN manual](https://alge-timing.com/downloads/userGuides/USB-WTN-BE.pdf) (Version E200228), 5.2.
[^gaz4-98]: [ALGE, Display Board GAZ4](https://www.splitsecond.com.au/manuals/gaz4-be.pdf) (manual, Version E-98-06-22), 4.1.
[^gaz4-10]: [ALGE-Timing, Display board GAZ4](https://alge-timing.com/downloads/userGuides/gaz4-be.pdf) (manual, Version E100930).
[^dline]: [ALGE-Timing, Manual D-LINE / D-SAT](https://alge-timing.com/downloads/userGuides/D-LINE-BE.pdf) (Version E240226), 2.4.2.
[^fis2010]: [FIS, Homologated Timing Equipment](https://reliableracing.com/downloads/homologated%20timing%20devices%20FIS.pdf) (list valid as of 22 October 2010).
[^fei]: [FEI, Timing devices approved for use at FEI Jumping Events](https://inside.fei.org/system/files/List_approved_timing_0.pdf) (November 2017).
[^about2001]: [ALGE-Timing, history page](https://web.archive.org/web/20010515053846/http://alge-timing.com:80/alge/history-e.htm) (archived May 2001).
[^about2018]: [ALGE-Timing, About](https://web.archive.org/web/20180904071141/https://alge-timing.com/AlgeTiming_V2/en/about.html) (archived September 2018).
[^algeweb]: [ALGE-Timing, Timing devices](https://alge-timing.com/en/categories/timing-devices) (product category, as of December 2026).
