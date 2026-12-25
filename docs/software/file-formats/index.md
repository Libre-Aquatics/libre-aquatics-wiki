---
title: File formats
seoTitle: Swimming meet file formats
description: "Formats for swim meet entries and results: SDIF, XSDIF, Lenex and the DSV-Standard, Hy-Tek's HY3, CL2, HYV, EV3, REC, STD and GEN, and scoreboard feeds."
updated: 2026-12-24
tags:
  - Software
  - Meet management
---

The interchange formats that move entries, event lists and results between team software,
meet software, timing systems and scoreboards.

## What lives here

- Open and federation formats with a published specification or a public maintainer.
- Hy-Tek's own formats and transfer methods.
- Data feeds read by scoreboards.

## Articles

### Open formats

[SDIF](sdif.md), the Standard Data Interchange Format published by United States Swimming,
is the open standard for moving entries and results between programs, carried in `.sd3`
files whose records are 162 bytes, the last two of them a line terminator.
[XSDIF](xsdif.md) is an XML form of the same standard accepted beside it, and
[Lenex](lenex.md) is the European format that answers the same need in XML. Germany keeps a
plain-text format of its own, the [DSV-Standard](dsv-standard.md).

### Hy-Tek formats

Hy-Tek's own formats are separate from that standard and come in pairs. Results go out as [CL2](cl2.md) and [HY3](hy3.md) together, event lists as
[HYV](hyv.md) and [EV3](ev3.md) together, with the older of each pair read by Team Manager
releases before 4.0G and the newer by 4.0G and later. Hy-Tek has published a specification
for none of these. Each line of an HY3 ends with a checksum the company never documented,
which the program enforces on import; swimming volunteers worked it out and published it in
2010, and it has been reproducible ever since.

Records and time standards travel in binary files instead of text. [REC](rec.md) holds a set of records and
[STD](std.md), with its larger form ST2, a set of time standards. Neither has a checksum.

Hy-Tek's earlier [Commlink](commlink.md) moved entries and results on a diskette and was
treated as an alternative to SDIF rather than an implementation of it.
[Generic network file sharing](generic-network-file-sharing.md) is the Meet Manager
interface that exchanges two text files with a timing program through a shared
folder. [SCH](sch.md) is the event schedule it sends, and [GEN](gen.md) holds the results of each race that
come back. GEN is the one Hy-Tek format here with a layout the company has published.

### Scoreboard data

[ERTD](ertd.md) is the real-time data format that Daktronics pairs with its Venus software
and that Swiss Timing consoles can also send.

The template and name files of the Colorado Time Systems display programs are described
under [display software](../display/index.md).

## How the formats differ

A file ending in `.sd3` is an SDIF file: SD3 is the extension the specification assigns,
not a format of its own.[^spec] The other names that come up beside it, CL2 and HY3, are
the two results files every Hy-Tek export contains. CL2 is the older and follows SDIF
closely, reusing its record codes, while HY3 is Hy-Tek's own layout.[^convert][^swimstd]
The HY3 carries data the CL2 cannot, among them results by division, semi-finals and
swim-offs.[^exporttm] Meet Manager can convert a CL2 to an `.sd3`; no documented route does
the same for an HY3.[^convert]

| | SDIF (`.sd3`) | CL2 | HY3 |
|---|---|---|---|
| Publisher | USA Swimming | Hy-Tek | Hy-Tek |
| Published specification | Yes, version 3 (1998) | No | No |
| Line length | 160 characters plus a line terminator | 160 characters | 130 characters |
| Per-line checksum | None | Four characters | Two characters |
| Record codes | Defined by the specification | Borrowed from SDIF | Hy-Tek's own |
| Route to SDIF | Is SDIF | Converted by Meet Manager | None documented |

The checksums matter most to anyone writing these files rather than reading them. Hy-Tek
never published either algorithm, and its software will not import an HY3 line whose
checksum is wrong.[^delano] Volunteers worked out both calculations and posted them in
2010.[^jwh] An SDIF record has no checksum at all.[^spec]

## See also

- [Software](../index.md): the programs that read and write these formats
- [Data tools](../data-tools/index.md): libraries, validators and converters
- [SDIF](../../tools/sdif-reader.md), [CL2](../../tools/cl2-reader.md),
  [HY3](../../tools/hy3-reader.md), [EV3](../../tools/ev3-reader.md),
  [HYV](../../tools/hyv-reader.md), [REC](../../tools/rec-reader.md),
  [STD](../../tools/std-reader.md) and [GEN](../../tools/gen-reader.md) file readers: open each kind of file in the browser
- [Meet management software](../meet-management/index.md) and
  [team management software](../team-management/index.md): the two ends of the exchange

See everything tagged [Software](../../categories.md).

## References

[^spec]: [USA Swimming, Standard Data Interchange Format version 3](https://www.usms.org/admin/sdifv3f.txt) (28 April 1998).
[^exporttm]: [HY-TEK, Export results for TEAM MANAGER or SWIMS](https://hytek.active.com/user_guides_html/swmm8/exportresultstotm.htm) (Meet Manager 8 user guide).
[^swimstd]: [Swim Community, Understanding swimming file formats](https://community.swimstandards.com/topic/94/understanding-swimming-file-formats-sdif-sd3-hy3-and-cl2) (community discussion).
[^convert]: [HY-TEK, Convert a Hy-Tek Export CL2 File to SDIF](https://hytek.active.com/user_guides_html/swmm8/converttosdif.htm) (Meet Manager 8 user guide).
[^jwh]: [jwh, HY-TEK CL2 and HY3 checksum algorithms](https://rec.sport.swimming.narkive.com/y9WjLwDk/hy-tek-cl2-and-hy3-checksum-algorithms), rec.sport.swimming, 28 October 2010.
[^delano]: [Troy DeLano and Mike Walsh, Hy-Tek file format documents](https://github.com/jgolliher/hyparse/tree/main/resources) (2012–2013; preserved in the hyparse repository after the original link lapsed).
