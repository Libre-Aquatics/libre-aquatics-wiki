---
title: Timer Interface 2000
description: >-
  Timer Interface 2000 is a Daktronics program that converts Colorado Time Systems and Omega timer
  output into real-time data for Daktronics Venus matrix displays.
tags:
  - Software
  - Timing
---

<!--
Research notes, Daktronics Timer Interface 2000. Surfaced 2026-12-18 while building out
software/file-formats/ertd.md.

Source: Daktronics, Aquatics Interface with Daktronics Matrix Displays Technical Guide, DD1387596
Rev 2, 16 April 2012 (held under sources/vendors/daktronics/scoreboards-displays/,
https://www.daktronics.com/web-documents/customer-service-manuals/dd1387596.pdf). Verified there:
- Converts Omega or Colorado timer output into RTD that a Daktronics matrix can show; written
  "TimerInterface 2000" and "Timer Interface 2000" in the same guide.
- Setup for a Colorado console: add an input (Colorado Timer, COM port, 9600 baud, even parity,
  8 data bits, 2 stop bits), then an output of type "Venus Enhanced RTD" sent over UDP (port 3002
  in the example; the drawing gives 3002 for Galaxy systems and 21000 for DMP 8000). The program
  must be restarted after each input or output is configured. A second console is added the
  same way with an RTD offset of 10000.
- Its own manual is the "Timer Interface Software Manual", ED-12452. Not held.

Still to check: release date and versions; whether it still ships; which Omega consoles it
accepts and how.
-->

This article is a stub. Timer Interface 2000 is a Daktronics program that takes the serial output
of a Colorado Time Systems or Omega timing console and converts it into real-time data, including
[Venus Enhanced RTD](../file-formats/ertd.md), for a Daktronics [Venus](venus.md) matrix display.

See the [display software overview](index.md) for the other programs the wiki covers.
