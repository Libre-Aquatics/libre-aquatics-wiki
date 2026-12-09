---
title: ALGE SWT swim terminal
description: >-
  The SWT is the ALGE-Timing lane terminal of the SWIM 2000 system: one unit per lane at each
  end, chained on an RS485 bus to the SWC controller, with five timing inputs and no lane number
  of its own.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: SWT
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`SWT`; terminator [`SWT-END`](equipment/swimming/deck-cabling/alge-swt-end.md)'
  - label: Type
    value: 'Swim lane terminal'
  - label: System
    value: '[SWIM 2000](equipment/swimming/timers/alge-swim-2000.md)'
  - label: Inputs
    value: 'Touchpad, three push buttons, one starting block or relay pad'
  - label: Connection
    value: 'RS485 bus to the [SWC](equipment/swimming/timers/alge-swc.md); `200-xx` cable terminal to terminal'
  - label: Power
    value: 'From the SWC'
  - label: Introduced
    value: 'By January 2001'
  - label: Succeeded by
    value: '[SWT2](equipment/swimming/deck-cabling/alge-swt2.md), then [SWT3](equipment/swimming/deck-cabling/alge-swt3.md)'
  - label: Status
    value: 'Discontinued'
maintenance: none
---

<!--
Research notes, ALGE SWT swim terminal (first generation). Surfaced 2026-11-11 while building out
equipment/swimming/timers/alge-swim-2000.md.

What the sources say:
  - ALGE SWIM2000 brochure (2002, Split Second copy; held at sources/vendors/alge-timing/
    catalogs-brochures/alge-swim2000-brochure-2002): a single cable links each terminal to the next, an
    SWT-END on the last, all units identical and unnumbered; each has sockets for one touchpad, up
    to three 023-02 push buttons and one SO 2 block or SWR 2 pad. Verified.
  - ALGE SWIM 2000 component and technical pages (alge-timing.com, Wayback captures of January
    2001): one SWT per lane per end; two buses on the SWC with up to 10 SWT each; powered from the
    SWC; synchronized to the SWC's 1/10,000 s clock; 5 x 2 banana sockets plus RS485 in and out.
    Verified. The ten-per-bus limit conflicts with the twelve-lane figure elsewhere.
  - SWIM2000 manual E-020222 and German edition D-020222 (held at sources/vendors/alge-timing/
    timers-consoles/): the timing software asks which end of the chain is lane 1, since the
    terminals carry no number; the German edition calls the SWT completely waterproof and lists
    bus in, bus out, touchpad, three hand buttons and a false-start socket. The manual's
    schematics label the terminal-to-terminal cable 200-xx. Verified.
  - Lineage: the 2013 ALGE swimming catalogue shows the SWT2 with the same five inputs; the SWT3 is
    current, and ALGE warns against mixing the SWT3 with the SWT or SWT2 (see alge-swt3.md). That
    the SWT2 directly followed this SWT is inferred from the names.
Not established: dimensions, weight, connector type on the 2002 units, dates of the SWT2 change.

