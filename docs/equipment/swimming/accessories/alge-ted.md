---
title: ALGE TED radio system
seoTitle: ALGE Teledata TED timing radio
description: >-
  Teledata TED is ALGE-Timing's first-generation 433 MHz timing radio, a TED-TX transmitter and
  TED-RX receiver pair in 10 mW and 400 mW versions, replaced by the TED2.
tags:
  - Equipment
  - Timing
infoboxTitle: Teledata TED
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`TED-TX10`, `TED-RX10` (10 mW); `TED-TX400`, `TED-RX400` (400 mW)'
  - label: Type
    value: Timing impulse and data radio
  - label: Connection
    value: DIN socket and banana sockets; fixed antenna (TED10) or BNC antenna (TED400)
  - label: Power
    value: 6 × AA alkaline or NiCd cells, or external DC
  - label: Successor
    value: '[TED2](equipment/swimming/accessories/alge-ted2.md), not compatible'
---

<!--
Research notes, ALGE Teledata TED radio system. Stub created 2026-12-11. Named without a page in
the research comments on equipment/swimming/accessories/alge-ted2.md (the first TED, not
established), alge-sm8.md and starter/alge-stb1.md (impulse source for the TED radio link),
starter/alge-asc2.md and alge-asc3.md (2017 catalogue p. 32), timers/alge-comet.md (TED radio
option) and timers/alge-timer-s4.md. The two power versions are variants of one system and share
this page.

What the sources say (read 2026-12-11; all verified):
  - TED-TX10 and TED-RX10 manual, Version-E111206 (28 pp., PDF of 6 December 2011; declarations
    of conformity dated 12 January 2010): 433 MHz band on a fixed factory frequency; TX output
    10 mW; range about 1.5 km; fixed screwed quarter-wave antenna, 0 dB. Impulse input pulled low for 10 ms or
    more, debounced over about 50 ms; receiver output active low, 100 ms. Six AA alkaline
    or NiCd cells or 6.5-28 V DC external; about 35 mA transmitting (3 mA standby) and 35 mA
    receiving (70 mA in test mode); switches off below 5 V; a TX battery under 20 % is reported
    to the RX, which sounds its speaker. RS232 at 2400 or 4800 baud. 6-pin DIN socket (start and
    stop impulse, ground, external supply, +5 V, data). Recognition by a green holder on the TX
    and red on the RX (TED400 manual).
  - TED-TX400 and TED-RX400 manual, Version-E150330 (33 pp., PDF of 30 March 2015): same band,
    400 mW, about 5 km, BNC antenna; external supply 9-15 V DC; about 300 mA transmitting. Banana
    sockets beside the DIN: yellow data, green impulse, black ground. Data modes "1 s" (each
    record sent ten times), "0.1 s", 2400 baud, 4800 baud and a direct mode (adapter 119-5,
    everything passed unchecked, transmitter always on). Field-strength and interference tests.
    Some countries need a licence for the TX400.
  - Both manuals: the standard RX outputs two timing channels (cable 004-05 to the timer); the
    RX-C10 adapter raises that to ten on a TdC 8000/8001 or Timer S4; a Timy can take several
    channels through cable 207-10, start cables only. Other cables named: 000-10 and 001-10
    (impulse cables), 060-10 (TX on a timer's RS232 output), 108-10 (TX powered from a Comet).
  - ALGE general catalogue 2017, pp. 32-34, "Teledata TED400": impulses become coded data
    packets; the RX checks the code and outputs the impulse with a fixed 0.1 s delay; 16
    addresses so neighbouring systems ignore each other; range up to 5 km; last record kept in the
    TX. Impulse sources listed include the PR1a and RLS3c photocells, SM8 start microphone,
    ASC2/3 start clocks, STB1 start beep, ATS tape switch and TP touchpad; receivers the TdC 8001,
    Timer S4, Timy, OPTIc2n/3 and ASC2/3. Data uses: a timer feeding a display board, printer or
    computer, and a computer feeding another computer or a board.
  - TED2 manual (German) D25-04-10: the TED2 works with time of day and bib numbers and is
    therefore not compatible with its predecessor, the TED. The TED2 receiver has a "TED-RX"
    compatibility mode (cable 327-02) for programs that expect the old receiver's output.
  - ALGE downloads page lists both manuals ("TED-TX10 + TED-RX10", "TED-TX400 + TED-RX400").
  - ALGE product pages for cables 104-10 and 105-10 still name the TED alongside the TED2; the
    BNC-ANT page calls itself an antenna for the TED.
  - Older mentions held: TdC 8000 brochure 1999, TdC 8001 brochure 2003, TdC 8000 and 8001
    manuals (1998-2003), Comet training manual E-01-07-18, Timy and Timy2 General manuals; these
    show the TED in ALGE's range from at least the late 1990s. Not read in detail here.

Scope note: ALGE lists the TED family for skiing, cycling, motor sport, rowing and canoeing; the
2017 catalogue's impulse sources include a touchpad, but no swimming use is documented.

Not established: first introduction date; when the 10 mW and 400 mW versions appeared and ended;
whether either is still sold; the 1990s model names, if different.

Sources:
  - ALGE-Timing, Teledata TED-TX10 and TED-RX10 manual, Version-E111206,
    https://alge-timing.com/downloads/userGuides/TED10-BE.pdf. Verified.
  - ALGE-Timing, Teledata TED-TX400 and TED-RX400 manual, Version-E150330,
    https://alge-timing.com/downloads/userGuides/TED400-BE.pdf. Verified.
  - ALGE-Timing, general catalogue 2017, pp. 32-34 (held). Verified.
  - ALGE-Timing, Funksystem TED2 manual (German), Version D25-04-10,
    https://alge-timing.com/downloads/userGuides/TED2-BD.pdf. Verified.
-->

This article is a stub. Teledata TED is the first-generation
[ALGE-Timing](../../../vendors/alge-timing.md) 433 MHz timing radio, a `TED-TX` transmitter and
`TED-RX` receiver sold in 10 mW (about 1.5 km) and 400 mW (about 5 km) versions, which carries
start and finish impulses or serial data to a timer, PC or display board and was followed by the
incompatible [TED2](alge-ted2.md).

See the [swimming accessories overview](index.md) for the other accessories this wiki covers.
