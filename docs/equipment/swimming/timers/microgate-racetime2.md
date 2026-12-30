---
title: Microgate Racetime2
seoTitle: Microgate Racetime2 printing chronometer
description: >-
  The Racetime2 is a hand-held Microgate chronometer with a detachable printer. It was made for
  skiing, show jumping and other sports and has no swimming program.
tags:
  - Equipment
  - Timing
infoboxTitle: Racetime2
infobox:
  - label: Manufacturer
    value: '[Microgate](vendors/microgate.md)'
  - label: Type
    value: Hand-held printing chronometer
  - label: Channels
    value: '4 wired lines (start, stop, lap, auxiliary)'
  - label: Resolution
    value: '1/25,000 s (manual) or 1/28,800 s (website)'
  - label: Connection
    value: '15-pole socket for timing inputs and RS-232; 5-pole [LinkGate](equipment/swimming/accessories/microgate-linkgate.md) socket'
  - label: Dimensions
    value: '245 × 114 × 57 mm with printer'
  - label: Weight
    value: '595 g with printer and batteries'
  - label: Power
    value: 'Internal rechargeable batteries; 9–20 V DC external'
  - label: Manual
    value: Racetime2 manuals (ZIP)
    href: 'https://microgate-support-items.b-cdn.net/manuals/Racetime2_UserManual_EN.zip'
maintenance: none
---

<!--
Research notes, Microgate Racetime2 (also written "Racetime 2" and "RACETIME2"). Stub created
2026-12-11, built out 2026-12-30.

Manuals read. Microgate's support site has no Racetime2 product page, but its file server still
answers for Racetime2_UserManual_EN.zip and Racetime2_UserManual_IT.zip. That address was found by
following the naming of the REI2 archive; no page linking to it was seen. Contents:
- User manual, English, release 2.10, 115 pp, file dated 13 July 2006. Read in full.
- Show jumping program, release 2.00, 41 pp, file dated 13 July 2006.
- Training Light program, RT2_T_100_005_E, 50 pp, copyright 1999 and 2004, file October 2005.
- Parallel slalom 1.00 (22 pp), PC online 1.00 (17 pp), OptoJump 1.00 (26 pp), files made in 2001.
- Italian set: the same, plus a TrainSpeed program 1.00 (12 pp) that measures railway trains.
File dates are not product dates.

Swimming: every manual, English and Italian, was searched for swimming, pool and water terms and
their Italian equivalents, with no result. The program table (user manual p 40) has no swimming
column. The statement that the inputs cannot tell lanes apart is inferred from the four line types
(pp 27, 106) and from finishes being matched to numbers by the operator (pp 50, 55).

Conflicts between the user manual (p 106) and the website page (Internet Archive, 19 January 2026):
- Resolution 1/25,000 s against 1/28,800 s; time base 12.8 MHz against 14.7456 MHz.
- Finest display step 1/1,000 s against 1/10,000 s.
- Batteries NiCd against NiMH.
- Lower temperature limit -25 C against -20 C.
These suggest a later hardware revision; no source says so. Weight and size agree.
Within the manual, battery life is over 7 h (p 106) or 8-9 h (p 80), both with a print every 20 s.
The website also gives over 12 h of continuous running. External supply is 9-20 V, but 12-20 V to
charge (pp 23, 79, 106).
The website page was read on 2026-12-11. The Internet Archive refused access on 2026-12-30, so the
figures cited to it come from the earlier notes and were not checked again.

Maintenance: the user manual and program manuals give no care schedule. They say how to charge and
that capacity falls after roughly 500-1,000 cycles. The six-year battery life on p 36 is for the
LinkGate Encoder, not this unit.

Approvals: FIS October 2010 list, MGA.002.97, valid to 2011, beside REI (MGA.001.97) and REI 2
(MGA.001.00). FIS web list read 2026-12-30: MGA.002T.11, next review 2028, precision 1/1000. FEI
November 2017 list: report 22030014A, remark "time base"; REI 2 is listed as a stand-alone timer.

Athletics: FIDAL course slides (file created October 2019), pp 2 and 10, name the REI2 or Racetime2
as the manual backup to photo-finish cameras.

The ACC050 interface (pp 78, 98) is on common/accessories/microgate-acc050.md. Named and not covered: Racetime2 SF and Light Radio kits (index of the old site only). LinkGate Encoder, Decoder, EncRadio and
DecRadio are covered on the LinkGate page.

Not established: introduction date (the ".97" in the FIS number is shared with the REI and proves
nothing), end of sale, part number, price, any use at a pool, and a named successor. The RTPro is
the current portable Microgate timer, but no source calls it the replacement.
-->

