---
title: ALGE WTN-DB display-board receiver
description: >-
  The WTN-DB is the ALGE-Timing WTN radio receiver that clips to an ALGE display board, takes its
  power from it and feeds it data sent over the network.
tags:
  - Equipment
  - Timing
  - Scoring
  - Swimming
infoboxTitle: WTN-DB
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`WTN-DB`'
  - label: Type
    value: 'Display-board radio receiver'
  - label: Network
    value: '[WTN](equipment/swimming/accessories/alge-wtn.md), 2.4 GHz, 16 frequencies, 15 teams'
  - label: Transmit power
    value: '10–100 mW, set from another WTN device; 10 mW factory setting'
  - label: Range
    value: 'About 350 m in line of sight'
  - label: Output
    value: 'RS-232 to the board, 2400–19,200 baud, 8N1, ASCII'
  - label: Connection
    value: '4-pin Amphenol plug to the board'
  - label: Power
    value: 'From the display board, 5–24 VDC (24 mA at 12 V); or a battery on cable [`292-05`](equipment/common/accessories/alge-cable-292.md)'
  - label: Dimensions
    value: '145 × 90 × 75 mm'
  - label: Weight
    value: '198 g'
  - label: Introduced
    value: 'By June 2013'
  - label: Status
    value: 'Current'
maintenance:
  - task: Look over the plug and cable before use, and have a damaged lead replaced
    intervals: [before-use]
    cite: [manual]
  - task: Check that the LED shows a working radio link (blinking green) before the board is relied on
    intervals: [before-use]
    cite: [manual]
---

<!--
Research notes, ALGE WTN-DB. Surfaced 2026-11-23 while building out alge-wtn.md. Built out
2026-12-03.

Held (sources/vendors/alge-timing/), each read in full for its WTN-DB material:
- scoreboards-displays/alge-wtn-db-manual-e23-11-02 (WTN-DB-BE.pdf, 12 pp.; CE declaration dated
  12 November 2016 under R&TTE 1999/5/EC, EN 300 328 v1.7.1 and v1.9.1, EN 301 489-17, EN 60950-1).
  Section 1: device list WTN, Timy3 WP, PR1aW, WTN-DB, WTN-WS (no WTN-PB in this copy); the
  network carries board data, RS-232, RS-485 and impulses together; EU 10 mW, USA 100 mW. Section
  2: 16-position rotary switch, nine single teams 1S-9S (own frequencies, no cross-talk) and six
  joint teams AA-FA (shared channel, may relay for each other, foreign data discarded); position 0
  is test. 3.1-3.2: 4-pin Amphenol plug into the socket of a D-LINE or GAZ5; screw clamp on the
  upper left of the board case; cable and switch side must face down because the switch side is
  not sealed, and a wrongly mounted unit can be ruined. 3.3-3.4: powered by the board, LED
  blinks when supplied, no battery, on when plugged in, off when unplugged. 3.5: LED blinks green
  (good link), orange (poor), steady red (no partner); fix by moving the unit or changing
  channel. 3.6-3.7: baud (2400, 4800, 9600, 19200; factory 2400) and power (factory 10 mW) cannot
  be set on the unit, only from another device in the same team, and a change there reaches every
  device in the team. 3.8: switch at 0 at plug-in starts test mode; ends after 30 s of no switch
  movement; position 0 shows the MAC number, 1 the firmware version, 2-F their own character; the
  readout appears on the board and in the info menu of a WTN set to 1S. 4: update a WTN from a PC,
  then RF-UPD sends the firmware to every device in the team; WTN-DB LED blinks red meanwhile.
  5: 2.4 GHz, 16 frequencies, 10 mW or 10-100 mW, about 350 m, RS-232 2400-19200, 8N1, ASCII,
  plastic case with internal antenna and clamp, 24 mA at 12 V. Pinout 1 supply 5-24 VDC in, 2
  ground, 3 unused, and a fourth line, RS-232 data, whose pin label is missing.
  Slips in the manual: page 2 boilerplate says "4.2 GHz" (same transposition is in the e-Start
  manuals); 3.7 writes 100 W for 100 mW; the update section's warning about not switching off for
  two minutes names the WTN-WS; "no internal batter".
