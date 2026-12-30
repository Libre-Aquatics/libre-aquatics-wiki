---
title: Omega PowerTime
seoTitle: Omega PowerTime hand-held printing timer
description: "The PowerTime was an Omega Electronics hand-held timer with a built-in printer that timed up to eight swimming lanes from judges' pushbuttons."
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: PowerTime
infobox:
  - label: Manufacturer
    value: '[Omega Electronics](vendors/omega-electronics.md)'
  - label: Part number
    value: '`3361.601`'
  - label: Type
    value: Hand-held timer with printer
  - label: Lanes
    value: Up to 8, with the [TOP-8](software/timing/top-8.md) program
  - label: Display
    value: LCD, 4 lines of 16 characters
  - label: Printer
    value: Thermal, 24 characters a line, 58 mm paper
  - label: Resolution
    value: 1/1000–1 s, selectable
  - label: Outputs
    value: RS-232 to a PC; RS-485 or RS-422 to scoreboards (sources differ)
  - label: Dimensions
    value: 210 × 95 × 40 mm (manual); 235 × 95 × 40 mm (brochure)
  - label: Weight
    value: 410 g without batteries; 500 g with
  - label: Power
    value: 4 × AA cells, or a 9 V DC adaptor
  - label: Succeeded by
    value: '[PowerTime II](equipment/swimming/timers/powertime-ii.md)'
  - label: Manual
    value: '[General Operating Manual (3361-501-02)](https://web.archive.org/web/20041127214113/http://www.omega-electronics.ch:80/cstData/owxv3/file/3361.501.02.pdf)'
maintenance: none
---

<!--
Research notes, original PowerTime. Stub made 2026-10-19 while building out powertime-ii.md; built
out 2026-12-29 after a full Wayback listing of the hyphenated domain omega-electronics.ch showed
that Omega's manuals, brochure and program disk had been archived (earlier notes here said they
had not).

Read in full, all from web.archive.org:
- Product page, capture 11 February 1998 (spprod/powertime/powertime.htm): earliest page found.
  Three menu languages; 210 x 95 x 40 mm; 410 g without cells; ABS, red RAL 3002 and grey RAL
  7012; 75 h with printing, 150 h without; paper roll 30 m, 2000 lines; printer 0 to +40 C;
  mains supply required when a display or PC is connected; 2000 competitors over at most 10
  events; an option for grouped finishes, eight at most.
- General manual 3361-501-02 v1.2 (powertime_mangen_e.pdf), PDF made 17 November 1999.
- General manual 3361-501-02 v1.4, PDF made 24 March 2003. French (-01) and German (-03) editions
  are archived too. Unit 3361-601. Differences from 1.2: CD 3361-645 in place of diskette
  3361-604; mains adaptor becomes an option; mains needed for serial output only below serial
  number 1000; UNT7 boards replace RollerTime, UNT4 and UNT6; TransTime dropped; 20 h figure
  added; two-key power-on from boot 2.1 described.
- Brochure 3361-500-02C (POWERTIME.pdf), a scan made May 2003, read as page images. Its table
  says 235 mm long, its own dimension drawing 210 mm. This is probably where the 235 mm in the
  PowerTime II datasheet and the AVK dealer page comes from (inferred). It was printed after the
  2000 Games, since it mentions Sydney.
- TOP-8 manual 3361-511-02 v2.0, PDF made 9 December 2002; same text as the ManualZilla copy.
- Standard manual 3361-512-02 v1.0 (April 2001) and Ski manual 3361-513-02 v1.1.
- PC output sheet 3361-527-02, April 2002. It gives the start-of-message character as STX but
  prints its code as 01 hex, where ASCII STX is 02; not resolved.
- Product page of June 2000 (Powertime.htm): price and modules. Swimming page of March 2001
  (PTSwimming.htm): one paragraph and a diagram that was not checked.
- Download page of January 2001 (dwnlPowertime.htm): TOP-8 1.6, Standard 2.0, Ski 1.4, Dual 1.1,
  boot 2.3, TOP-8 manual v1.0. See top-8.md for the 2002 and later captures.
- Program disk zip PT170702.zip: loader PWTIME.EXE has a file date of 27 November 1996, its help
  file October 1996, the French Standard help April 1997, Standard 2.0 May 1999, boot 2.0 November
  1999, boot 2.3 April 2000, TOP-8 3.0 July 2002. File dates only; the disk was listed, not run.

