---
title: ALGE WTN-PB radio push button
description: >-
  The WTN-PB is the ALGE-Timing hand-held push button with a built-in WTN radio, used for
  semi-automatic finishes, false-start recalls and time-outs.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: WTN-PB
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`WTN-PB`'
  - label: Type
    value: 'Radio push button'
  - label: Network
    value: '[WTN](equipment/swimming/accessories/alge-wtn.md), 2.4 GHz, 16 frequencies, 15 teams'
  - label: Timing channels
    value: '`C0`–`C4`; `C1` after a reset'
  - label: Transmit power
    value: '10–100 mW, set from another WTN device'
  - label: Range
    value: 'About 350 m in line of sight'
  - label: Power
    value: 'One 1.5 V C cell; about 52 h at 20 °C, about 8 h at −20 °C'
  - label: Dimensions
    value: '185 × 50 × 45 mm'
  - label: Weight
    value: '186 g'
  - label: Introduced
    value: '2014 (first firmware support March 2014)'
  - label: Status
    value: 'Current'
maintenance: none
---

<!--
Research notes, ALGE WTN-PB. Surfaced 2026-11-23 while building out alge-wtn.md. Built out
2026-12-03.

Held (sources/vendors/alge-timing/), each read in full for its WTN-PB material:
- timers-consoles/alge-wtn-pb-manual-e23-11-02 (WTN-PB-BE.pdf, 8 pp.; CE declaration 12 November
  2016, R&TTE 1999/5/EC, EN 300 328 v1.7.1 and v1.9.1). 1: device list WTN, Timy3 WP, PR1aW,
  WTN-DB, WTN-WS, WTN-PB, Bang W, E-Start W (the text extraction keeps the list); the paragraph
  after it describes the WTN-DB, copied from that manual; EU 10 mW, USA 100 mW; boilerplate puts
  WTN at "4.2 GHz". 2: a plastic transport lock sits under the battery cover and comes out before
  first use, to be put back for transport; take the battery out if the unit will be idle a long
  time. 3.1: short press on, both LEDs blink green; 5 s hold off, both LEDs steady red. 3.2: hold
  the button for 5 s while switching on, both LEDs go green, release, the channel is C0, then
  presses count up (one press C0, two C1 and so on); 5 s without a press returns to normal and the
  channel is kept through power cycles. 3.2.1 repeats the C0 route; 3.2.2 says a 10 s hold at
  switch-on, LEDs steady red, gives channel 1, which is the same gesture 3.4 calls a factory reset
  (to C1). 3.3: 15 teams, nine single (1-9) and six common (A-F); rotary switch inside the battery
  compartment so it cannot be moved by accident; battery must come out to reach it; small
  screwdriver supplied; position 0 is factory test only. 3.4: a short press in normal mode fires
  an impulse. 4: upper LED steady red on trigger, steady green when the channel is free again,
  back to battery display after 3 s (blinking green full, orange half, red nearly empty); lower
  LED the RSSI of the nearest neighbour (off none, red poor, orange connected, green good).
  5: one 1.5 V C cell, cover unscrews at the bottom; remove for long storage against leakage;
  about 52 h at 20 C, about 8 h at -20 C.
- timers-consoles/alge-timy-tracktimer-manual-e23-11-02: TrackTimer is for mass-start races
  finishing in lanes (athletics, swimming); wired use needs a TIDO docking station or MC9; section
  3.2 is a drawing of swimming or athletics with WTN-PBs; section 4: from four lanes the Timy3's WTN
  menu has to use socket mode, up to nine channels, socket times prefixed "t"; set the same team on
  every device; WTN > SOCKET, the neighbour count shows the WTN-PBs in the team; press lane 1's
  button, then lane 2's and so on to enumerate them ("1 SOCKET", "2 SOCKET"); they then sit on
  channels 0 to n-1 and the channel usage menu maps them; the e-Start W cannot be a socket device.
- timers-consoles/alge-timy3-general-manual-e25-03-10: 9.3.7 channel usage maps sockets T1, T2...
  to channels; 9.9.5 socket mode, nine channels, "t" marker; 6.2 update all WTN devices after a
  timer update.
