---
title: SST timer
seoTitle: SST timer USB swim timing box
description: "The SST timer is the USB box from Superior Swim Timing that takes pad, button and start signals from the deck and measures times for its laptop software."
updated: 2026-12-24
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: SST timer
infobox:
  - label: Manufacturer
    value: '[Superior Swim Timing](vendors/superior-swim-timing.md)'
  - label: Part number
    value: '`SST-4P-V3` (SST and Colorado harnesses); `SST-4P-D-V2` (with Daktronics)'
  - label: Type
    value: USB swim timing box
  - label: Software
    value: '[SST timing software](software/timing/sst-timing-software.md)'
  - label: Lanes
    value: Up to 10
  - label: Connection
    value: USB to the computer; four harness connectors, near and far end
  - label: Power
    value: USB, 5 V, 500 mA maximum, 7 mA typical; added supply for Daktronics harnesses
  - label: Introduced
    value: By May 2012, as the SST-PI
  - label: Status
    value: Current
  - label: Manual
    value: '[SST Operation Manual](https://superiorswimtiming.com/wp-content/uploads/2026/09/SUPERIOR-SWIM-TIMING-v2.pdf)'
maintenance: none
---

<!--
Research notes, SST timer. Stub 2026-11-03; built out 2026-12-24.

Held, under sources/vendors/superior-swim-timing/software/, all read in full, photo pages rendered:
- SST Operation Manual, current edition, 90 pp., undated (file made July 2026). Hardware pp. 11-14,
  lane screens pp. 28-31, scoreboard port pp. 38-39, legacy hardware pp. 69-73.
- 2019 SST Operation Manual, 47 pp.: hardware p. 11, setup p. 12, FAQ and specifications p. 42.
- 50 pp. build of the 2019 manual circulated by a Florida league: hardware text is identical.
Archived vendor pages are held as text in website-archive/. More captures were read on 2026-12-24:
pad-interface Dec 2014, Sep 2015, Sep 2017, May 2019, Aug 2020, Jun 2021, Mar 2024; pricing Sep 2015,
Jul 2016, May 2017, Feb 2018, Aug 2020, Jun 2021, Aug 2022, Oct 2023, Sep 2024, Aug and Dec 2025;
buttons-cables Dec 2014 and Oct 2017. Live pages and the shop's product feed read the same day.

Dating the boxes:
- Three-connector: the photo on the Sep 2017 page sits in a March 2016 upload folder. The price list
  goes from cable to box between Sep 2015 and Jul 2016.
- Four-connector: photo named 20180802, in an October 2018 folder, on the page by May 2019. The camera
  date suggests August 2018; only the page date is used in the text.
- Second Daktronics box: not dated. The 2019 manual (file made Nov 2019) still has the first one.
  The timer page first names the Daktronics harness in the June 2021 capture.
- The 2014 page calls the Daktronics unit the company's third cable adapter. What the second was is
  not stated; an SST-harness cable is a guess.

Clock figure: +/-2 PPM with 1 PPM a year aging is on the Dec 2013, Dec 2014 and Sep 2015 captures and
gone by Sep 2017. The earlier note here that only the 2013 page had it was wrong. It has never been
seen in a manual, and there is no independent test.

Version strings visible in the manuals' lane screens (hardware or firmware not stated): single cable
"Version 5.0 4/25/2015"; three-connector 2.30; first Daktronics box 1.1N; four-connector VQ1.2 in 2019
and VQ4.00 now; current Daktronics box VQ4.4B.

Seen in photos only: four banana sockets per end plus a start pair on both Daktronics boxes; a second,
round start connector on the first; wire bails on the three- and four-connector boxes.

Shop feed weights (2268 g for either console) are shipping entries, probably with case, so not used.
Prices found: SST/Colorado set $999 (2012-2015), $1,299 (2016-2018), $1,599 (2020-2022), $1,750
(2023-2025), $1,850 (2026). Daktronics set $1,150 with a cable (2013), $1,499 with a box (2014-2018),
$1,850 (2023-2025), $2,499 (2026).

Maintenance check: both manuals, the knowledge base and the timer page give no periodic task. The
knowledge base says how to clean cable connectors and a dirty USB plug, with no timing. Hence none.

Independent: Minnesota Swimming's officials' slides (36 pp., slide 3). Swimcloud's SST help page
refuses automated requests; Swimnerd's listing returned 429. Neither is cited here.

Open: dimensions, weight, pinout, connector makers, wiring of the Daktronics sockets, timing
resolution, ratings of the Daktronics power supply, and any basis for the Omega statement.
-->

