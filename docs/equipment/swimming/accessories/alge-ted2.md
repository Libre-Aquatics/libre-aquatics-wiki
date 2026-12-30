---
title: ALGE TED2 radio system
seoTitle: ALGE TED2 long-range timing radio
description: >-
  The TED2 is an ALGE-Timing 433 MHz radio pair with a GPS-set clock in each unit. It sends time
  stamps or display data up to 4.5 km, mainly outside swimming.
tags:
  - Equipment
  - Timing
infoboxTitle: TED2
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`TED2-TX` (transmitter), `TED2-RX` (receiver)'
  - label: Type
    value: Long-range timing radio
  - label: Connection
    value: 'Two banana timing channels, banana RS232, USB-C, BNC antenna'
  - label: Dimensions
    value: '152 × 81 × 40 mm without antenna'
  - label: Weight
    value: '320 g without antenna'
  - label: Power
    value: 'Internal Li-ion battery, 3.6 V, 10.4 Wh; charged over USB-C'
  - label: Predecessor
    value: '[TED](equipment/swimming/accessories/alge-ted.md), not compatible'
  - label: Manual
    value: TED2 manual, Version E25-04-10
    href: 'https://alge-timing.com/downloads/userGuides/TED2-BE.pdf'
maintenance:
  - task: Inspect every connection and plug for damage
    intervals: [before-use]
    cite: [manual]
    note: A damaged connection wire has to be replaced at once, by an authorized electrician.
---

<!--
Research notes, ALGE TED2. Stub created 2026-12-11; built out 2026-12-29.

Scope: ALGE lists the TED2 under winter sports, cycling and motor sport on its product page. Its
rowing and flatwater canoeing pages also use it. ALGE's swimming and open water pages and the
swimming section of the general catalogue (D-250107) do not mention it, and neither does the 2026
aquatic catalogue held locally. The page is filed beside the WTN because the wiki has no general
radio section.

Maintenance: the English manual E25-04-10, p. 2, asks for a look at the connections and plugs before use and
says who may replace a damaged wire; that is the one task here. The manual gives a cleaning method with no
interval, so cleaning is not a task. The leaflet V E-230511, the general catalogue pages and the product pages add
nothing on care.

Discrepancies between ALGE's own documents:
  - Memory: 7,000 (leaflet, catalogue) or 6,900 (manual, product page).
  - Charging: 3 h (leaflet, product page), 4 h (catalogue), and both 4 h and 2.5 h in the
    manual's one table.
  - Running time of 24 h and 12 h: at -20 C in the leaflet and catalogue, at +20 C in the manual
    (the German edition prints the plus sign, so the minus is probably an error; inferred).
  - Measuring range: the manual's table ends 5.9999 seconds, a misprint for the leaflet's 59.9999.
  - The manual counts the GPS as shut off after synchronization on battery from firmware V21.C1.
    That number is older than the first entry in the public log (V23.11), so earlier firmware
    existed; what hardware it ran on is not stated.
  - Firmware V26.41 (27 April 2026) changes the transmission scheme and drops the need for the two
    units to be synchronized. The manuals held are older (April 2025; Spanish edition 30 January
    2026) and do not describe it.
  - The product page heads the TX variant with the receiver's wording; a page error.
  - The manual says the TED2 works with the OPTIcx by impulse for the start only, while the OPTIc3
    manual E25-10-14, 10.2.1, connects the receiver by USB and sends data.

FIS: the list gives ALG.092.23 (TX) and ALG.093.23 (RX) in the timer group, next review 2031. The
.23 ending is probably the year; inferred. The catalogue (p. 129 as printed, PDF p. 130) gives level
3 as the ceiling at FIS races. The FIS booklet 2.67, section 5, allows cable-free timing at levels 3 and 4.

Patent: the manual calls the triple transmission patent pending. No ALGE filing was found in a web
search; Espacenet was not searched.

Dealers: HS Sports (UK) and Vola (France) list the pair. Not cited.

Not established: introduction date (declarations of conformity 25 January 2023, first logged
firmware 31 January 2023, FIS numbers ending .23, leaflet 11 May 2023 and archived 29 September
2023); any use at a swimming meet; antenna gain.