Sources:
  - ALGE, SWIM2000 brochure (https://www.splitsecond.com.au/brochures/swim2000-pe.pdf)
  - ALGE-Timing, Components of the SWIM 2000 System (https://web.archive.org/web/20010126234700/http://www.alge-timing.com/alge/swim2000-03-e.htm)
  - ALGE-Timing, SWIM 2000 technical data (https://web.archive.org/web/20010127003600/http://www.alge-timing.com/alge/swim2000-05-e.htm)
  - ALGE-Timing, SWIM2000 Manual, Version E-020222 (https://web.archive.org/web/20030323112316/http://alge-timing.com/alge/download/manual/swim2000/swim2000-be.pdf)
  - ALGE-Timing, SWIM2000 Bedienungsanleitung, Version D-020222 (https://web.archive.org/web/20041014223020/http://www.alge-timing.com/alge/download/manual/swim2000/swim2000-bd.pdf)
  - ALGE-Timing, The Specialist for Swimming, catalogue V1.113, 2013 (https://www.freker.se/dokument/ALGE%20Swimming-KE-1.PDF)

Built out 2026-12-08. Re-read the held SWIM 2000 documents and the 2001 web pages (component and
technical data pages, refetched; the sketch and picture pages of January 2001 hold only images
and navigation). New:
  - SWIM2000 manual E-020222, 3.3.3.4 Settings Timing Bus: a reading-direction setting tells the
    system whether the first terminal on the bus is lane 1 or the last lane, because the SWTs have
    no internal number; a checkbox turns a whole bus (start or finish side) on or off. Emergency
    mode (3.12) uses defaults, so a reversed chain swaps lane numbers. Verified.
  - SWT-END accessory page (Wayback, October 2020; text filed in website-archive/): the SWT-END
    is an end resistor that prevents interference, needed for SWT, SWT2, SWT3 and the SJ start
    judge; sealed; an LED lights when it is connected. Verified.
  - 2013 swimming catalogue V1.113: SWT2 with the TM-SWIM; identical, not numbered; the TM-SWIM
    finds how many terminals are connected at power-on and numbers them from its settings; five
    independent channels. The relay sensor on the SWT2 can also give contact duration (recorded on
    alge-swr2.md). Verified.
  - 2017 general catalogue and 2024 swimming manual: SWT3; manual 3.1 still says to connect an
    SWT2. SWT3 product page: do not combine with SWT or SWT2 (recorded on alge-swt3.md).
  - SWT-DP installation manual E25-05-13 (filed in accessories/): a separate fixed floor terminal
    for permanent wiring with the TM-SWIM. Stub created.
Maintenance checklist (8 December 2026): the SWIM2000 manual (English and German, maintenance
chapter marked in progress), the 2002 brochure, the architectural guideline and the 2001 pages
were checked; none gives a task or interval for the SWT. maintenance: none.
Not established: dimensions, weight, connector type, production dates, when the SWT2 replaced it.
-->

The SWT is the lane terminal of the [ALGE-Timing](../../../vendors/alge-timing.md)
[SWIM 2000](../timers/alge-swim-2000.md) swimming timing system. Every lane has one SWT at either end
of the pool where touchpads are used, and it passes the impulses from that lane's touchpad,
push buttons and starting block to the [SWC](../timers/alge-swc.md) controller over a shared
bus.[^webcomp][^brochure] ALGE described it on its web pages in January 2001.[^webcomp] Two later
generations, the [SWT2](alge-swt2.md) and the [SWT3](alge-swt3.md), kept the same layout for the
[TM-SWIM](../timers/alge-tm-swim.md).[^cat2013][^swt3]

## Role on deck

This section describes how the terminals connect. Each end of the pool has its own RS485 bus,
the start side and the turn side, and each bus plugs into its own socket on the SWC. One `200-xx`
cable runs from each terminal to the next, and an [`SWT-END`](alge-swt-end.md) plug closes the last
one.[^brochure][^manual] ALGE's 2001 page allows up to ten terminals on each bus.[^webcomp] The
terminals take their power from the SWC and run in step with its 1/10,000 s clock.[^webcomp][^webtech]

## Inputs

Each SWT has five timing channels:[^brochure][^webtech]

- one [touchpad](../touchpad/alge-tp-touchpads.md)
- up to three [023-02 push buttons](../semi-automatic/pushbutton/alge-023-02.md) for backup
  timing
- one relay take-off sensor, either an [SO 2](../starting-blocks/alge-so2.md) starting block or an
  [SWR 2](../relay-judging/alge-swr2.md) pad fitted to an existing block

The 2001 technical page lists the connections as five pairs of banana sockets plus the bus input
and output.[^webtech] The German manual lists the same sockets and calls the start-block one the
false-start socket.[^manualde]

## Design

All SWTs are identical and none carries a lane number, so any unit can go in any lane.[^brochure]
The German edition of the manual describes them as fully waterproof.[^manualde] The SWT-END at the
end of the chain is a resistor that keeps the bus free of interference; ALGE's later accessory page
says it is needed for the SWT and its successors and that an LED in the plug lights once it is
connected.[^swtend]

## Lane order

Because the terminals have no numbers, the timing software has a setting for the direction of each
bus: the operator says whether the cable starts at lane 1 or at the highest-numbered lane. A second
setting turns a whole bus on or off.[^manual] In the SWC's
emergency mode, which runs without the PC on ALGE's default settings, a chain wired from the last
lane comes out reversed, with lane 1 reported as lane 8.[^manual] By 2013 the TM-SWIM counted the
SWT2 terminals on its bus at power-on and numbered them from its own settings.[^cat2013]

## Later generations

The SWT2 appears with the TM-SWIM in ALGE's 2013 swimming catalogue. It keeps the five channels, the
single cable from unit to unit and the SWT-END.[^cat2013] Its relay channel can also report how
long the swimmer's feet stay in contact with the block.[^cat2013] The SWT3 followed, and ALGE's
product page for it warns that it must not be used in the same system as an SWT or
SWT2.[^swt3] For permanent wiring ALGE also makes the [SWT-DP](alge-swt-dp.md), a terminal fixed in
the pool deck that adds a speaker output.[^swtdp]

## Documentation discrepancies

The documents disagree on these points:

- Number of terminals: up to ten on each bus on the 2001 component page, against up to twelve
  lanes in the brochure and the 2001 overview.[^webcomp][^brochure]
- Relay sensor names: the 2001 component page calls the relay pad both SWR1 and SWD1 and the block
  SO1, where the 2002 brochure has SWR 2 and SO 2.[^webcomp][^brochure]
- Lane numbering: the SWIM 2000 software is told which end of the bus is lane 1, while the 2013
  catalogue has the TM-SWIM numbering SWT2 terminals itself at power-on.[^manual][^cat2013]

## Care and maintenance

No SWIM 2000 document gives a care task or interval for the terminal. The maintenance chapter of
the 2002 manual was never written.[^manual]

## Specifications

| Specification | Value |
|---|---|
| Channels | 5: touchpad, three push buttons, starting block or relay pad[^brochure] |
| Connections | 5 × 2 banana sockets; RS485 bus in and out[^webtech] |
| Measuring range | 23 h 59 min 59.9999 s, on the SWC's 1/10,000 s clock[^webtech] |
| Terminals per bus | Up to 10 (2001 web page)[^webcomp] |
| Power | From the SWC over the bus[^webcomp] |
| Enclosure | Waterproof (German manual)[^manualde] |

## Part numbers and accessories

This section lists the parts the SWT documents name.

| Part | Description |
|---|---|
| `SWT` | Lane terminal[^brochure] |
| [`SWT-END`](alge-swt-end.md) | End resistor for the last terminal on a bus[^swtend] |
| [`200-xx`](alge-swim-cable-sets.md) | Cable from terminal to terminal[^manual] |
| [`023-02`](../semi-automatic/pushbutton/alge-023-02.md) | Push button[^brochure] |
| [`SO 2`](../starting-blocks/alge-so2.md), [`SWR 2`](../relay-judging/alge-swr2.md) | Relay take-off sensors[^brochure] |
| [`SWT2`](alge-swt2.md), [`SWT3`](alge-swt3.md) | Later terminals, not to be mixed with the SWT[^swt3] |

## See also

- [SWC](../timers/alge-swc.md): the controller the terminals report to
- [SWIM 2000](../timers/alge-swim-2000.md): the system
- [SWT3](alge-swt3.md): the current terminal
- [Deck cabling](index.md): the lane-wiring overview

## References

[^manual]: [ALGE-Timing, SWIM2000 Manual](https://web.archive.org/web/20030323112316/http://alge-timing.com/alge/download/manual/swim2000/swim2000-be.pdf) (Version E-020222, 2002; archived), 3.3.3.4 and 3.12.
[^manualde]: [ALGE-Timing, SWIM2000 Bedienungsanleitung](https://web.archive.org/web/20041014223020/http://www.alge-timing.com/alge/download/manual/swim2000/swim2000-bd.pdf) (Version D-020222; in German; archived), 7.2.
[^brochure]: [ALGE, SWIM2000](https://www.splitsecond.com.au/brochures/swim2000-pe.pdf) (brochure, 2002; Split Second Timing copy).
[^webcomp]: [ALGE-Timing, Components of the SWIM 2000 System](https://web.archive.org/web/20010126234700/http://www.alge-timing.com/alge/swim2000-03-e.htm) (archived January 2001).
[^webtech]: [ALGE-Timing, SWIM 2000 technical data](https://web.archive.org/web/20010127003600/http://www.alge-timing.com/alge/swim2000-05-e.htm) (archived January 2001).
[^cat2013]: [ALGE-Timing, The Specialist for Swimming](https://www.freker.se/dokument/ALGE%20Swimming-KE-1.PDF) (catalogue V1.113, 2013), pp. 6–7 and 10.
[^swt3]: [ALGE-Timing, SWT3 Swim Terminal](https://alge-timing.com/en/product/2229/swt3) (product page, as of November 2026).
[^swtend]: [ALGE-Timing, SWT-END End Resistor](https://web.archive.org/web/20201028113603/https://alge-timing.com/AlgeTiming_V2/en/accessories/swt-end.html) (archived October 2020).
[^swtdp]: [ALGE-Timing, Installation Manual SWT-DP](https://web.archive.org/web/20260315232043/https://alge-timing.com/downloads/userGuides/Swimming-SWT-DP-Installation-BE.pdf) (Version E25-05-13; archived).
