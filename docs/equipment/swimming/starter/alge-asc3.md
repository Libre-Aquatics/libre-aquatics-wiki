---
title: ALGE ASC3 start clock
description: >-
  The ASC3 is a battery-powered LED start clock that ALGE-Timing lists for interval starts in
  open water swimming. It has an adjustable countdown.
updated: 2026-12-19
tags:
  - Equipment
  - Timing
  - Swimming
  - Open water
infoboxTitle: ASC3 start clock
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`ASC3`'
  - label: Type
    value: LED start clock
  - label: Connection
    value: 25-pin multiport and banana sockets
  - label: Dimensions
    value: 445 × 280 × 115 mm without handle
  - label: Weight
    value: 8.4 kg
  - label: Power
    value: Internal 12 V, 12 Ah battery or external AC or DC
  - label: Manual
    value: ASC3 manual (E26-12-09)
    href: https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf
  - label: Status
    value: Current
maintenance:
  - task: Look over every connection and plug, and have an authorised electrician replace any damaged lead
    intervals: [before-use]
    cite: [care]
---

<!--
Research notes, ALGE ASC3. Surfaced 2026-12-08 during work on USB-WTN and had already been
named on the MC9, STB1, WTN and TM-SWIM pages. Earlier notes were updated against the held
manual and leaflet in full and pp. 16 and 23 of the held aquatic catalogue.

  - ALGE-Timing, Aquatic Sports, June 2026, https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf.
    Page 23 is the source for the open water application and three readouts. On p. 16 the
    system drawing includes the ASC3, Timy3 WP, MC9, E-START, SU3, BANG2, 023-02, six CM30/100
    touchpads, an OPTIc3 or IDCam arrangement with a PC, and a generic PoE switch. The catalogue
    gives no ASC3 program number for the configuration. The cover file identifies the 2026
    edition and the PDF metadata gives 15 June 2026. Verified.
  - ALGE-Timing, Manual Startclock ASC3, E26-12-09,
    https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf. The declaration on p. 3 is dated
    30 April 2014. Pages 6–8 identify the controls, sockets, status LEDs, display colours,
    sound and mounting. Pages 9–17 cover power-up, GPS scan, local time setting, bib list
    import and brightness. Pages 18–34 cover ski and motor racing programs, general-purpose
    starts and a horn-only mode. P52 is for freestyle aerials and P09 accepts a scheduled
    time per bib for uses such as Nordic pursuit. Page 33 names USB-RS232 as a serial
    adapter option for the ASC3-RC setup. The overview on p. 18 assigns P61 twice.
    The individual program descriptions use P61 for pausing the countdown. Pages 35–41
    describe the parameter menu, including light and sound cues and start-output timing.
    Pages 42–45 cover the multiport, remotes and GPS. GPS-TY is named on p. 39, which says at
    least three satellites. Page 44 calls for four. Pages 40, 42 and 45 identify 2400 baud
    as the normal serial setting. The alternative for setting 1 is 1200 baud on p. 40 and
    19200 baud in the command reference on p. 48. Pages 46–50 document serial commands.
    Pages 51–55 cover firmware updates and name Install Manager, ALGE-STICK, cable 205-02,
    Java and Atmel FLIP. Page 45 also gives a TCXO frequency of 32.754 kHz and a range ending
    at 23:59:59.999. The stated hourly drift is ±0.0002 s at 20 °C, rising to a stated limit
    of ±0.009 s across the −15–50 °C test range.
    Its 17.6 lb figure is inconsistent with 8.4 kg. The metric figure agrees with the other
    sources and is used in the article. Verified as printed.
  - ALGE-Timing, Startclock ASC3, undated leaflet, p. 1,
    https://alge-timing.com/downloads/leaflets/ASC3_PE.pdf. Gives 55 mm time-of-day digits,
    35 mm light clusters, an anodized aluminium case and a 10 m lead for the ASC3-RC. It
    prints a timing endpoint of 23:59:59.9999 and gives ±0.3 ppm (also given as ±0.001 s/h).
    The figures for the display, power, temperature, speaker load and run time differ in
    the ways recorded in the article. Verified.
  - ALGE-Timing, ASC3, https://alge-timing.com/en/product/2314/asc3. Confirms the 70 mm bib
    and countdown digits and upper limit of +65 °C from the leaflet. Lists 20 h without
    test conditions, a single timing channel, and the RCU, KL-ASC3, ALGE-STICK and K-NETZ 4
    in the package. Lists 023-02, GPS-A and tripods under accessories. Its sports categories
    cover skiing, cycling and motor sport. Verified.
  - ALGE-Timing, ASC3-RCU, https://alge-timing.com/en/product/2315/asc3-rcu. Confirms the
    10 m lead, D-sub plug and USB connection. ALGE-Timing, GPS-A,
    https://alge-timing.com/en/product/2318/gps-a, lists the ASC3 and identifies the GPS-A
    as the replacement for GPS-TY. Verified.
  - ALGE-Timing, USB-WTN, E200228, p. 6 §5.5,
    https://alge-timing.com/downloads/userGuides/USB-WTN-BE.pdf, and the USB-WTN product
    listing at https://alge-timing.com/en/product/2233/usb-wtn. The manual drawing labels
    two 280-XX links, one from the clock to its WTN and one from the PC-side WTN to USB-WTN.
    It labels the final PC cable USB-mini. Verified in the diagram.
  - ALGE-Timing, The Sports Timing Experts, 2017 general catalogue (held),
    https://www.alge-timing.fi/images/ALGE-yleisesite_eng.compressed.pdf. Page 14 repeats the
    display and power figures used in the stand-alone leaflet. Page 30 lists GPS-A for the
    ASC3. Page 32 groups ASC2 and ASC3 as devices usable at either end of a TED link.
    The catalogue also illustrates ASC3 in land-sport timing setups. Verified in the held
    copy. The model numbering and grouping suggest lineage. A direct replacement date
    and the ASC3 introduction date remain unverified.
  - Mammoth Timers' Guide, Alge ASC3 Start Clock,
    https://mammoth-timers-guide.readthedocs.io/en/latest/equipment/in-depth/alge-asc3.html.
    Independently describes the ASC3's light and sound cues for interval starts in alpine
    skiing, as well as a wired start gate and the use of program P01.

