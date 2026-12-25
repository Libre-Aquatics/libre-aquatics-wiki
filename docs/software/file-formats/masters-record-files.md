---
title: Masters record files
description: >-
  Masters record files are the comma-separated .lcm, .scm and .scy files that Hy-Tek's Meet Manager
  reads for US Masters and world masters swimming records.
tags:
  - Software
  - Masters
  - Reference
---

<!--
Research notes, masters record files. Surfaced 24 December 2026 while writing the REC article.

Hy-Tek's Meet Manager 8 guide (https://hytek.active.com/user_guides_html/swmm8/importrecords.htm and
exportrecords.htm) says that Meet Manager imports comma-delimited US Masters record files with the extensions
.scm, .lcm and .scy, that World and National files for all three courses come with the program, and that a
meet set up as Masters exports its records in this format. It names the files IWRL and RWRL (world) and INAT and
RNAT (US national), and points to FINA and USMS web pages for updates. Those pages were not checked and
are probably gone.

Seen in the copies supplied with the Meet Manager 8 demo, not in any published description: plain text, one
record a line, fields padded with spaces and separated by commas. Order: WOMEN or MEN, age group (18-24), distance
with M. for metres, stroke (FREE, BACK, BRST, FLY, I.M.), holder, date as MM-DD-YY, time. The first letter of the file name looks like
I for individual and R for relay.

Still to research: the relay line layout, the yards wording, who first defined the format (USMS or Hy-Tek),
whether USMS still publishes such files, and whether Team Manager reads them.
-->

This article is a stub. Masters record files are comma-separated text files with the extensions `.lcm`, `.scm`
and `.scy`, one for each course, that Hy-Tek's [Meet Manager](../meet-management/hy-tek-meet-manager.md) uses
for US Masters and world masters records.

See the [REC article](rec.md) for the binary format that Meet Manager uses for other records.