Other sources:
- FIS list of 22 October 2010 (held, sources/reference/): Omega POWERTIME, OME.003.97, valid to
  2011. The ending probably is the year, since a 2002 ALGE entry ends .02, which would put
  approval in 1997 (inferred; FIS does not explain it in the pages read). The FIS database of 1
  June 2026 has Omega POWERTIME as OME.003T.16, valid to 2031, and a Swiss Timing POWER TIME III
  as SWI.088T.23. FIS does not say whether the Omega entry is this model or the II.
- Hy-Tek Meet Manager 1.4 release notes, 1.4Jb, 17 June 2001: PowerTime interface added.
  Read in the help file of a held demo copy; the release-notes page still online starts in 2004.
- Daktronics SW-2000 manual ED-12156 Rev 14 (held): drawing A-118395, dated 21 July 1999.
- Daktronics All Sport 5000 manual ED-11976 Rev 32 (held): code 8602, "Omega PowerTime".
- StartTime II manual 3399.502.02 (held): PowerTime stand-alone mode.
- AVK Group dealer page "Power Time": figures match the brochure.
- Splash guides (2010, 2011) list the Powertime without saying which model.
- Magazines held: no use of the name for this product.

Pin difference: this manual puts PC transmit on Sub-D pin 2 and receive on pin 3; the PowerTime II
manual gives 3 and 2, with the same adaptor number 3361.610. Not tested which is right.

Not established: launch date, end of sale, what replaced serial numbers below 1000 inside, which
Olympic sports used it, any named swimming meet, and any patent.
Maintenance: both general manuals, the brochure and the 1998 page were checked; they give cautions
and replacement steps but no interval, so maintenance: none.
-->

The PowerTime was a battery-powered, hand-held sports timer with a built-in thermal printer, made
by [Omega Electronics](../../../vendors/omega-electronics.md) of Biel, Switzerland.[^general] Its
function depended on the program loaded into it from a PC. For swimming it ran
[TOP-8](../../../software/timing/top-8.md), which recorded one pushbutton finish in each of up to
eight lanes.[^top8][^brochure] Omega had the timer on its website by February 1998.[^page98] The
[PowerTime II](powertime-ii.md) from [Swiss Timing](../../../vendors/swiss-timing.md) succeeded it.

## Role in the timing system

This section covers the PowerTime's place in swim timing; general background is on the
[timers overview](index.md).

The PowerTime was a semi-automatic timer: a start device or the operator started the clock, and
people stopped it. Omega's brochure proposed it for school swimming races, with a
[StartTime](../starter/starttime.md) start system giving the signal and a parent at each lane
pressing a button.[^brochure] The buttons plugged into the
[PowerTime swimming harness](../deck-cabling/powertime-swimming-harness.md), which carried one
start and eight stop inputs.[^general] Omega's TOP-8 manual describes finishes from pushbuttons and
does not mention touchpads.[^top8]

Swimming was one use among several. Omega sold the same unit for skiing, athletics, cycling and
rallies, and as a second timer alongside other equipment.[^brochure][^list99] The brochure says it
was used in the ski World Cup and for several sports at the Sydney Olympic Games, without naming
them.[^brochure]

## History

This section gives the dates that Omega's own documents and other sources support.

No launch date has been found. The oldest evidence found is indirect: the PC loader on Omega's program
disk carries a file date of November 1996.[^disk] An Omega product page was online by February
1998, and it already gave the size, display and printer that later documents repeat.[^page98]
Daktronics drew up settings for running its SW-2000 lane displays from a PowerTime in July
1999.[^sw2000]

In June 2000 Omega advertised the timer at CHF 990 before tax, with modules for general timing,
skiing, linked pairs of timers, athletics and swimming.[^page00] Its download page offered TOP-8
version 1.6 by January 2001.[^dl01] Hy-Tek added a PowerTime interface to its Meet Manager in June
of that year.[^rn14]

The International Ski Federation (FIS) listed an Omega PowerTime among its approved timers in
October 2010.[^fis10] Its June 2026 list still has an Omega entry under that name, but does not say
which model it covers.[^fis26] The same list names a Swiss Timing
[Power Time III](powertime-iii.md).[^fis26]

## Design and hardware

This section describes the unit from Omega's general manual, brochure and 1998 product page.

The case was red and grey ABS plastic.[^page98] A cover protected the printer at the top,
with the display below it and the keypad at the bottom.[^general] The ten number keys were
round and the eight function keys rectangular.[^brochure] The function keys handled paper feed,
manual start and stop, corrections, arming, cursor movement, confirmation and escape.[^general]