Maintenance: Checked the ASC3 manual throughout, particularly the general safety and cleaning
text on p. 2 and the battery guidance on pp. 7–8, plus leaflet p. 1 and aquatic catalogue
pp. 16 and 23. Page 2 calls for a pre-use electrical connection check and dry cloth cleaning
without detergent or spray. Page 8 gives a condition for battery replacement if the charge
indicator remains lit beyond 12 h after charging an empty battery. The connection check is
the one task. The cleaning advice has no schedule, and the battery advice is for a fault.

Unresolved: The documents give no swimming-specific program or procedure. The WTN diagram
establishes the external radio arrangement. Onboard WTN, the reason for the conflicting figures
and whether the differences correspond to hardware revisions remain unverified.
-->

The ASC3 is a battery-powered LED start clock made by
[ALGE-Timing](../../../vendors/alge-timing.md), which lists it for interval starts in open water
swimming. Its display combines an adjustable countdown, the entrant's number and a time-of-day
clock.[^aquatics][^spec] ALGE's June 2026 Aquatic Sports catalogue includes it in an open water setup with a [Timy3 WP](../timers/alge-timy.md) timer, an
[E-START](alge-e-start.md) electronic start gun and an [SU3 Start Unit](alge-su3.md), along with six
[CM30/100 touchpads](../touchpad/alge-cm30-100.md) at the finish.[^setup]

## Design and hardware

The front panel has separate LED fields for the clock time in green, the bib number in
yellow and the countdown in red. The start light uses three clusters, one for each of
red, yellow and green. The aluminium housing has two wall hangers and a 3/8-inch tripod
thread underneath. The built-in 12 V, 12 Ah battery charges when the clock is connected
to mains power.[^hardware][^spec]

