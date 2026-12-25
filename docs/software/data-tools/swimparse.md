---
title: swimparse
description: >-
  swimparse is an open-source JavaScript library that reads SDIF, HY3, EV3 and HYV swim meet
  files and returns one common JSON structure.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, swimparse. Found 2026-12-24 while building out the HYV and EV3 pages.

Verified, read 2026-12-24:
- github.com/g0rgonus/swimparse, repository metadata through the GitHub API: JavaScript, MIT,
  created 31 July 2026, last pushed 26 September 2026, no homepage.
- Its README: npm package swimparse with a command-line program, no dependencies, for browsers and
  Node. Reads SDIF version 3 and HY3 results, and EV3 and HYV event lists. It states that it only
  reads and emits JSON.
- src/setup.js: notes on the EV3 and HYV layouts worked out from real files, among them that HYV
  rotates its three course columns while EV3 keeps them fixed. The field before each qualifying time
  was blank in its samples and is left out of its output. This wiki's hyv.md explains that field.
- test/fixtures: EV3 and HYV pairs and one meet's HY3 and CL2 results. The event pairs were used to
  check the course order on hyv.md.
- flipturn's HYV reader says in its source that it was ported from swimparse.

Still to research: who maintains it, and whether any product uses it.
-->

This article is a stub. swimparse is an open-source JavaScript library, first published in 2026 under
the MIT licence, that reads [SDIF](../file-formats/sdif.md) and [HY3](../file-formats/hy3.md) results
and the [EV3](../file-formats/ev3.md) and [HYV](../file-formats/hyv.md) event lists.

It converts them to a common JSON structure and does not write any of the formats; see the
[software overview](../index.md) for what this section covers.
