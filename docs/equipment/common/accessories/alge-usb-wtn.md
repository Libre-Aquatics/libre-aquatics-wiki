---
title: ALGE USB-WTN adapter
description: "The USB-WTN is an ALGE-Timing USB adapter, first made to connect a WTN radio unit to a PC, now used to link ALGE timers and display boards to a computer."
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: USB-WTN
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`USB-WTN` (unit listed as `USB-WTN-F`)'
  - label: Type
    value: 'USB interface adapter'
  - label: Connection
    value: 'Mini USB to the PC; 25-pin D-sub socket; RS485 and display-board banana sockets'
  - label: Interfaces
    value: 'Two USB serial converters (RS232 and RS485 or display-board data)'
  - label: Driver
    value: '[FTDI](vendors/ftdi.md) USB serial driver'
  - label: Dimensions
    value: '75 × 65 × 35 mm (product page); 70 × 66 × 32 mm (manual drawing)'
  - label: Weight
    value: '88 g (product page); about 0.1 kg (manual)'
  - label: Power
    value: 'From the USB port'
  - label: Status
    value: 'Current'
  - label: Manual
    value: '[USB-WTN manual (E200228)](https://alge-timing.com/downloads/userGuides/USB-WTN-BE.pdf)'
maintenance:
  - task: Look over every connection and plug, and have an authorised electrician replace any damaged lead
    intervals: [before-use]
    cite: [manual]
---

<!--
Research notes, ALGE USB-WTN. Surfaced 2026-11-23 while building out alge-wtn.md. Built out
2026-12-08.

Held (sources/vendors/alge-timing/), each read in full for its USB-WTN material:
- accessories/alge-usb-wtn-manual-e200228 (USB-WTN-BE.pdf, 8 pp.; PDF created 28 February 2020).
  Pages 4-8 were rendered with PyMuPDF because the text extraction drops the drawings and the
  dimension figures. 1: a general adapter for many ALGE devices, first made to put a WTN on a PC
  over USB; ships with a USB-mini cable. Photo labels: 25-pin D-sub on one face, marked for a
  WTN on cable 280-xx; on the other face white and blue banana sockets (RS485), black and yellow
  sockets (labelled RS232 in the photo, "display board" by the switch text), a slide switch, a
  mini USB socket, and two LEDs (1: data on RS485 or the display line; 2: data on RS232). 2: no
  external supply; power is needed only for conversion to or from USB and then comes from the USB
  port. 3: Windows 7, 8 or 10 installs a driver automatically on first connection; two "USB
  Serial Port" COM entries appear and the user has to find out by testing which is RS232 and which
  RS485. 4: two USB converters; the switch moves one of them between the RS485 sockets (left) and
  the display-board sockets (right). 5 (drawings): 5.1 WTN on cable 280-xx, USB-mini cable to the
  PC; 5.2 TdC8001 direct on cable 302-02, or TdC8000/8001 on 280-XX to a WTN, radio to a second
  WTN, 280-XX to the USB-WTN; 5.3 Timy3 by radio to a WTN on the USB-WTN; 5.4 headed "Timy oder
  Timy2" (German "oder" left in) but the drawing shows a Timy3 again; 5.5 ASC3 start clock on
  280-XX to a WTN, radio to a WTN on the USB-WTN; 5.6 PC to a D-LINE by radio, the board fitted
  with a WTN-DB; 5.7.1 PC to D-LINE over RS485 from the white/blue sockets on cable 166-10;
  5.7.2 display-board data from the yellow/black sockets on cable 037-10; examples name D-LINE or
  GAZ5. 6: a port-to-port matrix with an asterisk for one-way paths, no direction given; weight
  about 0.1 kg; dimension drawing 70 mm (length), 66 mm (width), 32 mm (height).
  Matrix as read: USB to multiport RS232 both ways; USB to multiport RS485, multiport display,
  RS485 bananas and display bananas one way; RS485 bananas to multiport RS485 yes; RS485 bananas
  to display bananas, multiport RS232 and multiport display no. The display-banana row and column
  disagree: the row gives multiport RS232 yes and multiport display no, the column gives the
  opposite. Probably a shifted row; not resolved.
- timers-consoles/alge-wtn-manual-e26-02-18: 5.1 cable 280 carries display data, channels 0-4,
  delayed impulses over RS485 (and RS232 data for the Timy/Timy2); only one timer in a network
  should send display data; 5.1.1 a TdC needing RS232 uses cable 293-02; 7.3.1 280-XX is a 25-pin
  D-sub plug to socket cable for Timy, Timy2, TdC8000plus, TdC8000, TdC8001, Timer S4, 280-03 and
  280-09 at 3 m and 9 m; 7.3.2 283-02 is a 25-pin D-sub socket to 9-pin D-sub socket RS232 cable
  from a WTN to a PC, 2 m; 7.3.5 037-10 has green and black banana plugs, 10 m. No USB-WTN mention.
