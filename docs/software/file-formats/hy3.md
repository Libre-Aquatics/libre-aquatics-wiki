---
title: HY3 file format
seoTitle: HY3 file format (Hy-Tek swim results)
schemaType: none
description: "HY3 is the file Hy-Tek Meet Manager and Team Manager use to exchange swim meet entries and results. Hy-Tek never published it; volunteers decoded it."
updated: 2026-12-24
tags:
  - Software
  - Meet management
  - Reference
---

<!--
Research notes, HY3. Substantially corrected in September 2026.

What the first version of this page got wrong, recorded because the error is instructive.
It said the per-line checksum was undocumented and that third-party tools therefore read
HY3 and do not write it. Both statements were false. The checksum was reverse-engineered
and published on Usenet in October 2010, and several tools write valid HY3. The mistake
came from reading only the surface of a forum thread in which people say the checksum is
"the big unknown" and not following the thread forward in time to the post where it stops
being unknown. Check whether a question was later answered before recording it as open.

Nothing about this format is in sources/. A corpus-wide search for .hy3, .hyv and .cl2
returns only OCR noise in result tables. This page is built from public files and code.

Verified directly on this pass, not taken from any secondary account:
  - Real Meet Manager exports were downloaded from the sample set in the hyparse
    repository, data/hy3/, and examined. Every line in every file is exactly 130
    characters: 128 of content plus a 2-character checksum.
  - The checksum algorithm below was implemented from jwh's 2010 description and run over
    two files: a 2010 export written by MM3 3.0Dq (357 lines) and a 2025 NCAA Division I
    women's championship export written by MM5 8.0Fd (4,260 lines). All 4,617 lines match,
    none fail. So the algorithm is unchanged across fifteen years and two Meet Manager
    generations.
  - Record codes actually present were counted. The 2010 file has A1, B1, B2, C1, D1, E1,
    E2, F1, F2, F3 and G1. The 2025 file adds H1. In both, E1 and E2 appear in exactly
    equal numbers (97 and 97; 1,097 and 1,097), as do F1, F2 and F3, which is good
    structural evidence that entry and result records are written in pairs.

The algorithm, from jwh, rec.sport.swimming, 28 October 2010, the original publication:
take the 128 content characters; sum their character codes, counting those at odd 0-based
positions twice; integer-divide by 21; add 205; write the last two decimal digits in
reverse order, ones digit first. jwh's worked example gives an internal value of 604 and a
checksum of "40", which the implementation here reproduces.

A numbering trap worth stating. jwh counts columns from 1 and therefore writes that the
ODD columns are summed once and the EVEN columns twice. Every code implementation counts
from 0 and says the reverse. Same algorithm, opposite words, so always state the base. jwh
also writes "columns 1-129" and "columns 130-131" for a 130-character line, which is an
off-by-one in the primary source itself; 128 content characters is what actually works, as
the verification above shows.

Why the checksum matters more than it looks. Hy-Tek enforces it on import, so a line whose
checksum is wrong is rejected. That is what made the 2010 publication the hinge of this
whole story: before it, outsiders could read HY3 but could not produce a file Hy-Tek would
accept; after it, they could.

It is a weak check. Integer division by 21 throws away information before the result is
reduced to two digits, so many different lines share a checksum. It catches casual
corruption and nothing more. Do not describe it as a security or integrity measure.

Who did the work, which is a datable chain and the best narrative here:
  Mike Walsh, working on a WordPress swim-team plugin, put the problem publicly in July
  2010 and set up the sdif-forum Google Group in September 2010 to pool format knowledge.
  Joe Hance, posting as jwh, published both the HY3 and the CL2 algorithms in October 2010.
  Troy DeLano ported the checksum the following month, crediting Joe, and went on
  to write the Visio record-layout documents in 2012 and a consolidated 15-page format
  document in 2013. Note the language: an earlier draft of this page said Java, which
  nothing found supports. The one contemporaneous attribution, a comment in Walsh's
  WordPress plugin, calls it "Troy Delano's example PHP code". Treat PHP as the attested
  language and Java as unsourced. Walsh wrote the relay-record document.
  That documentation was nearly lost: the Dropbox link died and Walsh could not find his
  backup when it was asked for in 2021. It survives because Jonathan Golliher put the PDFs
  in the hyparse repository, at github.com/jgolliher/hyparse/tree/main/resources, where
  their PDF metadata still carries the authors' names. Verified present on this pass.