The manual gives the bib and countdown fields three 80 mm digits each. The leaflet and
product page give 70 mm for both fields. The manual counts six digits for the time of
day, and the leaflet calls it an eight-digit display. Both give a height of 55 mm for
those digits.[^spec][^leaflet][^product]

## Operation

The manual documents automatic countdowns for alpine and cross-country skiing, car racing
and rally. Several manually triggered programs are described as mass starts for any sport, and
Program P05 is a simple repeating countdown for individual starts at short intervals. No program is
named for swimming, and the Aquatic Sports catalogue does not say which one suits open water.[^programs][^aquatics]

In a repeating countdown, the clock can advance the displayed bib automatically. It
starts at 1 when no list is loaded. The free
[ALGE-Timing Start Clock](../../../software/timing/alge-start-clock.md) PC software can load a
bib order from an Excel file. Program P09 also accepts a scheduled start time for each
bib, as used in pursuit skiing. The clock can store the actual time of an incoming
start pulse and its difference from the scheduled start.[^operation][^programs][^hardware]

## Audio

The clock uses sound and light to signal the start.[^hardware][^mammoth] Its internal
speaker has a volume control. The manual describes a low warning tone and a higher
start tone. The speaker usually sounds during the final five seconds of the countdown.
A separate socket accepts an external speaker. The manual
specifies 4 Ω for that output and the leaflet lists 4–8 Ω.[^hardware][^spec][^leaflet]

## Connections

The start input takes an external timing pulse through a pair of banana sockets. A
separate pair accepts a push button to change the interval or trigger a manual countdown.
The voltage-free start output normally pulses at countdown zero. The multiport carries
the remote-control and GPS connections and RS232 for a PC or a [P5 printer](../accessories/alge-p5.md).[^hardware][^relay][^ports]

Both wired remotes step through bib numbers and adjust the countdown interval and LED
brightness. ALGE lists a 10 m lead for both the ASC3-RC and
[ASC3-RCU remote control](../accessories/alge-asc3-rcu.md). The RCU adds a micro-USB
connection for a PC. With the RC, the manual shows a separate serial connection using
[cable 205-02](../../common/accessories/alge-cable-205.md) and a USB-to-RS232 adapter.[^ports][^leaflet][^remote][^programs]

The optional [GPS-A receiver](../accessories/alge-gps-a.md) sets the clock's time
through the multiport. The ASC3 looks for a GPS receiver at startup and can apply a
local offset to UTC. The receiver has to be unplugged once the time is set. The manual's GPS settings still name the earlier GPS-TY, and ALGE's
receiver listing identifies the GPS-A as its replacement for the ASC3.[^gps][^gpsproduct]

For a radio link to a PC, ALGE shows a separate [WTN radio](../accessories/alge-wtn.md)
cabled to the ASC3. A second WTN connects to the
[USB-WTN adapter](../../common/accessories/alge-usb-wtn.md) at the PC. The drawing
specifies a [280-series cable](../../common/accessories/alge-cable-280.md) at each radio
and a [USB-MINI cable](../../common/accessories/alge-usb-mini.md) from the adapter to the PC.[^wtn]

## Care and maintenance

ALGE asks for the connections and plugs to be looked over before use, and for an authorised
electrician to replace any damaged lead at once.[^care]

ALGE asks for the outside to be cleaned with a dry cloth only, with no detergent and no hose or
pressure washer.[^care] A full charge takes about 12 hours. If the charging light is still on well
after that, the manual advises replacing the internal battery. It sets no routine service
interval.[^hardware]

## Specifications

Where the manual disagrees with ALGE's other documents, the table gives the manual's figure and the
text below it gives the others.