The SST timer is a USB timing box made by [Superior Swim
Timing](../../../vendors/superior-swim-timing.md) (SST). It takes the signals from touchpads,
pushbuttons and the start system, measures the times, and passes them to the [SST timing
software](../../../software/timing/sst-timing-software.md) on a laptop.[^timer][^manual] It has no
screen or keypad, so the box and the laptop together do the work of a [timing console](index.md).
It was first sold as the SST-PI, or SST Pad Interface, and has been made with one, three and four
harness connectors and in two versions for Daktronics wiring.[^home2012][^pad2013][^manual]

## Role in the timing system

The box sits between the deck harness and the computer. SST says that every time-critical function
runs on a microcontroller in the timer, and that neither the computer's clock nor its other tasks
affect the result.[^timer] The computer sees the box as a virtual serial port.[^manual]

SST aims the timer at pools that already have Colorado Time Systems (CTS) or Daktronics deck wiring
and want to replace the console.[^timer] Slides from a November 2024 Minnesota Swimming officials'
clinic list Superior Swim Timing among the systems found at a small number of the state's pools,
naming three clubs. The slides give the Colorado System 6 and the Daktronics OmniSport 2000 as the
common ones.[^mnswim]

## History and predecessors

SST's website offered the SST-PI in May 2012 at $999 with software. It described 44 inputs assigned
in software, of which two were for the start and a backup start, and a program that ran up to ten
lanes with a pad and three buttons each.[^home2012] The electronics were built into a cable. That
cable could replace a [System 5](system-5.md) or [System 6](system-6.md) console, or it could plug
into the console's pass-through port with a 50-pin SCSI-1 cable and act as a backup
timer.[^pad2013] The backup use was still on the product page in September 2017 and had gone by May
2019.[^pad2017][^pad2019]

A second timing cable, for Daktronics harnesses, was on the price list by December
2013.[^pricing2013] A year later the list showed a box in its place, for Daktronics harnesses or
for more than one Colorado or SST harness.[^pricing2014] By July 2016 a box had also replaced the
single cable in the standard set.[^pricing2016] The product page showed the three-connector box in
2017 and the four-connector box by May 2019.[^pad2017][^pad2019] By June 2021 the page called the
product the SST Timer instead of the Pad Interface.[^pad2021]

## Box versions

The current manual describes two boxes in its main text and lists three earlier versions as legacy
equipment. It says the single cable and the three-connector box are no longer sold but are still
fully supported.[^manual]

| Version | Harness connectors | Harnesses accepted | Status |
|---|---|---|---|
| Single timing cable | One (`A1` in the 2019 manual) | One SST or Colorado harness | No longer sold |
| Three-connector box | `A1`, `A2`, `B` | SST or Colorado | No longer sold |
| Daktronics box, first generation | `A1`, `A2`, `B`, plus near and far Daktronics sockets and start inputs | SST, Colorado and Daktronics | Listed as legacy |
| Four-connector box | Near A, Near B, Far A, Far B | SST or Colorado | Current |
| Daktronics box | As the four-connector box, plus near and far Daktronics sockets and a start input | SST, Colorado and Daktronics | Current |

### Single cable

The first version takes one harness, which carries a pad or button on the prime input of each lane
and a button, a [relay take-off platform](../relay-judging/index.md), or both on the backup input.
At a pool with Colorado in-deck wiring, a cable to the wall plate takes the harness's
place.[^manual]

### Three-connector box

`A1` does the same job as the single cable. `A2` takes a Colorado B harness for backup buttons, or
a second A harness at the far end. In the second case the two harnesses share one lane map, so
neither can be reversed or shifted alone. `B` takes an SST harness for more buttons or for the far
end, or a Colorado B harness.[^manual] A setting that uses far-end pads only for the finish of
one-length races does not work with a far harness on `A2`.[^manual]

### Four-connector box

The four connectors separate the ends of the pool. Near A and Far A take the prime harness for the
start end and the turn end, each with a pad and one button per lane, or two buttons. Near B and Far
B take the backup harness, for buttons 2 and 3.[^manual] The configuration screen gives each
connector its own lane map and reverse setting, which removes the restriction on `A2`.[^manual] The
box also has a scoreboard output, which earlier versions lack.[^manual]

### Daktronics boxes

