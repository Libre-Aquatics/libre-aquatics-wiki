---
title: ERTD
seoTitle: ERTD Daktronics Enhanced RTD protocol
description: >-
  ERTD, Daktronics' Enhanced RTD, is the real-time data format read by its Venus 4600 and 7000
  software and sent by Swiss Timing and Daktronics consoles.
updated: 2026-12-18
tags:
  - Software
  - Timing
infoboxTitle: ERTD
infobox:
  - label: Full name
    value: Enhanced RTD (Enhanced Real-Time Data)
  - label: Developer
    value: Daktronics
  - label: Type
    value: Real-time scoreboard data
  - label: Read by
    value: '[Venus](software/display/venus.md) 4600 and 7000'
  - label: Sent by
    value: '[ARES 21](equipment/swimming/timers/ares-21.md), [Quantum](equipment/swimming/timers/quantum.md), [All Sport 5000](equipment/common/scoreboard-control/all-sport-5000.md), [OmniSport 2000](equipment/swimming/timers/omnisport-2000.md), [Timer Interface 2000](software/display/timer-interface-2000.md)'
  - label: Transport
    value: Serial (current loop, RS-232, RS-485) or UDP
  - label: Related
    value: 'Standard RTD, Venus 1500 RTD, [UNT4](equipment/common/scoreboard/unt4.md)'
---

<!--
Research notes, ERTD. Surfaced while building out ares-21.md (October 2026); built out
2026-12-18.

Sources and what each supports (all held under sources/vendors/, each relevant part read in full):
- Daktronics, Aquatics Interface with Daktronics Matrix Displays Technical Guide, DD1387596 Rev 2,
  16 April 2012 (scoreboards-displays/). Verified:
  - RTD is the data a Daktronics matrix understands; Timer Interface 2000 converts Omega and
    Colorado timer output into it (manual ED-12452 named, not held).
  - Venus 7000 RTD inputs take an Input Template File (ITF) that picks out each field by start
    position and length; Daktronics offers ITFs per sport on its download server.
  - OmniSport 2000: comm port menu sets the RTD port to RTD; J5 is the RTD connector, J6 results;
    W-1267 9-pin male-to-female cable when the console sits beside the Venus computer; otherwise
    wall plates and current loop with a signal converter at the Venus end. Venus 1500 displays:
    primary console on current loop to TB1 pins 2 and 6 of the M2 or M3 controller, further
    consoles over Ethernet; M2Config port table has Daktronics RTD on UDP 3002 and on direct port 2
    at 19,200 baud.
  - Colorado: Timer Interface 2000 input from the CTS console at 9600 baud, even parity, 8 data,
    2 stop; output type "Venus Enhanced RTD" over UDP 3002; a second console gets RTD offset
    10000. Drawing notes: UDP 3002 for Galaxy systems and 21000 for DMP 8000 systems; for diving,
    set the CTS console's COM 2 to "DAK ERTD".
  - Omega: an ARES 21 whose scoreboard port is set to Daktronics ERTD feeds a Venus 7000 RTD
    input directly (current loop recommended, through a signal converter); SwimDive Request II
    cannot be used in that setup. OSM6 or ARES 21 in UNT4 mode is the alternative.
  The phrases "Venus Enhanced RTD" and "Daktronics ERTD" in this one guide are what tie the
  acronym to the name; no source spells ERTD out letter by letter.
- Daktronics, All Sport 5000 Series Control Console Operation Manual, ED-11976 Rev 32 (2024),
  event counter section: the console's Enhanced RTD is the form used by its Venus 4600 and 7000 codes; separate
  codes exist for Standard RTD (with tenths), Venus 1500 RTD and Venus 4600/7000 Enhanced RTD;
  RTD port at 19,200 baud, no parity, 8 data bits, the same for either form. Verified.
- Daktronics, All Sport & OmniSport Revision Histories, DD3679410 Rev 06 (5 November 2024).
  Verified: OmniSport 2000 v5.1.4 (4 January 2005) added start reaction times on the Enhanced
  RTD output in Lane order; All Sport 5000 v4.0.7 (14 August 2013) fixed a fault in a code that
  sent both standard and Enhanced RTD; v4.2.4 (4 April 2018) added cricket code 5595 with an NVI
  ERTD input.