- start-systems/alge-bang2-manual-e23-11-14 (and German d23-11-15): BANG2 takes a radio false start
  from an e-Start W or WTN-PB so the recaller is not tied to a cable; start is always a C0 pulse, a
  second C0 or a pulse on the false-start channel within 5 s gives the false-start signal, and no
  false start without a start first; 2.7.6 false-start channel default C4; 2.7.7 team default 1,
  the WTN-PB must share team and channel; all WTN devices on one team.
- catalogs-brochures/alge-general-catalogue-2017: p. 36 WTN-PB data (team and channel adjustable;
  C0 start, C1 finish, C2-C4; two status LEDs; internal C cell for about 50 h); p. 16 BANG CW takes
  a radio false start (labelled "WTN-DB"); p. 18 the start judge can trigger only the false-start
  signal with a WTN-PB; p. 19 recaller button (labelled "WTN-DB"); p. 39 athletics with a WTN-PB
  for false start; pp. 82-84 show jumping time-out button (judge moves freely); p. 93 swimming:
  WTN new to swimming, one WTN-PB per lane on its own channel, up to eight lanes, several boards on
  the Timy3 WP, ranking printed at the finish.
- catalogs-brochures/alge-aquatic-sports-catalogue-swimming-ke-2026: p. 3 radio semi-automatic
  system, one WTN-PB per lane with its own channel, up to eight lanes, board on the Timy3 WP;
  system list includes BANG2, BANG-HS, e-Start W, WTN-PB for finish, D-LINE, WTN-DB; p. 18 water
  polo list includes WTN and WTN-PB; p. 21: radio push buttons start and stop the time
  in wireless semi-automatic systems, one per lane plus one more for the start.
- catalogs-brochures/alge-athletics-start-devices-brochure-v1510.1 and alge-bang2-leaflet-v200601:
  a WTN-PB lets the recaller trigger the false-start signal; BANG CW takes it by radio; the brochure also has
  a recaller button labelled "WTN-DB".
- catalogs-brochures/alge-wtn-leaflet: WTN-PB section, 2.4 GHz, can act as a hub, same radio data
  as the family. alge-timy3-product-leaflet: WTN-PB in the family list.
- start-systems/alge-e-start-w-manual-e23-10-31: WTN-PB in the device list.
Web (read 2026-12-03):
- alge-timing.com/en/product/759/wtn-pb: 2.4 GHz, 15 teams, 10 mW or 10-100 mW, about 350 m,
  C0 start, C1 finish, C2-C4, two status LEDs, C cell about 50 h at 20 C, LR14 alkaline,
  waterproof plastic case (no IP rating stated), 185 x 50 x 45 mm, 186 g; delivered with tool
  "F-WERKZ. 1"; schematics for athletics (false start), swimming (semi-automatic), water polo,
  rally; manuals in English, German, Dutch and Russian; firmware is the family file 23.33,
  loaded by Install-Manager over RS-232 or by a Timy3 over radio. No article number beyond the
  name.
- alge-timing.com/alge/download/uC/Change_WTN.txt: 14.31 (5 March 2014) first WTN-PB support;
  14.41 (8 April 2014) channel settable in software, red LED no longer blinks on remote commands;
  14.42 (22 April 2014) the PB fires a trigger in configuration mode, counting past C4 wraps to
  C0; 14.51 (22 May 2014) fixes, delay time can no longer be zero; 14.71 (14 July 2014) small
  changes; 14.A1 (22 October 2014) per-channel delay for WTN-PB, e-Start and PR1aW (C0's had been
  used for all); 15.21 (9 February 2015) every channel usable for socket enumeration; 15.71
  (3 July 2015) a reset WTN-PB or e-Start W goes back to the standard 0.1 s delay; 18.21
  (February 2018) a start-up crash that lost socket enumeration fixed.
- alge-swimusa.com/systems/: served as a binary on 2026-12-03; the WTN article's reading of
  2026-11-23 (one WTN-PB per lane plus one for the start) agrees with the 2026 catalogue, which is
  cited instead.