Daktronics on-deck wiring is a chain of [lane modules](../deck-cabling/daktronics-lane-module.md)
that send data, and SST's software calls it a serial harness.[^manual] Photographs of both boxes
show four banana sockets for each pool end and a pair for the start.[^manual][^shop] The 2019
manual gives the capacity of the first box as two Daktronics harnesses, three SST harnesses or
three Colorado harnesses, or a mixture.[^manual19]

The current box does everything the four-connector box does.[^manual] With a Daktronics deck cable
it needs a [separate power supply](../accessories/sst-daktronics-deck-power-supply.md) from SST,
which feeds only that cable.[^manual] The configuration screen for this wiring has settings for a
pad and up to three buttons at each end.[^manual]

Daktronics touchpads can also be used without Daktronics wiring, by connecting them to an SST
harness. The pad type is then set for each lane, so a pool can replace its Daktronics pads a few at
a time.[^faq][^buttons]

## Connectivity

### Harnesses, pads and buttons

SST says the timer has the same connector as the [Colorado
harness](../deck-cabling/cts-cable-harness.md) and works with Colorado pads and buttons.[^faq] Its
early price lists call this the Centronics version.[^pricing2013] SST's own [lane
harness](../deck-cabling/sst-lane-harness.md) uses screw-on waterproof connectors, and a
[waterproof-to-banana adapter](../accessories/sst-waterproof-banana-adapter.md) joins it to pads
and [buttons](../semi-automatic/pushbutton/sst.md) with banana plugs.[^shop][^buttons] The product
page also says that Omega pads and buttons are compatible, but neither manual explains how they
connect.[^timer]

### Start signal

SST sells [start cables](../accessories/sst-start-cables.md) that run from a start system to its
own harness or to a banana-jack input, and the Daktronics box has a start input of its
own.[^shop][^manual] The start system must be wired to its normally open output. With a normally
closed output, test mode shows a start signal that disappears when the start is given. A shorted
start cable is the usual cause of unexpected starts during a race.[^manual] A pool without an
electronic start system can use a spare button, and the operator can also start the clock from the
keyboard.[^manual]

### Scoreboard output

The four-connector box has a serial scoreboard driver built in and sends its signal through a 1/4
inch socket. On older firmware the port is fixed at 9600 baud, eight data bits, even parity and one
stop bit. SST asks owners of those boxes to contact support if they have a Daktronics board or need
other settings.[^manual] Boxes without the output use the separate [SST scoreboard
adapter](../../common/scoreboard-control/sst-scoreboard-adapter.md), which takes a second USB
port.[^manual][^manual19]

### Computer

The USB plug locks in place, so that it cannot be pulled out by accident, and releases when its
sides are squeezed.[^manual] Windows 10 fetches the driver over the internet the first time the
timer is connected. Earlier versions of Windows need the `sst.inf` file that is installed with the
software.[^manual19] SST advises against connecting the timer through a USB hub.[^faq]

## Clock and accuracy

SST says the timer contains its own high-performance timing chip and does not use the computer
clock as a reference.[^manual19] Archived product pages from December 2013 to September 2015 rated
that reference at ±2 parts per million, with aging of 1 part per million a
year.[^pad2013][^pad2015] The figure had been dropped by September 2017.[^pad2017] Neither the
current page nor the manuals state an accuracy.[^timer][^manual][^manual19]

## Care and maintenance

The box is not waterproof, and SST says it belongs beside the computer, away from the
deck.[^manual] New timers come with a [waterproof case](../accessories/sst-timer-case.md).[^shop]
The company says the timer has no batteries and no components that need replacing.[^timer]

If the software stops responding during a meet, SST's knowledge base says the usual cause is a USB
port going into a power-saving mode, which can be turned off in Windows. A less likely cause is a
dirty USB plug, for which it recommends contact cleaner. For harness connectors it recommends
electronic cleaner or 91% alcohol on a toothbrush, followed by a little dielectric grease.[^faq]
SST gives no schedule for any of this work.

The hardware warranty is 12 months from shipment. Cables and adapters have 90 days, and damage from
water is excluded.[^manual]

## Specifications

| Specification | Value |
|---|---|
| Lanes | Up to 10[^software] |
| Inputs per lane | A touchpad, up to three buttons, or both[^software] |
| Pool ends | Near and far on multi-connector boxes[^manual] |
| Computer interface | USB, seen as a virtual serial port[^manual] |
| Power | 5 V from USB; 500 mA maximum with every button pressed, 7 mA typical[^manual] |
| Added power | SST supply for a Daktronics deck cable[^manual] |
| Scoreboard output | Serial, 1/4 inch socket, on four-connector boxes[^manual] |
| Operating temperature | 0–40 °C[^manual] |
| Clock reference | Not currently published; ±2 parts per million on 2013–2015 pages[^pad2013][^pad2015] |
| Dimensions and weight | Not published |