- Swiss Timing, Concept ARES 21 Swimming User's Manual, 3330.560.02 v3.30 (April 2008), chapters 8
  and 11. Verified: ERTD is one of the scoreboard kinds (with GALACTICA), meant for Daktronics
  boards on Venus; start lists go out when a race opens or on Next Heat; SCB-On and SCB-Off
  refresh the board; with Meet Manager on the GP port, its start lists, finish lists and scores
  pass to the SCB port in ERTD mode; the 20 mA pins of the IF-ARES SCB connector always carry the
  output and the RS485 pins only when that box is ticked. The manual's own option list calls the
  ERTD chapter 10, but it is printed as chapter 11.
- Swiss Timing, Quantum-Swimming User's Manual, 3480.509.02 v1.4 (October 2019). Verified: SCB
  ERTD output, a 12 x 32 character alphanumeric feed, each line placed 100 characters after the
  last.
- Checked and not used: an OmniSport 2000 Pro Synchronized Swimming manual (DD3109495) lists
  Standard/Enhanced RTD as protocol boxes to leave clear on a port, but the program it configures
  is not identified clearly enough to cite.

Still not found: the Daktronics protocol specification itself (framing, field codes), the Timer
Interface Software Manual ED-12452, and a pinout of the J5 connector.
-->

ERTD, or Enhanced RTD, is a real-time data format from Daktronics. Its Venus 4600 and Venus 7000
display control software reads ERTD to put running times, start lists and results on a matrix
scoreboard.[^as5000][^dakguide] Swiss Timing's [ARES 21](../../equipment/swimming/timers/ares-21.md)
and [Quantum](../../equipment/swimming/timers/quantum.md) consoles can send it, and so can
Daktronics' own consoles. Colorado Time Systems output reaches it through a Daktronics conversion
program.[^ares][^sw][^dakguide]

## Name and relation to RTD

RTD (real-time data) is the general term Daktronics uses for timer and console data that its
matrix displays can show.[^dakguide] The All Sport 5000 console offers three output variants:
Standard RTD with tenths, Venus 1500 RTD, and Venus 4600/7000 Enhanced RTD. ERTD is therefore the
variant for the larger Venus systems, while Venus 1500 displays take their own form of
RTD.[^as5000] Daktronics' aquatics interface guide calls the format both "Venus Enhanced RTD" and
"Daktronics ERTD". No source spells out the abbreviation, but these two names together tie it to
Enhanced RTD.[^dakguide]

## How the data is read

The format is positional. A Venus 7000 RTD input applies an Input Template File (ITF), which
locates each field in the incoming stream by its start position and length. Daktronics provides
ready-made templates for each sport.[^dakguide] Swiss Timing's Quantum describes its ERTD feed in
the same terms. It sends twelve lines of 32 characters and places each line 100 characters
further into the stream than the one before, so line 1 starts at offset 1 and line 2 at offset
101.[^sw] When two Colorado consoles feed one Venus system through Timer Interface 2000, the
second console's output takes an RTD offset of 10000 so that its fields do not overlap the
first.[^dakguide]

## Equipment that sends ERTD

The ARES 21 lists ERTD as one of its scoreboard types. Swiss Timing describes this setting as
meant for Daktronics boards controlled by Venus. The console sends the start list as each race is
opened or when the operator moves to the next heat, and the board is refreshed with the commands
SCB-On and SCB-Off. When Hy-Tek Meet Manager runs on a computer linked to the ARES 21's GP port,
the console passes Meet Manager's start lists, finish lists and team scores to the scoreboard port
unchanged, still in ERTD.[^ares] Daktronics' guide sets an ARES 21 in this mode straight into a
Venus 7000 RTD input. It notes that the SwimDive Request II program cannot be used with that
arrangement.[^dakguide] An ARES 21 or OSM6 can instead send UNT4, which Venus reads through a
different template.[^dakguide]

