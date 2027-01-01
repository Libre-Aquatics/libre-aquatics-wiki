---
title: SwimmeR
seoTitle: SwimmeR swimming results package for R
description: >-
  SwimmeR is Greg Pilgrim's R package for importing swimming and diving results from PDF,
  HTML and Hy-Tek HY3 files and preparing them for analysis.
tags:
  - Software
  - Meet management
  - Reference
  - Swimming
---

<!--
Research notes, SwimmeR. The original stub was added on 23 October 2026 during work on
the wiki's HY3 reader.

- https://github.com/gpilgrim2670/SwimmeR: the stub recorded a repository creation date of
  29 September 2019 and a last push of 24 March 2023 from the GitHub API. The README calls
  HY3 support unfinished. The earlier pass found PDF samples under inst/extdata but did not
  find a sample HY3 there. Release and repository dates do not establish project status.
- https://cran.r-project.org/web/packages/SwimmeR/index.html: version 0.14.2 and its March
  2023 publication date, licence, minimum R version, and contributor credit are verified.
- https://cran.r-project.org/contrib/main/Archive/SwimmeR/ and
  https://cran.r-project.org/web/packages/SwimmeR/news/news.html: the oldest archived
  tarball is 0.1.0.0. The changelog calls the first entry 0.0.1.0 and gives January 2020
  dates for the 0.7 series, although the archive places 0.7.2 in January 2021, after the
  November 2020 release of 0.6.0. Use archive dates for published releases and NEWS for
  the sequence of feature work.
- https://cran.r-project.org/web/packages/SwimmeR/refman/SwimmeR.html and
  https://cran.r-project.org/web/packages/SwimmeR/vignettes/SwimmeR.html: verified the
  import and scoring interfaces, split handling, and examples of PDF and HTML imports.
  The sample College Park report is linked in the vignette. The direct PDF link in the
  reference manual was unreachable during research.
- https://rdrr.io/cran/SwimmeR/src/R/hy3_parse.R and
  https://rdrr.io/cran/SwimmeR/src/R/hy3_times.R: inspected the released parser for the
  individual and relay branches. It reads athlete and team records alongside results.
  The time helper handles the P and F variants of E2 and F2. The HY3 parser has no branch
  for relay-member or split records. Its Finals fallback and derivation of Birthdate from
  the swimmer ID are visible in the code. These findings are from source inspection.
- https://cran.r-project.org/web/views/SportsAnalytics.html: the task view's editors
  independently list the package for results import and course conversion.
-->

SwimmeR is an open-source R package by Greg Pilgrim for analyzing swimming and diving
results. It turns supported PDF and HTML result sheets and Hy-Tek
[HY3](../file-formats/hy3.md) files into data frames for use in R. Its other functions
handle time conversion, event placing and team scoring.[^cran][^manual]

## Release history

The CRAN archive starts with version 0.1.0.0 in October 2019. The changelog records the
addition of PDF and HTML import in version 0.2.0, followed by experimental HY3 import
and a meet-scoring function in the 0.4 series. Import of [International Swimming League
results](../file-formats/isl-results.md) followed in version 0.5.0.[^archive][^news]

CRAN lists version 0.14.2, published on 24 March 2023, under the MIT licence. It requires
R 3.5.0 or later and credits Caitlin Baldwin as a contributor. The editors of CRAN's
Sports Analytics task view list SwimmeR for results import and course
conversion.[^cran][^taskview]

## Published results

The report import runs in two steps. The `read_results` function extracts text from the
source. For an HTML page, it reads the element given by a CSS selector, which defaults
to `pre`. The `swim_parse` function then identifies event headings and performance rows
and assembles them into a table. Typical fields include the event, athlete, place, team,
and reported time or diving score.[^manual][^vignette]

SwimmeR has separate parsing routines for reports from [Hy-Tek Meet
Manager](../meet-management/hy-tek-meet-manager.md), [Splash Meet
Manager](../meet-management/splash-meet-manager.md), [S.A.M.M.S.](../meet-management/samms.md),
the International Swimming League, and [Swiss Timing](../../vendors/swiss-timing.md) under
the Omega name. The parser can mistake a record listed in a heading for a race result.
Users can exclude those headings with a text pattern and supply substitutions for
irregularities in the input. For some layouts the output can include columns for split
times and relay lineups.[^manual][^news][^vignette]

## HY3 import

HY3 support is experimental and takes an unzipped `.hy3` file as input. The parser
uses athlete, team, individual entry and relay entry records to assemble the results.
It reads prelims and finals times from the corresponding individual and relay result
records. The output can include seed times, swimmer IDs and birthdates in addition to
the usual results fields. SwimmeR provides HY3 import only.[^cran][^manual][^hy3source][^hy3times]

If a swim has a prelims time and no finals time, the parser can copy the prelims time
into `Finals`. A populated `Finals` field from HY3 therefore does not establish that the
swimmer contested a final. The HY3 parser also leaves out intermediate splits and
individual relay members, fields that some of the report parsers can return.[^hy3source][^manual]

## Time conversion and scoring

SwimmeR converts swimming times between numeric seconds and the notation used in results.
For example, `sec_format` turns `1:35.93` into 95.93 seconds, and
`mmss_format` converts it back to swimming notation. Split functions convert between
elapsed times from the start and the time taken over each segment. A separate
`course_convert` function estimates equivalent times for 25-yard, 25-metre and
50-metre pools.[^vignette][^manual][^taskview]

The scoring functions work on the results table. The `place` function ranks swims or
dives, and `results_score` assigns points using a preset schedule or values supplied
by the user. Scoring options include timed finals, meets with prelims and finals, and
a limit on how many relays per team can score in an event.[^manual]

## See also

- [HY3](../file-formats/hy3.md): the Hy-Tek file format the package can import
- [Data tools](index.md): other software for working with meet files

## References

[^cran]: [CRAN, SwimmeR package record](https://cran.r-project.org/web/packages/SwimmeR/index.html), version 0.14.2.
[^archive]: [CRAN, SwimmeR source archive](https://cran.r-project.org/contrib/main/Archive/SwimmeR/).
[^news]: [SwimmeR, release notes](https://cran.r-project.org/web/packages/SwimmeR/news/news.html).
[^manual]: [SwimmeR, reference manual](https://cran.r-project.org/web/packages/SwimmeR/refman/SwimmeR.html), version 0.14.2.
[^vignette]: [SwimmeR, package vignette](https://cran.r-project.org/web/packages/SwimmeR/vignettes/SwimmeR.html).
[^taskview]: [CRAN Task View, Sports Analytics](https://cran.r-project.org/web/views/SportsAnalytics.html#swimming).
[^hy3source]: [SwimmeR, HY3 parser source](https://rdrr.io/cran/SwimmeR/src/R/hy3_parse.R).
[^hy3times]: [SwimmeR, HY3 time extraction source](https://rdrr.io/cran/SwimmeR/src/R/hy3_times.R).
