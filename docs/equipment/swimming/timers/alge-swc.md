---
title: ALGE SWC controller
description: >-
  The SWC (SWIM Controller) is the ALGE-Timing timing device of the SWIM 2000 swimming system,
  in use by 1999, which kept every time itself and treated the PC as its display and keyboard,
  and which the TM-SWIM replaced.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: SWC
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`SWC`'
  - label: Type
    value: 'Swim timing controller'
  - label: System
    value: '[SWIM 2000](equipment/swimming/timers/alge-swim-2000.md)'
  - label: Resolution
    value: '1/10,000 s'
  - label: Time base
    value: '10.000 MHz TCXO'
  - label: Interfaces
    value: '4 × RS232, 3 × RS485'
  - label: Power
    value: 'Internal 12 V gel cell; 100–240 V AC or 12–18 V DC'
  - label: Introduced
    value: 'By March 1999'
  - label: Succeeded by
    value: '[TM-SWIM](equipment/swimming/timers/alge-tm-swim.md)'
  - label: Status
    value: 'Discontinued; called old by ALGE'
  - label: Manual
    value: 'SWIM2000 Manual, version E-020222 (2002)'
maintenance:
  - task: Send the SWC to ALGE for calibration
    intervals: [three-to-five-yearly]
    cite: [manual]
    note: The German edition of the manual gives every three years
---

<!--
Research notes, ALGE SWC controller.

Surfaced 2026-11-04 while building out alge-tm-swim.md.

The single trace is the firmware entry on the TM-SWIM product page: the TMS firmware is for the
new TimeManager for swimming and must not go on "the old SWC". That shows an SWC exists and that
it is a controller close enough to the TM-SWIM to be confused with it at firmware-update time.
Anything beyond the name is inference.

Unknown: what SWC stands for (swim controller is a guess), dates, whether it is the SWIM 2000
under another name. A search for an SWC manual found nothing. This is the document to ask for.

Sources:
  - ALGE-Timing product page (alge-timing.com/en/product/2000/tm-swim, read 2026-11-04)

