---
title: flipturn
description: >-
  flipturn is an open-source TypeScript library that reads SDIF, CL2, HY3 and Hy-Tek event
  files into one common meet model and writes SDIF entry files.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, flipturn. Cited on hy3.md in December 2026 before it had a page; given one
2026-12-24.

Verified, read 2026-12-24:
- github.com/enagon-athletics/flipturn, repository metadata through the GitHub API: TypeScript,
  MIT, created 26 September 2026, last pushed 21 December 2026, no homepage.
- Its README: npm package @enagonathletics/flipturn, ES modules, for Node 22 or later, Bun and
  browsers, no runtime dependencies, API still unstable before 1.0. Its format table says it reads
  SDIF v3 (.sd3 and .cl2), HY3, EV3, HYV and zip archives, and writes only SDIF entries, with a
  Canadian mode and a TeamUnify layout. It does not read HY3 splits (G1) or Lenex.
- The README's claims about formats, not tested here: HY3 has no entry-limit field; it reads an
  entry fee at columns 33-38 (counted from 1) of E1 and F1; and it leaves the B2 meet fee
  unmodelled because it could not confirm swimlib's position for it. This wiki's own notes on the
  meet fee are on the HY3 file reader page.

The GitHub repository description says the library reads and writes all of these formats; the
README's table limits writing to SDIF. The table is followed here.

Still to research: who Enagon Athletics is and what product uses the library, and how its HY3
results compare with this wiki's reader on the same file.
-->

This article is a stub. flipturn is an open-source TypeScript library, first published in 2026 by
Enagon Athletics under the MIT licence, that reads SDIF, [CL2](../file-formats/cl2.md),
[HY3](../file-formats/hy3.md) and Hy-Tek event files.

It writes SDIF entry files but not HY3; see the [software overview](../index.md) for what this
section covers.
