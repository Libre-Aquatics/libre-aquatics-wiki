---
title: CL2 file format
schemaType: none
description: "CL2 is the older of Hy-Tek's two export formats, carrying rosters, entries and results, and the one Meet Manager converts to the published SDIF standard."
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, CL2.

Written with the HY3 page after the Meet Manager pass. The same caveat applies and is worth
repeating: a corpus-wide search of sources/ for .cl2 returns no genuine hit, only OCR noise
in periodical result tables where a team code runs into a time. Nothing here comes from the
held collection.

The lineage is settled by the vendor rather than inferred. Hy-Tek's Meet Manager 8 user
guide, in the page documenting the conversion utility, calls CL2 the old format contained in
a Hy-Tek export zip alongside the newer .hy3. That is Hy-Tek describing its own formats, so
it is the best statement available on which came first, and it is why this page says older
rather than legacy or obsolete: the vendor still ships it in every export.

The conversion is the most useful concrete thing on the page and it is fully documented by
Hy-Tek. File / Export / Convert a HY-TEK CL2 Export File to SDIF, producing a file named on
the pattern "CL2 Converted to SD3<database>-<nnn>.SD3". Note the output naming embeds the
database name and a sequence number. Note also that the conversion exists for CL2 and not,
as far as anything read, for HY3, which is a small but real asymmetry: the older format is
the one with a sanctioned bridge to the open standard.

What CL2 carries is stated slightly differently by different sources. Hy-Tek's guide frames
it as an export a third-party product can import. The community account describes it as team
roster and entry data that can also include results, moving between Team Manager and Meet
Manager, chiefly before a meet for entries and sometimes after one to bring results back.
Those are compatible, and the body follows the community account for content and the vendor
for status, saying which is which.

A relationship not to overstate. CL2 is close to SDIF but not the same, which is exactly why
a conversion utility has to exist, and third-party utilities to do the same job have
circulated. Do not write that CL2 is SDIF, and do not repeat the claim on
community.swimstandards.com that .hy3 and .sd3 both simply follow the SDIF standard; the
reverse-engineering accounts are more careful than that. Mike Walsh's formulation in 2011,
that the CL2 is very similar to but not exactly an SDIF file, is the one to follow. A
modern implementation operationalises it: swimlib parses CL2 by running its SDIF parser
with mandatory-field checks relaxed and checksums switched off, which is as precise a
statement of the closeness as anyone has made.

Structure, added in September 2026. A CL2 line is 160 characters, against HY3's 130, and
its checksum occupies the last four columns rather than the last two. The record codes are
SDIF's, A0 file description, B1 and B2 meet, C1 and C2 team, D0 for an individual swim, E0
and F0 for relays, Z0 to terminate, where HY3 reuses a few of the same letters for records
of its own. So the two formats are not variants of one another; they are a nearly-SDIF file
and a Hy-Tek file that happen to travel together.

The checksum, published but not verified here. The same 2010 Usenet post that gave the HY3
algorithm gave this one, and it is a different calculation: sum the character codes of the
first 156 columns with no positional weighting, integer-divide by 19, add 211, take the
last two digits reversed, and prefix two characters, NN when the line begins D0 and a space
followed by N otherwise. The HY3 algorithm was checked against real files on this pass and
holds; this one could not be, because no public CL2 sample was found. Treat it as published
and unconfirmed. Note also that a later poster reported the D0 prefix rule is incomplete,
holding only in results files, with entries files using the space-N form and some results
files carrying YN, so the rule as published is known to be wrong in at least one case.

The CL2 example on this page, September 2026. jwh's 2010 post printed a real A0 header
record, but the news client wrapped it at about 70 columns and the wrap points ate their
spaces. Reconstructing it is possible because the post also states the intermediate sum of
the first 156 columns as 7861: restore the line to 160 characters and the sum comes to 7861
whatever way the ten missing spaces are distributed, since spaces all carry the same
character code. Running the published algorithm on it then yields " N42", the checksum the
post prints. So the arithmetic is confirmed and the exact internal padding is not, which is
what the body says. Note this is weaker than the HY3 verification, which ran against 4,617
lines of genuine Meet Manager output; here the only test available is the one its author
supplied.