Second pass, 2026-11-07 (while adding sources to alge-timer-s4.md):
  - ALGE, SWIM2000 brochure (4 pp., PDF created 6 May 2002) and SWIM2000 Architectural Guidelines
    (Version E-02-01-24, 19 pp.), both hosted by Split Second Timing Pty Ltd (ALGE Australia) and
    filed under sources/vendors/alge-timing/. Read in full. The SWC is the "SWIM CONTROLLER" of the
    SWIM 2000 system: it stores all data in flash, has galvanically isolated interfaces, an audio
    section and synchronous I/O; TCXO 10.000 MHz, +/-2.5 ppm from -25 to 50 C, +/-1 ppm a year,
    adjusted to +/-0.1 ppm at 25 C; range 23:59:59.9999; internal 12 V gel cell (brochure: 4 h
    without the PC), mains 100-240 V or 12-18 V DC; four RS232 ports (PC 9600, display board 2400,
    protocol printer 2400, video 9600) and three RS485 (start-side and turn-side timing buses,
    display board); sockets for two printers, TV-online, the SU start unit, two active speakers,
    headset, audio in and out. SWT terminals chain on one cable to an SWT-END; each takes a
    touchpad, up to three 023-02 push buttons and an SO 2 block or SWR 2 relay pad, so 5 channels
    per lane per side; up to 12 lanes. PC software for Windows 95 to XP, with ALGE's own meet
    manager and LENEX transfer. ALGE calls it its first timing system that works over a network
    with meet-management software (vendor claim). No mention of the Timer S4.
  - Split Second Timing Australia swimming page (splitsecond.com.au/swimming.htm, undated, Windows
    95/98/NT4 era): SWIM 2000 = SWC + SWT + SO2 + touchpads + SAT hand switches + P5 printer + SPA +
    SU + Q34 headset + GAZ4 or LED boards + SWIMSOFT; connects to Hy-Tek Meet Manager; first
    Australian installations at Warringah Aquatic Centre, Dubbo RSL Club and Belconnen.
  So the SWC and the SWIM 2000 are not two names for one device: the SWC is the controller at the
  heart of the SWIM 2000 system. That the TM-SWIM succeeded the SWC follows from the TM-SWIM page's
  "old SWC" warning and the shared SWT bus design; inferred.
  (Stubs for SO 2, SWR 2, GAZ4, the SWT, the P5, SWIM-Manager and Split Second Timing were created
  on 2026-11-11; SU already had a page.)
  Sources:
    - ALGE, SWIM2000 (https://www.splitsecond.com.au/brochures/swim2000-pe.pdf)
    - ALGE, SWIM2000 Architectural Guidelines, Version E-02-01-24 (https://www.splitsecond.com.au/manuals/swim2000-be-architectural.pdf)
    - Split Second Timing Australia, Swimming (https://www.splitsecond.com.au/swimming.htm)

Third pass, 2026-11-11 (while building out alge-swim-2000.md, which now holds the system-level
detail): ALGE's SWIM2000 manual, version E-020222, and its German edition were recovered from
Wayback captures of alge-timing.com and filed under sources/vendors/alge-timing/timers-consoles/.
SWC-specific findings:
  - The architectural guideline's page 5 is a Neuchatel observatory certificate for SWC serial
    9913001, dated 16 March 1999; at the 20-hour mark it read 19:59:59.9958. The serial and date
    put the controller in existence by early 1999.
  - The manual calls the PC software only the display and keyboard of the SWC and recommends
    recalibration every 3-5 years. In an emergency mode the SWC runs without the PC: hold the
    internal start button about 5 s to reprint, longer (double beep) to arm the next heat.
  - PC link: 9600 baud (brochure, German manual, 2001 page) against 38400 (English manual).
  - Front panel (German manual and 2001 page): talk, line test and manual start buttons; error,
    external-supply and charge lamps.
  - ALGE's FAQ, January 2003: speaker feedback after the start is fixed by SWC firmware update.
  - Flash update from the timing software loses the current heat's times (manual warning).
  Sources:
    - ALGE-Timing, SWIM2000 Manual, Version E-020222 (https://web.archive.org/web/20030323112316/http://alge-timing.com/alge/download/manual/swim2000/swim2000-be.pdf)
    - ALGE-Timing, SWIM2000 Bedienungsanleitung, Version D-020222 (https://web.archive.org/web/20041014223020/http://www.alge-timing.com/alge/download/manual/swim2000/swim2000-bd.pdf)
    - ALGE-Timing, FAQ for SWIM 2000 (https://web.archive.org/web/20030106180123/http://www.alge-timing.com/alge/faq/faqswim2000.html)

Built out 2026-12-08. Re-read in full: SWIM2000 manual E-020222 and German D-020222, the 2002
brochure and the architectural guideline (all held). Fetched again from the Wayback Machine and
read: the January 2001 technical-data and component pages and the January 2003 FAQ; the December
2007 TM-SWIM page (SWIM-TM-SWIM-E.html).
New findings:
  - The 2007 TM-SWIM page gives the wish for a built-in USB interface as the main reason ALGE moved
    from the SWC to the TM-SWIM. This is ALGE stating the succession, which the SWIM 2000 page had
    recorded as an inference; that page was corrected in the same pass.
  - 2001 component page: the SWC links PC (RS232) and terminals (RS485), drives the display board,
    stores a whole race, contains the speaker amplifier, and has a rechargeable lead battery with a
    built-in mains charger; protocol printer named as a P4. Up to 10 SWT per bus.
  - Pilot lamps: four on the 2001 technical page (general error, external supply, power, charge),
    three in the German manual (error, external supply, device supply). Flagged.
  - Calibration: English manual every 3 to 5 years; German manual every 3 years. Flagged; the
    maintenance task uses the English figure with a note.
  - Emergency mode: English says hold the internal start button to a single beep (about 5 s) to
    reprint, to a double beep to arm the next heat; German gives about 10 s for the double beep and
    adds that the final times must then be worked out from touch counts and backup times.
  - Sync: the PC sends the time of day at initialization; several ALGE devices can be started
    together by wiring their start inputs and pressing the SWC's internal start button.
  - Flash update from the software wipes the current heat (warning not to use during a meet).
  - SwimTime help v2.5.4.1 (held, software/): a deprecated direct serial link from Splash to the
    printer port uses 068-02 for the old SWC (067-02 or 904-02 for the TM-SWIM). The 2002 manual's
    schematic shows 067-02 between SWC and timing PC. Stub created for 068-02.
  - P5 manual E181221: the P5-5 version is the one for the SWC.
Stubs created in this pass: deck-cabling/alge-swt-end.md, common/accessories/alge-cable-068.md.
Maintenance checklist (8 December 2026): manual E-020222 (both languages) read; its maintenance
chapter is marked in progress; the only interval stated is the calibration.
-->

The SWC, which ALGE calls the SWIM Controller, is the timing device at the centre of the
[ALGE-Timing](../../../vendors/alge-timing.md) [SWIM 2000](alge-swim-2000.md) swimming
system.[^brochure] It keeps the time, collects every impulse from the lane terminals on deck,
stores the results of a whole race and drives the display board. The Windows software on the
timing PC only shows and controls what the controller holds; ALGE's manual calls it the
controller's display and keyboard.[^webcomp][^manual] ALGE had an SWC tested for accuracy by
March 1999, and by 2007 had replaced it with the [TM-SWIM](alge-tm-swim.md).[^arch][^tm2007]

## Role in the SWIM 2000 system

The SWC sits at the timing desk. It talks to the timing PC over RS232 and to the
[SWT](../deck-cabling/alge-swt.md) lane terminals over two RS485 buses, one along the start end
and one along the turn end, with up to ten terminals on each.[^webcomp] The terminals draw their
power and their clock from it.[^webcomp][^webtech] It also contains the amplifier for the deck
speakers, through which the starter talks from the [SU start unit](../starter/alge-su.md), and it
feeds a protocol printer.[^webcomp] The [SWIM 2000](alge-swim-2000.md) article covers the rest of
the system, its software and its installation.

## History

The earliest dated trace of the SWC is an accuracy test. The Neuchâtel observatory checked SWC
serial number 9913001 for ALGE on 16 March 1999, and at the 20-hour mark the controller read
19 h 59 min 59.9958 s. ALGE later printed the certificate in its architectural guideline.[^arch]
ALGE's web pages described the controller in January 2001, and its manual, brochure and guideline
followed in 2002.[^webcomp][^manual][^brochure] In January 2003 ALGE's FAQ for the system named one
known fault, feedback on the speakers after the start, and gave an SWC firmware update as the
fix.[^faqfw]

ALGE's page for the TM-SWIM, captured in December 2007, says the main reason for moving from the
SWC to the newer device was the demand for a built-in USB interface.[^tm2007] The TM-SWIM firmware
download warns that it must not be loaded onto "the old SWC".[^tmswim] ALGE's SwimTime timing
software still supports both controllers.[^help]

## Design and hardware

The SWC takes its time base from a temperature-compensated crystal oscillator at 10.000 MHz. It
counts to 1/10,000 s and runs up to 23 h 59 min 59.9999 s.[^brochure] It keeps its data in flash
memory.[^brochure] Inside is a 12 V rechargeable lead battery, a gel cell, with its own mains
charger, so the controller carries on through a power cut; the brochure gives four hours of running
without the PC.[^webcomp][^brochure]

The front panel has volume controls for the starter's microphone, the headset, the audio input and
the overall level.[^brochure] Three buttons let the operator talk over the speakers, test the start
line and give a start by hand.[^webtech][^manualde] Pilot lamps report an error, external power and
the state of the supply; the PC software gives the details of an error.[^webtech][^manualde]

## Connectivity

The controller has four RS232 ports, all set to 8 data bits, 1 stop bit and no parity, and three
RS485 ports.[^brochure][^manual]

| Port | Type | Use |
|---|---|---|
| PC | RS232 | Timing PC: 9600 baud (brochure, German manual), 38400 baud (English manual) |
| Display board | RS232, galvanically isolated | 2400 baud |
| Printer | RS232 | Protocol printer or another maker's results software, 2400 baud |
| Video | RS232, galvanically isolated | 9600 baud |
| SWT line start | RS485 | Lane terminals at the start end |
| SWT line turn | RS485 | Lane terminals at the turn end |
| Display board | RS485 | Display board |

Besides these, the rear panel has sockets for two printers, TV output, the display board on banana
plugs, the start unit, a start input on banana plugs, two active speakers, a headset, and audio line
in and out.[^brochure][^manualde] The `P5-5` version of the [Printer P5](../accessories/alge-p5.md)
is the one ALGE lists for the SWC.[^p5] ALGE's diagrams show a
[`067-02`](../../common/accessories/alge-cable-067.md) cable to the timing PC.[^manual] A
[`068-02`](../../common/accessories/alge-cable-068.md) cable joins the printer port of what ALGE
calls the old SWC directly to Splash Meet Manager, a link the SwimTime help describes as
deprecated.[^help] The last lane terminal on each bus is closed with an
[`SWT-END`](../deck-cabling/alge-swt-end.md) plug.[^webcomp][^brochure]

## Operation

When the timing software starts, the SWC runs a self-test and takes the time of day from the PC.
Several ALGE timing devices can be kept on the same time of day by wiring their start inputs
together and starting them all from the SWC's internal start button.[^manual] Because the times
are held in the controller, changing the start time in the software makes the SWC recalculate every
time in the heat.[^manual]

The SWC can also time without the PC. In this emergency mode it falls back to ALGE's default
settings, and the lane order depends on how the bus was wired: if the chain starts at the last lane,
the numbers come out reversed, with lane 1 read as lane 8.[^manual] Holding the internal start button until a single
beep, after about five seconds, reprints every time since the last valid start. Holding it until a
double beep readies the controller for the next heat. The German manual adds that in this mode the
operator has to work out the final times from the touch count and the backup times.[^manual][^manualde]

The controller's firmware can be updated from the timing software. The manual warns against doing
this during a meet, because the update wipes the times of the current heat.[^manual]

## Documentation discrepancies

The documents disagree on these points:

- PC link speed: 9600 baud in the brochure, the 2001 web page and the German manual, and 38400 baud
  in the English manual.[^brochure][^webtech][^manualde][^manual]
- Calibration: every three to five years in the English manual, and every three years in the German
  one.[^manual][^manualde]
- Pilot lamps: four on the 2001 web page (general error, external supply, power and charge), and
  three in the German manual (error, external supply and device supply).[^webtech][^manualde]
- Emergency reset: the English manual gives no time for the double beep, and the German one gives
  about ten seconds.[^manual][^manualde]
- Protocol printer: a P4 on the 2001 component page, and a P5 in the 2002 manual's
  diagram.[^webcomp][^manual]
- Start unit name: SWSU on the 2001 page and in the German manual, and SU in the
  brochure.[^webtech][^manualde][^brochure]

## Care and maintenance

ALGE asks for the SWC to be sent back for calibration every three to five years, to keep its
oscillator within specification; the German edition says every three years.[^manual][^manualde]
The maintenance chapter of the 2002 manual was never written.[^manual]

## Specifications

Figures are from the brochure unless noted.[^brochure]

| Specification | Value |
|---|---|
| Measuring range | 23 h 59 min 59.9999 s |
| Resolution | 1/10,000 s |
| Time reference | 10.000 MHz TCXO |
| Accuracy | ±2.5 ppm from −25 to 50 °C; ±1 ppm a year ageing; adjusted to ±0.1 ppm at 25 °C |
| Lane terminals | Two buses, up to 10 each (2001 web page)[^webcomp] |
| Interfaces | 4 × RS232; 3 × RS485 |
| Power | Internal 12 V gel cell; 100–240 V, 50/60 Hz, or 12–18 V DC |
| Battery running time | 4 h without the PC |
| Calibration | Every 3–5 years (English manual); every 3 years (German manual)[^manual][^manualde] |

## Part numbers and accessories

This section lists the parts the SWC documents name.

| Part | Description |
|---|---|
| `SWC` | The controller[^brochure] |
| [`SWT`](../deck-cabling/alge-swt.md), [`SWT-END`](../deck-cabling/alge-swt-end.md) | Lane terminal and the plug that closes each bus[^brochure] |
| [`SU`](../starter/alge-su.md) | Start unit (`SWSU` on the 2001 page)[^webtech] |
| [`P5-5`](../accessories/alge-p5.md) | Protocol printer[^p5] |
| [`067-02`](../../common/accessories/alge-cable-067.md) | RS232 cable to the timing PC[^manual] |
| [`068-02`](../../common/accessories/alge-cable-068.md) | Serial cable from the printer port to Splash Meet Manager[^help] |
| [`200-xx`, `201-xx`, `202-xx`](../deck-cabling/alge-swim-cable-sets.md) | Terminal, speaker and start-unit cables[^manual] |

## See also

- [SWIM 2000](alge-swim-2000.md): the system the SWC runs
- [TM-SWIM](alge-tm-swim.md): the controller that replaced it
- [SwimTime](../../../software/meet-management/swimtime.md): ALGE's later timing software, which supports it
- [Timers](index.md): the timing-console overview

## References

[^manual]: [ALGE-Timing, SWIM2000 Manual](https://web.archive.org/web/20030323112316/http://alge-timing.com/alge/download/manual/swim2000/swim2000-be.pdf) (Version E-020222, 2002; archived).
[^manualde]: [ALGE-Timing, SWIM2000 Bedienungsanleitung](https://web.archive.org/web/20041014223020/http://www.alge-timing.com/alge/download/manual/swim2000/swim2000-bd.pdf) (Version D-020222; in German; archived).
[^brochure]: [ALGE, SWIM2000](https://www.splitsecond.com.au/brochures/swim2000-pe.pdf) (brochure, 2002; Split Second Timing copy).
[^arch]: [ALGE, SWIM2000 Architectural Guidelines](https://www.splitsecond.com.au/manuals/swim2000-be-architectural.pdf) (Version E-02-01-24), p. 5.
[^webcomp]: [ALGE-Timing, Components of the SWIM 2000 System](https://web.archive.org/web/20010126234700/http://www.alge-timing.com/alge/swim2000-03-e.htm) (archived January 2001).
[^webtech]: [ALGE-Timing, SWIM 2000 technical data](https://web.archive.org/web/20010127003600/http://www.alge-timing.com/alge/swim2000-05-e.htm) (archived January 2001).
[^faqfw]: [ALGE-Timing, FAQ for SWIM 2000](https://web.archive.org/web/20030106180123/http://www.alge-timing.com/alge/faq/faqswim2000.html) (archived January 2003).
[^tm2007]: [ALGE-Timing, TimeManager TM-SWIM](https://web.archive.org/web/20071219154804/http://www.alge-timing.com:80/alge/SWIM-TM-SWIM-E.html) (archived December 2007).
[^tmswim]: [ALGE-Timing, TM-SWIM TimeManager](https://alge-timing.com/en/product/2000/tm-swim) (product page, as of November 2026).
[^help]: ALGE-Timing, SwimTime help (English help file installed with version 2.5.4.1, April 2025).
[^p5]: [ALGE-Timing, Printer P5 manual](https://web.archive.org/web/20260124151727/https://alge-timing.com/downloads/userGuides/P5-BE.pdf) (Version E181221; archived January 2026).
