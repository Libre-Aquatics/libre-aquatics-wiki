---
title: Data tools
seoTitle: Swim meet data tools
description: "Swimming meet data tools include an SDIF validator, libraries for reading Hy-Tek files and PDF results, and a converter for German DSV-Standard files."
updated: 2026-12-24
tags:
  - Software
---

Libraries, validators and converters that work on swim meet files without defining a format
of their own.

## What lives here

- Validators, which check a file against a published layout before it is imported.
- Libraries, which other programs use to read and write the formats.
- Converters, which turn a meet file into another form such as a spreadsheet.
- Viewers, which display a file without a meet program.
- Report parsers, which extract results from published pages and documents.

## Why files need checking

This section explains what the formats themselves can and cannot detect. The formats differ in
how a damaged file shows itself. Version 3 of [SDIF](../file-formats/sdif.md) dropped the checksum
fields that earlier versions had, so nothing inside an SDIF file marks a record as
altered.[^sdif] Each line of an [HY3](../file-formats/hy3.md) file does end in a checksum, and
Hy-Tek's programs will not import a line whose checksum is wrong.[^delano]

A file can also follow the record layout and still be refused. In one case discussed on the
sdif-forum group, Meet Manager rejected a hand-built entries file because of its text
encoding.[^forum] A program that writes these files therefore has to get the characters, the field
positions and, for HY3, the checksum right. swimlib checks HY3 checksums as it reads, but
switches that test off for [CL2](../file-formats/cl2.md).[^swimlib]

## Articles

- [SDIFCheck](sdifcheck.md): checks an [SDIF](../file-formats/sdif.md) file against the
  published layout; distributed from the site of
  [WinSwim](../meet-management/winswim.md), which moves entries and results between teams
  and programs as SDIF.
- [swimlib](swimlib.md): an open-source TypeScript library that reads and writes SDIF,
  [HY3](../file-formats/hy3.md) and [EV3](../file-formats/ev3.md).
- [SwimmeR](swimmer-r.md): an R package for importing and analyzing swimming and diving results
  from PDF and HTML reports and HY3 files.
- [libreDSV6.reader](libredsv6-reader.md): converts a Format 6 file of the
  [DSV-Standard](../file-formats/dsv-standard.md) into a spreadsheet.
- [Splash Result Viewer](splash-result-viewer.md): a discontinued free Windows program that
  displayed Splash and [Lenex](../file-formats/lenex.md) files.

## See also

- [File formats](../file-formats/index.md): the formats these tools read
- [Tools](../../tools/index.md): the file readers hosted on this site
- [Software](../index.md): the other programs the wiki covers

See everything tagged [Software](../../categories.md).

## References

[^sdif]: [USA Swimming, Standard Data Interchange Format version 3](https://www.usms.org/admin/sdifv3f.txt) (28 April 1998), list of revisions.
[^delano]: [Troy DeLano and Mike Walsh, Hy-Tek file format documents](https://github.com/jgolliher/hyparse/tree/main/resources) (2012–2013).
[^forum]: [sdif-forum](https://groups.google.com/g/sdif-forum/c/IimMpaspO70) (an entries file rejected over text encoding).
[^swimlib]: [dmanusrex, swimlib](https://github.com/dmanusrex/swimlib).
