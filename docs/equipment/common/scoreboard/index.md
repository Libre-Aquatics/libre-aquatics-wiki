---
title: Scoreboards
seoTitle: Aquatics scoreboards
description: >-
  How aquatic scoreboards work, from numeric digit modules to matrix and LED video
  boards, and what the rules require of a results display.
tags:
  - Equipment
  - Scoring
  - Timing
---

<!-- Research notes (do not publish):
  Held sources used: the LED and Light Reflective Scoreboards datasheet (Rev. 08/12),
  F218 (display module installation, Rev. 201705), F853 (Myriad/Mercury16), F1062 and the
  CTS live-streaming blog post, the 2015 catalogue, the Sky-Fi WA-1 instructions and the
  WA-3 datasheet and F1045, all under sources/vendors/colorado-time-systems/, plus World
  Aquatics Facilities Rules 2021-2025.

  Named in held sources and not covered anywhere on this wiki, each a candidate page:
  - LED-REX, a retrofit converting a light-reflective board to LED (2011 catalogue,
    line 665).
  - The 6-digit scoreboards, which share LED-R module dimensions (2011 catalogue, 671).
  - Multisport scoreboards, models CM-1400, CM-1401, CM-1406, BB-1101 and BK-1300 among
    others, all pointing at one guide, F984 (CTS manuals index).
  - The WA-2 adapter, attested in the DL+ help and elsewhere with no document held.
  - WTTC-1 and WHC-1 wireless controllers, the UPC-C pace clock controller, and SynchroMM.
  - Colorado Display Systems, the CTS display division that publishes the general
    scoreboard catalogue (catalogs-brochures/cts-scoreboard-catalog-colorado-display-systems).
  - The CVC, CDC and VPU video processors named in the DL+ help for older installations.

  Not yet read end to end: F290 (scoreboard installation and service, 70 KB of
  extraction), the mini scoreboard guide F927, and the WA-3 guide F1045. F1078 and F1079,
  the current LED-R guides, are not held at all and are the obvious next request.

  Out of scope here: pace clocks, which now have their own section at
  equipment/common/pace-clock/, founded in September 2026; shot clocks, which belong with
  water polo; and the deck clock (F985), which is still uncovered.
-->
A scoreboard, or display board, is the board that shows a competition's times, places,
scores and event information to the athletes and the spectators. It displays what another
device has already measured: a [timing console](../../swimming/timers/index.md) runs the
race and sends the result to the board, and on a matrix or video board a computer running
display software decides where each value appears. Colorado Time Systems, whose boards this
section covers so far, has built three kinds: numeric boards of fixed seven-segment digits,
matrix boards of addressable pixels, and LED video displays driven as a video
output.[^ledsheet][^f853][^f1062]

## Numeric boards

A numeric board is built from display modules, each one line of eight seven-segment digits
carrying seven decimal points and a colon, behind a weathershield with a non-glare face.
Modules combine: they stack vertically up to thirteen units, mount flat or in a corner, and can sit
side by side, so a board's line count is an ordering decision rather than a fixed
product.[^ledsheet][^f218] CTS offers the digits in two forms. LED digits, the [LED-R](led-r.md) line, are
10.1 inches (25.7 cm) high in red, green, amber or blue, and are the current product; that
article carries the line configurations, module codes and mounting detail. Light-reflective digits are 9 inches (22.9 cm)
high and fluorescent yellow, and emit nothing: each segment is a mechanical part that turns
to show its face or its edge, which is why the service instructions cover replacing segment
base clips and bearings rather than lamps.[^ledsheet][^f218]

The modules are specified for the pool environment, rated 0–50 °C at up to 90% relative
humidity (non-condensing) and up to 3000 m altitude. A line draws under 1 A and runs on
115 VAC ±10% at 50–60 Hz in the United States or 230 VAC ±10% elsewhere; CTS requires the
circuit not be shared with other equipment, because the board is sensitive to electrical
noise on the supply. Data reaches the board over an RS-232 scoreboard port, and the
permanent data cable is ordered by length, in 100, 150 or 200 foot runs.[^ledsheet][^f218]
A numeric board is not limited to one sport: the same modules show swimming, diving, water
polo, artistic swimming and track information, and with the pace clock program on a CTS
console the board becomes a pace clock or a time-of-day clock.[^ledsheet][^f218]

