---
title: ALGE TED2 radio system
description: >-
  The TED2 is an ALGE-Timing 433 MHz long-range radio pair with GPS-synchronized timing built
  in, sending time stamps or impulses up to about 4.5 km.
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
    value: 'Two banana timing channels, banana RS232 out, USB-C, BNC antenna'
  - label: Predecessor
    value: '[TED](equipment/swimming/accessories/alge-ted.md)'
  - label: Accessories
    value: 'cables [319-03](equipment/common/accessories/alge-cable-319.md), [327-02](equipment/common/accessories/alge-cable-327.md), [104-10](equipment/common/accessories/alge-cable-104.md) and [105-10](equipment/common/accessories/alge-cable-105.md); [BNC-ANT](equipment/swimming/accessories/alge-bnc-ant.md) antenna, [BNC-V5](equipment/common/accessories/alge-bnc-v5.md) extension, [KL-TED2](equipment/common/accessories/alge-kl-ted2.md) case'
  - label: Dimensions
    value: '152 × 81 × 40 mm without antenna'
  - label: Weight
    value: '320 g without antenna'
  - label: Power
    value: 'Internal Li-ion battery, 3.6 V, 10.4 Wh; USB-C'
  - label: Manual
    value: TED2 leaflet, V E-230511
    href: 'https://alge-timing.com/downloads/leaflets/TED2_PE.pdf'
---

<!--
Research notes, ALGE TED2. Stub created 2026-12-11. Named without a page in the research comments
on equipment/swimming/accessories/alge-wtn.md (ALGE's radio-systems category: "TED2 (433 MHz,
for long distances)") and software/timing/alge-excel-writer.md (Excel Writer support from June
2023).

Scope note: ALGE files the TED2 under winter sports, cycling and motor sport, and its schematics
cover skiing, canoeing, rowing, horse racing, show jumping and mountain biking. No source ties it
to swimming. Filed beside the WTN, ALGE's other radio system, because the wiki has no general
radio section. Drop or move if the wiki narrows to aquatic use.

What the sources say (read 2026-12-11):
  - TED2 leaflet, V E-230511 (4 pp., PDF created 11 May 2023). Verified:
      - A radio with a timing unit inside: a TCXO kept calibrated by a built-in GPS receiver.
        433 MHz band, 139 selectable channels, power set by the user; range given as up to
        4.5 km.
      - A keypad lets bibs be entered at either end. The transmitter (TED2-TX) has two timing
        channels; several transmitters can be set to different channels, and one receiver
        (TED2-RX) takes up to ten at once. A time stamp carries time of day, channel and bib or
        a running number; a Timy3 accepts it with the bib. It can also pass plain impulses, so
        it works with older ALGE timers and most other makers' timers.
      - A PC reads time stamps over USB with software such as Time.NET 2.
      - Data: range to 23:59:59.9999, 1/10,000 s; sync by GPS or by an impulse; channels C0 to
        C9 selectable; 7000 time stamps stored; OLED 128 x 64; 12-key splash-proof keypad;
        Li-ion 3.6 V 10.4 Wh, about 3 h to charge; 24 h (TX) or 12 h (RX) at -20 C at one
        impulse a minute; -20 to +65 C; 152 x 81 x 40 mm; 320 g each; transmit power 10 mW
        standard, 5 to 500 mW adjustable; BNC antenna.
  - ALGE product page (alge-timing.com/en/product/2209/ted2-radio-system). Verified:
    433.0625 to 434.7875 MHz; memory 6900 times; range up to 1.5 km at 10 mW and up to 4.5 km at
    500 mW with clear line of sight; FIS homologated; accessories include cables 319-03 (RX to
    Timy3), 327-02 (Timy3 compatibility mode), 104-10 (RX to PC), 105-10 (PC to TX), BNC-ANT
    antenna, BNC-V5 extension, P6-USB printer and KL-TED2 case.
  - Change_TED2.txt (last modified 15 June 2026): first entry V23.11 of 31 January 2023, an
    initial version for "TED2 Ref.2"; current firmware V26.41. Verified.
  - Time.NET 2 change log: TED2 added as a timing device in 2.3.6.1 (19 June 2023). Excel Writer
    change log: TED2 June 2023. Verified.

Discrepancies: memory is 7000 time stamps in the leaflet and 6900 on the product page. The
leaflet's 4.5 km range is the 500 mW figure; at the standard 10 mW the product page gives 1.5 km.

The first TED now has its own page (alge-ted.md); the TED2 manual D25-04-10 says the two cannot
work together. Earlier note: the first TED was not established (the name implies a predecessor; the 2017 catalogue's p. 32 has a
TED radio-link page, not read in full here); introduction date of the TED2 beyond the early-2023
firmware.

Sources:
  - ALGE-Timing, Teledata TED2 leaflet, V E-230511,
    https://alge-timing.com/downloads/leaflets/TED2_PE.pdf. Verified.
  - ALGE-Timing, TED2 product page, https://alge-timing.com/en/product/2209/ted2-radio-system.
    Verified.
  - ALGE-Timing, TED2 firmware change history,
    https://alge-timing.com/alge/download/uC/Change_TED2.txt. Verified.
  - ALGE-Timing, Time.NET 2 change history,
    https://alge-timing.com/alge/download/software/HistoryTimeNET2.txt. Verified.
-->

This article is a stub. The TED2 is an [ALGE-Timing](../../../vendors/alge-timing.md) 433 MHz
radio pair, a `TED2-TX` transmitter and a `TED2-RX` receiver, each with a GPS-synchronized timing
unit, that sends time stamps with bib numbers or plain impulses to a
[Timy](../timers/alge-timy.md) or PC over distances the 2.4 GHz [WTN](alge-wtn.md) does not reach.

See the [swimming accessories overview](index.md) for the other accessories this wiki covers.