Maintenance checklist (3 December 2026): manual sections 2 and 5 and its cleaning boilerplate were
read. The only care advice is cleaning with a soft cloth and taking the battery out before a long
idle spell, with no interval; the "check connections and plugs" boilerplate is about mains-powered
devices and the WTN-PB has neither. Product page and catalogues give none. So maintenance: none.
Discrepancies: battery 52 h (manual) against about 50 h (product page, 2017 catalogue); 10 s hold
called "channel 1" (3.2.2) and "factory reset" (3.4); the manual's section 1 describes the WTN-DB;
catalogue and brochure call the recaller button "WTN-DB"; 15 teams against 16 frequencies.
Not established: waterproof rating; whether a WTN-PB could serve as a backup button beside
touchpads on an ALGE TM-SWIM (no ALGE document shows it); FCC identifier.
-->

The `WTN-PB` is a hand-held push button made by [ALGE-Timing](../../../../vendors/alge-timing.md)
with a [WTN](../../accessories/alge-wtn.md) (Wireless Timing Network) radio inside it. A press
sends a timing impulse on one of five channels to a timer on the same network, so the button needs
no cable.[^manual][^product] In swimming ALGE sells it for radio semi-automatic timing, with one
button for each lane; in other sports it is used for false-start recalls and
time-outs.[^cat2026][^cat2017] Firmware support for it first appeared in March 2014, and ALGE
still sells it.[^changelog][^product]

## Role in the timing system

The button only sends impulses; they are received by a timer on the WTN network, normally a
Timy3 W or WP with the radio built in, or a timer cabled to a stand-alone WTN unit.[^manual][^tracktimer]
Each button is set to a timing channel: ALGE treats `C0` as the start, `C1` as the finish, and
`C2` to `C4` as further channels.[^product][^cat2017] Like every WTN device it also relays traffic
for the rest of the network, which ALGE describes as using it as a hub.[^product][^wtnleaflet]

The general background on backup and semi-automatic buttons, and on how a button time is used
when a touchpad fails, is on the [pushbuttons overview](index.md).

## Design

The button is a single red key on a waterproof plastic body, 185 × 50 × 45 mm and 186 g, with two
LEDs. The battery compartment is at the bottom, under a screw-off cover.[^manual][^product] ALGE
does not publish a waterproof rating.[^product]

The team switch is inside the battery compartment, where it cannot be turned by accident. Reaching
it means taking the battery out, and ALGE supplies a small screwdriver for it, listed as
`F-WERKZ. 1` in the scope of delivery.[^manual][^product] New units ship with a plastic transport
lock under the battery cover, which is removed before first use and refitted when the button is
shipped.[^manual]

## Operation

A short press switches the button on, and both LEDs blink green. Holding the key for 5 seconds
switches it off, and both LEDs then stay red. Once it is on, each short press sends an
impulse.[^manual]

The channel is set at switch-on. Holding the key for 5 seconds while switching on lights both
LEDs green; after release the button is on `C0`, and further presses step through the channels,
one press for `C0`, two for `C1` and so on. Five seconds without a press ends the setting, and the
channel is kept when the button is switched off.[^manual] Holding the key for 10 seconds while
switching on resets the button to its factory setting, channel `C1`.[^manual] Firmware 14.42 made
the count wrap from `C4` back to `C0`.[^changelog]

The upper LED shows triggering: it stays red while the channel is triggered, turns green when the
channel is free again, and after 3 seconds returns to showing the battery, blinking green when it
is full, orange at half and red when nearly empty. The lower LED shows the signal strength of the
nearest WTN device. It is off with no partner in range and blinks red, orange or green as the
link goes from poor to good.[^manual]

## Teams

The rotary switch selects one of the 15 WTN teams. Teams 1 to 9 are single teams, each on its own
frequency, for networks that must not talk to each other. Teams A to F are common teams that share
a channel and may carry each other's traffic, though each ignores data meant for another team.
Position 0 is a factory test setting with no use in the field.[^manual] Every device in one
system (timer, start equipment and buttons) must share one team.[^bang2][^tracktimer]
The [WTN article](../../accessories/alge-wtn.md) covers teams, frequencies and transmit power for
the whole family.

