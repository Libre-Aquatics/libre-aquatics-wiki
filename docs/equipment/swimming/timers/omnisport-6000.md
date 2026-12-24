---
title: Daktronics OmniSport 6000
description: "The discontinued Daktronics OmniSport 6000, the top OmniSport swim timing console of the late 1990s: results interface, pace clock program, comparisons."
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Daktronics OmniSport 6000
infobox:
  - label: Manufacturer
    value: Daktronics
  - label: Type
    value: Swim timing console
  - label: Introduced
    value: About 1995 or 1996
  - label: Programs
    value: Swimming; pace clock
  - label: Results interface
    value: 9-pin null-modem serial cable from COM PORT 1
  - label: Meet software
    value: >-
      Hy-Tek MEET MANAGER (dedicated interface); Workout Manager pace-clock
      downloads
  - label: Succeeded by
    value: >-
      [OmniSport 2000](equipment/swimming/timers/omnisport-2000.md) (2002),
      which retains OMNI 6000 protocols
  - label: Status
    value: Discontinued; no longer documented by Daktronics
  - label: Manual
    value: Hy-Tek interface guide
    href: 'https://hytek.active.com/user_guides_html/swmm7/dak6000.htm'
maintenance:
  needs: "A Daktronics operation manual for the OmniSport 6000"
---

The OmniSport 6000 is a discontinued swim timing console made by Daktronics, Inc.,
of Brookings, South Dakota, the top model of the company's OmniSport line in the
second half of the 1990s, between the earlier [OmniSport 1000](omnisport-1000.md)
and the [OmniSport 2000](omnisport-2000.md) of 2002. It recorded each lane's touch
and split times and passed results to the meet computer over a serial
connection.[^hytek6000] No manual or specifications for the
console have been found; its main surviving record is the interface documentation of Hy-Tek's
meet-management software, the compatibility provisions that the OmniSport 2000
still carries for it, and period discussion among timing
operators.[^hytek6000][^manual2000][^usenet] The overview of [timing consoles for swimming](index.md)
covers what a swim timing console does.

## Results interface

Hy-Tek's MEET MANAGER carried a dedicated OmniSport 6000 interface across several
of its versions. The meet computer connects with a 9-pin null-modem serial cable
from the jack labeled COM PORT 1 on the timer to a serial port on the
computer.[^hytek6000] As each athlete touches the pad, a time is stored; results
carry finish and split times and are retrieved by event and heat or by race
number. The console maintains multiple stored meets, each with its own date and
time stamp, and older data remains accessible for corrections. The console could
not store results for preliminaries and finals of the same event within one stored
meet, so Hy-Tek recommended powering the console off and on before every session to
open a fresh dataset.[^hytek6000]

## Pace clock program

The console also ran a pace clock program for training. Hy-Tek's Workout Manager
downloaded up to ten workouts, one per lane, from the team-management software
directly to the 6000's pace clock program, with up to 64 sets per lane carrying
the repeats, the interval for each set, and the rest period after it; the same
feature served the Colorado Time Systems 4, 5, and 6 consoles and, later, the
OmniSport 2000.[^hytekwm]

## Compared with the System 5 and the OmniSport 2000

The 6000 arrived in about 1995 or 1996: operators on the rec.sport.swimming
newsgroup in 1996 described it as newly introduced, and one poster's assessment
was that it made Daktronics comparable to the Colorado system of the day, then
represented by the [System 5](system-5.md); another operator reported running more
than 150 meets on Daktronics equipment with minimal problems. These are period
opinions from the discussion, not measurements.[^usenet]

The [OmniSport 2000](omnisport-2000.md) succeeded it when its software first
shipped on 16 August 2002. An early revision note shows the new console could be
configured to work as an OmniSport 6000, and the current console still offers
OMNI 6000 as a selectable bi-directional protocol on its results port, noting that
older versions of Hy-Tek MEET MANAGER may require the OmniSport 6000 data;
selecting it also transmits OmniSport 6000 item numbers on the real-time data
output.[^revhist][^manual2000]