The START/STOP key also switched the unit on. Omega later issued a boot program that
required ENTER and START together, because the timer could come on by accident inside a newly
introduced bag.[^dl01] Omega's web page ties the change to boot version 2.3, while the
manual says 2.1.[^dl01][^general]

A lithium cell on the main board kept the stored results while the AA cells were
changed.[^general] The AA cells could be replaced during a race, but start and finish signals were
lost until the new ones were in.[^general] The timer accepted rechargeable cells without being able
to charge them.[^general]

## Connectivity

This section covers the sockets, the serial outputs and the equipment documented to work with them.

Two 3.5 mm mono jacks took the start and stop signals from any volt-free contact.[^general] More
inputs needed an [extension box](../deck-cabling/powertime-extension-boxes.md) or the swimming
harness, which plugged into a 10-pole socket under the battery cover.[^general] Each input had to
be set as normally open or normally closed. With the wrong setting the timer recorded the release of the
button, an error that Omega put at several tenths of a second.[^general]

One 6-pole socket carried both serial outputs. The PC line was RS-232 at 9600 baud with 8 data
bits, no parity and 1 stop bit.[^general] The scoreboard line is RS-485 in the manual's
specification table and RS-422 in its text.[^general] On units with serial numbers below 1000,
neither output worked unless the mains adaptor was connected.[^general]

Omega published the format of the PC output so that users could write their own software.[^dl02]
Messages were plain ASCII. They carried times of day, net times and speeds with the competitor's
number, and a flag marked any time that had been corrected.[^pcout]

The scoreboard output had two protocols. One was for the
[RollerTime](../../common/scoreboard/rollertime.md) display, and the multiline protocol drove up to
eight rows.[^general12] Omega's examples of multiline boards were the
[UNT4](../../common/scoreboard/unt4.md) and [UNT6](../../common/scoreboard/unt6.md) in the 1999
manual and the [UNT7](../../common/scoreboard/unt7.md) in the 2003 edition.[^general12][^general]
The Daktronics [SW-2000](../../common/scoreboard/daktronics-sw-2000.md) lane displays and
[All Sport 5000](../../common/scoreboard-control/all-sport-5000.md) controller also had settings for
the PowerTime.[^sw2000][^as5000]

## Software and operation

This section covers the programs and the settings they shared.

Omega gave the programs away on its website, and the user loaded them from a Windows PC over the
serial cable with the timer on its mains adaptor.[^general][^brochure] TOP-8 was the lane-timing
program, and its article describes a race in full. The other three were
[Standard, Ski and Dual](../../../software/timing/powertime-programs.md). Dual was for courses whose
start and finish were kilometres apart. One timer recorded each end, and the two were connected
afterwards to work out the race times.[^page00]

The general manual gives swimming as an example of a sport timed to 1/100 s with ordinary
rounding.[^general] The timer also offered truncation and the upward rounding used in athletics.[^general] An arming delay
of up to 99 seconds could hold the finish inputs closed after the start. Impulses that arrived while
an input was closed went into a separate memory, from which the operator could recover
them.[^general]

Every impulse was printed as a time of day, followed by the calculated race time.[^general]
Corrected and hand-entered times were marked with an asterisk on the printout.[^general]

## Meet-management software

This section lists the meet programs documented to read the PowerTime.

[Hy-Tek Meet Manager](../../../software/meet-management/hy-tek-meet-manager.md) has read it since
release 1.4Jb.[^rn14] The operator sends each race from the timer's menu, and only finish times are
transferred, not splits. Hy-Tek excludes TOP-8 version 2.0.[^hytek]
[Splash Meet Manager](../../../software/meet-management/splash-meet-manager.md) also lists a
PowerTime, credited to Swiss Timing, without saying which model.[^splashfaq]

## Compared with the PowerTime II

This section sets Omega's documents beside those of the [PowerTime II](powertime-ii.md).

The two timers share the display, keypad layout, printer width, number of stored results and
swimming harness.[^general][^general2] The documents differ on these points:

| Item | PowerTime | PowerTime II |
|---|---|---|
| Part number | `3361.601`[^general] | `3361.900`[^datasheet2] |
| Operating temperature | −20 to +40 °C[^general] | −10 to +50 °C[^datasheet2] |
| Data kept during a cell change by | Lithium cell[^general] | Capacitor (manual)[^general2]; lithium cell (datasheet)[^datasheet2] |
| Small extension box | 1 start, 2 stops[^general] | 1 start, 4 stops[^general2] |
| PC transmit and receive, Sub-D pins | 2 and 3[^general] | 3 and 2[^general2] |