Sources, all read 2026-12-29:
  - Manual E25-04-10, https://alge-timing.com/downloads/userGuides/TED2-BE.pdf
  - German and Spanish editions, TED2-BD.pdf (D25-04-10) and TED2-BES.pdf (ES30-01-2026)
  - Leaflet V E-230511, https://alge-timing.com/downloads/leaflets/TED2_PE.pdf
  - Product pages 2209 (system), 2210 (TX), 2211 (RX)
  - Firmware log, https://alge-timing.com/alge/download/uC/Change_TED2.txt
  - Time.NET 2 log, https://alge-timing.com/alge/download/software/HistoryTimeNET2.txt
  - General catalogue, English, D-250107,
    https://alge-timing.com/downloads/leaflets/ALGE-Catalog_KE.pdf
  - OPTIc3 manual E25-10-14 (held)
  - FIS homologated list and FIS Timing Booklet Alpine 2.67 (16 June 2026)
-->

The TED2 is a long-range timing radio made by [ALGE-Timing](../../../vendors/alge-timing.md) of
Lustenau, Austria. It is a pair of units, the `TED2-TX` transmitter and the `TED2-RX`
receiver, using the 433 MHz band, with a rated range of 4.5 km at full power.[^manual][^product] Each
unit contains its own clock, set by GPS, so the transmitter records the time of an impulse itself
and sends that time by radio, along with a channel and a bib number.[^leaflet] ALGE documents the
TED2 for skiing, cycling, motor sport, rowing and canoeing. Its swimming
and open water pages do not mention it.[^product][^rowing][^canoe][^catalogue]

See the [timers overview](../timers/index.md) for the shared background on timing consoles.

## Role in the timing system

The TED2 replaces the cable between a distant start or intermediate point and the timer at the
finish. A photocell, start gate or push button plugs into the transmitter, and the receiver passes
the result to a [Timy3](../timers/alge-timy.md) or a PC.[^leaflet][^rowing] The same link can carry
display data from an ALGE timer to a [D-LINE](../../common/scoreboard/alge-d-line.md)
board.[^leaflet]

ALGE's other radio system, the [WTN](alge-wtn.md), works at 2.4 GHz and reaches about 350 m at its
10 mW factory setting.[^wtn] ALGE rates the TED2 at up to 1.5 km on the same power, with a clear
line of sight.[^manual]

## Use in aquatic sports

ALGE's aquatic examples for the TED2 are boat races. In its basic rowing system, a push button at
the start sounds the [STB1](../starter/alge-stb1.md) start beepers and triggers the transmitter.
At the finish, the receiver starts a Timy3 WP, and eight push buttons on an
[MC9](alge-mc9.md) adapter time the lanes.[^rowing] The canoeing pages show the same arrangement
and a version with intermediate times.[^canoe]

Swimming is different. The product page does not list aquatics among the TED2's sports, and the
swimming section of ALGE's general catalogue does not mention it.[^product][^catalogue] The
catalogue's open water layout is built around touchpads, a
Timy3 WP and an [OPTIc3](../../common/photo-finish/alge-optic3.md) or
[IDCam](../../common/photo-finish/alge-idcam.md) camera, also without a TED2.[^catalogue] For
radio timing in the pool the same catalogue uses the WTN.[^catalogue]

Indoor use has a practical limit. Under the April 2025 manual a unit has to be synchronized before
it will process impulses. Where a building blocks the GPS signal, the user either takes the unit
outside to synchronize it or enters the time by hand and starts the clock with an impulse on
channel C0.[^manual]

## Design and hardware

The two units have the same size and weight. The transmitter has a green cover and the receiver a
red one.[^manual] The housing is splash-proof plastic in a silicone sleeve, with a 12-key membrane
keypad and a 128 × 64 pixel OLED display.[^manual]

The clock is a temperature-compensated quartz that corrects its own drift while GPS is received.
On battery the GPS switches off after synchronization to save energy, so the correction only runs
on external power. ALGE asks for at least 30 cm between units, because they can disturb each
other's GPS reception.[^manual]

## Operation

A time stamp consists of a channel number, a time of day and a bib number typed on the keypad;
if no bib is typed, a running number takes its place.[^leaflet] A bib can be entered at either end. A transmitter has two
channels, which can be assigned any number from C0 to C9, and one receiver can take all ten from
several transmitters.[^leaflet][^manual]