Readers and writers, which the first version of this page conflated. The popular Python
and R libraries read only: SwimComm/hytek-parser explicitly raises NotImplementedError for
checksum validation, and hyparse and SwimmeR do not write. Writing is real but less
prominent: Walsh's PHP plugin exported rosters and meet entries that Hy-Tek Team Manager
imported, and a TypeScript library, swimlib, computes checksums and claims a byte-identical
round trip for files it wrote itself, with only semantic equivalence for third-party files. Note two caveats. Walsh reported in July 2012 that his files went into Team
Manager but that Meet Manager initially refused them, which took further work on required
B1 and B2 records and on matching meet dates, so "Hy-Tek accepts it" was true of one
program before the other. And swimlib was created eight days before this page was written,
so it is new and should not be presented as established practice.

Gaps that remain, all real:
  - B3, a meet-contact record, is named in the community documentation but no source gives
    its field layout.
  - E2, the individual result record and arguably the most important one in a results
    file, has no field table in DeLano's document. Everything known about it comes from
    parser source.
  - H2 appears only in hytek-parser and in no written spec.
  - Offsets disagree between implementations, and the consequences are not theoretical:
    hytek-parser carries a bug-fix comment about having previously read the team LSC code
    from the wrong columns and corrupting a fifth of the values.