- catalogs-brochures/alge-wtn-db-leaflet (WTN-DB-PE.pdf, 1 p., undated): same radio data; can act
  as a hub for data or impulses over longer distances; power from the board or an external
  battery on cable 292-05; weather-protected case with clamp. Drawing shows a Timy3 PXE and a
  Timy2W feeding a D-LINE.
- timers-consoles/alge-wtn-manual-e26-02-18: 5.1 only one timer in a network may send board data
  (cable 280 sends it automatically; switch it off in the Timy menu otherwise); 5.3 the WTN, timer
  and board must share a baud rate, ALGE standard 2400; wired alternatives 282-xx, 037-xx, 284-02.
- timers-consoles/alge-wtn-pb-manual-e23-11-02, start-systems/alge-e-start-w-manual-e23-10-31:
  WTN-DB in the device list. alge-timy3-general-manual-e25-03-10 6.2: after a Timy3 update, update
  the WTN devices too (WTN-DB named). alge-timy3-product-leaflet: WTN-DB in the WTN family list.
- scoreboards-displays/alge-d-line-d-sat-manual-e240226 4.2.2: D-LINE on external battery at
  10-12.5 VDC through the Amphenol socket; cable 323-1.5 for the PS-KP alone, 324-1.5 for the
  PS-KP plus a device on the Amphenol socket (WTN-DB, WTN-WS, D-RAD); cable 032-05 for a 12 V
  battery; cable 299 for a battery plus a device on the Amphenol socket; 161-10 for a BB1.
- catalogs-brochures/alge-general-catalogue-2017: p. 36 WTN-DB takes the board's data from the
  network and passes it on serially, power and data over the 4-pin Amphenol plug; p. 84 radio
  receiver for D-LINE or GAZ5; system drawings with D-LINE. pp. 16 and 19 call the radio push
  button for the recaller "WTN-DB", plainly meaning the WTN-PB; the athletics start devices
  brochure V1510.1 has the same label.
- catalogs-brochures/alge-aquatic-sports-catalogue-swimming-ke-2026: p. 3 radio semi-automatic
  system with D-LINE and WTN-DB; later page lists the WTN-DB under display boards.
Web (read 2026-12-03):
- alge-timing.com/en/product/1980/wtn-db: hub use; "15 adjustable teams" in the frequency row;
  10 mW and/or 10-100 mW; 350 m; RS-232 2400-19200; power from board or battery on 292-05;
  waterproof plastic case with clamp; 145 x 90 x 75 mm, 198 g; related D-LINE, multisport board,
  WTN, WTN-WS, WTN set; leaflet WTN-DB-PE/PD, manual WTN-DB-BE/BD; firmware is the family file,
  23.33, loaded by Install-Manager over RS-232 or by a Timy3 over radio. No article number beyond
  the name.
- alge-timing.com/alge/download/uC/Change_WTN.txt (family firmware history, 13.33 of 15 March 2013
  to 23.33 of 7 March 2023): 13.61 (16 June 2013) board data failed on new WTN hardware and the
  WTN-DB; 13.63 (28 June 2013) WTN-DB reports its version on the board interface; 13.71 (5 July
  2013) WTN-DB LED red when no partner; 14.22 (21 February 2014) PR1aW and WTN-DB LED signalling
  improved; 15.21/15.22 (February 2015) board interface left off after an update, fixed; 13.C3
  (December 2013) long WTN chains optimized.
- alge-timing.com/en/product/3531/324-1.5 and /3534/ps-kp: see those stubs.
- Wayback availability API: no capture of the older /alge/download/ paths for the WTN-DB manual or
  leaflet; the CDX search could not be fetched. fccid.io refused (403). No FCC identifier found,
  as on the WTN page.
