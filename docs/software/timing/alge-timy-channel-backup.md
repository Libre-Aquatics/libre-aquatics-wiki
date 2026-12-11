---
title: Timy Channel Backup
seoTitle: ALGE Timy Channel Backup software
description: >-
  Timy Channel Backup is a free ALGE-Timing Windows program that logs a Timy timer's channel
  impulses to an Excel sheet and shows how far the channels deviate.
tags:
  - Software
  - Timing
---

<!--
Research notes, ALGE Timy Channel Backup. Stub created 2026-12-11. Not previously named in docs/;
found on the ALGE downloads page while researching wave-7 stubs.

What the sources say (read 2026-12-11; verified unless marked):
  - ALGE downloads page, software section, entry " TIMY Channel Backup ": special PC software that
    writes channel data to an Excel sheet and can compare the deviation between channels; English
    and German; Windows 7, 8, 10 and 11; version 2.3.5.1; installer TimyChannelBackupSetup.exe; no
    change log linked.
  - The installer (about 5.5 MB, last modified 22 May 2023 by HTTP header) is an Inno Setup 6.1.0
    package whose version resource reads product "Timy Channel Backup", company Alge-Timing,
    version 2.3.5.1, copyright Wolfgang Alge. The program inside was not unpacked or run.
  - Version numbering: other ALGE programs from the same developer pattern encode year and month
    in the second and third fields (DogNow Connector 2.1.11.1 = November 2021, 2.4.11.1 =
    November 2024, per its change log). By that pattern 2.3.5.1 is May 2023, which matches the
    file date. Inferred.
  - The purpose reads as checking redundant channels against each other, for example a primary
    and a backup impulse source on two Timy channels. Inferred from the one-line description; no
    manual was found. It is distinct from the Timy's built-in "Backup" program, which has its own
    user guide ("TIMY Series - Backup", timy-backup-be.pdf).

Not established: which Timy generations it supports, connection type (USB through the Timy USB
driver is likely; inferred), whether Excel must be installed, first release.

Sources:
  - ALGE-Timing, downloads page, https://alge-timing.com/en/service-and-contact/downloads.
    Verified.
  - ALGE-Timing, TimyChannelBackupSetup.exe,
    https://alge-timing.com/alge/download/software/TimyChannelBackupSetup.exe (version resource
    read, not installed). Verified.
-->

This article is a stub. Timy Channel Backup is a free [ALGE-Timing](../../vendors/alge-timing.md)
Windows program (version 2.3.5.1 in 2026) that records the impulses on a
[Timy](../../equipment/swimming/timers/alge-timy.md)'s timing channels into an Excel sheet and
compares the channels' deviation from one another, separate from the Timy's built-in Backup
program and from [Excel Writer](alge-excel-writer.md).

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
