---
title: hytek-parser
description: >-
  hytek-parser is an open-source Python library that reads the HY3 results files and
  event files written by Hy-Tek Meet Manager.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, hytek-parser. Named on hy3.md before it had a page; given one 2026-10-23
while building the HY3 file reader.

Sources: github.com/SwimComm/hytek-parser (repository metadata through the GitHub API:
Python, MIT, created 21 September 2021, last pushed 13 October 2026) and PyPI, package
hytek-parser, version 3.1.0, author Nino Maruszewski, summary describing parsers for the
files Meet Manager produces. hy3.md already records that it raises NotImplementedError for
checksum validation, so it reads and does not write.

Its line parsers (hytek_parser/hy3/line_parsers/) give a field layout for every HY3 record
from A1 to H2, and enums.py gives code tables, including platform diving as stroke H and the
meet-type codes. Checked against real files on 23 October 2026, with the CL2 from the same
export as the reference:
- confirmed: E1 column 84 X marks an exhibition swim (the CL2 marks the same swims); the F2
  layout with four reaction or exchange times at columns 83-102 and the date at 103; the
  E2 reaction time at 83-87; G1 split counters wrapping at 100 on long swims.
- not confirmed: its reading of status F as false start (the paired CL2 writes NS, a no
  show) and S as scratch only partly (S appears only on prelim swims that have a time); its
  watch-time offsets 39, 47 and 55, which start one or two columns after where the values
  actually sit.
- contradicted by Meet Manager 8.0Gh exports made one setting at a time (23 October
  2026): B2 columns 95-96 are not a masters flag but the meet type, the division scoring
  choice (06 is divisions by time standard), and 97-98, which it reads as meet type, are
  the meet's class (06 is masters). Its event-sex reading of E1 column 14 (X for a mixed
  event) was confirmed by the same exports.
- also contradicted (3 November 2026): E2 columns 75-82, which it names backup_4_time, are
  not a fourth backup but the watch time typed on Meet Manager's Heat Malfunction screen, as
  an export with known values showed. Its fixture README found no non-zero value there;
  real files elsewhere have some.
- also contradicted (later the same day): D1 columns 84-88, which it reads as the team's own
  swimmer number, are Meet Manager's competitor number (a demo export changed one to 777),
  and E1 columns 92-93, which it reads as a division from older versions, are the event's
  division code, three columns wide, with the division's place in the list at 30-31.
Its tests/hy3/fixtures/ holds eight trimmed, redacted real files from Meet Manager 2.0Fg to
8.0Gh, with a README giving their provenance; redaction changed some lines, so those fail
their checksums.

Still to research: the SwimComm organisation, and how far its EV3 and HYV support goes.
-->

This article is a stub. hytek-parser is an open-source Python library, first published in
2021 under the MIT licence, that reads the [HY3](../file-formats/hy3.md) results files and event files that
Hy-Tek Meet Manager writes.

Its field layout and test files were used to check the wiki's
[HY3 file reader](../../tools/hy3-reader.md); see the [software overview](../index.md) for what
this section covers.
