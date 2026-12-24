---
title: SWIMWARE (software)
seoTitle: SWIMWARE swim meet software (IST)
description: >-
  SWIMWARE was a 1990s DOS program from International Sports Timing that ran swim timing, meet management and team records on one computer.
updated: 2026-12-22
tags:
  - Software
  - Meet management
  - Team management
  - Timing
  - Swimming
infoboxTitle: SWIMWARE software
infobox:
  - label: Publisher
    value: '[International Sports Timing](vendors/international-sports-timing.md)'
  - label: Type
    value: 'Timing, meet and team management'
  - label: Platform
    value: MS-DOS
  - label: Hardware
    value: '[IST Computer Interface](equipment/swimming/timers/ist-computer-interface.md)'
  - label: Lanes
    value: Up to 10
  - label: Sold
    value: By May 1994 to at least December 2001
  - label: Status
    value: Discontinued
  - label: Succeeded by
    value: '[TIMEWARE](software/timing/timeware3.md) (timing), [MEETWARE](software/meet-management/meetware3.md)'
---

<!--
Research notes, SWIMWARE software. Built out from a stub 2026-12-22.
SW = Swimming World, ST = Swimming Technique, under sources/periodicals/. PDF pages. * = page image seen.
"IST" pages are istime.com captures at the Internet Archive.

- *SW September 1992 p. 115: a combined timing, management and scoreboard package, no product name. *SW May 1994 p. 71: first use found of the name.
- *SW January 1996 p. 44: six, eight or ten lanes, dive input modules, multi-user option, demo disk and video.
- ST January 1998 p. 32, repeated to July 2000. Ads of April 2001 and later sell TIMEWARE and use SWIMWARE for the scoreboards.
- IST specification, captures of July 1998 and January 2002: the text is the same apart from page furniture, so the program does not seem to have changed.
- IST software page: still selling it on 26 December 2001. IST home page of October 2002 no longer names it as software.
- User list dated May 2001 in its heading, but with entries to April 2002. It mixes boards, SWIMWARE, LITE and TIMEWARE, and its marks are ambiguous.
  Contact names and telephone numbers on the 1998 list are left out here.