The cable can be replaced by a radio link, through a wireless adapter at each end or, on a
board with its own receiver, by one adapter at the console. The adapters and the other
hardware that feeds a board are covered on the
[scoreboard control overview](../scoreboard-control/index.md).[^wa1][^wa3][^f1045]

Later numeric boards take their data by radio rather than over a cable. CTS launched the
[Otter](otter.md) line around 2015 in swimming, diving and water polo versions, with 2.4 GHz
reception, antennas inside the case, 5 inch digits, a coating on the digits and circuit
boards to resist corrosion, and brightness that follows the light in the room. A swimming
board pairs with a System 6 wireless adapter or a
[Dolphin](../../swimming/semi-automatic/dolphin.md); a water polo board can also be run on a
cable from a System 6.[^cat2015] Smaller installations use the compact
[mini LED scoreboard](mini-scoreboard.md), a two-line board sold in portable and fixed
forms.[^mini]

Before electronic boards were common, lane times were also shown by hand. In 1961 Swimming World offered free plans for a
stand that carried the time on number cards.[^treadway61] The [Dutch Made lane time board](dutch-made-lane-time-board.md),
advertised from 1962 to 1968, used four dials in place of cards.[^dutch62][^dutch68]

<div class="wiki-figure-row">
<figure class="wiki-figure">
  <a href="/assets/digital-timer-scoreboard-1962.webp">
    <img src="/assets/digital-timer-scoreboard-1962.webp" fetchpriority="high" width="687" height="413" alt="A scoreboard with lit digits for the running time, event and heat, and a place and time for each of six lanes." />
  </a>
  <figcaption>A scoreboard with lit digits. The same readings appear on the Michigan timer sign pictured in January 1962. Swimming World, November 1962, p. 5.</figcaption>
</figure>
<figure class="wiki-figure">
  <a href="/assets/flip-card-lane-time-stand.webp">
    <img src="/assets/flip-card-lane-time-stand.webp" loading="lazy" decoding="async" width="798" height="350" alt="A stand showing the time 2:06.9 on number cards hung from rings." />
  </a>
  <figcaption>A lane time stand with number cards on rings. Swimming World, June 1961, p. 11.</figcaption>
</figure>
</div>

## Matrix boards

A matrix board replaces fixed digits with a grid of addressable pixels, so the same surface
can show text in any arrangement, graphics and animation as well as timing data. CTS built
this generation as the [Myriad](myriad.md) and [Mercury16](mercury16.md) lines, and drove
them from a dedicated computer running [DisplayLink](../../../software/display/displaylink.md),
which is where a board's content was composed.[^f853][^f837][^dl37]

The construction is modular in both power and data. The viewable surface is an array of
8×8 pixel modules, called 8x8s, held in module boxes; each row of the board has a row
controller and an Ethernet card, and ribbon cables carry data from the row controller
through the 8x8s in that row in turn. Coaxial cable runs from the display computer to a wall
plate and on to the first Ethernet card, using BNC connectors with a T and a terminator at
the computer, and short lengths of the same cable link one row's Ethernet card to the next.
Each module box holds its own power supply, and power reaches the row controllers, 8x8s,
fans and resistors through Y adapters. A module line draws 2 A per box, with a maximum of
four boxes across before another circuit is required; CTS's rule of thumb is one dedicated
20 A duplex per block of two rows and four columns.[^f853]

## Video displays

CTS's current displays are LED video walls, driven as a video output rather than over a
data port: the display software renders a frame on the computer's monitor and a controller
between the computer and the board turns that video signal into panel data. The link from the
computer to the controller is a video cable, most often HDMI to DVI, and the controllers CTS
has shipped are covered on the
[scoreboard control overview](../scoreboard-control/index.md).[^f1062][^blog]

## Governing-body requirements

World Aquatics facilities rules treat a spectator readout board as an essential accessory
of a minimum automatic officiating installation, alongside the printout, relay take-off
judging, the automatic lap counter and the readout of splits.[^frules] At the Olympic Games
and World Championships the rules also set the board's size: at least twelve lines of
thirty-two characters, each character at least 360 mm high, on a board no smaller than
7.5 m wide by 4.5 m high. A line-matrix board of that class must scroll its lines up or
down and blink them; a full-matrix board must be programmable and able to show
animation.[^frules] The artistic swimming rules set a lower floor, a scoreboard of at least
ten lines of thirty-two digits, able to show every recorded value and the running time,
unless the board already meets the Olympic specification.[^frules]