The transmitter sends every time three times, which takes 2.1 seconds at most. When the first
transmission gets through, the receiver can also put out a plain impulse exactly 0.1 s after the
original, for older timers. ALGE describes the impulse output as less secure, since a missed
impulse cannot be sent again and carries no bib number.[^manual] Missed time stamps can be re-sent
from the transmitter's memory.[^manual]

Transmitter and receiver must be set to the same one of 139 radio channels, numbered 0–138; the
default is 99. A field test sends for 60 seconds while the receiver shows the signal
strength.[^manual] Power is 10 mW as delivered and adjustable from 5 to 500 mW. The manual states
that up to 10 mW is licence-free in the EU and that higher settings may need a licence or be
forbidden, depending on the country.[^manual]

Firmware V26.41, dated 27 April 2026, changed this scheme. The first transmission now carries a
sequential number, the trigger data follows in the second and third, and the transmitter and
receiver no longer need to be synchronized with each other.[^firmware] The April 2025 manual
predates that change.

## Connections

This section covers the ways the receiver passes times on. The TED2 cannot exchange data with the
first [TED](alge-ted.md); ALGE gives the reason as the TED2's use of time of day and bib numbers.[^manual]

- Timy2 or Timy3, as data: cable [`319-03`](../../common/accessories/alge-cable-319.md) with the
  PC-Timer, Backup and Stopwatch programs.[^manual]
- Timy, compatibility mode: cable [`327-02`](../../common/accessories/alge-cable-327.md) with the
  receiver set to TED-RX, for the other Timy programs.[^manual]
- Older timers: a [`000`-series cable](../../common/accessories/alge-cable-000.md) for each
  channel, impulse only.[^manual]
- PC: USB-C, seen by the computer as a serial port. Windows 7 and older need a driver; on later
  versions the [MT1 USB driver](../../../software/timing/alge-mt1-usb-driver.md) only corrects the
  displayed name.[^manual]
- OPTIc3 photo-finish camera: start times by USB.[^optic3]

[Time.NET 2](../../../software/meet-management/alge-time-net.md) has listed the TED2 as a timing
device since June 2023.[^timenet] Firmware is loaded from a PC with ALGE's
[Firmware Updater](../../../software/timing/alge-firmware-updater.md).[^manual]

## FIS homologation

The International Ski and Snowboard Federation (FIS) lists both units as homologated timers, with
numbers ALG.092.23 for the transmitter and ALG.093.23 for the receiver, due for review in
2031.[^fis] The listing does not cover the radio link: FIS states that wireless timing falls
outside its homologation, and it permits timing without a start-to-finish cable only at
competition levels 3 and 4, apart from cases of force majeure.[^fisbook] ALGE's catalogue likewise names level 3 as the highest FIS
race level for the TED2.[^catalogue]

## History

ALGE does not give a launch date. The declarations of conformity for both units are dated 25
January 2023, and the public firmware log opens six days later with a version for "TED2
Ref.2".[^manual][^firmware] The leaflet is from May 2023.[^leaflet]

## Care and maintenance

The manual asks the user to inspect the connections and plugs before each use. A damaged connection
wire has to be replaced immediately, and only by an authorized electrician.[^manual]

For cleaning, it allows only a smooth cloth on the outside of the case and warns against detergents,
hoses, pressure washers and immersion. It does not say how often to clean the unit.[^manual]

## Specifications

ALGE's documents disagree on the memory size, charging time and battery conditions, and the table
gives each version.

| | |
|---|---|
| Radio band | 433.0625–434.7875 MHz, 139 channels, 12.5 kHz grid[^manual] |
| Transmit power | 10 mW standard, adjustable 5–500 mW[^manual] |
| Range, clear line of sight | Up to 1.5 km at 10 mW; up to 4.5 km at 500 mW[^manual] |
| Timing resolution | 1/10,000 s[^manual] |
| Timing channels | 2 per unit, assignable to C0–C9[^manual] |
| Memory | 6,900 times (manual) or 7,000 (leaflet)[^manual][^leaflet] |
| RS232 | 9600 baud for times, 2400 baud for display data[^manual] |
| Battery | Li-ion, 3.6 V, 10.4 Wh[^manual] |
| Running time, one impulse a minute | Transmitter 24 h, receiver 12 h; at 20 °C (manual) or −20 °C (leaflet)[^manual][^leaflet] |
| Charging time | About 3 h (leaflet); both 4 h and 2.5 h in the manual[^leaflet][^manual] |
| Operating temperature | −20 to +65 °C[^manual] |
| Dimensions | 152 × 81 × 40 mm without antenna[^manual] |
| Weight | 320 g without antenna[^manual] |