Not established: launch date (the WTN-DB is named in the firmware history by June 2013, earlier
manual versions not found); pin 4 assignment by number (the GAZ4 manual labels the matching
board socket pin E as data, see alge-cable-033.md); use with boards of other makers.
-->

The `WTN-DB` is a radio receiver made by [ALGE-Timing](../../../vendors/alge-timing.md) for its
own display boards. It belongs to the [WTN](../../swimming/accessories/alge-wtn.md) (Wireless
Timing Network) family, plugs into the 4-pin Amphenol socket of a board such as the
[D-LINE](../scoreboard/alge-d-line.md) or [GAZ5](../scoreboard/alge-gaz5.md), clamps to the board's
case, and takes its power from the board. It hands the board whatever display data a timer sends
over the network, so that no data cable has to run between the timer and the board.[^manual][^leaflet]
ALGE still sells it.[^product]

## Role in the timing system

The WTN-DB sits at the board end of a WTN link. The timer end is either a stand-alone WTN unit
cabled to the timer or a timer with the radio built in, such as the Timy3 W or WP.[^manual][^wtn]
Every WTN device both sends and receives, so a WTN-DB can also pass data or timing impulses on to
devices further away; ALGE describes this as using it as a hub.[^leaflet][^product]

The WTN manual warns that a board fed by two timers at once gets corrupted data. Only one timer in
a network should send display data, and the board output of any other timer is switched off in
its menu.[^wtn] The wired alternative to a WTN-DB is a WTN unit placed at the board on cable
`284-02`, which also takes its power from the board.[^wtn]

See the [scoreboard control overview](index.md) for the other devices that sit between a timer and
a board.

## Design and mounting

The receiver is a weather-protected plastic case with the antenna inside it and a screw clamp on
the back. The clamp grips the upper left edge of the board case. Its controls are a 16-position
rotary switch and a status LED beside it.[^manual][^leaflet]

The switch side of the case is not sealed. The manual has the unit fitted so that its cable and
switch both point downward, which keeps water out, and says a unit mounted the other way round can
be destroyed.[^manual]

## Power

The WTN-DB has no battery and no power switch. It runs from the display board through the same
Amphenol plug that carries the data: it comes on when it is plugged in, goes off when it is
unplugged, and its LED blinks to show that it has power. The manual gives an input range of
5–24 VDC and a draw of 24 mA at 12 V.[^manual]

ALGE's leaflet and product page add a second option, an external battery on cable
[`292-05`](../accessories/alge-cable-292.md).[^leaflet][^product] When a D-LINE board itself runs
from ALGE's [PS-KP](../accessories/alge-ps-kp.md) battery pack, cable
[`324-1.5`](../accessories/alge-cable-324.md) supplies both the board and a WTN-DB on its Amphenol
socket.[^dline]

## Teams and test mode

The rotary switch sets the team the WTN-DB joins, using the same 15 teams as the rest of the WTN
family. Positions 1 to 9 are single teams, each on its own frequency and isolated from its
neighbours. Positions A to F are joint teams that share a channel: devices in other joint teams
may relay traffic for one another, but each discards data that is not for its own team.[^manual]
The [WTN article](../../swimming/accessories/alge-wtn.md) covers the team scheme in full.

Position 0 is a test mode. It starts only if the switch is already at 0 when the WTN-DB is plugged
in, and it ends by itself after 30 seconds in which the switch is not turned. While it runs, the
board shows a readout that depends on the switch: at 0 the unit's MAC number, at 1 its firmware
version, and at 2 to F the character the switch is set to. The same readout appears in
the info menu of a WTN unit set to team 1S.[^manual]

## Radio link and settings

The LED reports the radio link. It blinks green while the receiver is in solid contact with the
rest of the network, orange while the link is weak, and stays red when it can reach none. The manual's
remedy for poor reception is to move the receiver or change to another channel.[^manual] The
steady red for a receiver with no partner arrived with WTN firmware 13.71 in July 2013, and the
LED signalling was revised again in 14.22 in February 2014.[^changelog]

