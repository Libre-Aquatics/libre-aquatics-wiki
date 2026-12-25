---
title: swimlib
description: >-
  swimlib is an open-source TypeScript library that reads and writes the swimming
  interchange formats, including SDIF, HY3 and EV3.
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, swimlib.

Already cited on the HY3 and CL2 pages before it had one of its own; this page closes that
gap. Surfaced again while building out SDIF, where its handling of the three formats is the
most precise available statement of how closely CL2 tracks SDIF.

Source. The repository at github.com/dmanusrex/swimlib and its README. No other source was
consulted, and nothing here is independently verified; the claims below are the project's
own description of itself.

Recorded from the README: TypeScript, no runtime dependencies, targets Node 20 or later and
browsers. Reads and writes SDIF (SD3), HY3, EV3, REC and STD/ST2. Reads CL2 only, and does
so by running its SDIF parser with mandatory-field checks relaxed and checksum validation
switched off, which is why the CL2 page uses it as evidence for how near the two formats
are. HY3 checksums are verified; CL2 checksums are not. Round-trip fidelity is claimed as
byte-identical for REC and STD/ST2, and for SDIF and HY3 only where the library wrote the
file itself, with third-party files coming back with padding normalized to the
specification. That last detail is worth keeping: it implies real files in circulation are
padded in ways the specification does not require.

The HY3 page dates the project to September 2026 and names dmanusrex as the author. Neither
a release history nor a licence was recorded on this pass.

Two further implementations were found alongside it and each needs its own page if this
wiki is to cover the ground: tdsmith/sdif, a Python library from 2023 under Apache 2.0
working from the same 1998 document, and the older reverse-engineering work by Michael
Walsh and Troy DeLano that the HY3 page already cites.

Its HY3 notes, checked 23 October 2026 against Meet Manager 8.0Gh exports made one setting
at a time: it reads D1 status * as inactive, where Hy-Tek's own help and the exports give
foreign; and with hytek-parser it reads B2 95-96 as a masters flag, which is the meet's
division scoring choice (the class, including masters, is at 97-98). Its reading of the
touchpad time at E2 66-73 was confirmed by a Meet Manager 8.0Gh export on 3 November 2026;
its reading of the C2 registering body was not tested in that pass.

Still to research: licence, release history, who dmanusrex is, whether the library is used
by anything else.

Its REC and STD/ST2 notes were checked on 24 December 2026 against Hy-Tek's own files and Meet Manager
8.0Gh. REC agrees, apart from the mixed sex code 0, which it does not list. For STD it gives eight labels
where the files have ten, and it reads only as many blocks as the header counts, which drops the last
event of files that count events only. Details are on the STD page.
-->

This article is a stub. swimlib is an open-source TypeScript library with no runtime
dependencies that reads and writes the swimming interchange formats, covering
[SDIF](../file-formats/sdif.md), [HY3](../file-formats/hy3.md), [EV3](../file-formats/ev3.md), [REC](../file-formats/rec.md)
and [STD/ST2](../file-formats/std.md), and reading
[CL2](../file-formats/cl2.md) by relaxing its SDIF parser.

It is the modern counterpart to the volunteer reverse-engineering that documented Hy-Tek's
formats in the first place; see the [software overview](../index.md) for what this section
covers.
