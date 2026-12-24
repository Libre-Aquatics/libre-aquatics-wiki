---
title: Lane4 HQ
description: >-
  Lane4 HQ is open-source team-management software for swim coaches that reads and
  writes Hy-Tek CL2, HY3 and event files.
tags:
  - Software
  - Team management
  - Swimming
---

<!--
Research notes, Lane4 HQ. Surfaced 2026-10-23 while building the CL2 file reader.

Sources: github.com/JamesSingleton/lane4-hq (repository metadata through the GitHub API:
TypeScript, AGPL-3.0, created 22 January 2024, pushed 23 October 2026, homepage
lane4hq.com) and its README. The README aims it at coaches of teams travelling to other
clubs' meets and lists what it handles: rosters, entries, results, workouts, attendance and
calendars. Running a host team's meet, a portal for families and timing are not covered. Built on
Next.js with Postgres; an Electron desktop app is in the tree. Format code is in
packages/swim-formats (parsers and exporters for meet and roster files).

Its docs/formats/cl2.md documents CL2 entries and rosters as written by Team Manager,
checked against fixtures from a high school team with names and contact details replaced.
Points recorded: the checksum sums CP-1252 bytes; the A0 tail tags are TM41 for entries,
TM43 for rosters and MM40 for results; Team Manager writes file code 20; class year in D0
columns 8-9; and Lane4 writes its own publisher and software name in place of Hy-Tek's on
files it creates. The fixtures (packages/swim-formats/fixtures/*.cl2, nine files including
a 2005 Meet Manager 1.4 results file) were run through this wiki's CL2 reader. Every line
passed the published checksum except each A0, where the replaced phone number changed the
sum.

Still to research: whether lane4hq.com is a live product, its pricing, and who is behind it
beyond the repository owner.
-->

This article is a stub. Lane4 HQ is open-source software, published under the AGPL in
2024, for coaches of visiting swim teams to manage rosters, meet entries and results, and it
reads and writes Hy-Tek [CL2](../file-formats/cl2.md), [HY3](../file-formats/hy3.md) and event files.

Its format notes and public CL2 test files were used to check the wiki's
[CL2 file reader](../../tools/cl2-reader.md); see the [software overview](../index.md) for what
this section covers.