Conflicts:
- DOS version: 3.3 in the specification and the demo page, 3.1 in the comparison sheet. The first has two sources and is used.
- Windows: the comparison sheet says it was compatible, the demo page offers a version to start from Windows 3.1. Nothing calls it a Windows program.
- First installation: see the table on vendors/international-sports-timing.md.
Succession: IST's news post of about November 2017 (the board's 26th year) says SWIMWARE turned into MEETWARE and TIMEWARE; verified in the capture of news page 4.
Not related, as far as is known: Swimware 2.1 for the Apple IIe, 1988, by Patech Software, sold by Hi Tech Expressions
  (https://archive.org/details/wozaday_Swimware). What it did was not checked.
Not found: price, any manual or screenshot, a review or other independent account, release dates of versions other than 1.85.
-->

SWIMWARE was a computer program from [International Sports Timing](../../vendors/international-sports-timing.md) (IST) of Grand
Rapids, Michigan, for running swimming and diving competitions. It ran under DOS on an ordinary personal computer and did three jobs that
were usually divided: timing the races, managing the meet and keeping a team's records.[^software98][^spec98] IST sold it from
the early 1990s until at least December 2001.[^sw9405][^software01] The name also covered IST's
[scoreboards](../../equipment/common/scoreboard/ist-swimware-scoreboard.md), which still carry it.

Almost everything known about the program comes from IST's own website and advertising.

## History

The program began as the software for an LED scoreboard that Dick Farnsworth, an engineer, designed for his daughter's high school in Grand
Rapids. IST's accounts place that system in 1990 or 1991, and one from 2017 says that he wrote
the program so that the swimming coach could run the board.[^nltr96][^users98][^post26] The company was advertising timing, meet and team
software with a scoreboard by September 1992, and the name SWIMWARE appears in its advertising by May 1994.[^sw9209][^sw9405]

Most buyers were high schools, with some colleges and clubs.[^users98] Version 1.85, current in 1996, could also drive the
light-reflective scoreboards of [Colorado Time Systems](../../vendors/colorado-time-systems.md) (CTS), so that a pool could change its timing
system and keep its board.[^nltr96] Scoring for pentathlon meets was added in time for a meet of the New Trier Swim Club in Illinois, and
IST then gave it to all users.[^nltr97]

IST ran refresher courses for users in Lansing, Michigan, including those of August 1996 and August 1998.[^nltr96][^seminar98] It also gave away a demonstration version with a
tutorial that set up and ran a high school meet.[^demo98]

## Timing

The computer took the place of a [timing console](../../equipment/swimming/timers/index.md). It read the start, the touchpads and the backup buttons through the
[Computer Interface](../../equipment/swimming/timers/ist-computer-interface.md), a small box connected to a serial port. Up to ten lanes
could be timed, with one or two pads in each.[^spec98] Pads and starts from other makers could be used. Most CTS deck cables
could be plugged in directly, while those from Daktronics and Omega had to be replaced.[^faq98]

During a race the screen showed each lane's status, swimmer and last ten splits. If a false start was signaled, the operator could
disqualify a lane and start again, start again without a penalty, or let the race go on. After the finish the program proposed places and times,
which the operator could correct before accepting them. The printed heat report listed the pad time, the backup time and
the difference between them, and marked which one had been used.[^spec98]

Races could also be timed without names, for practice meets and swim-offs.[^spec98]

### Diving

For diving, the operator typed the degree of difficulty and the judges' awards, or the judges entered their own awards on
[keypads](../../equipment/diving/ist-diving-judge-console.md). Awards could be corrected afterward, and the totals were worked out
again.[^spec98]

## Meet management

The program came with a 12-event high school list, and users could write others, including age-group lists. Point systems
were also defined by the user. A meet could be a dual, a triangular, a championship with preliminaries, a timed final or a multiple dual of up to 99
teams, and junior varsity and varsity could be scored apart within one meet.[^spec98]

Entries could be seeded by time, by position, by team in rotation or at random. The program printed meet programs, deck cards with
space for three watch times, results, award labels, and a list of the highest-scoring swimmers.[^spec98] A coach who did not want to
give away a lineup could submit blank names, which were filled in before the race or at the end of the
meet.[^spec98]

### Multi-user version

A multi-user version allowed terminals to be attached to the timing computer. An official at one terminal could remove absent
swimmers, seed the next events and print their deck cards while a race was being timed. A second terminal handled corrections and scoring.
Timing had priority when the computer was busy.[^spec98][^faq98]

## Team management

Each team that shared a pool had its own rosters, event lists, point systems and records. The roster held contact details,
school grade or age, and years on the team. Coaches could log each swimmer's practice yardage for morning and
evening.[^spec98]

Splits and times from every meet were kept for the season, and results from away meets could be typed in so that a swimmer's history was
complete. Reports showed a swimmer's improvement over the season or ranked swimmers from several teams. At the end of
a season the data went to disk, and the program moved every swimmer up a year.[^spec98]

## Related software

| Program | Purpose |
|---|---|
| Import/Export | Optional; exchanged entries and results with other users and with programs that read the [SDIF](../file-formats/sdif.md) format[^spec98] |
| Workout Manager, shown in 1996 as [SWIMWORKS](../training/swimworks.md) | Optional; put workouts on the scoreboard or loaded them into a [SWIMCLOCK](../../equipment/common/pace-clock/ist-swimclock.md)[^spec98][^nltr96] |
| [SWIMWARE LITE](../timing/swimware-lite.md) | Cheaper separate program for timing and basic results[^lite99] |

## Computer requirements

| Item | Single-user | Multi-user |
|---|---|---|
| Processor | 386 | 486 |
| Memory | 2 MB | 4 MB |
| Serial ports | 1 | 3 or 4 |
| Printers | 1 | 2 or more |
| Disk space | 12 MB | 12 MB |

The figures are minimums from the 1998 specification, which asks for DOS 3.3 or later. A comparison sheet from the same year says DOS
3.1.[^spec98][^compare98] The program was written in Multi-Base, a database language. IST strongly advised putting the timing
computer on an uninterruptible power supply, since a power cut could damage the data files. A utility was
provided to rebuild their indexes.[^spec98]

## Compared with Colorado Time Systems

IST published a comparison in January 1998 between its six-lane system and the CTS Mercury LED scoreboard. By its account, one person at one computer could
run SWIMWARE with its scoreboard. The CTS arrangement needed a timing console, a fast computer for the display and another for meet management, with
three operators, or two in automatic mode without graphics. The sheet conceded that the CTS board could show graphics and SWIMWARE's
could not.[^compare98] The comparison is IST's own, and no reply from CTS has been found.

## Succession

IST introduced TIMEWARE, a timing program for Windows, by May 2001.[^home01] The two were sold together for a time. In December 2001 the SWIMWARE
page sent readers who wanted only timing to the new program.[^software01] By October 2002 IST's home page
named TIMEWARE as its software and no longer mentioned SWIMWARE except as a scoreboard.[^home02]

TIMEWARE left meet management to other programs such as [Hy-Tek Meet Manager](hy-tek-meet-manager.md).[^st0107] IST offered timing, meet and team
management in a single program again as [MEETWARE](meetware3.md), which was on its website by September 2004.[^mw04] The company describes
both programs as developments of SWIMWARE.[^post26]

## See also

- [International Sports Timing](../../vendors/international-sports-timing.md): the publisher and its history
- [MEETWARE3](meetware3.md) and [TIMEWARE3](../timing/timeware3.md): IST's current programs
- [SWIMWARE scoreboards](../../equipment/common/scoreboard/ist-swimware-scoreboard.md): the boards sold under the same name
- [Meet management software](index.md): the overview, with other programs of the period

## References

[^spec98]: [International Sports Timing, SWIMWARE software specifications (archived July 1998)](https://web.archive.org/web/19980712075507/http://istime.com:80/specsoft.htm).
[^software98]: [International Sports Timing, SWIMWARE Software (archived July 1998)](https://web.archive.org/web/19980712075350/http://istime.com:80/software.htm).
[^software01]: [International Sports Timing, SWIMWARE Software (archived December 2001)](https://web.archive.org/web/20011226084335/http://www.istime.com:80/software.htm).
[^faq98]: [International Sports Timing, Frequently Asked Questions (archived July 1998)](https://web.archive.org/web/19980712075143/http://istime.com:80/freque.htm).
[^compare98]: [International Sports Timing, product comparison, January 1998 (archived)](https://web.archive.org/web/19980712075313/http://istime.com:80/compare.htm).
[^users98]: [International Sports Timing, SWIMWARE users, December 1998 (archived)](https://web.archive.org/web/1998/http://istime.com/users.htm).
[^nltr96]: [International Sports Timing, Timeline 96 newsletter (archived 1998)](https://web.archive.org/web/19980712075424/http://istime.com:80/nltr96.htm).
[^nltr97]: [International Sports Timing, Timeline 97 newsletter (archived 1998)](https://web.archive.org/web/19980712075306/http://istime.com:80/nltr97.htm).
[^seminar98]: [International Sports Timing, refresher seminar notice, August 1998 (archived)](https://web.archive.org/web/19980712075242/http://istime.com:80/seminar.htm).
[^demo98]: [International Sports Timing, SWIMWARE demo (archived July 1998)](https://web.archive.org/web/19980712075130/http://istime.com:80/demo.htm).
[^lite99]: [International Sports Timing, SWIMWARE LITE (archived September 1999)](https://web.archive.org/web/19990922021756/http://www.istime.com:80/swimlite.htm).
[^home01]: [International Sports Timing, home page (archived May 2001)](https://web.archive.org/web/20010507063601/http://www.istime.com:80/default.htm).
[^home02]: [International Sports Timing, home page (archived October 2002)](https://web.archive.org/web/20021003155837/http://www.istime.com:80/default.htm).
[^mw04]: [International Sports Timing, MEETWARE (archived September 2004)](https://web.archive.org/web/20040903201941/http://www.istime.com:80/Products/Software/Meetware.htm).
[^post26]: [International Sports Timing, news post on its first scoreboard, 2017 (archived)](https://web.archive.org/web/20201126071627/https://www.istime.com/news/page/4/).
[^sw9209]: Swimming World, International Sports Timing advertisement, September 1992, PDF p. 115.
[^sw9405]: Swimming World, SWIMWARE advertisement, May 1994, PDF p. 71.
[^st0107]: Swimming Technique, TIMEWARE advertisement, July-September 2001, PDF p. 29.