Update, 23 October 2026, from building the HY3 file reader (docs/tools/hy3-reader.md, whose
notes give the detail). Real HY3 files from private downloads, from the test data of
hyparse, hytek-parser, tunas and lane4, and from Meet Manager zips on a club's results page
(sources/samples/hy3/SOURCES.md) were read field by field and each swim matched to the same
swim in the CL2 from the same export. Results:
  - The checksum holds on every unedited line, from Meet Manager 3.0Dq (2010) to 8.0Fh, and
    on Team Manager 2.1 and 8.0 entry and roster files.
  - E2 now has a confirmed layout (tunas' offsets): round 3, time 4-11, course 12, status
    13, DQ code 14-15, heat 21-23, lane 24-26, place 30-33, three watch times ending at
    44, 52 and 60, pad time ending 73, a heat-adjustment watch time ending 82, reaction 83-87, date 88-95. The gap
    noted above ("everything known about it comes from parser source") is closed for the
    fields that matter.
  - H2 is the infraction code and detail text that follow an H1. In this corpus H2 follows
    only relay results, where H1 names the relay infraction (stroke infraction by swimmer
    #N) and H2 names the stroke fault itself; its code is repeated in F2 columns 64-65
    (corrected later the same day from "E2 61-62", which no file bears out). B3 is still
    unseen in any file.
  - Later the same day: E2/F2 columns 34-36 are the place after a prelim tie was broken,
    0 for the swimmer who kept the tied place; E1 column 96 is the event type, swim-off (S),
    time trial (T), para (D) or open water (O), checked against a demo export.
    E1/F1 column 32 is the event's status (1 round 1 seeded, A round 1 done, 2 round 2 seeded,
    B round 2 done, C round 3 done, S scored; U in an Advancers export; 3 round 3 seeded); E2 round S is a semifinal, not a
    swim-off. Both settled by demo exports made one setting at a time. Detail in docs/tools/hy3-reader.md.
  - Readings settled by the CL2: status R and F both no-show; S only on prelim swims with a
    time (scratched from finals, as the 2012 notes say; tunas' "exhibition" is wrong); E1
    column 84 X is exhibition (as hytek-parser says); F3's twelfth slot character is the
    round, not sex (tunas right, the 2012 notes wrong); hytek-parser's watch-time offsets
    are late.
  - HY3 times have no hour limit; the paired CL2 drops the hour on open-water swims, which
    the body now says, citing the reader page because the files themselves are not public.
  - A swimmer in two rounds has two E1 records, finals first.


December 2026 pass. Hy-Tek does name the format in public: Meet Manager 4.0Eg (2 July 2013) fixes relay
names missing from an HY3 export, Team Manager 7.0Bb (20 June 2012) strips line breaks from names on
export, and 8.0Fa (6 January 2021) concerns an HY3 import for British Columbia's summer league.
None of these describes the layout, and no Hy-Tek specification or comment on the volunteers' work
was found.

New public work, read on GitHub. ajoe2/tunas (Python, created May 2026) carries a field reference,
docs/formats/hy3_format.md, which marks each field confirmed, inferred or unknown and says it rests on
public results from Pacific Swimming and Michigan Swimming plus entry files from other regions. It
gives E2 a full table, the A1 file-type codes and the H2 record, and leaves the C4 to C8 records and
the letter at E2 column 96 unsolved. That project counts columns from 1; this page counts from 0.
enagon-athletics/flipturn (TypeScript, created September 2026) reads HY3 but not its G1 splits, and
does not write HY3. A search summary said it did; its own table says no. Neither library is named in
the body at the time. The tunas field claims were tested separately, in the October update above and
on tunas.md. The page now names both, and flipturn has its own stub.

The HYV fields once listed here as unidentified are settled; hyv.md and ev3.md carry both layouts.
Only the seventh field of an HYV meet line still has no known purpose.
-->

HY3 is the file format Hy-Tek's [Meet Manager](../meet-management/hy-tek-meet-manager.md) and
[Team Manager](../team-management/hy-tek-team-manager.md) use to move swimming entries and results between
themselves and to hand them to other software. A club sends its entries to a meet as an HY3 file,
and the meet host sends the results back as another. Hy-Tek has never published a specification
for it. What is known about it was worked out by swimming volunteers between 2010 and 2013
and has been public ever since. Hy-Tek's release notes mention HY3 imports and exports by name but
do not describe the layout.[^mm4notes][^tm7notes]

## Form

An HY3 file is plain text, and every line is exactly 130 characters: 128 of content
followed by a two-character checksum. The first two characters identify the record type,
and the fields that follow sit at fixed column positions, so the file opens readably in any
text editor.

The record types in a results file are consistent. A check of two real exports, one written
in 2010 and one in 2025, found the codes below, with `E1` and `E2` appearing in exactly
matching numbers, as did `F1`, `F2` and `F3`, so entries and their results are written in
pairs. Part of the vocabulary is borrowed from [SDIF](sdif.md), the published standard, and
part is Hy-Tek's own.[^delano][^parser]

| Code | Carries |
|---|---|
| `A1` | One per file: what kind of export it is, the software and version that wrote it, the date, and who the copy is licensed to |
| `B1`, `B2` | The meet: name, facility, start, end and age-up dates, course, elevation, and how it was set up in Meet Manager (its class, ID format, division scoring and dual-meet style) or in Team Manager (its meet type and full course code) |
| `C1` | A team: code, full and short names, its regional body, two coaches (the primary head coaches for men and for women from Meet Manager, the first two on the list from Team Manager), and its status, division and region from Meet Manager or its team type from Team Manager |
| `C4`, `C6`, `C7` | Team staff, outside results files. Team Manager writes the coaches after the first two four to a `C4`. Both programs write each coach as a `C6` (name, title, phones, email, and in Meet Manager whether they are a head coach and whom they coach), and Meet Manager's athlete and team export adds a `C7` (up to four certifications with expiry dates) |
| `D1` | A swimmer: names, registration identifier, competitor number, date of birth, age, status, citizenship and, in a meet set up for the British Columbia summer league, the swimmer's division |
| `E1`, `E2` | An individual entry and its result; the entry also carries the event's type, rounds and division, marks bonus and alternate entries, can hold the place from a qualifying meet, and in Team Manager files marks an entry time typed in by hand |
| `F1`, `F2`, `F3` | A relay entry, its result, and the swimmers who made up the team; the entry carries a relay age and gender where the meet asks for them |
| `G1` | Splits |
| `H1`, `H2` | A disqualification: its code and written reason, then any further detail |

## Two records read

Below are two well-formed records. The swimmer and the club are invented, but the lines are
real in every other respect: each is 130 characters and carries the checksum the algorithm
computes, so a reader can verify them.

A team record, `C1`:

```text
C1RVRS Riverside Swim Club           Riverside       NE                                                                         75
```

| Columns | Field | Value |
|---|---|---|
| 0–1 | Record code | `C1` |
| 2–6 | Team code | `RVRS` |
| 7–36 | Full name | `Riverside Swim Club` |
| 37–52 | Short name | `Riverside` |
| 53–54 | Regional body | `NE` |
| 128–129 | Checksum | `75` |

A swimmer record, `D1`:

```text
D1F    7Wren                Marguerite          Daisy               A082692MARAWREN    708261992 33                             35
```

| Columns | Field | Value |
|---|---|---|
| 2 | Sex | `F` |
| 3–7 | Swimmer number | `7` |
| 8–27 | Last name | `Wren` |
| 28–47 | First name | `Marguerite` |
| 48–67 | Preferred name | `Daisy` |
| 68 | Middle initial | `A` |
| 69–82 | Registration identifier | `082692MARAWREN` |
| 83–87 | Competitor number | `7` |
| 88–95 | Date of birth | `08261992` |
| 96–98 | Age | `33` |
| 128–129 | Checksum | `35` |

Two generations of registration identifier turn up in this field, and which one a file
carries dates it. The older is USA Swimming's legacy number, built rather than assigned:
six digits of date of birth, three letters of the given name, the middle initial, and four
letters of the surname, with an asterisk padding any part too short to fill its
run.[^sdif] In the 2010 sample file that construction accounts for 44 of the 46 swimmer
records. The newer is opaque, a fourteen-character hexadecimal string that encodes nothing
a reader can decompose; it fills 359 of the 437 swimmer records in the 2025 sample, where
the built form appears not once and a further 78 records leave the field empty
altogether.[^hyparse]

The privacy consequence belongs to the older form and is narrowing rather than settled. Where
a file uses the built identifier, an HY3 carries more about a swimmer than the published
results do: a results PDF gives a name and a time, while the file behind it gives a date of
birth, and at an age-group meet most of those entrants are children. Meet hosts pass these
files around by email as a matter of routine. The opaque identifier removes the derivation
but not the date of birth, which is still present in its own field on most records.

## The checksum on that record

Taking the team record above, the 128 content characters weight out to 9,494. Dividing by
21 and discarding the remainder gives 452; adding 205 gives 657; and the last two digits
written backwards give `75`, which is what sits in columns 128 and 129.

## Where it sits

Hy-Tek writes HY3 alongside its older [CL2](cl2.md), not in place of it. Every results
export is a zip carrying both, and the company pins the changeover to a program version
instead of a year: Team Manager releases before 4.0G read the CL2, and 4.0G and
later read the HY3, which carries what the older format cannot, including results by
division, semi-finals and swim-offs.[^exporttm] The event list is paired the same way, as
[HYV](hyv.md) and the newer [EV3](ev3.md), on the same 4.0G boundary.[^eventtm]

The format is not confined to the desktop programs either. An entry file built by Active's
current web product is a zip containing an HY3, so this is the live interchange and not a
survival.[^entryfile]

## The checksum

The two characters at the end of each line are a check digit, and Hy-Tek enforces them: a
line whose checksum is wrong will not import.[^delano] For most of the format's life that
made HY3 effectively write-protected against outsiders, who could read a file perfectly
well but could not produce one the company's software would take.

That changed on 28 October 2010, when a poster signing as jwh published both the HY3 and
the CL2 algorithms to the Usenet group rec.sport.swimming.[^jwh] The HY3 calculation takes
the 128 content characters, sums their character codes while counting those in alternating
positions twice, divides by 21 and discards the remainder, adds 205, and writes the last
two digits of the result backwards, ones digit first.

The description holds. Implemented from that post and run over the two exports mentioned
above, it reproduces the checksum on all 4,617 lines, with none failing, so the calculation
has been unchanged across fifteen years and two generations of Meet Manager.

It is a weak check. Dividing by 21 and keeping two digits discards
most of the information in the sum, so many different lines produce the same value. It will
catch a corrupted transfer and little else.

Two details trip people up. The original post counts columns from one and so describes the
weighting the opposite way round from every later implementation, which counts from zero;
and it gives the content as 129 characters where 128 is what works.[^jwh]

## Who worked it out

The format was documented by a handful of volunteers in a burst between 2010 and 2013. Mike
Walsh, writing a swim-team plugin for WordPress, put the problem publicly in mid-2010 and
started a Google group that September to pool what people knew. Joe Hance published the
checksums a month later. Troy DeLano ported the calculation, in PHP as far as the surviving
attribution goes, then produced a set of
record-layout diagrams in 2012 and a consolidated format document in 2013; Walsh wrote the
one covering relay records.[^jwh][^resources]

That documentation nearly disappeared. The link it had been shared from stopped working,
and when someone asked for it again in 2021 Walsh could not find his own copy. It survives
because the PDFs were later placed in a public code repository, where their internal
metadata still records who wrote them and when.[^resources]

## Reading and writing

The best-known libraries read HY3 and stop there. [hytek-parser](../data-tools/hytek-parser.md), a Python
parser, declines to validate checksums at all, raising an error that says the feature is not
implemented; [hyparse](../data-tools/hyparse.md), a second Python project, and [SwimmeR](../data-tools/swimmer-r.md), an
R package, also read only.[^parser][^hyparse][^swimmer] Two libraries that appeared in 2026,
[tunas](../data-tools/tunas.md) in Python and [flipturn](../data-tools/flipturn.md) in TypeScript, read HY3 without writing
it.[^tunas][^flipturn]

Writing is possible and has been done. Walsh's plugin exported rosters and meet entries
that Hy-Tek's Team Manager imported, and a TypeScript library now computes checksums as
part of building a file.[^walsh][^swimlib] The path was not smooth: in 2012 Walsh reported
that Team Manager accepted his files while Meet Manager refused them, which took further
work on records the meet program required and on making the meet dates agree.[^forum]

So the common belief that Hy-Tek files cannot be generated outside Hy-Tek is wrong, though
it is easy to see where it comes from: the three best-known tools are all read-only.

## Compared with the CL2 beside it

Most exports carry an HY3 and a [CL2](cl2.md) of the same meet, which makes it possible to
check one against the other. Matched swim by swim, the two agree on times, places, heats,
lanes, swim dates and splits.[^tunasref] The HY3 holds more:

- the time a disqualified swimmer swam, where the CL2 records only the disqualification, the
  written reason for it, and the number of the official who made the call
- the touchpad time and up to three backup times behind each result, any watch time typed
  in to correct a heat, and reaction times
- the points each swim scored, which the CL2 splits across two fields
- the seed as entered and the same seed recalculated for the meet's own course
- a split at the finish, and a placeholder for each split the timing system missed
- times of an hour or more
- semifinal times, which the CL2 in a default export leaves out
- each event's type (standard, time trial, swim-off, multi-class or open water)
- a place an official set by judge's decision (also how a tie in the prelims is broken)
  beside the place the times gave, where the CL2 keeps only the judge's place, and likewise
  a heat place set that way
- which entries were bonus entries or alternates, and any special indicator typed against
  an entry
- the place a swimmer or relay earned at the qualifying meet, in some championship files
- the meet's class and division set-up, each event's division, and each team's division and
  region
- each swimmer's competitor number

Times of an hour or more matter for open-water meets. HY3 writes a time as a number of seconds,
which has no upper limit. The CL2 time field has room only for minutes, seconds and
hundredths, so a swim of 1:09:35.19 appears in the CL2 as 9:35.19. The
[HY3 file reader](../../tools/hy3-reader.md) was checked against such a pair.

## Gaps

The format is not fully known even now. One record type is named in the community
documentation with no field layout ever published. The individual result record, which
carries the times in a results file, has no field table in the main community document.
A field reference published in 2026 with tunas supplies one, covering heat, lane, place, watch
times and swim date, and grades each field by how well it is confirmed. Its offsets for those
fields have since been checked against the CL2 written beside each HY3.[^delano][^tunasref] A few
columns in otherwise well-understood records are known only by the names Hy-Tek's programs give
them, and no export has yet shown how a real meet fills them.

Offsets also disagree between implementations, with real consequences: one parser carries a
note about having previously read a team's regional code from the wrong columns, corrupting
about a fifth of the values before the error was found.[^parser] The readers also disagree
on what some codes mean. Matching against the CL2 settles several of those questions: which
status letters mean a no-show, which mark a swimmer scratched from a later round, and which
columns hold an exhibition mark and a relay swimmer's round. The
[HY3 file reader](../../tools/hy3-reader.md) page sets out each one. The comparison also showed
that a field the 2012 notes describe as a second seed time holds the points a swim scored.

Exports made in Meet Manager with known settings answer questions the files alone cannot.
Each test changed one setting in a demo meet and compared the export with the one before.
A column the readers had treated as a flag for inactive swimmers turned out to hold the
swimmer's status: para, rookie, foreign or exhibition. A column described as the swimmer's
sex in the entry record is the event's sex, which is X for a mixed event whoever swims it.

The same method corrected several readings that had been passed from one reader to the
next. The round letter S, read as a swim-off, marks a semifinal; a swim-off is an event of
its own, with its own event-type mark. A column read as a time-standard class gives the
event's rounds (timed finals, prelims and finals, or prelims, semifinals and finals) until
the event is scored, and then changes to S. Two meet-record columns read as a masters flag
and a meet type hold the meet's division scoring and its class, in the numbering Meet
Manager uses on its set-up screen. In the relay entry, what was read as the swimmers' sex
is the relay's gender followed by the event's.[^mmsetup][^mmrelay] A result column read as
the place after a tie-break holds the place an official sets in Meet Manager's Judges
Decision / Tie Breaker window, which a swim-off result fills the same way. A column near the
end of the result holds a heat place set in the same window, which Meet Manager offers only
for an event of more than one heat, and a column the
2012 notes call a second seed time holds the points set in the same window, which override
the scored points beside them. A swimmer-record
field read as the team's own number for the swimmer is the competitor number.[^mmjd][^mmathlete]

Settings Meet Manager keeps but does not export were found the same way. An entry's event
age, pads at both ends, a team's exclusion from team scoring, a swimmer's second club, home
town and anonymity on live results, and the flags for record-breaking swims and time
standards change nothing in either file.[^mmentries][^mmathlete] Grouping events into sessions does
change one thing: it gives every result a swim date.

Championship files answered a question no single file could. In some high school region and
state meets the entry records carry a small number that no earlier source describes. Compared with
the results of the district or region meet held shortly before, it is the place the swimmer or
relay took there.

More real files tested the layouts further. A relay age of 109 and a meet fee of 125.00
showed that both fields are a column wider than first read, and a fee of $6.15 showed that
the CL2 beside it writes entry fees in cents.

A small number on some results, long unexplained, is the official who made a
disqualification call: Meet Manager lets an operator pick the official from a list kept
for the meet, and the export writes that official's number, or 0 where none was
picked.[^mmofficials] A second infraction code has its own column in the result. Meet
Manager asks for one after a relay code that names the swimmer at fault, and the code then
appears both in the result and in a further disqualification record. It also asks after
the UK-ASA code for an incorrect medley relay order, which that code set files under
individual medley, so Meet Manager offers it in an individual medley event. An individual
result then carries the second code in that column alone. A column Hy-Tek names the finals
points place, filled only in Meet Manager's merge export, turned out not to hold a place at all: it reads 999 on a swim that
kept its result but was barred from scoring, by the meet's limit on scorers per team or by
a rule that only swims meeting the qualifying time score, and 0 on every other
swim.[^mmscoring] A few columns never vary in any file seen. Hy-Tek's own names for
them, such as a swimmer's division number and a check that a masters registration was
verified, are known but not yet confirmed by an export. A flag set on a
handful of no-shows that kept their lanes is the scratch flag: it reads `Y` on an entry
whose scratch box is ticked, which shows in an entries export because a results export
leaves out a scratched entry that has no result. In Meet Manager files the team record
names the primary head coaches for men and for women, and Meet Manager's athlete and team
export writes every coach as two records of a kind no earlier source describes, one with
the coach's contact details and role and one with their certifications.

Team Manager writes a few columns Meet Manager leaves blank, and an entries export made in
Team Manager with known settings settled them. The meet record carries the first two
letters of a multi-course code such as LSY beside the single course letter, and the
team's address record the third letter of a three-letter state such as NSW. The team
record holds the team type (age group, high school and so on) and the first two coaches,
and a separate staff record the next four. The same export confirmed the order of the
three meet dates. A further set of entries exports showed what the `C` on Team Manager
entries means: it marks an entry time typed into Custom Time, and it is dropped with the
time when the export is set to leave entry times out. In the same column Meet Manager writes
the event's division code.

## Conversion

Hy-Tek supplies one official way out, and it does not apply to this format. Meet Manager
will convert the [CL2](cl2.md) half of an export to SDIF, writing an `.sd3` file that any
program reading the published standard can take.[^convert] Nothing documents an equivalent
conversion from HY3.

## See also

- [CL2](cl2.md): the older Hy-Tek format shipped in the same export
- [TCL](tcl.md): the track and field format, with the same record names on a different layout
- [HYV](hyv.md) and [EV3](ev3.md): the event-list exports, shipped as a pair
- [SDIF](sdif.md): the published standard, and the format Hy-Tek will convert to
- [HY3 file reader](../../tools/hy3-reader.md): opens an HY3 in the browser and checks every checksum
- [swimlib](../data-tools/swimlib.md): a current library that reads and writes this format
- [hytek-parser](../data-tools/hytek-parser.md), [hyparse](../data-tools/hyparse.md), [tunas](../data-tools/tunas.md), [SwimmeR](../data-tools/swimmer-r.md) and [flipturn](../data-tools/flipturn.md): libraries that read it
- [Meet Manager](../meet-management/hy-tek-meet-manager.md) and [Team Manager](../team-management/hy-tek-team-manager.md): the
  programs that write it
- [Software](../index.md): the software reference

## References

[^jwh]: [jwh, HY-TEK CL2 and HY3 checksum algorithms](https://rec.sport.swimming.narkive.com/y9WjLwDk/hy-tek-cl2-and-hy3-checksum-algorithms), rec.sport.swimming, 28 October 2010.
[^delano]: [Troy DeLano and Mike Walsh, Hy-Tek file format documents](https://github.com/jgolliher/hyparse/tree/main/resources) (2012–2013; preserved in the hyparse repository after the original link lapsed).
[^resources]: [hyparse, resources directory](https://github.com/jgolliher/hyparse/tree/main/resources) (the recovered format PDFs, with their authorship metadata).
[^entryfile]: [ACTIVE, Swim Manager: creating a meet entry file](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Creating-Meet-Entry-File) (the entry file is a zip containing an HY3).
[^parser]: [SwimComm, hytek-parser](https://github.com/SwimComm/hytek-parser) (Python reader; record codes, value tables, and the unimplemented checksum validation).
[^hyparse]: [jgolliher, hyparse](https://github.com/jgolliher/hyparse) (Python reader, and the source of the sample exports examined here).
[^sdif]: [USA Swimming, Swimming Data Interchange Format version 3](https://www.usms.org/admin/sdifv3f.txt) (28 April 1998), USSNUM field construction.
[^swimmer]: [SwimmeR, hy3_parse](https://rdrr.io/cran/SwimmeR/man/hy3_parse.html) (R package reading HY3 results).
[^tunas]: [ajoe2, tunas](https://github.com/ajoe2/tunas) (Python; created May 2026).
[^tunasref]: [ajoe2, The Hy-Tek .hy3 file format](https://github.com/ajoe2/tunas/blob/main/docs/formats/hy3_format.md) (field reference).
[^flipturn]: [enagon-athletics, flipturn](https://github.com/enagon-athletics/flipturn) (TypeScript; created September 2026).
[^mm4notes]: [HY-TEK, MEET MANAGER 4.0 release notes](https://hytek.active.com/swim/mm/MM4ReleaseNotes/currentupdates.htm) (4.0Eg, July 2013).
[^tm7notes]: [HY-TEK, TEAM MANAGER 7.0 release notes](https://hytek.active.com/swim/tmII/TM7ReleaseNotes/current_update.htm) (7.0Bb, June 2012).
[^walsh]: [Michael Walsh, wp-SwimTeam](https://github.com/wp-plugins/wp-swimteam) (PHP; exports rosters and meet entries as HY3, and implements the checksum).
[^swimlib]: [dmanusrex, swimlib](https://github.com/dmanusrex/swimlib) (TypeScript; reads and writes HY3, created September 2026).
[^forum]: [sdif-forum](https://groups.google.com/g/sdif-forum) (the Google group founded in 2010 to pool format knowledge).
[^exporttm]: [HY-TEK, Export results for TEAM MANAGER or SWIMS](https://hytek.active.com/user_guides_html/swmm8/exportresultstotm.htm) (Meet Manager 8 user guide; the CL2 and HY3 pair and the Team Manager 4.0G cutover).
[^eventtm]: [HY-TEK, Export events for TEAM MANAGER](https://hytek.active.com/user_guides_html/swmm8/exporteventfortm.htm) (Meet Manager 8 user guide; HYV and EV3 paired, and what EV3 adds).
[^mmsetup]: [HY-TEK, Meet Set-up](https://hytek.active.com/user_guides_html/swmm8/meetsetup.htm) (Meet Manager 8 user guide; class, ID format, meet type and style).
[^mmrelay]: [HY-TEK, Add a Relay](https://hytek.active.com/user_guides_html/swmm8/addrelay.htm) (Meet Manager 8 user guide; relay age and relay gender).
[^mmofficials]: [HY-TEK, Officials](https://hytek.active.com/user_guides_html/swmm8/officials.htm) (Meet Manager 8 user guide; picking the official who made a DQ call).
[^mmscoring]: [HY-TEK, Scoring/Awards](https://hytek.active.com/user_guides_html/swmm8/scoringawards.htm) (Meet Manager 8 user guide; scorer limits, qualifying times).
[^mmjd]: [HY-TEK, JD Ctrl-J Selection](https://hytek.active.com/user_guides_html/swmm8/jdctrl-jselection.htm) (Meet Manager 8 user guide; judge's decision places).
[^mmathlete]: [HY-TEK, Add or Edit Athletes](https://hytek.active.com/user_guides_html/swmm8/addathlete.htm) (Meet Manager 8 user guide; competitor number, 2nd club, anonymity).
[^mmentries]: [HY-TEK, Add or Edit Entries](https://hytek.active.com/user_guides_html/swmm8/addoreditentries.htm) (Meet Manager 8 user guide; bonus, special indicators, event age).
[^convert]: [HY-TEK, Convert a Hy-Tek Export CL2 File to SDIF](https://hytek.active.com/user_guides_html/swmm8/converttosdif.htm) (Meet Manager 8 user guide).
