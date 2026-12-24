---
title: SwimmeR
description: >-
  SwimmeR is an R package for importing and cleaning swimming results, including from
  PDF result sheets and Hy-Tek HY3 files.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, SwimmeR. Named on hy3.md before it had a page; given one 2026-10-23 while
building the HY3 file reader.

Sources: github.com/gpilgrim2670/SwimmeR (repository metadata through the GitHub API: R,
created 29 September 2019, last pushed 24 March 2023) and CRAN, version 0.14.2, published
24 March 2023, title "Data Import, Cleaning, and Conversions for Swimming Results", author
Greg Pilgrim with Caitlin Baldwin as contributor, MIT licence. The source has hy3_parse.R,
hy3_places.R and hy3_times.R; its inst/extdata holds many PDF result sheets (Hy-Tek and
Omega) as test data but no .hy3 file. hy3.md records that it reads HY3 and does not write it.

Not checked: how much of the HY3 layout it decodes, and whether development has stopped
(no push since March 2023).
-->

This article is a stub. SwimmeR is an R package, published on CRAN and last released in
March 2023, that imports and cleans swimming results from PDF result sheets and Hy-Tek
[HY3](../file-formats/hy3.md) files.

It reads HY3 but does not write it; see the [software overview](../index.md) for what this
section covers.