One rule constrains where a board may go. Electronic readout boards are permitted under the
starting blocks, but they may not flash, and their figures must hold still during a
backstroke start.[^frules]

## Products

CTS's current aquatic scoreboards are the [Otter](otter.md) boards, the
[mini LED scoreboard](mini-scoreboard.md) and the [LED-R](led-r.md) numeric line, each with
its own guide on the company's manuals index; the Myriad and Mercury16 matrix displays
below are out of production and have no entry on that index, though CTS does still publish
a troubleshooting page covering the two lines.[^manuals][^tshoot]

The scoreboards on this wiki are listed below. Each article covers its product, and this page is
the shared overview they refer back to.

| Product | Maker | Type | Status |
|---|---|---|---|
| [D-SW display boards](alge-d-sw.md) | ALGE-Timing | Numeric LED swimming boards: single line, one line per lane, or event and heat | Current; documented from 2007 |
| [D-RTNM](alge-d-rtnm.md) | ALGE-Timing | Red LED matrix board for event names, messages and advertising | Current; documented from 2006 |
| [GAZ5](alge-gaz5.md) | ALGE-Timing | Numeric electromagnetic boards, successor to the GAZ4 | Listed 2012–2022; spare parts listed 2026 |
| [GAZ4](alge-gaz4.md) | ALGE-Timing | Numeric electromagnetic boards, 15, 25 or 45 cm digits | Documented 1997–2010; spare parts listed 2026 |
| [D-LINE](alge-d-line.md) | ALGE-Timing | Numeric LED boards, 57–1500 mm digits, indoor and outdoor | Current; documented from 2004 |
| [D-SAT](alge-d-sat.md) | ALGE-Timing | Fixed time-and-temperature LED board | Current |
| [GAZc](alge-gazc.md) | ALGE-Timing | Numeric board for the Timer S4 | Discontinued; dates not established |
| [Otter](otter.md) | Colorado Time Systems | Wireless LED numeric scoreboards for swimming, diving and water polo | Current |
| [LED-R](led-r.md) | Colorado Time Systems | Single-line LED numeric scoreboard module | Current |
| [LED-REX](led-rex.md) | Colorado Time Systems | LED retrofit for a light-reflective board | Attested 2011 |
| [Mini LED scoreboard](mini-scoreboard.md) | Colorado Time Systems | Compact two-line numeric board, portable or fixed | Current; the 2026 datasheet lists portable models only |
| [Myriad](myriad.md) | Colorado Time Systems | Two-color LED matrix display, 256 shades | Announced 1997; discontinued |
| [HWPM 110 and HWPM 220](hwpm.md) | Colorado Time Systems | Optional matrix-display parts, purpose unestablished | Named in the 2000 manual |
| [Multisport portable scoreboard](multisport-portable-scoreboard.md) | Colorado Time Systems | Wheeled game-time and score board, `MS-` family | Attested 2015 |
| [Mercury16](mercury16.md) | Colorado Time Systems | Indoor LED matrix display, with outdoor and Sun Series variants | Attested 1996; discontinued |
| [4009](4009.md) | Colorado Time Systems | Light-reflective numeric scoreboard module, 9 in sliding flip-segment digits | Named 1993; absent from the 2015 catalogue |
| [System 300](cts-system-300.md) | Colorado Time Systems | Modular scoreboard with a keyboard for each water sport | Advertised 1978–1980 |
| [3009](3009.md) | Colorado Time Systems | Numeric scoreboard series named beside the 4009 | Named 1995 and 2004 |
| [P-1](cts-p-1.md) | Colorado Time Systems | Portable two-line flip-digit board, clock and scores | Documented 2000–2009 |
| [P-3](cts-p-3.md) | Colorado Time Systems | Portable one-line flip-digit board, scores and inning | Documented 2000 and 2008 |
| [P-4](cts-p-4.md) | Colorado Time Systems | Portable two-line flip-digit board, baseball count | Documented 2000 and 2008 |
| [MS-9 and MS-12](cts-ms-9.md) | Colorado Time Systems | Flip-digit multi-sport boards | Documented 2000 |
| [BA-1](cts-ba-1.md), [BA-2](cts-ba-2.md), [BA-3](cts-ba-3.md), [BA-4](cts-ba-4.md) | Colorado Time Systems | Flip-digit baseball boards | Documented 2000 |
| [FS-1](cts-fs-1.md) | Colorado Time Systems | Flip-digit football and soccer board | Documented 2000 |
| [BB-1 to BB-3](cts-bb-1.md) | Colorado Time Systems | Flip-digit basketball board in modules | Documented 2000 |
| [FB-1 and FB-2](cts-fb-1.md) | Colorado Time Systems | Flip-digit football board, FB-2 football and baseball | Documented 2000 |
| [TN-1 and TN-2](cts-tn-1.md) | Colorado Time Systems | Flip-digit tennis boards, 3 or 5 sets | Documented 2000 |
| [RaceTimer](cts-racetimer.md) | Colorado Time Systems | Flip-digit race clocks RT-1, RT-2, RT-4, RT-5 | Documented 2000 |
| [9200](cts-9200.md) and [9210](cts-9210.md) | Colorado Time Systems | Colorado Display Systems portable LED boards | Catalogued 2006 |
| [TC-1 and TC-2](cts-tc-clocks.md) | Colorado Time Systems | One-line flip-digit clock modules | Documented 2000 |
| [1200 series](cts-1200-clocks.md) | Colorado Time Systems | Colorado Display Systems wall-mounted LED clocks | Catalogued 2006 |
| [4000](cts-4200-soccer.md), [5000](cts-5200-basketball.md), [6000](cts-6200-hockey.md), [7000](cts-7200-baseball.md) and [8000](cts-8200-football.md) series | Colorado Time Systems | Colorado Display Systems LED soccer, basketball, hockey, baseball and football boards | Catalogued 2006 |
| [Countdown Clock](cts-countdown-clock.md) | Colorado Time Systems | LED countdown display | Catalogued 2006 |
| [Shot on Goal Counter Clock](cts-shot-on-goal-clock.md) | Colorado Time Systems | Colorado Display Systems LED shot counter | Catalogued 2006 |
| [SW-2000 series](daktronics-sw-2000.md) | Daktronics | Modular LED boards with 10 in digits for swimming, diving and water polo | Model drawings from 2000; restricted sale in 2024 |
| [SW-31xx](daktronics-sw-31xx.md) | Daktronics | Compact LED swimming boards with 5 in digits | Catalogued 2018 |
| [SW-88](daktronics-sw-88.md) | Daktronics | One-line swimming board | Advertised from 1977 |
| [Databoard](kyrotech-databoard.md) | Kyrotech | Single-line display for the Tec-Timer | Advertised 1985 |
| [Data-Time scoreboards](data-time-scoreboards.md) | American Sign and Indicator | Numeric eight-lane and portable one-line boards for Data-Time | Advertised 1970–1974 |
| [Lane time board](dutch-made-lane-time-board.md) | Dutch Made | Hand-set board with four dials, one per lane | Advertised 1962–1968 |
| [Kyroscope digital scoreboard](kyroscope-digital-scoreboard.md) | Taroda Industries | Modular results display for the Kyroscope | Advertised 1973–1976 |
| [LPS-100](seiko-lps-100.md) | Seiko | Portable electromagnetic board, one display unit per lane | Catalogued 2006 |
| [ST-306](seiko-st-306.md) | Seiko | Battery-powered six-digit sports timer and display | Manual dated 2009 |
| [Calypso](calypso.md) | Swiss Timing | Modular LED board of 1–10 lines, eight 24 cm white digits per line, with a 17-character team-name line | Current; datasheet 2015 |
| [Piccolo](piccolo.md) | Swiss Timing | Indoor alphanumeric board, eight lines of twelve 10 cm characters | Documented 2015 |
| [Galactica](galactica.md) | Swiss Timing | Alphanumeric scoreboard system for ARES 21 and Quantum Aquatics | Dates not established |
| [GEMINI](gemini.md) | Swiss Timing | Modular LED board in 6-digit, 9-digit and alphanumeric versions | Discontinued; dates not established |
| [Saturn 2](saturn-2.md) | Swiss Timing | Multisport LED scoreboard series for indoor hall sports | Dates not established |
| [UNT4](unt4.md) | Omega Electronics | Multi-line board of the 1984 Games; now the name of a scoreboard protocol | Discontinued as a board |
| [UNT6](unt6.md) | Omega Electronics | Numeric board driven by the original PowerTime | Dates not established |
| [UNT7](unt7.md) | Omega Electronics | Numeric board with electromechanical digits, 6, 7 or 9 digits | Dates not established |
| [RollerTime](rollertime.md) | Omega Electronics | Numeric board with 15 cm electromechanical digits, 6 or 9 digits | Listed by 1999 |