- catalogs-brochures/alge-general-catalogue-2017: p. 30 accessories, USB-WTN with mini-USB cable,
  an interface converter for many devices, first made for WTN to PC over USB (next to a
  separate isolating RS232 adapter); p. 108 artistic swimming and p. 109 diving system drawings
  with a Timy3 W per judge, a WTN and a USB-WTN to the results PC. Earliest held mention.
- catalogs-brochures/alge-aquatic-sports-catalogue-swimming-ke-2026: p. 17 diving results
  service, Timy3 W per judge, WTN, "Adapter USB-WTN", video wall and printer.
- scoreboards-displays/alge-gaz5-display-board-manual-e120911 4.1-4.3 and the GAZ4 manual
  E100930: 037-10 as the data line from a TdC, Timy or Timer S4 to the board. Used for the stub.
Web (read 2026-12-08):
- alge-timing.com/en/product/2233/usb-wtn: category Interfaces; uses listed as USB to WTN, USB to
  TDC (via WTN), USB to ASC3 (via WTN), PC to GAZ5/D-Line by RS232, the same by RS485, CKN to PC;
  plugs D-SUB F and USB; 75 x 65 x 35 mm; 88 g; PC side "USB-Micro"; delivery 1 x 280-03, 1 x
  USB-MINI cable, 1 x USB-WTN-F; accessories 067-02, WTN, TIDO, 145-05; downloads English and
  German manuals (no version shown) and an "FTDI Serial to USB" driver 2.12.36.4 for Windows 7, 8,
  10 and 11, to be installed before plugging the device in. No article number or date.
- alge-timing.com/en/product/2104/usb-mini: 0.8 m cable for the USB-WTN, USB Type A to 5-pin
  mini USB, 25 g.
- alge-timing.com/en/product/2086/280-03: 3 m, WTN to Timy2 or TdC, D-sub female and male, 226 g;
  TdC with RS232 needs 293-03.
- alge-timing.com/alge/download/uC/Change_WTN.txt: no entry names the USB-WTN. RS485 and
  display-baud entries (13.82, 18.C1) concern the WTN-WS and CKN.
- No product pages found for 302-02, 166-10, 037-10 or the ASC3 (site search URLs 404).
Maintenance checklist (8 December 2026): the manual's care text is the general cleaning
boilerplate (soft dry cloth on the outside, no detergent, no immersion, no wet cloth, no hose or
pressure washer), with no interval. The product page and catalogues give none.
The safety page asks for connections and plugs to be checked before use, which is a task (30 December 2026).
Discrepancies: mini USB (manual, USB-MINI cable page) against "USB-Micro" (USB-WTN product page);
dimensions 70 x 66 x 32 mm (manual drawing) against 75 x 65 x 35 mm (product page); about 0.1 kg
against 88 g; automatic driver install (manual) against install-first (product page); the
matrix's display-socket row and column disagree; 5.4's heading and drawing disagree; 293-02
(WTN manual) against 293-03 (280-03 product page).
Not established: introduction date (2017 catalogue is the earliest held mention); the converter
chip (FTDI inferred only from the driver); which direction each one-way path runs; whether the
CKN in "CKN to PC" is the D-CKN.
-->

The `USB-WTN` is an interface adapter made by [ALGE-Timing](../../../vendors/alge-timing.md)
that links a PC's USB port to ALGE timing equipment. ALGE first built it to connect a
[WTN](../../swimming/accessories/alge-wtn.md) (Wireless Timing Network) radio unit to a computer, and now sells it as a
general adapter for timers, start clocks and display boards, either on a cable or through the WTN
radio.[^manual][^product] ALGE's 2017 general catalogue lists it, and the current manual is dated
February 2020.[^cat2017][^manual]

## Role in the timing system

The adapter sits between a PC and the serial ports of ALGE equipment. Most of the uses ALGE shows
put a WTN unit on the adapter, so the PC becomes one more station on the radio network and can
read timing data from, or send display data to, any WTN device on the same team.[^manual] The
adapter can also drive a display board directly over a wire, without the radio.[^manual]

The [WTN article](../../swimming/accessories/alge-wtn.md) covers the radio network itself: teams, channels, range and the
other devices in the family.

## Design and hardware

The adapter is a small box with connectors on two faces. One face carries a 25-pin D-sub socket,
which ALGE calls the multiport and which takes a WTN unit on cable
[`280-03`](alge-cable-280.md).[^manual][^product] The other face carries
a mini USB socket for the PC, a slide switch, two pairs of banana sockets and two
LEDs.[^manual]