## Battery

The button runs on one 1.5 V C cell. ALGE's manual gives about 52 hours at 20 °C and about
8 hours at −20 °C; the product page and the 2017 catalogue round the first figure to about
50 hours.[^manual][^product][^cat2017] The product page names an alkaline cell.[^product] The
manual advises taking the cell out of a button that will not be used for a long time, so that it
cannot leak.[^manual]

## Use in swimming

ALGE's 2017 general catalogue introduced the WTN to swimming as a radio semi-automatic system in
which each lane has its own WTN-PB on its own timing channel, for up to eight lanes, with a
Timy3 WP printing the ranking as the swimmers finish and driving one or more display boards.[^cat2017]
The 2026 aquatics catalogue offers the same system and adds that one more button is needed for the
start. Its system list pairs the buttons with a BANG2 speaker, a BANG-HS headset, an e-Start W
start pistol, and a [D-LINE](../../../common/scoreboard/alge-d-line.md) board fed by a
[WTN-DB](../../../common/scoreboard-control/alge-wtn-db.md) receiver.[^cat2026]

The timer runs ALGE's TrackTimer program for this, which handles a mass start with a separate
finish trigger for each lane. With four or more buttons the Timy3's radio has to be switched to
socket mode, which supports up to nine channels. In that mode the timer learns the buttons one at
a time: each lane's button is pressed in lane order, the timer counts them as sockets, and the
channel-usage menu then maps each socket to a channel. Times taken this way carry a `t`
prefix.[^tracktimer][^timy3] Firmware 15.21 of February 2015 allowed every channel to be used for
this enumeration.[^changelog]

The wired alternative is the [023-02](alge-023-02.md) push button on a cable.[^cat2026]

## Other uses

ALGE's start-device material shows the WTN-PB as the recaller's button, mostly in athletics. A
[BANG2](../../external-speaker/alge-bang.md) speaker sounds a false start if, within 5 seconds of
the start, it receives either a second `C0` pulse or a pulse on its false-start channel, which is
`C4` by default; a button on that channel and team therefore works as a cordless recall. The BANG2
will not sound a false start unless a start came first.[^bang2][^athl2015] In show jumping and water
polo ALGE lists the button for time-outs, where the judge can carry it.[^cat2017][^cat2026]

## History

The WTN family's firmware history first mentions the WTN-PB in version 14.31 of 5 March 2014.
Later 2014 versions let the channel be set in software, stopped the red LED blinking on remote
commands, and gave each channel its own radio delay; previously the `C0` delay had been applied
to all of them. Version 15.71 of July 2015 returns a reset button to the standard 0.1 s
delay.[^changelog] The held English manual is version E23-11-02, and its declaration of conformity
is dated 12 November 2016.[^manual]

## Documentation discrepancies

ALGE's documents disagree on these points:

- The manual gives a battery life of 52 hours at 20 °C; the product page and the 2017 catalogue
  give about 50 hours.[^manual][^product][^cat2017]
- In the manual, a 10-second hold at switch-on is described once as setting channel 1 and once as a
  factory reset. The two descriptions agree in effect, since the reset sets `C1`.[^manual]
- The manual's general description, after listing the WTN devices, goes on to describe the
  WTN-DB display-board receiver, apparently carried over from that manual. Its safety page also
  puts the WTN at "4.2 GHz" where the technical documents give 2.4 GHz.[^manual][^wtnleaflet]
- ALGE's 2017 general catalogue and its 2015 athletics start-device brochure label the recaller's
  radio button "WTN-DB"; the button described is the WTN-PB.[^cat2017][^athl2015]

## Care and maintenance

The manual's general instructions allow cleaning only with a soft cloth on the outside of the case,
and rule out detergents, immersion, a wet cloth, a hose and a pressure washer.[^manual] Its only
other care advice is to remove the battery before a long period out of use, and to refit the
transport lock when the button is shipped.[^manual] Neither the manual nor the product page gives
an interval for any task.