## Part numbers and accessories

Each unit is supplied with an antenna, a USB cable and a power supply.[^tx][^rx]

| Part | Description |
|---|---|
| `TED2-TX` | Transmitter[^tx] |
| `TED2-RX` | Receiver[^rx] |
| [`BNC-ANT`](alge-bnc-ant.md) | Antenna, supplied[^tx] |
| [`USB-AC`](../../common/accessories/alge-usb-ac.md) | USB cable, supplied[^tx] |
| [`PS-USB`](../../common/accessories/alge-ps-usb.md) | Power supply, supplied[^tx] |
| [`BNC-V5`](../../common/accessories/alge-bnc-v5.md) | Antenna extension[^product] |
| [`319-03`](../../common/accessories/alge-cable-319.md) | Cable, receiver to Timy3[^product] |
| [`327-02`](../../common/accessories/alge-cable-327.md) | Cable, receiver to Timy3 in compatibility mode[^product] |
| [`104-10`](../../common/accessories/alge-cable-104.md) | Cable, receiver to PC[^product] |
| [`105-10`](../../common/accessories/alge-cable-105.md) | Cable, PC to transmitter[^product] |
| [`P6-USB`](alge-p6-usb.md) | Thermal printer[^product] |
| [`KL-TED2`](../../common/accessories/alge-kl-ted2.md) | Case[^product] |

ALGE recommends an external supply such as the [PS12A](alge-ps12a.md) or
[PS-KP](../../common/accessories/alge-ps-kp.md) when the printer is connected.[^manual]

## See also

- [TED](alge-ted.md): the earlier 433 MHz radio system
- [WTN](alge-wtn.md): ALGE's 2.4 GHz radio network, used in swimming
- [MT1](../timers/alge-mt1.md): ALGE's GPS-set timer that sends times over the mobile network
- [Timers](../timers/index.md): the timers overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [ALGE-Timing, Radio System TED2 manual](https://alge-timing.com/downloads/userGuides/TED2-BE.pdf) (Version E25-04-10, April 2025).
[^leaflet]: [ALGE-Timing, Teledata TED2 leaflet](https://alge-timing.com/downloads/leaflets/TED2_PE.pdf) (V E-230511, May 2023).
[^product]: [ALGE-Timing, TED2 radio system](https://alge-timing.com/en/product/2209/ted2-radio-system) (product page, as of December 2026).
[^tx]: [ALGE-Timing, TED2-TX](https://alge-timing.com/en/product/2210/ted2-tx) (product page).
[^rx]: [ALGE-Timing, TED2-RX](https://alge-timing.com/en/product/2211/ted2-rx) (product page).
[^firmware]: [ALGE-Timing, History file for TED2](https://alge-timing.com/alge/download/uC/Change_TED2.txt).
[^catalogue]: [ALGE-Timing, general catalogue](https://alge-timing.com/downloads/leaflets/ALGE-Catalog_KE.pdf) (version D-250107), pp. 90–105, 129.
[^rowing]: [ALGE-Timing, Rowing](https://alge-timing.com/en/sports/aquatics/rowing) (schematics); catalogue p. 112.
[^canoe]: [ALGE-Timing, Flatwater Canoeing](https://alge-timing.com/en/sports/aquatics/flatwater-canoeing) (schematics).
[^wtn]: [ALGE-Timing, Wireless Timing Network WTN manual](https://alge-timing.com/downloads/userGuides/WTN-BE.pdf) (Version E26-02-18).
[^optic3]: ALGE-Timing, Photo Finish OPTIc3 manual (Version E25-10-14), 10.2.1.
[^timenet]: [ALGE-Timing, Time.NET 2 history](https://alge-timing.com/alge/download/software/HistoryTimeNET2.txt), version 2.3.6.1.
[^fis]: [FIS, Homologated timing equipment](https://www.fis-ski.com/DB/information/homologated-timing-equipment.html).
[^fisbook]: [FIS, Timing Booklet Alpine, Para Alpine](https://assets.fis-ski.com/f/252177/x/7e6bba2b44/timing_booklet_alpine_para_alpine.pdf) (Version 2.67, June 2026), section 5.