The Racetime2 is a hand-held printing chronometer made by [Microgate](../../../vendors/microgate.md)
of Bolzano, Italy. Its manuals cover skiing, show jumping, training and general timing. None of them
describes swimming.[^user][^jump][^light] For pools, Microgate wrote a swimming program for a
different timer, the [REI2](microgate-rei2.md).[^swim]

See the [timers overview](index.md) for the shared background that applies to every timer.

## Role in the timing system

The Racetime2 records signals from start gates, photocells, push buttons and similar devices,
calculates the times and prints them.[^user][^light] It can also act only as a time base, passing
each recorded time to a computer that works out the results.[^pc]

It is not a lane timer. There are four wired inputs: start, stop, lap and auxiliary. The operator
matches each finish to a competitor's number, either as it arrives or later.[^user] Nothing in that
arrangement identifies a lane, so the unit could not record a full heat from
[touchpads](../touchpad/index.md) by itself. This is an inference from the design, since the manuals
do not discuss pools. The REI2 swimming program, by comparison, handles ten lanes through
[LinkPod](../accessories/microgate-linkpod.md) modules.[^swim]

The simple stopwatch program is the closest to basic poolside use. Microgate recommends it where
there is one start, or where only one competitor has to be followed at a time. It gives split and
lap times and can count down.[^user]

## History

The date the Racetime2 was introduced is not known. The International Ski and Snowboard Federation
(FIS) had approved it by October 2010, on a list that also names the
[REI](microgate-rei.md) and REI2.[^fisold] It is still on the FIS list as of December 2026, with the
next review in 2028.[^fis] The International Equestrian Federation (FEI) had it on its November 2017
list for jumping events as a time base, while the REI2 was listed as a stand-alone timer.[^fei]

The Italian athletics federation's timing course suggests an REI2 or Racetime2 as a manual backup to
the photo-finish cameras at major meets.[^fidal] The Racetime2 is no longer in Microgate's product
catalogue.[^catalog]

## Design and hardware

The case is ABS plastic. The front has a display of four lines by 20 characters, four function keys,
a number pad, and separate keys for start, stop and lap signals. A lock key makes the unit ignore
chosen lines for a time, for example while spectators cross the finish.[^user]

The printer comes off. It is an impact type that prints 16 characters per line on plain
paper.[^user] Without it, the chronometer weighs 420 g.[^user]

The sources disagree on some figures. The 2006 manual gives a resolution of 1/25,000 second and
nickel-cadmium batteries. Microgate's later web page gives 1/28,800 second and nickel-metal
hydride.[^user][^product] The hardware may have been revised, but neither source says so.

## Connectivity

A 15-pole socket on the back carries the four timing lines, an RS-232 serial port, a 5 V output for
powering a photocell, and inputs for temperature and humidity probes. A separate
[connection box](../accessories/microgate-racetime2-connection-box.md) splits this socket into
banana and Amphenol sockets. The manual shows it wired to a start gate and a
[Polifemo](../accessories/microgate-polifemo.md) photocell.[^user]

The second socket has five poles and takes a [LinkGate](../accessories/microgate-linkgate.md) radio
receiver. Radio signals are marked as start, stop or one of 14 laps, and can carry a speed
measurement.[^user]

The serial port can drive a [MicroTab](../../common/scoreboard/microgate-microtab.md) display board,
or a Telecron board with the [ACC050](../../common/accessories/microgate-acc050.md) interface. It also sends times to a computer at 1,200 to 9,600 bit/s.[^user]

## Software and operation

The programs available depend on the firmware version. The first part of the version
number shown at power-up identifies the set.[^user] The last five programs in the table have manuals of
their own, and Microgate also wrote one called TrainSpeed for railway trains. They are described under
[Racetime2 programs](../../../software/timing/microgate-racetime2-programs.md).

| Program | Use |
| --- | --- |
| Single start | Competitors who start one at a time, as in alpine skiing[^user] |
| Group start | Groups that start together, with each finisher timed separately[^user] |
| Simple stopwatch | One start or one competitor at a time[^user] |
| Training Light | Practice with up to three athletes on the course[^light] |
| Parallel slalom | Two courses, with the winner and margin shown[^slalom] |
| Show jumping | Rides with countdown, penalties and time limits[^jump] |
| PC online | Time base for a computer[^pc] |
| [OptoJump](../../common/accessories/microgate-optojump.md) | Jump tests with Microgate's optical bars[^optojump] |

In the single and group start programs, up to 64 signals wait in a buffer while the operator makes a
correction. A finish can be skipped and given to a competitor afterwards. The unit prints rankings
by finish, split or speed, and can release up to 16 sequences of automatic starts at fixed
intervals.[^user]

## Compared with the REI2

