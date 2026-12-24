---
title: EasyFW
description: >-
  EasyFW is Björn Stickan's stand-alone PC timing program for open water swimming, which
  passes finish times to EasyWk.
tags:
  - Software
  - Timing
  - Open water
---

<!--
Research notes, EasyFW. Named in the EasyWk stub's notes (easywk.de/doc/DokuEasyFW.pdf, not
read); stubbed 2026-10-28 while building out easywk.md.

  - easywk.de home page (read 2026-10-28): stand-alone PC-based timing for open water; records
    times, assigns start numbers, exports finish times for EasyWk 5; version 1.03 of
    18 December 2019.
  - easywk.de/easywk.php: lists EasyFW among add-ons, as an open water timing tool exporting
    finish times to EasyWk 5.
  - The 2016 EasyWk manual notes that for open water events the internal swimmer number is
    also the start number and can be shown in result entry.
Still to research: its manual (DokuEasyFW.pdf), how times are captured (keyboard, buttons,
transponders), and first release.

Added 2026-12-22:
The manual (state of 4 July 2018, https://www.easywk.de/doc/DokuEasyFW.pdf, German) has now been read in full.
- By Bjoern Stickan, developed with the Bavarian swimming association. Runs without EasyWk, and from a USB stick.
- Times come from the Windows clock when an operator clicks or presses a key; external USB buttons work, with a 0.1 s
  debounce option. No transponders are mentioned.
- Several races can start together or staggered. One networked PC does the timing while others assign start numbers.
- Course length tells the program whether a time is a split or a finish.
- Reads a CSV entry file from EasyWk; exports an EFW file, which is CSV under another extension, for EasyWk 5.
Still missing: first release, licence. Enough here for a full article.
-->

This article is a stub. EasyFW is a stand-alone program by Björn Stickan for timing open water
swims on a PC, which records finish times against start numbers and exports them to
[EasyWk](../meet-management/easywk.md); version 1.03 dates from December 2019.

See the [software overview](../index.md) for the other programs the wiki covers.