## Specifications

| Item | Value |
|---|---|
| Band | 2.4 GHz, 16 frequencies |
| Teams | 15 (nine single, six common), plus a factory test position |
| Transmit power | 10 mW, or 10–100 mW adjustable from another WTN device |
| Range | About 350 m in line of sight |
| Timing channels | `C0`–`C4`; `C1` after a factory reset |
| Indicators | Two LEDs: trigger and battery; link strength |
| Battery | One 1.5 V C cell (alkaline); about 52 h at 20 °C, about 8 h at −20 °C |
| Case | Waterproof plastic, no rating published |
| Dimensions | 185 × 50 × 45 mm |
| Weight | 186 g |

Sources: the manual for the controls, channels, LEDs and battery; the product page and leaflet for
the radio figures, dimensions and weight.[^manual][^product][^wtnleaflet]

## Part numbers and accessories

This section lists the parts ALGE names for use with the button.

| Part | Description |
|---|---|
| `WTN-PB` | The radio push button[^product] |
| [`F-WERKZ. 1`](../../../common/accessories/alge-f-werkz-1.md) | Small screwdriver for the team switch, supplied with the button[^product][^manual] |
| [`WTN`](../../accessories/alge-wtn.md) | Stand-alone radio unit for a timer without built-in radio[^tracktimer] |
| [`023-02`](alge-023-02.md) | Wired push button, the cabled alternative[^cat2026] |

## See also

- [Pushbuttons](index.md): the overview of backup and semi-automatic buttons
- [WTN](../../accessories/alge-wtn.md): the radio network the button belongs to
- [Timy](../../timers/alge-timy.md): the timer that receives its impulses
- [BANG](../../external-speaker/alge-bang.md): the speaker system that takes its false-start signal
- [WTN-DB](../../../common/scoreboard-control/alge-wtn-db.md): the board receiver in the same system
- [ALGE-Timing](../../../../vendors/alge-timing.md): the manufacturer

## References

[^manual]: [ALGE-Timing, Wireless Timing Network Push Button manual](https://alge-timing.com/downloads/userGuides/WTN-PB-BE.pdf) (Version E23-11-02).
[^product]: [ALGE-Timing, WTN-PB](https://alge-timing.com/en/product/759/wtn-pb) (product page, as of December 2026).
[^wtnleaflet]: [ALGE-Timing, Wireless Timing Network WTN](https://alge-timing.com/downloads/leaflets/WTN-PE.pdf) (leaflet, undated).
[^changelog]: [ALGE-Timing, Changes for the WTN Family](https://alge-timing.com/alge/download/uC/Change_WTN.txt) (firmware history, 2013–2023).
[^tracktimer]: [ALGE-Timing, Timy TrackTimer](https://alge-timing.com/downloads/userGuides/Timy-TrackTimer-BE.pdf) (Version E23-11-02), sections 2–4.
[^timy3]: [ALGE-Timing, Timy3 General](https://alge-timing.com/downloads/userGuides/Timy3-Allgemein-BE.pdf) (Version E25-03-10), 9.3.7 and 9.9.5.
[^bang2]: [ALGE-Timing, Speaker System BANG2 manual](https://alge-timing.com/downloads/userGuides/BANG2-BE.pdf) (Version E23-11-14), 2.1 and 2.7.6–2.7.7.
[^cat2017]: [ALGE-Timing, The Sports Timing Experts](https://www.alge-timing.fi/images/ALGE-yleisesite_eng.compressed.pdf) (general catalogue, 2017), pp. 16, 18–19, 36, 82–84 and 93.
[^cat2026]: [ALGE-Timing, Aquatic Sports](https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf) (catalogue, June 2026), pp. 3, 18 and 21.
[^athl2015]: [ALGE-Timing, Start Devices for Track and Field](https://www.splitsecond.com.au/brochures/Athletics-Start-Devices-KE.pdf) (V1510.1, 2015).
