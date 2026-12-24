---
title: tunas
description: >-
  tunas is an open-source Python library that parses CL2 and HY3 swimming results files
  and documents the CL2 layout field by field.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, tunas. Surfaced 2026-10-23 while building the CL2 file reader.

Sources: github.com/ajoe2/tunas (repository metadata read through the GitHub API: Python,
MIT licence, created 23 May 2026, last pushed 21 October 2026, description "Hy-Tek Meet
Result Parser", documentation at ajoe2.github.io/tunas); PyPI project "tunas", version 0.6.1,
requires Python 3.12 or later, summary naming .cl2 (SDIF v3) and Hy-Tek .hy3 results.

Its docs/formats/cl2_format.md is a field-by-field reference for SDIF v3 as CL2 uses it,
marking where real files depart from the specification. The project says those marks rest
on a sweep of roughly 2,190 files and 6.35 million records from the Pacific and Michigan
LSCs; that figure is the project's own and was not checked. Claims recorded from it: CL2
files are encoded CP-1252; meet-results files use only A0, B1, C1, D0, D3, E0, F0, G0 and
Z0; B2, C2, D1, D2 and the J records never appear. The repository also ships two CL2 test
files (tests/data/aaa_league_championship.cl2 and reno_walk_on_meet.cl2), both written by
Meet Manager 8.0Ca; this wiki's CL2 reader was checked against them and every line passed
the published checksum.

Its HY3 field reference, checked 23 October 2026 against Meet Manager 8.0Gh exports made
one setting at a time (see the research notes on the HY3 file reader page): its offsets for
times, places, heat, lane and seed hold, and it is right that F3's twelfth slot character is
the round. Three readings did not hold. E2 round S is a semifinal, not a swim-off (a
swim-off is a separate event, marked S in E1 column 96, with round F). E1 column 32 is not a
time-standard class: it is the event's status, with A, B and C marking the latest round done and S a scored event.
F1 columns 13-14 are not the swimmers' sex but the relay gender and the event's sex.

Also confirmed by the same exports: its D1 citizenship at 113-115 (a demo swimmer set to
CAN). Its E2 description gives no meaning for 34-36, which turned out to be the judge's
decision place set in Meet Manager's Run screen.

Still to research: who maintains it, whether it writes files as well as reading them, and
how its HY3 support compares with swimlib's.
-->

This article is a stub. tunas is an open-source Python library, published under the MIT
licence in 2026, that reads [CL2](../file-formats/cl2.md) and [HY3](../file-formats/hy3.md) meet results files and
documents the CL2 record layout field by field.

Its public CL2 test files were among those used to check the wiki's
[CL2 file reader](../../tools/cl2-reader.md); see the [software overview](../index.md) for what
this section covers.
