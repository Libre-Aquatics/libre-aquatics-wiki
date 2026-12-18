---
title: SwimDive Request II
description: >-
  SwimDive Request II is a Daktronics program that lets a Venus 7000 display operator request
  start lists and results from Hy-Tek Meet Manager for a matrix display.
tags:
  - Software
  - Meet management
---

<!--
Research notes, Daktronics SwimDive Request II. Surfaced 2026-12-18 while building out
software/file-formats/ertd.md.

Source: Daktronics, Aquatics Interface with Daktronics Matrix Displays Technical Guide, DD1387596
Rev 2, 16 April 2012 (held under sources/vendors/daktronics/scoreboards-displays/,
https://www.daktronics.com/web-documents/customer-service-manuals/dd1387596.pdf). Verified there:
- Runs on the Venus 7000 (or VPlay) machine and queries Meet Manager.
- Its Port settings window takes the number of the Venus 7000 RTD input, a port name, a sign service
  ("." when Venus runs on the same computer, otherwise a network sign service name) and a "use
  with" choice; under that choice the window shows how the other parts of the system must be
  set. Tested by requesting a start list and watching the Venus RTD template view.
- Can be opened several times, one per RTD input, when more than one input carries results.
- Not available when an ARES 21 feeds Venus in ERTD mode.

Still to check: version history; whether a SwimDive Request (I) existed; current availability.
-->

This article is a stub. SwimDive Request II is a Daktronics program that lets the operator of a
[Venus](venus.md) 7000 system request start lists and results from Hy-Tek Meet Manager
for a matrix display.

The guide that describes it notes it cannot be used when an ARES 21 sends
[ERTD](../file-formats/ertd.md) straight to Venus.