Still to research: the record layout, which is undocumented in the same way HY3's is; whether
CL2 carries the same per-line checksum that makes HY3 hard to write, which is likely given
the shared heritage but is nowhere stated in what was read; when Meet Manager began shipping
HY3 beside it; whether Hy-Tek has ever announced a date for dropping CL2; and which
third-party converters exist and whether any are maintained.

Update, 23 October 2026, from building the CL2 file reader (docs/tools/cl2-reader.md). Real
CL2 files were found after all: two open-source projects publish them as test data (lane4-hq,
packages/swim-formats/fixtures, nine files: Meet Manager 1.4Qe of 2005 and 8.0Fd results,
Team Manager 2.1L and 8.0D entries and rosters; tunas, tests/data, two Meet Manager 8.0Ca
results files), clubs post Meet Manager export zips on their results pages, and further
files were downloaded from Swimcloud and exported from Meet Manager 8.0. Run over all of
them, the published algorithm reproduced the checksum on every line except the A0 lines of
the lane4 fixtures, whose author replaced the contact details. So the arithmetic is now
confirmed on real output, from more than one program. lane4's notes add that the sum is of
CP-1252 bytes, not Unicode code points; the files tested contain only ñ outside ASCII, which
is the same either way, so that detail rests on lane4's statement.

The prefix question is settled by the same files. Results files (A0 file code 02) carry "NN"
on D0 and " N" on every other record; entry and roster files (Team Manager, file code 20)
carry " N" on every record, D0 included; the 2005 Meet Manager file has "YN" on two of its D0
lines. That matches the later poster's correction of jwh's rule. The Y is a separate flag
for a finals place set by a judge's decision, settled by a Meet Manager demo export and a
2024 results file with its HY3 (see the CL2 file reader's notes).

Also from those files: CL2 writes into SDIF's future-use columns (LSC at 4-5, class year at
8-9 on D0 and F0, a file label at A0 14-43, a format tag at A0 150-153: MM40 results, TM41
entries, TM43 rosters, which lane4 also documents), and some columns whose meaning no source
gives; see the reader page's notes. Swimcloud writes CL2 (A0 contact swimcloud.com, LLC,
version "0.1 Alpha"), but those files are not public, so the body does not say so with a
citation; the swimcloud.md page records it.
-->

CL2 is the older of the two file formats Hy-Tek ships in an export from
[Meet Manager](../meet-management/hy-tek-meet-manager.md). It carries a team's roster and its entries, and
sometimes the results of a meet as well, and it is the format Hy-Tek provides a documented
route out of.

## What it carries

A CL2 file moves roster and entry data between [Team Manager](../team-management/hy-tek-team-manager.md) and
Meet Manager: a club's swimmers and the events they are entered in before a competition,
and in the other direction the results afterwards.[^swimstd] That is the same job
[Commlink](commlink.md) did on a diskette in the 1990s, done as a file.

Like [HY3](hy3.md) it is proprietary to Hy-Tek and has no specification the company has
published, though volunteers worked out much of it. A CL2 line runs to 160 characters
against HY3's 130, its checksum occupies four columns where HY3 uses two, and it borrows
its record codes from [SDIF](sdif.md) instead of inventing them: a file description, meet
and team records, one record per individual swim, relay records and a
terminator.[^jwh][^swimstd]

That is why the two formats in a single Hy-Tek export are not two dialects of one thing.
One is a nearly-SDIF file and the other is Hy-Tek's own. A modern parser handles CL2 by
reading it with an SDIF parser held to looser rules, which is about as exact as the
relationship can be put.[^swimlib]

The checksum is a different calculation from HY3's, published in the same 2010 post that
cracked that one.[^jwh]

## Kinds of file

Meet Manager writes CL2 results, with times, places, relays and splits. Team Manager writes
two other kinds: meet entries, with seed times and relay line-ups, and a roster it labels
"Swimmers Only", which lists swimmers with no events. Results use SDIF's file type for meet
results; entries and rosters use the type SDIF reserves for vendor-defined files. Each kind
is labelled in the file's opening record, which also ends with a short tag naming the form
of the export.[^lane4][^sdifspec]

