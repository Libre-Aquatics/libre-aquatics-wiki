---
title: Splash Entry Editor
seoTitle: Splash Entry Editor for swim meet entries
description: >-
  Splash Entry Editor is Splash Software's free Windows program for adding individual
  and relay entries to a meet invitation and saving them as a Lenex file.
tags:
  - Software
  - Team management
  - Swimming
---

<!--
Research notes, Splash Entry Editor. Surfaced 18 December 2026 while documenting
Splash Software.

- https://web.archive.org/web/20020608160140/http://splash.swimnews.com/index.php?s=home,
  https://web.archive.org/web/20020608161135/http://splash.swimnews.com/index.php?s=prod,
  and https://web.archive.org/web/20020608161211/http://splash.swimnews.com/index.php?s=ord:
  held extracts verify the notice dated 3 January 2002, the version 2002.5 listing
  dated 13 May 2002, and free distribution to clubs and coaches. The notice establishes
  availability by January 2002.
- https://web.archive.org/web/20040207215347/http://www.splash-software.ch/index.php?nav=&new_lang=en
  and https://web.archive.org/web/20060831152458/http://www.splash-software.ch/:
  held extracts list versions 2004.21 and 2006.30, with dates of 8 January 2004
  and 16 February 2006 respectively. The 2006 capture describes additional formats
  for Result Viewer. It does not establish those import formats for Entry Editor.
- https://web.archive.org/web/20100421014046/http://www.splash-software.ch/index.php?nav=,home,A:
  held 2009 and 2010 captures both list 2008.1343 dated 12 January 2009. This is
  the latest vendor-listed version located. https://splash-software.ch/en/ lists
  Meet Manager and Team Manager but contains no equivalent Entry Editor listing.
- https://live.livetiming.pl/chodyna/2015/04_12_olsztyn/instrukcja.pdf#page=5:
  the English guide hosted with Polish meet files uses the 2009 Luxembourg Euro Meet
  as its example. It shows installation, language selection, event browsing, club
  and swimmer records, individual time and performance details, relay composition,
  saving and emailing an .lxf. The file dialogue offers .lef and .lxf. Its opening
  screenshot is credited to GeoLogix AG. The web extraction reads the build as 40,
  while the later Dutch screenshot shows build 1343.
- https://mosir.elk.pl/ligi/zawody_ply_dzien_dziecka_2016/instrukcja_wypelnienia_eeditor.pdf#page=2:
  Polish instructions illustrate the 2002 edition with a November 2003 event file.
  The open and save screens offer both Lenex extensions, and the instructions show
  individual entries, printed summaries and selection of relay swimmers. The content
  is older than the date in the host directory.
- https://test.zwemkroniek.com/documenten/asc09invitation.pdf#page=7:
  the 2009 Amsterdam Swim Cup invitation offers the free editor to entrants who
  do not have Team Manager and directs clubs to the competition's Lenex download.
- https://livetiming.knzb.nl/RQM2023/Instructions%20for%20entries%20with%20Splash%20Entry%20Editor.pdf#page=4:
  the guide was created on 5 January 2017 using Entry Editor 2008 build 1343. Its
  screenshots include older sample filenames and the guide was reused for the 2023
  Rotterdam Qualification Meet. The competition pack independently requires a Lenex
  entry file and PDF copy. The build number in the guide agrees with the 2010 vendor
  capture, and does not date the screenshots to the meet itself.
- https://dutchqualifiers.nl/participants/ and
  https://kalugaswim.ru/events/gorodskie-sorevnovaniya-po-plavaniyu-vesennie-star:
  2026 organizers still instructed clubs to use the program and linked to downloads.
  The Dutch instructions also call for PDF entry lists and let entrants reopen their
  saved Lenex files to revise them. The linked installers were not run or dated.

The most recent binary and formal end of support remain unverified. The sources
document continued distribution by competition organizers, even when the publisher's
current product page omits the editor.
-->

Splash Entry Editor is a free Windows program from [Splash Software](../../vendors/splash-software.md)
for preparing swimming meet entries. A club opens the organizer's invitation, adds
its swimmers and relays, and returns a completed [Lenex](../file-formats/lenex.md)
file. Clubs can use the editor without a [Splash Team Manager](splash-team-manager.md)
licence.[^products][^prices][^guide]

## Release history

The January 2002 announcement of the SwimNews Splash site named Entry Editor among
its free downloads. The price list put it alongside the free
[Splash Result Viewer](../data-tools/splash-result-viewer.md). By 2004 the website
carried [GeoLogix](../../vendors/geologix.md) branding. The 2008 edition's startup
screen carries a GeoLogix copyright notice and address.[^home][^prices][^archivefour][^guide]

| Version | Date in Splash's listing |
|---|---|
| `2002.5` | 13 May 2002[^home] |
| `2004.21` | 8 January 2004[^archivefour] |
| `2006.30` | 16 February 2006[^archivesix] |
| `2008.1343` | 12 January 2009[^archiveten] |

Build `1343` of Entry Editor 2008 appears in a guide prepared in January 2017 and
later distributed with the 2023 Rotterdam Qualification Meet
materials. Splash's archived listings show no later build.
The company's catalogue now lists two desktop programs,
[Splash Meet Manager](../meet-management/splash-meet-manager.md) for hosts and Team
Manager for clubs. In 2026, organizers still supplied the editor through their own
meet entry pages.[^knzbguide][^archiveten][^site][^dutch][^kaluga]