Apart from the team, nothing can be set on the WTN-DB itself. Its baud rate (2400, 4800, 9600 or
19,200; 2400 from the factory) and its transmit power (10 mW from the factory, up to 100 mW) are
set on another device in the same team, such as a WTN unit. A change made there applies to every
device in the team.[^manual] The timer, the WTN devices and the board all have to use the
same baud rate; 2400 is ALGE's standard.[^wtn] ALGE notes that 10 mW is the most allowed in the EU
and 100 mW the most allowed in the United States, and leaves it to the user to set a legal
level.[^manual]

The output to the board is RS-232 in ASCII, with one start bit, eight data bits, no parity and one
stop bit.[^manual]

## Firmware updates

The WTN-DB has no port for loading firmware. A WTN unit is updated from a PC over RS-232 first,
and its `RF-UPD` menu item then sends the new firmware by radio to every device in its team; the
WTN-DB's LED blinks red while it is being reprogrammed.[^manual] ALGE's product page also lists a
Timy3 as a way to push the update over radio, and the Timy3 manual tells owners to update their
WTN devices, the WTN-DB among them, after updating the timer.[^product][^timy3] The WTN-DB uses
the firmware shared by the whole WTN family, version 23.33 as of 2026.[^product][^changelog]

## Use in swimming

ALGE's 2026 aquatics catalogue builds its radio semi-automatic swimming system around the WTN:
a Timy3 WP as the timer, a radio start, one WTN-PB push button per lane, and a D-LINE board fed
through a WTN-DB, for up to eight lanes.[^cat2026] The 2017 general catalogue names the D-LINE
and the GAZ5 as the boards the receiver serves.[^cat2017] In this arrangement the board needs
only mains power at its position, or a battery, and no cable back to the timing desk.[^dline]

## History

ALGE has not published an introduction date. The WTN family's firmware history, which begins in
March 2013, already names the WTN-DB in June 2013, when version 13.61 fixed board data that had
not been reaching it and 13.63 had it report its version through the board interface.[^changelog]
The held English manual is version E23-11-02, and its declaration of conformity is dated
12 November 2016.[^manual]

## Documentation discrepancies

The ALGE documents contradict each other, or themselves, on these points:

- The safety page of the manual places the WTN in a "4.2 GHz" band. The technical data, the
  leaflet and the product page all give 2.4 GHz, and the same transposed figure appears in ALGE's
  e-Start manuals.[^manual][^leaflet][^product]
- The manual's power section writes "100 W" in one place where 100 mW is meant.[^manual]
- The update section's closing warning, not to switch the unit off for two minutes after an
  update, names the WTN-WS rather than the WTN-DB, apparently carried over from that
  manual.[^manual]
- The manual's pin list leaves the label of the fourth line, the RS-232 data line, blank.[^manual]
- ALGE's 2017 general catalogue and its 2015 athletics start-device brochure label the radio push
  button used for a recaller as "WTN-DB"; the device meant is the
  [WTN-PB](../../swimming/semi-automatic/pushbutton/alge-wtn-pb.md).[^cat2017][^athl2015]
- The product page lists "15 adjustable teams" in its frequency row, while the manual and leaflet
  give 16 frequencies; the page has put the team count in the frequency row.[^product][^manual]

## Care and maintenance

The manual's general instructions ask for the plugs and connections to be checked before use and
for any damaged lead to be replaced at once. It allows cleaning only with a soft cloth on the
outside of the case, and rules out detergents, a wet cloth, immersion, a hose and a pressure
washer.[^manual] It also asks for the radio link to be checked on the LED before the WTN-DB is put
to use.[^manual]

## Specifications

