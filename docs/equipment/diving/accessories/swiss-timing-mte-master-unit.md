---
title: Swiss Timing MTE master unit
description: >-
  The MTE master unit is the USB radio modem, a MaxStream XBee-PRO-PKG, that Swiss Timing supplied to
  link MTE judges' keypads to a scoring computer.
tags:
  - Equipment
  - Diving
  - Artistic swimming
  - Scoring
infoboxTitle: MTE master unit
infobox:
  - label: Manufacturer
    value: '[MaxStream](vendors/maxstream.md), programmed and supplied by [Swiss Timing](vendors/swiss-timing.md)'
  - label: Model
    value: XBee-PRO-PKG
  - label: Type
    value: USB radio modem
  - label: Connection
    value: USB to the computer; ZigBee radio to the keypads
  - label: Used with
    value: '[MTE judge''s keypad](equipment/diving/omega-mte-keypads.md)'
---

<!--
Research notes, Swiss Timing MTE master unit. Surfaced 2026-12-31 while building out omega-mte-keypads.md.

- Swiss Timing datasheet 3474.525.02 (held; archived at https://web.archive.org/web/20231106153453/https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_AQ_MTEjudgesPortableTerminal_0913_EN.pdf):
  one in every keypad set (3474.905 to .914), none with the single keypad 3474.900; USB to the computer; up to 14 keypads. The picture shows a small dark
  metal box with fixing flanges and an upright antenna. Verified.
- MTE user manual 3474.500.02 v1.2, January 2010 (held; no publisher copy online), printed p. 7: the keypad kits come with a USB radio converter, a MaxStream
  XBee-PRO-PKG programmed at Swiss Timing's factory. Two Windows drivers, on the ARES CD in a folder whose name calls the device the MTE USB master; a
  configurator in the three ARES sports programs; 19,200 baud advised; lowest power level required in Europe. The picture shows the box on the datasheet. Verified.
  That the datasheet's master unit is this modem follows from the folder name, the picture and there being one per set.
- MaxStream XBee-PRO PKG datasheet, 2005 (https://web.archive.org/web/20060313181542/http://www.maxstream.net/products/xbee/datasheet_XBee-PRO_PKG_RF-Modems.pdf):
  the USB model is the PKG-U; USB powered, 300 mA when sending; 11.4 x 7.0 x 2.9 cm; 150 g; RPSMA antenna socket; 2.4 GHz; 100 mW EIRP, 10 dBm limit in Europe.
  Swiss Timing does not print the letter U, so applying these figures to the MTE unit is an inference.
- DIV Scoring Manager manual 3480.513.02 v1.9, p. 33: wireless keypads use an XBee connector at 19,200 baud 8N1, which agrees.
- DiveRecorder page (https://web.archive.org/web/20240915010702/https://diverecorder.co.uk/dive/JKeypads.php): needs an XBee Pro device per event for the MTE.
Not found: a Swiss Timing part number for the modem alone, and whether later sets had a Digi-branded one.
-->

This article is a stub. The MTE master unit is a USB radio modem, the [MaxStream](../../../vendors/maxstream.md) XBee-PRO-PKG, that
[Swiss Timing](../../../vendors/swiss-timing.md) programmed and supplied to link up to 14 [MTE keypads](../omega-mte-keypads.md) to a computer.

See the [diving cables and accessories overview](index.md) for related parts.