The white and blue banana sockets are an RS485 line. The yellow and black sockets carry ALGE's
display-board data, which the manual also calls RS232.[^manual] One LED shows data on the RS485
or display-board line, and the other shows RS232 data.[^manual]

Inside are two USB serial converters. The slide switch moves one of them between the RS485
sockets (switch to the left) and the display-board sockets (switch to the right); the other
converter serves the RS232 line of the multiport.[^manual] The adapter has no power supply of its
own. It draws power from the USB port, which it needs only when it is converting data to or from
USB.[^manual]

## Connection to a PC

On a PC the adapter appears as two serial ports. ALGE's manual says Windows 7, 8 and 10 install a
driver automatically the first time the adapter is plugged in, after which the Device Manager
lists two "USB Serial Port" entries with their COM numbers. The manual does not say which port is
RS232 and which is RS485, and leaves the user to find out by testing.[^manual] ALGE's product
page instead offers an [FTDI](../../../vendors/ftdi.md) USB serial driver, version 2.12.36.4 for
Windows 7 to 11, and says to install it before the adapter is connected.[^product]

The adapter ships with a USB cable, [`USB-MINI`](alge-usb-mini.md), which
ALGE lists as 0.8 m long with a type A plug and a 5-pin mini USB plug, and with a 3 m
cable `280-03` for the WTN unit.[^product][^usbmini] For a PC with a 9-pin serial port, the WTN
manual lists a 2 m RS232 cable, [`283-02`](alge-cable-283.md), that runs
from the WTN's 25-pin socket without the adapter.[^wtnmanual]

## Uses

This section lists the connections ALGE's manual and product page show.

- A WTN unit on the PC. The WTN sits on the multiport on cable `280-xx` and the PC talks to the
  whole radio network through it. This is the use the adapter was designed for.[^manual]
- A [TdC 8000](../../swimming/timers/alge-tdc-8000.md) or TdC 8001 timing computer, either directly on cable
  [`302-02`](alge-cable-302.md) or by radio, with a WTN at the timer and
  another at the adapter.[^manual][^product]
- A [Timy3](../../swimming/timers/alge-timy.md) with built-in WTN radio, through a WTN on the adapter. The
  manual shows the same arrangement for the older Timy and Timy2,[^manual] which have no radio of
  their own and join the network through a stand-alone WTN on cable `280-xx`.[^wtnmanual]
- The [ASC3](../../swimming/starter/alge-asc3.md) start clock, which joins through a WTN of its own on cable
  `280-xx`.[^manual][^product]
- A display board such as the [D-LINE](../scoreboard/alge-d-line.md) or
  [GAZ5](../scoreboard/alge-gaz5.md), fed from the PC. By radio, the board carries a
  [WTN-DB](../scoreboard-control/alge-wtn-db.md) receiver and the adapter a WTN. By
  wire, the board is fed over RS485 from the white and blue sockets on cable
  [`166-10`](alge-cable-166.md), or with display-board data from the
  yellow and black sockets on cable [`037-10`](alge-cable-037.md).[^manual][^product]

ALGE's product page also lists "CKN to PC" among the adapter's uses, without describing it. This is
probably the [D-CKN](../scoreboard-control/alge-d-ckn.md) control terminal, which comes
in WTN radio versions.[^product]

In diving and artistic swimming, ALGE's catalogues show a judging system in which every judge has
a Timy3 W. The judges' marks travel over the WTN to a single WTN unit, and a USB-WTN passes them to
the results PC, which also drives the video wall and display boards.[^cat2017][^cat2026]

## Signal paths

The manual's technical-data table gives the paths the adapter supports between its ports. Some
paths carry data in only one direction, and the table does not say which.[^manual]

| Between | And | Data |
|---|---|---|
| USB | Multiport RS232 | Both directions |
| USB | Multiport RS485 | One direction |
| USB | Multiport display-board line | One direction |
| USB | RS485 banana sockets | One direction |
| USB | Display-board banana sockets | One direction |
| RS485 banana sockets | Multiport RS485 | Both directions |
| RS485 banana sockets | Display-board banana sockets, multiport RS232 or multiport display-board line | No path |

The table contradicts itself for the yellow and black display-board sockets. Their row allows a
path to the multiport's RS232 line and none to its display-board line, but the matching column
says the opposite, so it is not clear which of the two paths exists.[^manual]

## Documentation discrepancies

ALGE's documents disagree on these points:

- The manual and the product page of the `USB-MINI` cable give a mini USB connector. The
  USB-WTN product page says "USB-Micro".[^manual][^usbmini][^product]