CL2 also writes into columns SDIF sets aside for future use. Among them are the LSC of each
team and swimmer and, for college and high school meets, each swimmer's class year. After
the SDIF fields of each swim and relay come the place within the heat, the entry fee, the
stroke as a number and the hundredths of the points, which SDIF's own points field has no
room for, and the meet record ends with the meet's fee. No published source describes these;
their meanings were found by comparing CL2 files with the [HY3](hy3.md) files written beside
them, where the same values sit in fields that are better understood. Swim and relay
records also carry a flag that Meet Manager sets when a judge's decision has fixed the
finals place. Team Manager entry files add four disability flags for each swimmer, set in
its athlete registration window, and the event number on each relay swimmer's record. A
relay category column goes by Hy-Tek's own name for the field, which no export has
confirmed yet. The [CL2 file reader](../../tools/cl2-reader.md) decodes the known columns and
marks those as unconfirmed.

Some of a meet's set-up reaches the CL2 only indirectly. Test exports from Meet Manager show
the organization code that opens the meet, team and swim records following the meet's
settings: SDIF's high-school code for a high-school meet, its masters code for a masters
meet, and its FINA code when the meet uses US Masters or other identifiers. A swim-off
event's time goes in SDIF's swim-off time field rather than the finals field. A place an
official sets by judge's decision is written as the swim's place, and points set the same
way as its points, so the place and points the results gave survive only in the
[HY3](hy3.md). A heat place set by judge's decision likewise replaces the heat place. Other details the HY3 records, among them bonus
and alternate entries, an event's type and division, a team's region and a swimmer's
competitor number, have no place in the CL2.

## Older, but not retired

Hy-Tek's own user guide is what establishes the order of the two formats. Describing the
contents of a Hy-Tek export archive, it calls the CL2 the old format and the `.hy3` the
newer one.[^convert] Both are still written: every export contains both, so a program that
reads only CL2 has not been cut off.

The changeover is pinned to a program version rather than a date. Hy-Tek states that the
CL2 is the file Team Manager releases before 4.0G will use and the HY3 the one 4.0G and
later will take, and that the HY3 carries things the CL2 cannot, among them results by
division, semi-finals and swim-offs.[^exporttm] One filter on the export screen gives the
asymmetry away: an option to export semi-final results only applies to the CL2, because the
HY3 always carries every round regardless.[^exporttm] A test export bears this out: an
event swum as prelims, semifinals and finals left Meet Manager with all three rounds in the
HY3 and only the prelim and final times in the CL2.

## A record read

The post that published the checksum also printed a CL2 header record, the `A0` that opens
a file and describes it. It carries no personal data, only the vendor's own details, which
makes it the right example to reproduce:[^jwh]

```text
A01V3      02Meet Results                  Hy-Tek, Ltd         WMM 3.0Cl Hy-Tek, Ltd         866-456-511112052009                                    MM40    N42
```

Reading it: the file is a version 3 export of meet results, written by a Hy-Tek program
identifying itself as WMM 3.0Cl and dated 5 December 2009. SDIF writes dates as MMDDYYYY,
so the `12052009` in the record is December, not May.[^sdifspec] The name and telephone
number alongside it are SDIF's contact fields, identifying whoever supplied the data rather
than whoever the copy is licensed to. The last four characters,
`" N42"`, are the checksum.

One caveat about that line. The newsreader it was posted through wrapped it across three
lines, so where exactly the runs of spaces fell inside it cannot be recovered. What is
reproduced above restores the length to 160 and puts the missing spaces back at the wrap
points. The internal padding may not be where Hy-Tek put it, and because every space has
the same character code, the checksum cannot tell the difference.

The two formats are hard to tell apart by their contents, since both are plain text full
of names and times, but the line length gives them away immediately.

## Checking the arithmetic

The published algorithm can be tested on that line, and it holds. Summing the character
codes of the first 156 columns, without the positional weighting HY3 applies, gives 7,861,
which is the figure the original post states. Dividing by 19 and discarding the remainder
gives 413; adding 211 gives 624; the last two digits written backwards give `42`; and the
two-character prefix, a space and an `N` for any record not beginning `D0`, completes
`" N42"`.[^jwh]

The algorithm also holds on real files. Two open-source projects that read CL2 publish real
Meet Manager and Team Manager files as test data, and the published calculation reproduces
the checksum on every line of them that has not been edited.[^lane4][^tunas] The same is
true of results files that clubs post for download. The characters are summed as
Windows-1252 bytes, which only matters for names with accented letters.[^lane4]