## Invitations and entries

The invitation supplies the meet's sessions and events. The Events view displays
that program along with any entry fees the host has set.
The 2002 and 2008 editions list both Lenex extensions in their file dialogs.
The `.lef` extension identifies the XML file, and `.lxf` identifies its compressed
form. The organizers' guides call for the compressed file.[^polish][^guide][^knzbguide][^dutch][^format]

The club creates a record for itself and adds swimmers. For each swimmer, the entry
form shows applicable events and provides fields for the submitted time and the
pool course in which it was achieved. The guide's examples also show fields for the
date and location of the qualifying swim. Relays have a separate form for choosing
the event, identifying the team and selecting its swimmers from the club list.[^guide][^polish][^knzbguide]

The club saves the completed Lenex file and sends it to the meet secretary. The
editor can also print an entry list. The 2023 Rotterdam instructions and the 2026
Dutch Qualifiers instructions both ask for a PDF
copy of that list along with the Lenex file. Clubs can reopen their saved file in the
editor to make corrections.[^knzbguide][^rqmpack][^dutch]

## Use by meet organizers

The 2008 edition's guide illustrates the entry process with the 2009
Luxembourg Euro Meet invitation. That year,
the Amsterdam Swim Cup offered its Lenex
invitation for download and directed entrants without Team Manager to the free
editor. Its entry rules accepted times from both 25 m and 50 m pools, with a
preference for long-course times in seeding.[^guide][^amsterdam]

The [Royal Dutch Swimming Federation](../../vendors/knzb.md) and the
[Swimming Federation of Kaluga Oblast](../../vendors/kaluga-swimming-federation.md)
documented the editor in 2026 meet instructions. In Rotterdam, the Dutch Qualifiers
participants' page linked to both the installer and the invitation. The Kaluga
instructions required clubs to use the supplied `.lxf` invitation when preparing
individual entries for a local meet.[^dutch][^kaluga]

## See also

- [Splash Team Manager](splash-team-manager.md): the club database and entry program
- [Splash Meet Manager](../meet-management/splash-meet-manager.md): the host's program for running the meet
- [Splash Result Viewer](../data-tools/splash-result-viewer.md): the free viewer offered alongside the editor
- [Lenex](../file-formats/lenex.md): the file format used for invitations and entries
- [Team management](index.md): other software for running swim teams

## References

[^home]: [SwimNews Splash Software, Home](https://web.archive.org/web/20020608160140/http://splash.swimnews.com/index.php?s=home) (June 2002 snapshot).
[^products]: [SwimNews Splash Software, Products](https://web.archive.org/web/20020608161135/http://splash.swimnews.com/index.php?s=prod) (June 2002 snapshot).
[^prices]: [SwimNews Splash Software, Prices](https://web.archive.org/web/20020608161211/http://splash.swimnews.com/index.php?s=ord) (June 2002 snapshot).
[^archivefour]: [Splash Software, Home](https://web.archive.org/web/20040207215347/http://www.splash-software.ch/index.php?nav=&new_lang=en) (February 2004 snapshot).
[^archivesix]: [Splash Software, Home](https://web.archive.org/web/20060831152458/http://www.splash-software.ch/) (August 2006 snapshot).
[^archiveten]: [Splash Software, Home](https://web.archive.org/web/20100421014046/http://www.splash-software.ch/index.php?nav=,home,A) (April 2010 snapshot).
[^guide]: [User manual for Splash Entry Editor 2008](https://live.livetiming.pl/chodyna/2015/04_12_olsztyn/instrukcja.pdf#page=5), Luxembourg Euro Meet example.
[^polish]: [Entry Editor 2002 instructions](https://mosir.elk.pl/ligi/zawody_ply_dzien_dziecka_2016/instrukcja_wypelnienia_eeditor.pdf#page=2), Polish.
[^knzbguide]: [KNZB, Instructions for entries with Splash Entry Editor](https://livetiming.knzb.nl/RQM2023/Instructions%20for%20entries%20with%20Splash%20Entry%20Editor.pdf#page=4) (5 January 2017).
[^rqmpack]: [KNZB, Rotterdam Qualification Meet 2023 competition pack](https://np-knzb-corporate-production.s3-eu-west-1.amazonaws.com/Bestanden-en-Formulieren/Competition-Pack-RQM-2023_2023-10-11-084927_bzlq.pdf#page=8), p. 8.
[^amsterdam]: [Amsterdam Swim Cup 2009, invitation](https://test.zwemkroniek.com/documenten/asc09invitation.pdf#page=7), p. 7.
[^dutch]: [Dutch Qualifiers, instructions for participants](https://dutchqualifiers.nl/participants/) (2026).
[^kaluga]: [Swimming Federation of Kaluga Oblast, Spring Starts meet instructions](https://kalugaswim.ru/events/gorodskie-sorevnovaniya-po-plavaniyu-vesennie-star) (March 2026).
[^site]: [Splash Software, product catalogue](https://splash-software.ch/en/).
[^format]: [Swim Wiki, Lenex](https://wiki.swimrankings.net/index.php/swimrankings:Lenex).