- The manual's dimension drawing measures 70 × 66 × 32 mm and gives the weight as about 0.1 kg.
  The product page gives 75 × 65 × 35 mm and 88 g.[^manual][^product]
- The manual says Windows installs the driver by itself when the adapter is first plugged in. The
  product page says to install the FTDI driver first.[^manual][^product]
- The manual's example headed for the Timy and Timy2 shows a Timy3, the same as the example
  before it.[^manual]

## Care and maintenance

ALGE asks for the connections and plugs to be looked over before use, and for an authorised
electrician to replace any damaged lead at once.[^manual]

The manual's general instructions allow cleaning only on the outside, with a soft cloth. They rule
out detergents, a wet cloth, immersion, and cleaning with a hose or pressure washer.[^manual]
Neither the manual nor the product page gives an interval for cleaning.

## Specifications

| Item | Value |
|---|---|
| PC connection | Mini USB (product page: USB-Micro) |
| Converters | Two USB serial converters, shown by Windows as two COM ports |
| Equipment side | 25-pin D-sub socket (multiport); RS485 banana sockets (white, blue); display-board banana sockets (yellow, black) |
| Controls and indicators | Slide switch (RS485 or display-board line); two data LEDs |
| Power | From the USB port; no external supply |
| Driver | FTDI USB serial driver 2.12.36.4, Windows 7–11 |
| Dimensions | 75 × 65 × 35 mm (product page); 70 × 66 × 32 mm (manual) |
| Weight | 88 g (product page); about 0.1 kg (manual) |

Sources: the manual for the ports, switch, LEDs and power; the product page for the driver,
dimensions and weight.[^manual][^product]

## Part numbers and accessories

This section lists the parts ALGE names for use with the adapter.

| Part | Description |
|---|---|
| `USB-WTN` | The adapter, listed in the scope of delivery as `USB-WTN-F`[^product] |
| [`USB-MINI`](alge-usb-mini.md) | 0.8 m USB cable, type A to mini USB, supplied[^product][^usbmini] |
| [`280-03`](alge-cable-280.md) | 3 m 25-pin cable from the adapter to a WTN unit, supplied; `280-09` is 9 m[^product][^wtnmanual] |
| [`302-02`](alge-cable-302.md) | Cable from a TdC 8000 or 8001 to the adapter[^manual] |
| [`166-10`](alge-cable-166.md) | RS485 cable from the adapter to a display board[^manual] |
| [`037-10`](alge-cable-037.md) | Display-board data cable from the adapter to a display board[^manual] |
| [`283-02`](alge-cable-283.md) | RS232 cable from a WTN to a PC's serial port, the alternative to the adapter[^wtnmanual] |
| [`WTN`](../../swimming/accessories/alge-wtn.md) | Radio unit, listed as an accessory[^product] |
| [`067-02`](alge-cable-067.md) | RS232 data cable for the TdC 8000 series, Comet, SWC and Timer S4, listed as an accessory[^product] |
| [`145-05`](alge-cable-145.md) | PC cable for setting up a D-LINE board, listed as an accessory[^product] |

## See also

- [WTN](../../swimming/accessories/alge-wtn.md): the radio network the adapter was made for
- [WTN-DB](../scoreboard-control/alge-wtn-db.md): the display-board receiver it can feed by radio
- [Timy](../../swimming/timers/alge-timy.md): the timers it links to a PC
- [USB Connect](cts-usb-connect.md) and [INT131 Converter](swiss-timing-int131.md): other makers' links between timing equipment and a PC
- [Common cables and accessories](index.md): the common equipment accessories overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer

## References

[^manual]: [ALGE-Timing, USB-WTN manual](https://alge-timing.com/downloads/userGuides/USB-WTN-BE.pdf) (Version E200228).
[^product]: [ALGE-Timing, USB-WTN](https://alge-timing.com/en/product/2233/usb-wtn) (product page, as of December 2026).
[^usbmini]: [ALGE-Timing, USB-MINI USB Cable](https://alge-timing.com/en/product/2104/usb-mini) (product page, as of December 2026).
[^wtnmanual]: [ALGE-Timing, Wireless Timing Network WTN manual](https://alge-timing.com/downloads/userGuides/WTN-BE.pdf) (Version E26-02-18), 5.1 and 7.3.
[^cat2017]: [ALGE-Timing, The Sports Timing Experts](https://www.alge-timing.fi/images/ALGE-yleisesite_eng.compressed.pdf) (general catalogue, 2017), pp. 30 and 108–109.
[^cat2026]: [ALGE-Timing, Aquatic Sports](https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf) (catalogue, June 2026), p. 17.