The prefix rule as first published was incomplete, as a later poster pointed out.[^jwh] The
same files show the full pattern. In results files the individual swim records carry `NN`
and every other record a space and `N`. Entry and roster files use the space and `N` on
every record.[^lane4] A few swim records carry `YN`. On a swim record the first character
is a flag: Meet Manager writes `Y` there when a judge's decision has set the swim's finals
place. Relay records carry the same flag in a column of their own.

## Conversion to SDIF

Meet Manager will convert a CL2 to the published [SDIF](sdif.md) standard, under File,
Export, and a menu item naming the conversion directly. The output is an `.sd3` file named
on a fixed pattern that embeds the database name and a sequence number.[^convert]

That utility is the only official bridge from Hy-Tek's formats to the open one, and which
of the two it serves is worth noticing. It converts the older CL2. Nothing read here
documents the same conversion from the newer HY3, so the format with a way out is the one
Hy-Tek itself calls old.

A conversion made with the Meet Manager 8.0Gh evaluation edition shows what crosses that
bridge. The SDIF fields come through unchanged. Everything CL2 adds is blanked: the
checksums, the heat places, fees and points hundredths, and the judge's decision flags.
The event numbers are blanked too, although SDIF has fields for them. Split records with
no times are left out, but the closing summary still counts them, so the converted file
disagrees with itself, and a strict reader will report the mismatch.

## See also

- [HY3](hy3.md): the newer Hy-Tek format shipped in the same export
- [SDIF](sdif.md): the published standard the conversion targets
- [CL2 file reader](../../tools/cl2-reader.md): opens a CL2 in the browser, decodes its extra columns and checks every checksum
- [SDIF file reader](../../tools/sdif-reader.md): reads a CL2 as SDIF
- [tunas](../data-tools/tunas.md) and [Lane4 HQ](../team-management/lane4-hq.md): open-source software that reads CL2 and publishes real files as test data
- [Swimcloud](../live-results/swimcloud.md): a results site that accepts CL2 files
- [swimlib](../data-tools/swimlib.md): the library that reads this format as relaxed SDIF
- [Commlink](commlink.md): the diskette-era predecessor of the same exchange
- [Meet Manager](../meet-management/hy-tek-meet-manager.md) and [Team Manager](../team-management/hy-tek-team-manager.md): the
  programs that write it
- [Software](../index.md): the software reference

## References

[^jwh]: [jwh, HY-TEK CL2 and HY3 checksum algorithms](https://rec.sport.swimming.narkive.com/y9WjLwDk/hy-tek-cl2-and-hy3-checksum-algorithms), rec.sport.swimming, 28 October 2010.
[^sdifspec]: [USA Swimming, Swimming Data Interchange Format version 3](https://www.usms.org/admin/sdifv3f.txt) (28 April 1998), DATE fields as MMDDYYYY.
[^swimlib]: [dmanusrex, swimlib](https://github.com/dmanusrex/swimlib) (reads CL2 through a relaxed SDIF parser).
[^swimstd]: [Swim Community, Understanding swimming file formats](https://community.swimstandards.com/topic/94/understanding-swimming-file-formats-sdif-sd3-hy3-and-cl2) (community discussion; roster and entry content, proprietary status).
[^lane4]: [Lane4 HQ, CL2 / SDIF meet entries](https://github.com/JamesSingleton/lane4-hq/blob/main/docs/formats/cl2.md) (format notes; test files in packages/swim-formats/fixtures).
[^tunas]: [tunas, The .cl2 / SDIF v3 file format](https://github.com/ajoe2/tunas/blob/main/docs/formats/cl2_format.md) (field reference; test files in tests/data).
[^exporttm]: [HY-TEK, Export results for TEAM MANAGER or SWIMS](https://hytek.active.com/user_guides_html/swmm8/exportresultstotm.htm) (Meet Manager 8 user guide; the CL2 and HY3 pair and the Team Manager 4.0G cutover).
[^convert]: [HY-TEK, Convert a Hy-Tek Export CL2 File to SDIF](https://hytek.active.com/user_guides_html/swmm8/converttosdif.htm) (Meet Manager 8 user guide).