## Documentation status

No Daktronics manual for the OmniSport 6000 has been found. A Daktronics wiring drawing of April 2000
gives its part number, `0A-1109-0005`, and its deck inputs: a chain of
[lane modules](../deck-cabling/daktronics-lane-module.md), each taking one touchpad and up to three backup
buttons, and a start input for a horn start, a pushbutton or a
[gun transducer](../accessories/daktronics-gun-transducer.md).[^ed12156] The drawing gives no maximum number of
lanes. The other details above come from Hy-Tek's documentation and from the OmniSport 2000's own manual
and revision history.[^hytek6000][^manual2000][^revhist]

<!--
Research notes, OmniSport 6000. Added 2026-12-22.
- Drawing A-130977, 14 April 2000 (ED-12156 Rev 14, PDF p. 73; an image, absent from the text extraction). Transformers T-1085 (120 V)
  and T-1093 (240 V); J5 feeds a one-line and J6 a multi-line display, and both can run at once with cable
  0A-1109-0030. Drawn as a sloped desk console with a large screen and a full keyboard. Cables, lane modules and pads are
  the same parts as for the OmniSport 1000 (listed on that page).
- Swimming World, January 1996, PDF p. 52: earliest ad found, as a new console. Swimming Technique, April-June 1997, PDF p. 35:
  still advertised as new.
- Swimming Technique, April-June 2000, PDF p. 25: timed the FINA World Cup at the University of Maryland, 17-18
  November 1999, with HS-100 horn starts and FT-6240T touchpads (no page for that pad yet).
Needs a source: lane count, dimensions, weight. Next: work the drawing and the 1999 meet into the article.
-->

## See also

- [Timers](index.md): the timing-console overview
- [OmniSport 2000](omnisport-2000.md): the successor console, which retains the
  6000's protocols
- [OmniSport 1000](omnisport-1000.md): the earlier console in the line
- [System 5](system-5.md): the Colorado Time Systems console the 6000 competed
  against in its day
- [Daktronics T-7000 Series Touchpad](../touchpad/t-7000.md): the lane finish input
  used with Daktronics consoles
- [Daktronics RTOP](../relay-judging/daktronics.md): the relay take-off platform from
  the same maker
- [Daktronics](../../../vendors/daktronics.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^hytek6000]: [Hy-Tek, MEET MANAGER interface guide, Daktronics OmniSport 6000](https://hytek.active.com/user_guides_html/swmm7/dak6000.htm) (serial connection, stored meets, result retrieval, and the prelims/finals session limitation).
[^hytekwm]: [Hy-Tek, TEAM MANAGER guide, Export Pace Clock](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/exportpaceclock.htm) (workout downloads to the CTS 4, 5, or 6 or the Daktronics 6000 or 2000; ten lanes, 64 sets per lane).
[^usenet]: [rec.sport.swimming, Timing Systems: Daktronics vs Colorado (August-September 1996)](https://groups.google.com/g/rec.sport.swimming/c/RSGSrRXawPA) (period Usenet discussion; the OmniSport 6000 described as newly introduced and weighed against the CTS System 5).
[^revhist]: [Daktronics, All Sport & OmniSport Revision Histories (DD3679410, Rev 06, 5 November 2024)](https://www.daktronics.com/web-documents/customer-service-manuals/dd3679410.pdf) (OmniSport 2000 initial software release 16 August 2002; OmniSport 6000 compatibility mode noted in version 3.1.7).
[^manual2000]: [Daktronics, OmniSport 2000 Timing Console Operation Manual (ED-13312, Rev 16, 23 May 2019)](https://www.daktronics.com/web-documents/customer-service-manuals/ed13312.pdf), Setup Comm Ports menu (OMNI 6000 bi-directional results protocol and OmniSport 6000 RTD item numbers).
[^ed12156]: [Daktronics, SW-2000 Series Display Manual (ED-12156, Rev 14, 15 May 2015)](https://www.daktronics.com/web-documents/customer-service-manuals/ed12156.pdf), drawing A-130977.