| Item | Value |
|---|---|
| Band | 2.4 GHz, 16 selectable frequencies |
| Teams | 15 (nine single, six joint), plus a test position |
| Transmit power | 10 mW, or 10–100 mW adjustable; 10 mW factory setting |
| Range | About 350 m in line of sight |
| Board interface | RS-232, 2400–19,200 baud (2400 factory), 8N1, ASCII |
| Connector | 4-pin Amphenol: 1 supply in, 2 ground, 3 unused, fourth line RS-232 data |
| Supply | 5–24 VDC from the board, 24 mA at 12 V; or battery on cable `292-05` |
| Case | Plastic, internal antenna, clamp for the board case |
| Dimensions | 145 × 90 × 75 mm |
| Weight | 198 g |

Sources: the manual for the radio, interface, connector and supply figures; the product page for
the dimensions and weight.[^manual][^product]

## Part numbers and accessories

This section lists the parts ALGE names for use with the receiver.

| Part | Description |
|---|---|
| `WTN-DB` | The receiver[^product] |
| [`292-05`](../accessories/alge-cable-292.md) | Cable for running the receiver from an external battery[^leaflet] |
| [`324-1.5`](../accessories/alge-cable-324.md) | Cable from a PS-KP to a D-LINE and a radio unit on its Amphenol socket[^dline] |
| [`PS-KP`](../accessories/alge-ps-kp.md) | Battery pack for a D-LINE[^dline] |
| [`WTN`](../../swimming/accessories/alge-wtn.md) | Stand-alone radio unit, needed to change the receiver's settings or load firmware[^manual] |

## See also

- [WTN](../../swimming/accessories/alge-wtn.md): the radio network the receiver belongs to
- [WTN-WS](../../swimming/accessories/alge-wtn-ws.md): the anemometer link, also powered from a board
- [D-LINE](../scoreboard/alge-d-line.md) and [GAZ5](../scoreboard/alge-gaz5.md): the boards it serves
- [Timy](../../swimming/timers/alge-timy.md): the timer with the radio built in
- [Scoreboard control](index.md): the overview of devices between a timer and a board
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer

## References

[^manual]: [ALGE-Timing, Wireless Timing Network for Display Boards manual](https://alge-timing.com/downloads/userGuides/WTN-DB-BE.pdf) (Version E23-11-02).
[^leaflet]: [ALGE-Timing, Wireless Timing Network WTN-DB for Display Boards](https://alge-timing.com/downloads/leaflets/WTN-DB-PE.pdf) (leaflet, undated).
[^product]: [ALGE-Timing, WTN-DB](https://alge-timing.com/en/product/1980/wtn-db) (product page, as of December 2026).
[^wtn]: [ALGE-Timing, Wireless Timing Network WTN manual](https://alge-timing.com/downloads/userGuides/WTN-BE.pdf) (Version E26-02-18), 5.1, 5.3 and 7.3.
[^changelog]: [ALGE-Timing, Changes for the WTN Family](https://alge-timing.com/alge/download/uC/Change_WTN.txt) (firmware history, 2013–2023).
[^timy3]: [ALGE-Timing, Timy3 General](https://alge-timing.com/downloads/userGuides/Timy3-Allgemein-BE.pdf) (Version E25-03-10), section 6.
[^dline]: [ALGE-Timing, Manual D-LINE / D-SAT](https://alge-timing.com/downloads/userGuides/D-LINE-BE.pdf) (Version E240226), 4.2.2.
[^cat2017]: [ALGE-Timing, The Sports Timing Experts](https://www.alge-timing.fi/images/ALGE-yleisesite_eng.compressed.pdf) (general catalogue, 2017), pp. 16, 19, 36 and 84.
[^cat2026]: [ALGE-Timing, Aquatic Sports](https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf) (catalogue, June 2026), p. 3.
[^athl2015]: [ALGE-Timing, Start Devices for Track and Field](https://www.splitsecond.com.au/brochures/Athletics-Start-Devices-KE.pdf) (V1510.1, 2015).