The two manuals give the same number, `3361.610`, for the PC adaptor despite listing its pins in
opposite order.[^general][^general2]

## Care and maintenance

This section gives the handling instructions in the general manual, which sets no service
intervals.

Omega warned against solvents and harsh detergents, and against exposing the timer to rain or water
jets.[^general] Paper was to be pulled through the printer only in the feed direction, and the
printer switched off if no paper was fitted.[^general] All four AA cells were to be changed
together. Owners were not to replace the lithium cell, a job that Omega reserved for its own
service centres.[^general]

## Specifications

This section gives the figures from the 2003 general manual unless another source is cited.

| Item | Value |
|---|---|
| Display | LCD, 4 lines of 16 characters[^general] |
| Keyboard | 10 number keys, 8 function keys[^general] |
| Time base | Temperature-compensated quartz; ±1 ppm at 20 °C; ±10 ppm over −20 to +40 °C[^general] |
| Resolution | 1/1000–1 s, selectable[^general] |
| Memory | Up to 2000 results[^general] |
| Printer | Thermal, 24 characters a line, 1.5 s a line[^general][^brochure] |
| Paper | 58 mm wide, roll under 29 mm in diameter[^general]; 8 m, 2000 lines a roll (brochure)[^brochure]; 30 m (1998 page)[^page98] |
| Inputs | Start and stop, 3.5 mm mono jacks; 10-pole RJ extension socket[^general] |
| Outputs | PC RS-232 and scoreboard RS-485 (RS-422 in the text) on one 6-pole RJ socket[^general] |
| Beeper | About 4 kHz[^general] |
| Power | 4 × 1.5 V AA cells; mains adaptor, 9 V DC, 1.2 A[^general] |
| Battery life | Over 50 h; over 20 h with serial output running; both with 2000 lines printed[^general]; 75 h with printing (1998 page)[^page98] |
| Operating temperature | −20 to +40 °C[^general] |
| Printer temperature | −10 to +40 °C (manual)[^general]; 0 to +40 °C (brochure)[^brochure] |
| Storage temperature | −30 to +60 °C[^brochure] |
| Dimensions | 210 × 95 × 40 mm (manual)[^general]; 235 × 95 × 40 mm (brochure table)[^brochure] |
| Weight | 410 g without batteries[^brochure]; 500 g with[^general] |

The brochure contradicts itself on the length: its table says 235 mm and its dimension drawing
210 mm.[^brochure]

## Part numbers and accessories

This section lists the numbers in Omega's general manual. Cables, adaptors and supplies are
described together on [PowerTime cables and supplies](../accessories/powertime-cables-and-supplies.md).

| Item | Number |
|---|---|
| PowerTime | `3361.601`[^general] |
| Transport bag | `3361.620`[^general] |
| Program diskette (1999); mini CD (2003) | `3361.604`[^general12]; `3361.645`[^general] |
| Mains adaptor, 230 V; 115 V; 230 V Great Britain | `9051.5657`; `9051.5658`; `9051.5659`[^general] |
| Start and stop lead | `3361.605`[^general] |
| Connection cable, RJ 10-pole at both ends | `3361.603`[^general] |
| PC adaptor, Sub-D 9-pole | `3361.610`[^general] |
| Scoreboard adaptor, Sub-D 15-pole | `3361.602`[^general] |
| Adaptor for a scoreboard and a PC together | `3361.616`[^general] |
| Adaptor to link two timers for Dual | `3361.617`[^general] |
| [Extension box](../deck-cabling/powertime-extension-boxes.md), 2 stops; 8 stops | `3361.607`; `3361.609`[^general] |
| [Swimming harness](../deck-cabling/powertime-swimming-harness.md) | `3361.611`[^general] |
| [OIT3 pushbutton](../semi-automatic/pushbutton/swiss-timing.md), 3 m coiled cable | `2872.003`[^general][^top8] |
| [OIT8 pushbutton](../semi-automatic/pushbutton/oit8.md), 5 m cable | `2872.008`[^general][^top8] |
| [TransTime](../../common/accessories/omega-transtime.md) photocell | `3359.900`[^general12] |
| [StartTime](../starter/starttime.md) start system, 230 V | `2850.737`[^general] |
| Thermal paper, 1 roll; 20 rolls | `9051.6042`; `9051.6042PK`[^general] |

## See also