The adapters, controllers and video processors that feed these boards are listed on the
[scoreboard control overview](../scoreboard-control/index.md).

### Related accessories

Items listed under [common cables and accessories](../accessories/index.md):

| Product | Maker | Type | Status |
|---|---|---|---|
| [Scoreboard caddy](../accessories/scoreboard-caddy.md) | Colorado Time Systems | Wheeled frame for up to five full-size modules | Documented 2008 |
| [Mini scoreboard caddy](../accessories/cad-mini.md) | Colorado Time Systems | Wheeled frame for four or five modules | Documented |
| [SP-A to SP-E sponsor panels](../accessories/cts-sp-sponsor-panel.md) | Colorado Time Systems | Sponsor module mounted above a flip-digit board | Documented 2000 |

## See also

- [DisplayLink Plus](../../../software/display/displaylink-plus.md) and
  [DisplayLink](../../../software/display/displaylink.md): the software that composes what a matrix
  or video board shows
- [Scoreboard control](../scoreboard-control/index.md): the adapters, controllers and video
  processors that feed a board
- [Timers](../../swimming/timers/index.md): the consoles that produce the data a board
  displays
- [Common equipment](../index.md): the shared hardware section this belongs to
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md) and
  [NovaStar](../../../vendors/novastar.md): the manufacturers

