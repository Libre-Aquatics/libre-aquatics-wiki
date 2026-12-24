---
title: hyparse
description: >-
  hyparse is an open-source Python tool that extracts swimming results from Hy-Tek HY3
  files and keeps the community HY3 format notes of 2012-13.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, hyparse. Named on hy3.md before it had a page; given one 2026-10-23 while
building the HY3 file reader.

Sources: github.com/jgolliher/hyparse (repository metadata through the GitHub API: Python,
created 28 January 2024, last pushed 18 June 2026, description "HyTek swim file parsing", no
licence declared) and its README, which describes extracting individual and relay results
from an .hy3 into CSV files, JSON or a pandas DataFrame, run from main.py.

Two things make it matter beyond its own code. Its resources/ folder keeps the 2012-13
community format documents (DeLano's Visio sheets for A1, C, E1 and the 2013 Hy-Tek.pdf,
Walsh's F3 relay sheet, and an unattributed 2012 hy_tek_formats notes file) after the
original Dropbox links died; hy3.md tells that story. And data/hy3/ holds nine real Meet
Manager results files from 2010 to 2025, mostly NCAA and SEC meets, which were used to
check this wiki's HY3 reader: every line passed the published checksum. Its
tests/fixtures/sample_minimal.hy3 is hand-made with lines of the wrong width and is not
Hy-Tek output.

Still to research: whether it is maintained, whether a PyPI release exists (none found
under the name hyparse), and which record types it decodes.
-->

This article is a stub. hyparse is an open-source Python tool, begun in 2024, that extracts
individual and relay results from Hy-Tek [HY3](../file-formats/hy3.md) files into CSV, JSON or a data frame.

Its repository also keeps the community HY3 format notes of 2012–13 and real results files
used to check the wiki's [HY3 file reader](../../tools/hy3-reader.md); see the
[software overview](../index.md) for what this section covers.