- [PowerTime II](powertime-ii.md): the Swiss Timing successor
- [Power Time III](powertime-iii.md): a later Swiss Timing model
- [TOP-8](../../../software/timing/top-8.md): the lane-timing program for swimming
- [PowerTime swimming harness](../deck-cabling/powertime-swimming-harness.md): the pushbutton harness for eight lanes
- [Timers](index.md): the timing-console overview
- [Omega Electronics](../../../vendors/omega-electronics.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^general]: [Omega Electronics, PowerTime General Operating Manual (3361-501-02, version 1.4)](https://web.archive.org/web/20041127214113/http://www.omega-electronics.ch:80/cstData/owxv3/file/3361.501.02.pdf) (2003, archived).
[^general12]: [Omega Electronics, PowerTime General Operating Manual (3361-501-02, version 1.2)](https://web.archive.org/web/20030613204831/http://www.omega-electronics.ch:80/cstData/owxv3/file/powertime_mangen_e.pdf) (1999, archived).
[^brochure]: [Omega Electronics, PowerTime brochure (3361-500-02C)](https://web.archive.org/web/20030726173409/http://www.omega-electronics.ch:80/cstData/owxv3/file/POWERTIME.pdf) (archived 2003).
[^top8]: [Omega Electronics, User Manual TOP-8 (3361-511-02, version 2.0)](https://web.archive.org/web/20030502121934/http://www.omega-electronics.ch:80/cstData/owxv3/file/3361-511-02%20Top-8%202.0.pdf) (2002, archived).
[^pcout]: [Omega Electronics, PowerTime PC Output (3361-527-02)](https://web.archive.org/web/20041128224224/http://www.omega-electronics.ch:80/cstData/owxv3/file/3361.527.02.pdf) (2002, archived).
[^page98]: [Omega Electronics, PowerTime product page](https://web.archive.org/web/19980211070242/http://www.omega-electronics.ch:80/spprod/powertime/powertime.htm) (archived February 1998).
[^list99]: [Omega Electronics, List of products](https://web.archive.org/web/19991128041147/http://www.omega-electronics.ch:80/ListProducts.htm) (archived November 1999).
[^page00]: [Omega Electronics, PowerTime product page](https://web.archive.org/web/20000605131516/http://www.omega-electronics.ch:80/Powertime.htm) (archived June 2000).
[^dl01]: [Omega Electronics, PowerTime download page](https://web.archive.org/web/20010124015700/http://www.omega-electronics.ch:80/dwnlPowertime.htm) (archived January 2001).
[^dl02]: [Omega Electronics, Sports downloads: Power Time](https://web.archive.org/web/20020511021258/http://www.omega-electronics.ch:80/sports/powertime.shtml) (archived May 2002).
[^disk]: [Omega Electronics, PowerTime program disk (PT170702.zip)](https://web.archive.org/web/20071030080605/http://www.omega-electronics.ch/cstData/owxv3/file/PT170702.zip) (July 2002, archived), file PWTIME.EXE.
[^sw2000]: Daktronics, SW-2000 Series 10" Numeric Digit Display Manual (ED-12156, Rev 14, May 2015), drawing A-118395.
[^as5000]: Daktronics, All Sport 5000 Series Control Console Operation Manual (ED-11976, Rev 32, November 2024), track.
[^fis10]: FIS, Homologated Timing Equipment list (22 October 2010), OME.003.97.
[^fis26]: [FIS, Homologated Timing Equipment](https://www.fis-ski.com/DB/information/homologated-timing-equipment.html?devicecategory=1&devicecompany=0&homologated=1) (June 2026), OME.003T.16 and SWI.088T.23.
[^rn14]: HY-TEK, MEET MANAGER for Windows release notes in the 1.4Jg help file (December 2001), 1.4Jb.
[^hytek]: [HY-TEK, Omega Power Time](https://hytek.active.com/user_guides_html/swmm8/omegapowertime.htm).
[^splashfaq]: [Splash Software, Splash Meet Manager 11 FAQ](https://wiki.swimrankings.net/images/4/45/Meet_Manager_FAQ.pdf) (October 2011).
[^datasheet2]: [Swiss Timing, PowerTime II Timing Device datasheet (3434.525.02 B)](https://www.swisstiming.com/pdfs/DOCM_MS_PowerTimeII_0913_EN.pdf).
[^general2]: [Swiss Timing, PowerTime II General User's Manual (3462.501.02, version 1.0)](https://www.swisstiming.com/pdfs/3462.501.02.pdf).