See everything tagged [Scoring](../../../categories.md).

## References

[^treadway61]: Swimming World, "Plans for Time Stands Available", June 1961, p. 11.
[^dutch62]: Dutch Made, lane time board advertisement, Swimming World, August 1962, PDF p. 7.
[^dutch68]: Dutch Made, lane time board advertisement, Swimming World, February 1968, PDF p. 36.
[^ledsheet]: Colorado Time Systems, LED and Light Reflective Scoreboards datasheet (Rev. 08/12), specifications table.
[^f218]: [Colorado Time Systems, Single and Multi-line Scoreboard Display Modules Installation Guide (F218 Rev. 201705)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Aquatic%20Electronic%20Scoreboards/4009%20+%20LED-R/4009_LED_Installation_Guide_F218.pdf).
[^f853]: Colorado Time Systems, Myriad/Mercury16 Display Manual (F853 Rev. 0100), sections 1 and 2.
[^dl37]: Colorado Time Systems, DisplayLink 3.7 Users Guide (F888 Rev. 0404).
[^f837]: Colorado Time Systems, DisplayLink 3.6 Users Guide, for Myriad and Mercury Matrix Display Systems (F837 Rev. 0404).
[^f1062]: [Colorado Time Systems, DisplayLink Video to Broadcast Software Instructions (F1062)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/LED%20Matrix%20Displays/Software/Displaylink_Video_to_Broadcast_Software_Instructions_F1062.pdf) (Rev. 202104).
[^blog]: [Colorado Time Systems, A Guide to Live Streaming with DisplayLink+](https://coloradotime.com/blog/a-guide-to-live-streaming-with-displaylink).
[^cat2015]: Colorado Time Systems, Complete Timing, Scoring, Training and Display Solutions catalogue (2015), Numeric Scoreboards section.
[^wa1]: Colorado Time Systems, Sky-Fi Wireless Adapter (WA-1) User Instructions.
[^wa3]: Colorado Time Systems, 2.4 GHz Wireless Scoreboard Adapter datasheet (Rev. 04/19), specifications.
[^f1045]: Colorado Time Systems, 2.4 GHz Wireless Adapter WA-3 User Guide (F1045).
[^manuals]: [Colorado Time Systems, Manuals](https://coloradotime.com/support/manuals) (no entry for Myriad, Mercury or the DisplayLink user guides).
[^tshoot]: [Colorado Time Systems, Mercury & Myriad Troubleshooting Guide](https://coloradotime.com/support/mercury-myriad-troubleshooting-guide).
[^mini]: Colorado Time Systems, Mini LED Scoreboard datasheet (Rev. 03/14).
[^frules]: [World Aquatics, Facilities Rules 2021–2025](https://resources.fina.org/fina/document/2022/02/08/77c3058d-b549-4543-8524-ad51a857864e/210805-Facilities-Rules_clean.pdf), FR 2.1.8, FR 2.3.6.2, FR 2.3.7.1 and FR 5.3.6.