The Quantum's scoreboard output can be set to SCB ERTD, the twelve-line feed described above.[^sw]

Colorado Time Systems consoles reach a Venus 7000 through [Timer Interface 2000](../display/timer-interface-2000.md),
a Daktronics program that takes the console's serial output and sends it on over UDP as Venus
Enhanced RTD.[^dakguide] A drawing in the same guide also tells installers to set a Colorado
console's COM 2 to "DAK ERTD" for diving.[^dakguide]

Daktronics' [All Sport 5000](../../equipment/common/scoreboard-control/all-sport-5000.md) sends
Enhanced RTD codes for Venus 4600 and 7000.[^as5000] The [OmniSport 2000](../../equipment/swimming/timers/omnisport-2000.md)
has had start reaction times on its Enhanced RTD output, in lane-order mode, since software
version 5.1.4 of January 2005.[^revhist] An All Sport 5000 update in 2018 added a cricket code
that has an "NVI ERTD" input.[^revhist]

## Connections and settings

The sources give the RTD link's physical layer for each setup but no single pinout for ERTD.

- On an OmniSport 2000 the RTD output is the J5 connector. Where the console sits beside the
  Venus 7000 computer, it plugs straight into a COM port with a [W-1267](../../equipment/common/accessories/daktronics-w-1267.md) 9-pin male-to-female cable. Over longer runs it
  goes through deck wall plates using current loop, with a signal converter at the Venus
  end.[^dakguide] The [0A-1240-0032 cable](../../equipment/common/accessories/daktronics-rtd-cable.md)
  is a Daktronics cable for that J5 port.
- For a Venus 1500 display, Daktronics wires the primary OmniSport 2000 by current loop to pins
  2 and 6 of terminal block TB1 on the display's M2 or M3 controller. Further consoles join over
  Ethernet.[^dakguide]
- For an ARES 21, Daktronics recommends current loop to the Venus 7000 through a signal
  converter.[^dakguide] Swiss Timing's manual says the 20 mA pins of the IF-ARES scoreboard
  connector always carry the output, and its RS485 pins carry it only when RS485 is selected in
  the software.[^ares]
- The All Sport 5000's RTD port uses 19,200 baud, no parity and 8 data bits, whichever RTD form
  it is sending.[^as5000] The M2 controller's direct Daktronics RTD port is also set to 19,200 baud.
  Daktronics RTD can also arrive over UDP on port 3002.[^dakguide]
- Timer Interface 2000 reads a Colorado console at 9600 baud, even parity, 8 data bits and 2 stop
  bits. It sends its Enhanced RTD output to UDP port 3002 in the guide's example. The guide's
  drawing gives port 21000 for another display system.[^dakguide]

## See also

- [Venus](../display/venus.md): the Daktronics display control software that reads ERTD
- [UNT4](../../equipment/common/scoreboard/unt4.md): the Omega and Swiss Timing protocol Venus can read in its place
- [SwimDive Request II](../display/swimdive-request-ii.md): the Daktronics program that asks Meet Manager for data for a Venus 7000 display
- [File formats](index.md): the other formats and protocols the wiki covers

## References

[^dakguide]: [Daktronics, Aquatics Interface with Daktronics Matrix Displays Technical Guide (DD1387596 Rev 2, 2012)](https://www.daktronics.com/web-documents/customer-service-manuals/dd1387596.pdf).
[^as5000]: [Daktronics, All Sport 5000 Series Control Console Operation Manual (ED-11976 Rev 32, 2024)](https://www.daktronics.com/web-documents/customer-service-manuals/ed11976.pdf), event counter.
[^revhist]: [Daktronics, All Sport & OmniSport Revision Histories (DD3679410 Rev 06, 2024)](https://www.daktronics.com/web-documents/customer-service-manuals/dd3679410.pdf).
[^ares]: Swiss Timing, Concept ARES 21 Swimming User's Manual (3330.560.02, version 3.30, April 2008), chapters 8 and 11.
[^sw]: Swiss Timing, Quantum-Swimming User's Manual (3480.509.02, version 1.4, October 2019).