## Part numbers and accessories

This section lists the timers and the items SST sells for them. Prices are from December 2026.

| Item | Part number | Price |
|---|---|---|
| Timing console: box for SST and Colorado harnesses, case and software | `SST-4P-V3` | $1,850[^shop] |
| Timing console: box with Daktronics support, case and software | `SST-4P-D-V2` | $2,499[^shop] |
| Spare box, SST and Colorado harnesses | Not published | $750[^pricing] |
| Spare box with Daktronics support | Not published | $800[^pricing] |
| [Waterproof timer case](../accessories/sst-timer-case.md) | Not published | $60[^pricing] |
| [Waterproof-to-banana adapter](../accessories/sst-waterproof-banana-adapter.md) | `WB-S` | $25[^shop] |
| [Start cables](../accessories/sst-start-cables.md) | `SC-WS`, `SC-1/4-banana`, `SC-B` | $60 each[^shop] |

## See also

- [SST timing software](../../../software/timing/sst-timing-software.md): the program the timer reports to
- [SST lane harness](../deck-cabling/sst-lane-harness.md): SST's waterproof deck cable
- [Computer Timing Interface](ist-cti.md): the comparable USB unit from International Sports Timing
- [Timers](index.md): the timing-console overview
- [Superior Swim Timing](../../../vendors/superior-swim-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [Superior Swim Timing, SST Operation Manual](https://superiorswimtiming.com/wp-content/uploads/2026/09/SUPERIOR-SWIM-TIMING-v2.pdf) (current edition, undated).
[^manual19]: [Superior Swim Timing, 2019 SST Operation Manual](https://superiorswimtiming.com/wp-content/uploads/2020/01/SSTPIManual%208-2019.pdf).
[^timer]: [Superior Swim Timing, SST Timer](https://superiorswimtiming.com/pad-interface/).
[^software]: [Superior Swim Timing, Timing Software](https://superiorswimtiming.com/timing-software/).
[^faq]: [Superior Swim Timing, Knowledge Base](https://superiorswimtiming.com/faq).
[^buttons]: [Superior Swim Timing, Buttons & Cables](https://superiorswimtiming.com/buttons-cables/).
[^pricing]: [Superior Swim Timing, Pricing](https://superiorswimtiming.com/pricing/).
[^shop]: [Superior Swim Timing shop](https://shop.superiorswimtiming.com/).
[^mnswim]: [Minnesota Swimming, Timing Systems 101](https://www.gomotionapp.com/czmnlsc/UserFiles/File/Officials/Clinics/eq101-nov2024_044097.pdf) (November 2024), slide 3.
[^home2012]: [Superior Swim Timing, Home](https://web.archive.org/web/20120520053951/http://www.superiorswimtiming.com/) (archived May 2012).
[^pad2013]: [Superior Swim Timing, SST Pad Interface](https://web.archive.org/web/20131208195820/http://superiorswimtiming.com/sst-pad-interface.html) (archived December 2013).
[^pad2015]: [Superior Swim Timing, Pad Interface](https://web.archive.org/web/20150909215725/http://www.superiorswimtiming.com/SwimFast/pad-interface/) (archived September 2015).
[^pad2017]: [Superior Swim Timing, Pad Interface](https://web.archive.org/web/20170913003600/http://www.superiorswimtiming.com/SwimFast/pad-interface/) (archived September 2017).
[^pad2019]: [Superior Swim Timing, Pad Interface](https://web.archive.org/web/20190509185321/http://www.superiorswimtiming.com/SwimFast/pad-interface/) (archived May 2019).
[^pad2021]: [Superior Swim Timing, SST Timer](https://web.archive.org/web/20210615074803/https://superiorswimtiming.com/pad-interface/) (archived June 2021).
[^pricing2013]: [Superior Swim Timing, Pricing](https://web.archive.org/web/20131208200205/http://superiorswimtiming.com/pricing.html) (archived December 2013).
[^pricing2014]: [Superior Swim Timing, Pricing](https://web.archive.org/web/20141201203907/http://www.superiorswimtiming.com/SwimFast/pricing/) (archived December 2014).
[^pricing2016]: [Superior Swim Timing, Pricing](https://web.archive.org/web/20160712183712/http://www.superiorswimtiming.com/SwimFast/pricing/) (archived July 2016).