| Property | Value |
| --- | --- |
| Time-of-day display | Six green digits, 55 mm[^spec] |
| Bib and countdown displays | Three digits each, 80 mm[^spec] |
| Dimensions | 445 × 280 × 115 mm without handle; 445 × 316 × 115 mm with handle[^spec] |
| Weight | 8.4 kg[^spec][^product] |
| Timing resolution | 0.001 s[^spec][^leaflet] |
| Start memory | About 2,000 start times[^spec] |
| Serial connection | 25-pin multiport with RS232 at 2400 baud by default[^ports][^spec] |
| Battery | 12 V, 12 Ah; about 18 h at 20 °C[^spec][^hardware] |
| Charging time | About 12 h from empty[^hardware] |
| External power | 85–264 V AC or 12–16 V DC[^spec] |
| Operating temperature | −25 to 60 °C[^spec] |

The manual specifies an operating range of −25 to 60 °C. The leaflet and product page
extend the upper limit to +65 °C. On battery power, the manual gives about 18 hours at
20 °C and 5 hours at −20 °C. The leaflet gives about 20 hours at 20 °C with a
30-second interval. The manual gives no interval for its run-time figures.[^spec][^hardware][^leaflet][^product]

The power-supply section of the manual lists 12–15 VDC and 100–240 VAC. Its technical
data and the leaflet list 12–16 VDC and 85–264 VAC.[^hardware][^spec][^leaflet]

## Part numbers and accessories

ALGE's product page lists the `ASC3` with a
[KL-ASC3 case](../../common/accessories/alge-kl-asc3.md), the ASC3-RCU remote,
an `ALGE-STICK` flash drive and a `K-NETZ 4` mains lead. The manual names the ASC3-RC as the
supplied remote. The product page also lists the optional
[023-02 push button](../semi-automatic/pushbutton/alge-023-02.md) and GPS-A receiver.[^product][^ports]

## See also

- [ALGE ASC2 start clock](alge-asc2.md)
- [Start systems](index.md)
- [ALGE-Timing](../../../vendors/alge-timing.md)

## References

[^aquatics]: [ALGE-Timing, Aquatic Sports](https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf#page=23) (June 2026), p. 23.
[^setup]: [ALGE-Timing, Aquatic Sports](https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf#page=16) (June 2026), p. 16.
[^care]: [ALGE-Timing, ASC3 manual](https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf#page=2) (E26-12-09), p. 2.
[^hardware]: [ALGE-Timing, ASC3 manual](https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf#page=6) (E26-12-09), pp. 6–8.
[^operation]: [ALGE-Timing, ASC3 manual](https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf#page=12) (E26-12-09), pp. 12–17.
[^programs]: [ALGE-Timing, ASC3 manual](https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf#page=18) (E26-12-09), pp. 18–34.
[^relay]: [ALGE-Timing, ASC3 manual](https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf#page=41) (E26-12-09), p. 41.
[^ports]: [ALGE-Timing, ASC3 manual](https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf#page=42) (E26-12-09), p. 42.
[^gps]: [ALGE-Timing, ASC3 manual](https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf#page=44) (E26-12-09), pp. 9, 39 and 44.
[^spec]: [ALGE-Timing, ASC3 manual](https://alge-timing.com/downloads/userGuides/ASC3-BE.pdf#page=45) (E26-12-09), p. 45.
[^leaflet]: [ALGE-Timing, Startclock ASC3 leaflet](https://alge-timing.com/downloads/leaflets/ASC3_PE.pdf), p. 1.
[^product]: [ALGE-Timing, ASC3 Start Clock](https://alge-timing.com/en/product/2314/asc3).
[^remote]: [ALGE-Timing, ASC3-RCU Remote Control](https://alge-timing.com/en/product/2315/asc3-rcu).
[^gpsproduct]: [ALGE-Timing, GPS-A GPS Receiver](https://alge-timing.com/en/product/2318/gps-a).
[^wtn]: [ALGE-Timing, USB-WTN manual](https://alge-timing.com/downloads/userGuides/USB-WTN-BE.pdf#page=6) (E200228), p. 6.
[^mammoth]: [Mammoth Timers' Guide, Alge ASC3 Start Clock](https://mammoth-timers-guide.readthedocs.io/en/latest/equipment/in-depth/alge-asc3.html).