Both timers have four main timing lines and a LinkGate socket.[^user][^reiuser] The REI2 is a larger desktop unit of
1.9 kg.[^reitech] It adds the LinkPod modules needed for lanes, and its manual gives a capacity of
about 65,000 events.[^reiuser] The Racetime2 holds about 1,350.[^user]

## Care and maintenance

The manuals set no maintenance schedule. The user manual advises discharging the batteries before
each charge, which the unit does by itself unless the operator skips that step. Discharging can take
up to four hours and charging takes seven. Some loss of capacity is normal after about 500 to 1,000
cycles, and Microgate asks to be contacted for replacement batteries.[^user]

## Specifications

| Item | Value |
| --- | --- |
| Timing lines | 4: start, stop, lap, auxiliary[^user] |
| Resolution | 1/25,000 s (manual) or 1/28,800 s (website)[^user][^product] |
| Displayed precision | 1 s to 1/1,000 s (manual)[^user] |
| Time base | 12.8 MHz, ±10 ppm from −25 to +50 °C (manual)[^user] |
| Memory | About 1,350 events[^user] |
| Display | 4 lines of 20 characters[^user] |
| Printer | Detachable impact printer, about 1 line per second[^user] |
| Battery life | Over 7 hours, or 8–9 hours, printing every 20 seconds[^user] |
| External supply | 9–20 V DC; 12–20 V to charge[^user] |
| Dimensions | 245 × 114 × 57 mm; 170 × 90 × 47 mm without printer[^user] |
| Weight | 595 g; 420 g without printer[^user] |
| Operating temperature | −25 to +70 °C[^user] |

The manual gives two figures for battery life, in its technical data and in its charging chapter.

## See also

- [REI2](microgate-rei2.md): the Microgate timer with a swimming program
- [ReiPro](microgate-reipro.md): a later Microgate chronometer with a swimming program
- [RTPro](microgate-rtpro.md): Microgate's current portable timer
- [Timers](index.md): the timing-console overview
- [Microgate](../../../vendors/microgate.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^user]: [Microgate, Racetime 2 User Manual](https://microgate-support-items.b-cdn.net/manuals/Racetime2_UserManual_EN.zip) (ZIP), release 2.10, 2006.
[^jump]: [Microgate, Racetime 2 Show Jumping Program](https://microgate-support-items.b-cdn.net/manuals/Racetime2_UserManual_EN.zip) (same ZIP), release 2.00, 2006.
[^light]: [Microgate, Racetime2 Training Light Program](https://microgate-support-items.b-cdn.net/manuals/Racetime2_UserManual_EN.zip) (same ZIP), RT2_T_100_005_E, 2004.
[^pc]: [Microgate, Racetime 2 PC-Online Timing Program](https://microgate-support-items.b-cdn.net/manuals/Racetime2_UserManual_EN.zip) (same ZIP), revision 1.00, p. 3.
[^slalom]: [Microgate, Racetime 2 Parallel Slalom Program](https://microgate-support-items.b-cdn.net/manuals/Racetime2_UserManual_EN.zip) (same ZIP), revision 1.00, p. 5.
[^optojump]: [Microgate, Racetime 2 OptoJump Program](https://microgate-support-items.b-cdn.net/manuals/Racetime2_UserManual_EN.zip) (same ZIP), revision 1.00.
[^product]: [Microgate, Racetime2](https://web.archive.org/web/20260119/https://timing.microgate.it/en/products/chronometers/racetime2) (archived January 2026).
[^catalog]: [Microgate, Products](https://microgate.it/en/products/).
[^swim]: [Microgate, REI2 Swimming Program](https://support.microgate.it/products/REI2), R2U_N_1079_003_E, v1.07.9, 2014.
[^reiuser]: [Microgate, REI2 User Manual](https://support.microgate.it/products/REI2), R2U_2_1095_001_E, v1.09.5, 2010.
[^reitech]: [Microgate, REI2 technical data](https://web.archive.org/web/20080607121548/http://www.microgate.it:80/eng/timing_sport/stopwatches_rei2_s.asp) (archived June 2008).
[^fisold]: FIS, Homologated Timing Equipment, October 22, 2010, p. 1.
[^fis]: [FIS, Homologated Timing Equipment](https://www.fis-ski.com/DB/information/homologated-timing-equipment.html?devicecategory=1&devicecompany=0&homologated=1).
[^fei]: FEI, List of Timing Devices approved for use at FEI Jumping Events, November 21, 2017, p. 1.
[^fidal]: [FIDAL, Timing](https://www.fidal.it/upload/files/GGG/Formazione/GGG_SELFCRONO19_Timing_Fidal%20Servizi.pdf), 2019, pp. 2 and 10 (in Italian).
