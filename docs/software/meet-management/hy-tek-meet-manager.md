---
title: Hy-Tek Meet Manager
seoTitle: Hy-Tek Meet Manager swim meet software
updated: 2027-01-01
description: >-
  Hy-Tek Meet Manager is the meet-management program that seeds and scores swimming
  competitions and reads race times from the timing equipment on the deck.
tags:
  - Software
  - Meet management
  - Swimming
---

<!--
Research notes, Hy-Tek Meet Manager. Built out from a stub in September 2026.

Scope. The previous stub was written from the Dolphin pass and covered only the Dolphin
interface. That material now lives on dolphin.md and is linked rather than repeated here.
This pass added the history, the company, the product family, the data-exchange story and
the Daktronics interface, and consolidated the licensing.

A correction this pass makes. The stub said Active acquired Hy-Tek in 2007, in its body and
in its comment, and claimed the year was verified from two independent items. It was 2008.
Active's own press release is dated 8 July 2008 and names what was bought; CBS News and
Swimming World carried the story the same month. The 2007 figure most likely came from Tom
Taylor's "25 years" remark in that release, which is a round characterization and not a
date. docs/software/index.md carried the same wrong year and is fixed in this pass.

Corporate structure, which is more interesting than the stub suggested. Active did not buy
one company. It bought Hodgson's Hurricanes, Inc. and certain assets of T&C Products, Inc.,
two entities trading together as HY-TEK Sports Software. Set that against two other facts
already in hand: Swimming World named the 1984 program's author as B. Thomas Taylor, and a
CTS brochure quotes Charlie Hodgson as Hy-Tek's Director of Product Development. The
corporate names line up with the two principals. No source states that mapping, so the body
gives the names and stops.

The origin, which is new to this wiki. sources/periodicals/swimming-world/198406.txt:619-627
reports Hy-Tek, Ltd. as publisher of a package called Computerized Swim League, with Micro
Computer Co. of Wheaton, Maryland as exclusive national distributor, donated with hardware
to Don Gambril, the USA Olympic coach, at the Colesville-White Oak Swim Center,
Silver Spring.
Note the page names it inconsistently: the body says Computerized Swim League twice and the
photo caption at :627 says Computer Swim League. Both readings are in the same issue.

Product-name timeline, all read directly unless marked:
  1984-06 swimming-world/198406.txt:619  Computerized Swim League, Hy-Tek Ltd. The headline
          calls the company "Hy-Tek Industries", which the body contradicts two lines later
          with "Hy-Tek, Ltd."; treat the headline as a sub-editor's slip.
  1986-10 swimming-world/198610.txt:14742-14755  earliest Meet Manager attestation held. The
          advertisement pairs TEAM MANAGER and MEET MANAGER, and HY-TEK appears in the same
          issue's advertiser index at :16165. The brandmark inside the ad itself is OCR
          garbage, so the attribution rests on the index, not on the ad. An August 1986 ad
          with the same copy exists at 198608.txt:19141 but carries no legible brand at all;
          this article uses October 1986 as the first firm date. Note the same 1986 index
          also lists Easy Meet and Lab Software Associates, so the rivals were there already.
  1988-08 swimming-world/198808.txt:1032-1033  the foundational interface item, and editorial
          rather than advertising: Meet Manager will talk to consoles from Omega, Daktronics,
          Kyrotech, Incomar and Colorado over a cable, through a separate IBM-PC package
          called The Interface, supplied as a disk plus a cable.
  1988-11 swimming-technique/198811.txt:1084-1089  a Daktronics advertisement offering Meet
          Manager free with a swim timing system and putting its value at $500. A competing
          timing vendor bundling the software is the best early adoption evidence held.
  1989-05 swimming-technique/198905.txt:663-665  Hy-Tek advertisement, the full family: TEAM
          MANAGER and MEET MANAGER, plus BUSINESS MANAGER, COMMLINK, SWIM TRAINING and THE
          INTERFACE, for the IBM-PC.
  1990-11 swimming-technique/199011.txt:744-761  independent editorial feature, not
          advertising. Names Bob Mroz as president of Hy-Tek, reports a Polar heart-monitor
          collaboration, and lists competitors James Burrill & Associates, ProGrams Sports
          Software and Easy Meet.
  1991-08 swimming-world/199108.txt:3090-3180  Commlink advertisement and a Hy-Tek full-page
          ad, address 6502 Micro Drive, Dayton, Maryland 21036.
  1992-09 swimming-world/199209.txt:6779  the only Macintosh claim in the corpus.
  1997-04 swimming-world/199704.txt:12389  New Bern, North Carolina; Meet Manager 8.1
          promised for August 1997; the Swimming World results partnership.
  1998-01 swimming-technique/199801.txt:1561  Team Manager for Windows.
  2000-10 swimming-world/200010.txt:5069  Meet Manager for Windows in advertising.
  2008-07 The Active Network acquisition, from outside the periodicals entirely.

The price in the 1989 advertisement cannot be read. The extraction gives "STARTS AT 899.00"
with no dollar sign, and the surrounding numerals in that ad family are unreliable, so the
figure could be $899.00 or $99.00 and nothing decides it. The body therefore uses the 1988
Daktronics valuation of $500 instead, which is a clean reading in another company's copy.
No price for Meet Manager itself is printed anywhere in the corpus.

Bob Mroz is president of Hy-Tek, from swimming-technique/199011.txt:757 (editorial, quoted
directly) and an exhibitor listing at swimming-technique/198805.txt:1264. He is the only
Hy-Tek officer named in the magazines.

The NCAA claim belongs to somebody else. Championship Technologies, run by Bob Clauson,
claims in the 1991 survey (swimming-world/199108.txt:2598-2625) to have run every NCAA
national championship for ten years, and to have built the first automatic timing-to-PC
interface with Colorado Time Systems in 1982. That is vendor self-description, but it is not
Hy-Tek's, and it is easy to misattribute.

The acquisition is absent from the magazines. A corpus-wide search for Active Network,
activenetwork and active.com finds only unrelated event-registration links; the 2008 deal is
reported nowhere in these three titles, and Meet Mobile appears once, in passing, in a 2014
obituary. Section sources for the acquisition are external by necessity.

The version numbering forms two series, one per platform (settled December 2026). Hy-Tek's
fall 1998 bulletin sells the DOS Meet Manager as 8.2.1, with the Windows program still in
development, and the 1999 store lists MEET MANAGER/INTERFACE 8.2 beside a Windows start-up. The
CTS AquaLink guide F854 (Rev. 0404, line 119) asks for "Hy-Tek Meet Management software v8.2 or
later". In April 2004 the Windows line was at 1.4, so that requirement fits only the DOS line.
CTS does not say so itself; it is an inference from the dates.

Windows release dates, each from Hy-Tek's own release notes:
  1.4    updates to 1.4Qe, 1 March 2005.
  2.0    alpha 28 December 2004, beta 1 March 2005, first release 2.0B on 12 April 2005; last
         2.0Hm.
  3.0    end of July 2009, from a product page. The surviving log starts at 3.0Cm, 5 January 2010, and the
         downloads page archived on 14 January 2010 sells 3.0 and ends 2.0 support that month.
  4.0    4.0Ca, 27 July 2011.
  5.0    beta 18 June 2013, 5.0Ca 6 August 2013.
  6.0    beta 19 July 2015, 6.0Ca 16 August 2015, announced as production on 18 August.
  7.0    7.0Ca, 19 June 2017.
  8.0    8.0Ca, 14 February 2020; 8.0Gh, 30 June 2026 was the newest in December 2026.

A trap in those logs. The live page at swim/mm/MM6ReleaseNotes is really the Track and Field
Meet Manager 6.0 log (December 2016), and the live swim/tmII/TM6ReleaseNotes page is really the
swimming Meet Manager 6.0 log. The dates above come from archived copies of the right pages.

Commlink against SDIF is the best story here and neither is documented on this wiki. Commlink
is Hy-Tek's own exchange product, advertised from 1989 and described in 1991 as the thing
tying the family together: mark entries in Team Manager, write them to a diskette with best
times, post it to the meet director, load into Meet Manager, get results back on disk. The
1991 copy claims it "has become a standard in the swimming community", which is the
company's claim and is attributed. SDIF is United States Swimming's Standard Data Interchange
Format, version 3 dated 28 April 1998, 162-byte fixed records with a two-byte type code and
defined record types for the meet, teams, swimmers, relays, splits and qualifying times.
The magazines show the two competing: swimming-world/199412.txt:2117-2143 is a US Swimming
item urging readers to press vendors that did not yet support SDIF, and
swimming-world/199805.txt:1032-1036 asks for times "using an SDIF-compatible format or using
Hy-Tek's Commlink", i.e. as alternatives rather than one implementing the other. SwimNews
circa 2001 lists accepted formats as Commlink, SDIF, Splash, WSV and Lenex.

What the local corpus does NOT support, and the body says so. The Hy-Tek file extensions
.hy3, .hyv, .cl2 and .sd3 have zero attestation anywhere in sources/. Every apparent grep
match is OCR noise in result tables, for instance a team code run into a time. The .scb
extension is attested three times but it is CTS's scoreboard format that Hy-Tek exports to,
not a Hy-Tek format; F902 calls the menu item "Start Lists for CTS". So the format section
rests on the SDIF specification itself plus what the CTS and Daktronics documents show
moving across the wire, and it does not claim more.

Timing interfaces, from held documents rather than from Hy-Tek marketing:
  - Daktronics ED-13876 Rev 5, 19 August 2013, is the richest local source on any Meet
    Manager interface. Two separate interfaces, a timer interface and an alpha scoreboard
    interface. Serial through the console J6 results port or UDP over Ethernet; the Pro
    software side runs at 38400 baud on J4; turning the network on disables the matching
    serial port, which is the kind of trap worth recording. Event orders download in swum
    order, up to 500 events numbered 1 to 999 with an optional trailing letter for division,
    gender or age, each with a round designator, and the number-one record time rides along.
  - The Daktronics aquatics brochure and the OmniSport 2000 manual both give Meet Manager
    5.0 as the version that brought Ethernet.
  - CTS Gen7, F1034:2202 and F1058:2106, carries an exclusivity claim worth quoting: "As of
    this writing, only Hy-Tek Meet Manager for Swimming supports UDP scoreboard data", and
    the Alpha Scoreboard licence option has to be owned. Port 60287, Ctrl+F10 sends the first start
    list, then Gen7 requests a new one on every event or heat change.
  - CTS F902 is the opposite of a live link, a sneakernet: export start lists to .scb on a
    floppy or a USB stick and copy them across with a desktop utility.
  - Both the 2011 and 2015 CTS catalogues list Hy-Tek Meet Manager under the Dolphin's
    Requirements heading (2011:227, 2015:300-308), with a Windows laptop. An earlier draft
    of this page claimed the 2015 edition dropped the line and called it a datable
    softening. It does not; the requirement is word for word the same in both. The lesson
    is that a trend asserted from two documents needs both of them re-read, not one.

Deliberately not restated here, because other pages carry it: the Dolphin primary and backup
arrangement, the 0.3 s refuse-to-average rule and the DO3/DO4 build floor are on dolphin.md;
the DisplayLink Plus serial settings and the Gen7 .scb and UDP change are on
displaylink-plus.md; the pace-clock workout export is on upc-c.md.

An unresolved attribution, left open rather than flattened. The pace-clock workout export is
credited to Workout Manager by CTS F901 and by upc-c.md, but omnisport-6000.md footnotes it
to a TEAM MANAGER guide, and the Daktronics PC-2001 manual says TEAM MANAGER while the
Daktronics aquatics brochure says WORKOUT MANAGER. Four sources, two answers. Possibly the
function moved between products; nothing held says.

Vendor claims, all attributed in the body and none stated as fact: the 2008 release claims
over 95 percent of US swimming and track clubs, schools and organizations, and more than
20,000 organizations in over 30 countries; the current Hy-Tek site claims thousands of
customers in over 100 countries. The two do not describe the same quantity, which is why
both appear.

Citation sweep, September 2026. Every URL on this page was opened and checked against the
claim it supports. Findings: the seeding preferences citation was wrong, pointing at the
parent page when the FINA 2013 rule and the Australian lane table live on two sub-pages, now
cited separately; the USA Swimming demo-guide link was a 404 and has been replaced by that
body's own national championship results, which are better evidence anyway; the 1999 release
date is a schedule, not a confirmation, and the wording now says so. Everything else
resolved and said what it was quoted as saying, including the seeding methods, the options
list, the store prices, the February 2020 release date, and all three governing-body PDFs,
which were extracted with PyMuPDF and read. Two findings were added from that reading, the
Utah conversion factor and the Pacific Northwest bonus-event warning.

OCR warning for whoever comes next. The magazine extractions are two-column and interleaved.
swimming-world/199412.txt:2117-2143 alternates fragments of the SDIF item with an unrelated
story about officials' applications, and reads as nonsense unless every other fragment is
discarded. Every magazine claim above was checked against the raw lines.

Swim Training: named in the May 1989 family advertisement and nowhere else found. Workout Manager
followed in September 1990, which makes it a possible successor, but nothing links the two.

The evaluation edition, reread in December 2026: the 8.0 and 6.0 guides carry the same limits.
They bind new databases and edits; a finished meet of any size can be opened and viewed. The
guide also calls it the Demo. No product named Meet Manager Lite was found; Lite is the Team
Manager edition.

The Interface, merged here in December 2026 from a stub of its own. Its evidence:
  - swimming-world/198808.txt:1032-1033, August 1988, editorial. Five console makers, a cable, times and
    splits on a computer-screen scoreboard and in a printed report. A separate IBM-PC package of a disk
    and a cable.
  - The name is already in an advertisement of May 1988 (swimming-world/198805.txt:5009) and in the May
    1989 family advertisement (swimming-technique/198905.txt:663).
  - swimming-world/199108.txt:2733-2738, August 1991: sold separately, with the consoles used in the table.
    Omega's entry in the same section (:2460-2478) confirms the OSM6 link from its side.
  - Product page of August 1999 and store page of October 1999, both cited. The store lists the DOS and
    Windows programs at identical prices, and one interface price for either.
  - CTS 3000 as a console: hardware called System 3000 in some classifieds may be the Swimming III. See
    cts-swimming-iii.md. Not settled, so the table gives the number and no link.
  - CTS's rival interface card: Swimming Technique May 1988 to May 1989 and Swimming World June 1988 to
    June 1989. No source says Hy-Tek's 1999 wording was an answer to it.
  - Not found: wiring for each console, beyond the cable types in the 8.0 guide. That guide disagrees
    with itself on the ARES 21, a special cable on one page and an ordinary null-modem cable on another.

Added in December 2026 from Hy-Tek's archived pages, its feature list for each version and the 8.0 guide:
  - 3.0 release: the product page archived 7 March 2010 says the end of July 2009.
  - 1985 for the first DOS version: product page archived 20 December 2008. Company recollection only.
  - The 2012 button correction: release notes 4.0Cl (30 April) and 4.0Cm (5 May). They number the rule
    102.24D in one entry and 102.24.4D in the other.
  - The store01 citation used to point at a 2001 address. The archive answers it with a capture of 16 April
    2003, so the citation now names that date, and the claim that DOS was on sale in 2001 is gone.
  - Open-water button timers also named by Hy-Tek: Time Machine, Time Tech Sprint 8, Nielsen-Kellerman
    Interval 2000XC and Ultrak L10. General race timers; listed in sources/_tracking/unstubbed-names.md.
  - Vendor claims left out of the body: more than 35,000 licensed customers (2009 company page), and
    running the 2006 FINA World Masters (What's New page, August 2006).

Added January 2027: opening screens of the evaluation editions of 1.4Jg, 4.0Cf, 5.0Ca and 8.0Gh, each read
from the running program. The release comes from the box at the lower left of each window. The
toolbar of 5.0 and 8.0 has a button marked MMo that 4.0 lacks; what it opens was not checked.
1.4Jg has a menu bar and no toolbar, and was run on 32-bit Windows 10.

Still to research: whether Commlink survived SDIF or was replaced by it; pricing before 1999 beyond the
1988 figure; when the DOS program was withdrawn; the track and field products, which are out of scope
here but share the code base; and Hy-Point Software's SwimMeet Manager, a competitor whose
advertisements run through 2000 and 2001 and which is easy to mistake for Hy-Tek in a grep.
-->

Hy-Tek Meet Manager is the meet-management program that builds a swimming competition, seeds it,
scores it, and collects race times from the timing equipment on the deck.[^st8905][^ed13876] It has
been advertised since 1986, and by 1988 it could be linked to consoles from Colorado Time Systems,
Daktronics, Omega, Kyrotech and Incomar.[^sw8610][^sw8808] A Colorado Time Systems questionnaire for
architects asks a new pool what meet management software it will run and offers three boxes: Hy-Tek,
other, or none.[^arch]

The program runs on Windows and is published by Hy-Tek Sports Software, which The Active
Network bought in 2008.[^active08][^hytekreq]

## Naming and versions

The name has been stable far longer than the numbering. An advertisement in October 1986
already pairs Meet Manager with Team Manager,[^sw8610] and Hy-Tek's own advertising from May
1989 lists it in caps as MEET MANAGER beside five other programs.[^st8905] Colorado Time
Systems writes it as two words, Daktronics as one phrase in capitals with a registered mark,
and CTS occasionally drops the hyphen from the company name.[^f912][^dakbro]

Version numbers form two series, because Hy-Tek sold a DOS Meet Manager and a Windows one side by
side and numbered them separately. The DOS line was at 8.1 in 1997 and 8.2 in fall 1998, when the
Windows program was still in development.[^sw9704][^bulletin98] The Windows line started again at
1.x. A news release of 23 August 1999 scheduled its first production release for a week later, and a
later product page gives the month as September 1999.[^whatsnew][^mm02] In October 1999 the online
store sold both programs at the same prices, and DOS owners could move to Windows for
$149.[^store99]

| Windows version | Released | Main additions |
|---|---|---|
| 1.x | September 1999; updated until March 2005 | First Windows version; drag-and-drop lane changes; entries and results without Commlink |
| 2.0 | 12 April 2005 | Combined events, Hy-Tek points, reaction times, open-water meets, the HY3 and EV3 files |
| 3.0 | end of July 2009 | Four languages, PDF export of every report, an open-water finish module, relays of two to eight |
| 4.0 | 27 July 2011 | Meet Mobile, Omega Quantum link, splits from Dolphin watches |
| 5.0 | 6 August 2013 | Two consoles on one computer, network links to consoles and scoreboards, para-swimming points, backup statistics |
| 6.0 | August 2015 | Swim-off events, split editing, scratch sheet for finals, actual start times in the timeline |
| 7.0 | 19 June 2017 | Copying a meet, locking seeded events, ties settled from swim-off results |
| 8.0 | 14 February 2020 | Para-swimming divisions, a final across age groups, event notes, intervals by event |

The dates are from Hy-Tek's announcements, product pages and release
notes.[^mm02][^news00][^rn14][^rn2005][^mm10][^rn4][^rn5][^rn6][^rn7][^rn8] The additions are taken from the
feature list published with each version.[^new2][^new3][^new4][^new5][^new6][^newin][^new8] Hy-Tek
supports only 8.0, which was still receiving updates in June 2026.[^support][^rn8]

Meet Manager 8.1 of 1997 and today's 8.0 are therefore different programs, and the 2.0E reported
in January 2007 is a Windows release.[^sw9704][^sw0701] A CTS guide of April 2004 that requires
"version 8.2 or later" appears to mean the DOS program, since the Windows line had only reached
1.4 by then.[^f854][^rn14]

In the guides for Meet Manager 6.0 and 7.0, the page
listing each release's new features still sits in a file named for version 2.0, because the
help project was started then and never renamed.[^newin]

Every advertisement from 1986 to 1991 sells the programs for the IBM-PC and compatibles
alone;[^sw8610][^st8905] a single 1992 advertisement adds the Macintosh, and no later one repeats
the claim.[^sw9209] Team Manager reached Windows in 1998, though the month is in dispute: a Hy-Tek
advertisement in the January 1998 Swimming Technique offers Team Manager for Windows as available
then, while Hy-Tek's own newsletter of August 2000 puts the release in April of that year. The
advertisement is from the time and the newsletter is a later recollection, and the conflict is not
resolved here.[^st9801][^news0008] Meet Manager is advertised for Windows by October 2000, where the
line has stayed since.[^sw0010]

### Versions 1.4 to 3.0

The 1.4 series ran for years and gained features in small updates. During 2003 these included a
medal count, a separate result code for a declared false start, and proof-of-performance forms for
NCAA meets.[^rn14]

The 1.4 window had a menu bar but no toolbar. Its opening screen names the program only as Meet
Manager for Windows by Hy-Tek, Ltd., and leaves the release to a box at the lower left.[^mmwin]

<figure class="wiki-figure">
  <a href="/assets/hy-tek-meet-manager-1-4-opening-screen.webp">
    <img src="/assets/hy-tek-meet-manager-1-4-opening-screen.webp" loading="lazy" decoding="async" width="800" height="428" alt="The Meet Manager 1.4 main window. Below a menu bar is a photograph of swimmers bent forward on numbered starting blocks beside an outdoor pool, with officials seated behind them. Red lettering at the top reads Meet Manager for Windows by Hy-Tek, Ltd. A black box at the lower left gives the release." />
  </a>
  <figcaption>Meet Manager 1.4, release 1.4Jg, evaluation edition, with the black margin around the photograph trimmed. The interface belongs to Hy-Tek and is not covered by this wiki's licence.</figcaption>
</figure>

Version 2.0 was the first large revision of the Windows program, and Hy-Tek counted more than 100 new
features in it.[^mm20] The database could no longer be opened by other software, although its contents
could still be exported to Microsoft Access. Only the last 1.4 releases could open a 2.0
file.[^new2] It also worked with [HY-WIRE](../live-results/hy-wire.md), a separate Hy-Tek program that
showed start lists, splits and results on a wireless handheld computer.[^new2]

Version 3.0 moved to a newer database structure. Meets saved in 3.0 cannot be opened in 2.0, while
every version since then can open the others' files.[^new3][^new8] Its menus and reports could be
shown in English, Spanish, German or French, and one licence could be installed on twelve computers,
up from five.[^new3]

### Versions 4.0 to 7.0

Version 4.0 added Meet Mobile and a second online service, Meet Sharing. Meet Sharing published a
meet through Active's website, passed event files and entries between host and clubs, and returned the
results.[^new4] It was removed during the 5.0 series.[^rn5]

Version 5.0 brought most of the present connections. It could take times from two consoles of
different makes at once, one for each pool, and send to two scoreboards.[^new5] It also began to keep
officials' names, so that disqualifications could be listed by the official who called
them.[^new5]

The opening screens of both versions advertise Meet Mobile: each pictures a phone running the app
beside the version number.[^mmwin]

<div class="wiki-figure-row">
<figure class="wiki-figure">
  <a href="/assets/hy-tek-meet-manager-4-opening-screen.webp">
    <img src="/assets/hy-tek-meet-manager-4-opening-screen.webp" loading="lazy" decoding="async" width="800" height="428" alt="The Meet Manager 4.0 main window. Below the menu bar and toolbar are photographs of a butterfly swimmer, a backstroke start and a hand holding a stopwatch, with a phone showing Meet Mobile results. A blue band below reads Meet Manager 4.0 for Swimming." />
  </a>
  <figcaption>Meet Manager 4.0, release 4.0Cf, evaluation edition. The interface belongs to Hy-Tek and is not covered by this wiki's licence.</figcaption>
</figure>
<figure class="wiki-figure">
  <a href="/assets/hy-tek-meet-manager-5-opening-screen.webp">
    <img src="/assets/hy-tek-meet-manager-5-opening-screen.webp" loading="lazy" decoding="async" width="800" height="428" alt="The Meet Manager 5.0 main window with no database open. Below the menu bar and toolbar are tinted photographs of two swimmers and a hand holding a phone. A grey band below shows a phone running Meet Mobile and reads Meet Manager 5.0 for Swimming." />
  </a>
  <figcaption>Meet Manager 5.0, release 5.0Ca, evaluation edition. The interface belongs to Hy-Tek and is not covered by this wiki's licence.</figcaption>
</figure>
</div>

Version 6.0 mainly changed the Run screen. The operator could move a whole set of splits left or
right after a missed touch, and could enter the real start time of an event to have the rest of the
session's timeline recalculated.[^new6]

Version 7.0 could copy an existing meet as the start of a new one. It could also break a tie in the
standings from the result of a swim-off.[^newin] An export to
[Swimcloud](../live-results/swimcloud.md) arrived with its first update in June 2017 and was taken out
in February 2026.[^rn7][^rn8]

### Changes in version 8.0

Version 8.0 added para-swimming multi-class divisions, an extra final heat that takes the best
remaining swimmers across age groups, notes on events, intervals set event by event, and a check
of split times against records. It shares its database format with versions 3.0 to 7.0 and
converts a 2.0 database when it opens one.[^new8]

The opening screen of 8.0 drops the photographs and the large version number of 4.0 and 5.0. It
shows the Hy-Tek name above those of Meet Manager, Meet Mobile and Swim Manager, and the release
appears only in a small box at the lower left.[^mmwin]

<figure class="wiki-figure">
  <a href="/assets/hy-tek-meet-manager-8-opening-screen.webp">
    <img src="/assets/hy-tek-meet-manager-8-opening-screen.webp" loading="lazy" decoding="async" width="800" height="428" alt="The Meet Manager 8.0 main window. Below the menu bar and toolbar is a pale blue geometric background with the Hy-Tek Sports Software logo at the centre, linked by an orange ring to the Meet Manager, Meet Mobile and Swim Manager logos. App Store and Google Play badges are at the lower right." />
  </a>
  <figcaption>Meet Manager 8.0, release 8.0Gh, evaluation edition. The interface belongs to Hy-Tek and is not covered by this wiki's licence.</figcaption>
</figure>

Later updates changed what the program sends out. Since March 2022 a swimmer can be marked as
anonymous, which hides the name and age in [Meet Mobile](../live-results/meet-mobile.md) and in web
results. Updates in 2025 and 2026 reworked the publishing screens.[^rn8]

## Role in a meet

Meet Manager sits between the entries and the results. It holds the event list, seeds heats and lanes from
entry times, receives finish times from the console, applies the scoring rules, and produces
the heat sheets and result reports.

The program is organised as the work of running a meet, and its menus follow that order:
events, athletes, relays and teams are built first, then seeding, then the Run screen,
then reports and labels.[^guide] Hy-Tek calls the Run screen the operations centre, and it
shows the event list, a heat at a time, and the results, backup and reaction-time columns
as they fill.[^run]

Times can be corrected from the same screen. Its Calc button opens a time adjustment window
for a bad touch in one lane, or for a timer that started late across a heat, where the
operator types in watch times.[^heatmal] The original pad time is kept, and the
[HY3](../file-formats/hy3.md) export records it beside any watch time typed.

It does no timing of its own. The console on the deck measures the race; Meet Manager holds the event
and heat it belongs to and takes in the numbers.

### Reports and labels

Most of the paper at a meet comes from the program. These are the main
reports:[^psych][^program][^lanesheets][^session][^exceptions][^bustats][^popforms]

| Report | Use |
|---|---|
| Psych sheet | Entries in each event ranked by seed time, before heats are drawn |
| Meet program | The heat sheet, with heats, lanes and seed times |
| Lane and timer sheets | Forms for writing down watch times, by lane; odd and even heats can be printed apart for a pool raced from both ends |
| Session report | The events in a session, with an estimated timeline |
| Exceptions report | Swimmers with too many entries, missed qualifying times, wrong relay ages and similar faults |
| Results and scores | Results by event, team scores and individual high points |
| Backup button statistics | How closely each lane's backup buttons agreed with the pads |
| Record and proof-of-performance forms | Record applications, including United States Masters Swimming's, and the NCAA's proof forms |

Award labels and entry cards are separate label options. Mailing and registration labels come with the
base program.[^options]

### Running on several computers

With the network option, several computers open one meet database. One computer holds the file and the
others reach it over an ordinary Windows network.[^netsetup] Hy-Tek's examples include a pool raced
from both ends, with one computer running the odd heats and another the even ones, while the clerk of
course handles check-in and scratches on a third.[^options]

Each user logs in at one of four levels. An administrator has no restrictions, a run user can do all but
the network administration, a clerk cannot run the meet, and a report user can only print. The guide
lists nine log-ins, of which three are for running the meet.[^netrun]

The same option uploads results to a web page as heats finish.[^prooption] Updates in 2020 and 2021
added results in XML and transfer by SFTP, along with a master database that can be downloaded from a
server.[^rn8]

## Seeding and scoring

Hy-Tek implements four seeding methods:
timed-finals seeding, which spreads the fastest swimmers outward from the middle of the
pool so that an eight-lane heat is ordered 4-5-3-6-2-7-1-8; circle seeding, which
distributes the fastest swimmers across the last few heats of a preliminary round; dual
seeding, for two to four teams in assigned lanes; and a Masters method that seeds by age
and then by time.[^seeding] The company says its methods follow the
rulebooks of FINA, USA Swimming and United States Masters Swimming, for pools of four to ten lanes.[^seeding]

How many preliminary heats are circle
seeded is configurable because practice varies: most bodies want the fastest three circle
seeded, but Hy-Tek records that FINA made a rule in 2013 for events of 400 and longer to use
the fastest two.[^basicseed] Swimmers with no time, and those whose times tie, are seeded at random
and re-randomised on any re-seed, which is why the program warns against re-seeding once
heat sheets have been printed.[^seeding] A tie for the last qualifying place raises a
swim-off warning.[^seeding] Lane order itself is editable, and the supplied Australian
example runs to ten lanes numbered from zero.[^lanepref]

Scoring works in two independent layers. One is place points, a table of points per finishing
position whose default covers sixteen, and which can differ by gender and by division. A second,
rarely used, table sits beside it.[^points] The other is a performance point system, where Hy-Tek
supports its own scheme alongside FINA, LEN, NISCA high-school power points, British, Australian and
New Zealand systems, an improvement-based system that scores how much a swimmer has dropped rather
than where they finished, and Paralympic systems across the S, SB and SM classes.[^scoring]

Other settings decide whether to score only
swimmers who beat a qualifying time, whether to score the fastest heat alone, how many
swimmers from one team may score in an event, whether foreign athletes count toward team
totals, how a mixed relay's points are divided, and whether no-shows incur a
penalty.[^scoring]

### Meet types

A meet is set up under one of several types, which decide how each event's results are divided and
scored.

- Dual meets can be scored between two teams, or as a set of separate duals between three or more. The
  results can be printed with one team on each side of the page.[^new2]
- Divisions separate competitors within a meet, by event, by entry or by team. High school varsity and
  junior varsity swimmers are one use.[^meetsetup][^new2]
- A flighted meet splits each event into two to four equal groups by time and gives each group its own
  first place. With 48 swimmers and three flights, the fastest 16 compete with one another, then the
  next 16, then the last 16.[^flighted]
- A combined event, such as a pentathlon, ranks swimmers over several events by total time or by points.
  USA Swimming's IMX programme is set up this way.[^pentathlon][^imx]
- Masters, open-water and deck-seeded meets have settings of their own, as do the meets of the British
  Columbia Summer Swimming Association.[^meetsetup][^new2]

A skins event, in which the slowest swimmers drop out round by round, has no type. Hy-Tek's guide builds
one from two linked events and scratches the eliminated swimmers by hand.[^skins]

### Para-swimming

Para-swimmers can be entered in the same events as everyone else. Each has three classes on file: S for
freestyle, backstroke and butterfly, SB for breaststroke and SM for individual medley. The program then
lists and scores them separately, and a relay is the exception, since relays are not
separated.[^parameet][^combined]

Swimmers of different classes can be ranked by points instead of by time. Version 5.0 introduced
Canadian, British and Australian points tables, and the World Para Swimming table followed in March
2018.[^new5][^rn7] The guide gives the range of classes as 1 to 17, and the Australian table gained S18
and S19 in August 2021.[^parameet][^rn8]

In events with preliminaries, the host chooses whether para-swimmers advance to a final of their own or
are ranked on the preliminary swim.[^parameet]

## Backup times and adjustments

Most pools with touchpads also have timers pressing [backup
buttons](../../equipment/swimming/semi-automatic/index.md), because a swimmer can miss the pad or
touch it too lightly. Meet Manager compares the two for every lane as the times arrive.[^lanemal]

It first reduces the buttons to one backup time. With three buttons it takes the middle time, with two
it averages them, and with one it uses that time. The average of two can be
truncated or rounded up, or the slower time can be used instead. Hy-Tek matches these choices to USA Swimming,
to Canada, and to Australia and New Zealand, in that order.[^buavg][^lanemal]

A lane is flagged when the backup and the pad are about three tenths of a second apart:[^lanemal]

| Colour | Letter | Meaning |
|---|---|---|
| Yellow | y | The backup is faster than the pad, which suggests a late touch |
| Blue | b | The backup is slower than the pad, which usually means a late button |
| Blue | none given | There is a pad time but no backup to compare it with |
| Green | g | Two backups disagree: one is close to the pad and the other is not |

Hy-Tek's guide is not consistent about the exact limit. One page says 0.31 second or more, another says
0.30 or more, and the 2003 release note that introduced the letters says 0.3 or more.[^lanemal][^buavg][^rn14]

The flags do not change a time. The operator opens the adjustment window, chooses which lanes to
correct, and accepts or rejects the result. Blue lanes start out unselected, because the pad is usually
right in that case.[^lanemal] A status column on the Run screen shows a question mark for an unresolved lane,
A for one that was adjusted and K for one that was checked and kept.[^heatwin]

There are two ways to work out the corrected time. Under what Hy-Tek calls the FINA rule, the
backup time stands as it is.
The older USA Swimming method adds the average gap between pad and backup in the lanes that worked,
which allows for the timers' reaction. The guide says that since 30 April 2016 only United States
Masters, college and high school meets use the older method, though a November 2019 update says the first
method is also acceptable for a college meet.[^lanemal][^rn7]

The comparison needs a console that sends backup times as well as pad times. Hy-Tek names the
[System 5](../../equipment/swimming/timers/system-5.md) from software 3.1, the
[System 6](../../equipment/swimming/timers/system-6.md), the
[OmniSport 2000](../../equipment/swimming/timers/omnisport-2000.md) and
[6000](../../equipment/swimming/timers/omnisport-6000.md), and the
[ARES 21](../../equipment/swimming/timers/ares-21.md) in its two-way mode.[^lanemal] The
[Dolphin](../../equipment/swimming/semi-automatic/dolphin.md) stopwatches can supply the backups
instead, through a separate option.[^options]

### The 2012 button correction

For five days in 2012 the program corrected some times itself. Colorado consoles take 0.15 second off
each button time, and a USA Swimming rule due on 1 May 2012 was to stop manufacturers building in such
an adjustment. An update of 30 April therefore added 0.15 second back when a System 4, 5 or 6 was used
with buttons and no pads at a USA Swimming meet. USA Swimming then postponed the rule, and the update of
5 May removed the correction.[^rn4]

## The Interface

The link between Meet Manager and a timing console began as a separate product called The Interface. The
name is still in use: the 8.0 guide calls the module "The INTERFACE", and it is still bought
separately.[^consoles]

### The 1988 package

Hy-Tek listed The Interface in an advertisement in May 1988, and Swimming World reported it that
August.[^sw8805][^sw8808] It was software for the IBM PC, supplied as a disk and a cable. It worked with
consoles from Omega, Daktronics, [Kyrotech](../../vendors/kyrotech.md),
[Incomar](../../vendors/incomar.md) and [Colorado Time Systems](../../vendors/colorado-time-systems.md).
Finish times and splits went from the console into Meet Manager, which showed them on the computer screen
and could print them in the results.[^sw8808]

Colorado Time Systems sold a different arrangement at the time. Its own meet-management software
came with an interface card, which stored each race as it arrived so that the operator could collect
the times when ready. Its advertisements, which ran into 1989, said that programs linked by software
alone left the operator waiting on the timer.[^st8808] By 1999 Hy-Tek's product page was making the
opposite point about its own link: the operator could fall behind the meet, because The Interface
went on saving times while earlier events were edited or scored.[^mm99]

### Consoles supported

The list of consoles grew from five makers to more than a dozen systems. The table shows what Hy-Tek
named at each date.[^sw9108mm][^mm99][^mm08][^whatsnew09][^consoles][^algetimy][^wylas]

| Maker | 1991 | 1999 | 2008 | Version 8.0 |
|---|---|---|---|---|
| Colorado Time Systems | 3000, 4000 | 3000, 4, 5 | 4, 5, 6, Dolphin | 4, 5, 6, Dolphin |
| Daktronics | OmniSport | OmniSport 1000, 6000 | OmniSport 1000, 2000, 6000 | OmniSport 1000, 2000, 6000 |
| Omega | OSM 6 | OSM 5, OSM 6 | OSM 6, ARES 21, PowerTime | OSM 6, ARES 21, PowerTime, Quantum |
| Kyrotech | Tec-Timer | Tec-Timer | Tec-Timer | Tec-Timer |
| Incomar | not listed | not listed | Splash 1 | Splash 1 |
| [IST](../../vendors/international-sports-timing.md) | not listed | not listed | yes | yes |
| [Take Your Mark](../../vendors/take-your-mark.md) | not listed | not listed | yes | yes |
| [BestBet](../../vendors/bestbet.md) | not listed | not listed | yes | yes |
| [ALGE](../../vendors/alge-timing.md) | not listed | not listed | SWIM 2000 | SWIM 2000, Timy |
| [Seiko](../../vendors/seiko.md) | not listed | not listed | not listed | PT8000X |
| [Wylas](../../vendors/wylas-timing.md) | not listed | not listed | not listed | yes |

Incomar was among the five makers of 1988 but is missing from the 1991 and 1999 lists. Its Splash 1 is
back in the 2008 list and has stayed there, long after the company stopped appearing in the swimming
press.[^sw8808][^mm08][^consoles]

Release notes date some of the later arrivals. The OmniSport 2000 and the ALGE
[SWIM 2000](../../equipment/swimming/timers/alge-swim-2000.md) came with an update of January
2003.[^rn14] The Dolphin followed in January 2007, the
[Quantum](../../equipment/swimming/timers/quantum.md) with version 4.0, and a Seiko option in April
2024.[^whatsnew09][^new4][^rn8]

### From DOS to an option in the program

The Interface was sold for both the DOS and the Windows programs. In October 1999 it cost $295 with one
console chosen from eight, and a version for alphanumeric scoreboards cost $495.[^store99] The cable was
an ordinary RS-232 one, though the plug depended on the console, and a Macintosh could be used if it ran
DOS emulation.[^mm99]

By 2002 the product page described it as software for the Windows Meet Manager, not a disk and cable.
Buyers were told to get a serial cable from a computer shop.[^mm02] It is now installed with the program and
unlocked by the licence. The prices have not changed since 1999 (see [Prices](#prices)).[^consoles][^store]

### What passes over the link

The operator brings in a race with one of two commands. Get Times asks for the event and heat on the
screen, and Race Number asks for a race by the console's own count. Hy-Tek recommends the first,
since the second will fetch any race whether it matches or not. Either way the program compares the
event, heat, splits, swimmers and lanes with what it expects, and asks before accepting a mismatch.
A lane with no time is marked as a no-show.[^gettimes]

Consoles differ in what they send and accept:[^consoles]

| Function | Consoles |
|---|---|
| Accept the event list from Meet Manager | Colorado System 5 and 6, OmniSport 2000 and 6000, IST, Quantum, ARES 21, Take Your Mark |
| Do not accept it | Colorado System 4 and Dolphin, OmniSport 1000, ALGE SWIM 2000, BestBet, Splash 1, Tec-Timer, OSM 6, PowerTime, Seiko PT8000X |
| Send start and relay reaction times | Colorado System 6, OmniSport 2000, Quantum, ARES 21, Seiko PT8000X |

They also differ in where races are kept. The Colorado consoles and the OmniSport 6000 store them, and the
program asks for the one it wants. The OmniSport 1000, OSM 6 and Tec-Timer send each race once, and the
computer saves it to disk in the background.[^ctsguide][^dak1000][^osm6guide]

### Cables

A console on a serial link needs the right kind of cable. In a straight cable each wire joins the same pin
at both ends, and in a null-modem cable the send and receive wires cross.[^cables]

| Cable | Consoles |
|---|---|
| Straight serial | Colorado System 4, 5 and 6, OmniSport 1000 and 2000, Splash 1 |
| Null modem | Early Colorado System 6, OmniSport 6000, BestBet |
| Special | OSM 6, ARES 21, PowerTime, Tec-Timer, ALGE SWIM 2000 |

A computer without a serial port needs a USB adapter.[^cables] The OmniSport 2000 can use a network
cable instead, and the Quantum, IST, Take Your Mark and Wylas systems need no serial cable at
all.[^consoles][^quantumaq][^wylas]

## Connections by manufacturer

### Colorado Time Systems

The Gen7 consoles from Colorado Time Systems take a live UDP link on port 60287, where the operator
sends the first start list with a keystroke and the console then asks for a fresh one whenever the
event or heat changes.[^f1034] At the other extreme, a 2005 CTS instruction sheet has the operator
export start lists to a USB stick or a 3.5-inch floppy and carry them to the scoreboard
computer.[^f902] The Dolphin wireless stopwatch system is covered on its own page, as is the
scoreboard side of the CTS arrangement.

The event list can be sent to a System 5 or 6 ahead of the meet, into one of eight numbered slots. Six
hold 100 events and two hold 240. The console is not told how
many heats there are, and events with a letter in their number cannot be sent.[^dlcts]

The 2011 and 2015 CTS catalogues both list Hy-Tek Meet Manager under the Dolphin's requirements,
alongside a Windows laptop, rather than among its accessories.[^cat11][^cat15]

### Daktronics

Daktronics documents the fullest of the links. The OmniSport 2000 carries two independent
interfaces to the program: a timer interface and an alpha scoreboard interface. Over the
timer interface, event orders go down to the console in the order the events will actually
be swum, up to 500 of them numbered from 1 to 999 with an optional trailing letter for a
division, a gender or an age group, each carrying a round designator that separates prelims
from semis from finals, and the leading record time rides along so nobody has to key it into
the record board. Coming back are touchpad times, button times, splits, start reactions and
relay exchanges, addressable either by event and heat or by race number.[^ed13876] The link
is either a serial cable from the console results port or UDP over Ethernet, and switching
the network on disables the matching serial port.[^ed13876]
Ethernet arrived with Meet Manager 5.0.[^dakbro][^omni2000]

### Omega

The oldest Omega link still documented is the [OSM 6](../../equipment/swimming/timers/osm6.md). It works in
one direction and needs an extra [DH-1](../../equipment/swimming/accessories/dh-1.md) data module and a
converter between Omega's current-loop signal and RS-232.[^osm6guide] Omega's own 1991 description gives
the operator a choice of the current race, the previous one or the splits.[^sw9108omega]

The [ARES 21](../../equipment/swimming/timers/ares-21.md) can imitate an OSM 6 or run in a two-way mode,
which needs version 2.14 or later of its software. In the two-way mode it accepts the event list and
returns backup times.[^osm6guide][^lanemal] The
[PowerTime](../../equipment/swimming/timers/powertime.md) sends finish times without splits.[^powertime]

The [Quantum](../../equipment/swimming/timers/quantum.md) uses no cable. Its computer and the Meet Manager
computer share a folder over a network, and each finished race is written there as a `.qaq` file. Its name
begins with a three-digit data set number, which separates one session or meet from the next.
The operator has to select the right set before collecting times.[^quantumaq] Meet Manager writes the
event list to the same folder as `quantum.sch`.[^dlquantum] Version 6.0 added a `quantum.rec` file
that passes up to two records for the scoreboard.[^new6]

### File sharing and network systems

The laptop-based [SST timing software](../timing/sst-timing-software.md) uses the [generic network
file sharing](../file-formats/generic-network-file-sharing.md) option, which exchanges a
[`generic.sch`](../file-formats/sch.md) schedule and [`.gen`](../file-formats/gen.md) race files
through a folder, or poses as a Colorado console on a serial link. Its setup steps are covered on
that page.

IST and Take Your Mark exchange files in the same way.[^consoles] The ALGE
[Timy](../../equipment/swimming/timers/alge-timy.md) is connected through a utility from ALGE that writes
the files.[^algetimy] The option was extended to 12 lanes in May 2025.[^rn8] Wylas sends its times over the
network, without a shared folder, from its own recorder software.[^wylas]

### Open water

Open-water races can be timed without a console. Version 3.0 added a module that takes finish times
from a button timer and the order of finish separately, then matches the two lists. The order can be
typed in or read from bar codes. If swimmers finish through more than one chute, the lists can be
merged.[^new3][^owbutton] The link to button timers is sold as its own option. Supported timers include the
[Chronomix 737](../../equipment/swimming/timers/chronomix-compusport-737.md), the PowerTime and the
OmniSport 2000, and results from a FinishLynx photo-finish camera can be imported as `.lif`
files.[^options][^owbutton]

## Scoreboard output

A second option sends names and results to an alphanumeric scoreboard, and it is licensed apart from the
timing one.[^ed13876][^f1034] Hy-Tek supports Colorado, Daktronics and Omega boards by name, a generic
protocol that other makers can adopt, and file sharing for IST, Quantum and
[Lynx ResulTV](../display/lynx-resultv.md).[^scbd]

How the board is connected depends on the console:

- The OmniSport 2000 and 6000, and the ARES 21 in two-way mode, pass the names on to the board
  themselves. Meet Manager needs only its link to the console, and the operator selects Daktronics as the
  board's maker whatever the board is.[^scbd]
- With most other consoles the computer needs a second connection, either another serial port or a network
  link. Network output to scoreboards arrived with version 5.0.[^scbd][^new5]
- For Omega's [Galactica](../../equipment/common/scoreboard/galactica.md) board, a start-list export to
  text files was added in 2003.[^rn14]

The operator sends each screen from the keyboard. On the generic protocol there are commands for the
current heat's start list, for the results eight places at a time, for the full results of the event, and
for team scores.[^scbd]

## Data exchange

Two ways of moving entries and results between programs competed in the 1990s.

Hy-Tek's own answer was [Commlink](../file-formats/commlink.md), advertised from 1989. A 1991 advertisement
describes the loop: mark the entries in Team Manager, let Commlink write them to a diskette
with each swimmer's best times, post the diskette to the meet director, load it into Meet
Manager, and get the results back on disk afterwards. The same copy claims Commlink had
become a standard in the sport, which is the company's own characterization.[^sw9108]

The other answer was a published standard. United States Swimming defined the Standard Data
Interchange Format, and [SDIF](../file-formats/sdif.md) version 3, dated April 1998, specifies fixed
162-byte records, each opening with a two-byte type code, with record types for the meet
itself, the teams, individual swimmers, relays, splits and qualifying times. Its stated
purpose is to let results move between programs and up to the governing body without being
retyped.[^sdif]

The governing body pushed it. In December 1994 a US Swimming item explained that results
could reach the LSC tabulators by disk or by modem once vendors adopted the format, that
this cut out retyping and the mistakes retyping causes, and told readers whose vendor did
not yet support SDIF to ask when it would.[^sw9412] Four years later the two schemes were
still being treated as alternatives: a 1998 request for times asks for them in an
SDIF-compatible format or in Hy-Tek's Commlink.[^sw9805]

Hy-Tek's own file formats outlasted Commlink and are what an operator meets today.
[HY3](../file-formats/hy3.md) carries entries and results, [CL2](../file-formats/cl2.md) is the
older format still shipped beside it, and [EV3](../file-formats/ev3.md) and
[HYV](../file-formats/hyv.md) are the event exports. Records and time standards have binary files of
their own, [REC](../file-formats/rec.md) and [STD](../file-formats/std.md). None has a published
specification, and each line of an HY3 ends with a checksum the company does not document, which is
why the programs that read these files were built by inspection and generally will not write them.
The HY3 also records more of how a meet was set up than the CL2 does, such as each event's type and
rounds and the meet's division scoring, which the [HY3 file reader](../../tools/hy3-reader.md)
decodes. The event exports open in the [EV3](../../tools/ev3-reader.md) and
[HYV](../../tools/hyv-reader.md) file readers, and records and time standards in the
[REC](../../tools/rec-reader.md) and [STD](../../tools/std-reader.md) file readers. The [GEN file
reader](../../tools/gen-reader.md) opens the race files that timing systems send to the program.
Meet Manager itself will convert a CL2 to SDIF, which is the one sanctioned route from Hy-Tek's
formats to the open one.[^convert]

### Meet Mobile

Meet Manager is where the results in [Meet Mobile](../live-results/meet-mobile.md) come from. The
release notes for Meet Manager 4.0 announce Meet Mobile 2.0 in June 2012. In August of that year
hosts gained the option to sell heat sheets in the app, from $1.99 a meet, and Ctrl-M on the Run
screen began to send the current heat.[^rn4] Version 5.0 let hosts offer the heat sheets
free. From March 2015 the program's own real-time web results also required Meet Mobile to be
switched on.[^rn5]

## Licensing

Meet Manager is sold as a base program plus options, and the parts this wiki touches are
mostly options. Hy-Tek describes a start-up version able to run basic meets, to which are
added two label options and five modules: the timing console interface, Dolphin backup
mode, an open-water button-finish interface, the alphanumeric scoreboard interface, and a
network module for multi-user operation and live results to the web.[^options]

### Prices

Hy-Tek has published its prices since at least 1999. The options that connect equipment have cost
the same throughout, while the program itself has gone up. Prices are in United States
dollars.[^store99][^store01][^store09][^store]

| Item | 1999 | 2003 | 2009 | 2026 |
|---|---|---|---|---|
| Start-up program | 249 | 249 | 249 | 349 |
| Upgrade from an earlier version | 149 | 149 | 189 | 269 |
| Program with the label options | 395 | 395 | 395 | 499 |
| Timing console interface | 295 | 295 | 295 | 295 |
| Alpha scoreboard interface | 495 | 495 | 495 | 495 |
| Network option | not listed | 495 | 495 | 495 |
| Dolphin backup interface | not sold | not sold | 149 | 149 |
| Site licence, per year | not listed | 250 | 250 | 250 |

The 1999 and 2003 packages with labels also included a diving module, sold alone for
$49.[^store99][^store01] In 2026 the open-water button interface costs $129.[^store] A facility
wanting its console, its scoreboard and a Dolphin connected pays more for the interfaces than for
the program.

### Terms

The licence itself is granted to a club or a school rather than to a machine, and Hy-Tek is
strict about the boundary: a club and a school sharing a pool and a coach need one licence
each, and a set of district meets feeding a state championship needs a licence per
meet.[^licensing]

Some terms have tightened over time. In 2007 CTS documented the Dolphin primary-mode
interface as included with Meet Manager at no extra charge, with only backup mode sold
separately.[^f922] The Dolphin article sets out the current position.

The free evaluation edition, which Hy-Tek also calls the demo, has the full program's functions
with limits on what can be entered. A new meet can have six events, numbered 1 to 6, with up to 25
athletes and 8 relays in them. Reports can be viewed on screen but not printed, and entries cannot be
imported.[^demo] It will open a completed meet of any size for viewing, which makes it a way to read
an old database without a licence. Hy-Tek has no "Lite" edition of Meet Manager;
[TM Lite](../team-management/hy-tek-team-manager.md#packages-and-editions) belongs to Team Manager.

## History

The company appears in the swimming press in June 1984, when Swimming World reported that
Hy-Tek, Ltd. published a package called Computerized Swim League and had brought two
computer firms together to donate hardware and software to Don Gambril, then the USA
Olympic coach, at a ceremony in Silver Spring, Maryland. The program's author is named there as B. Thomas
Taylor, and a Wheaton, Maryland firm is given as the exclusive national distributor. The
same page names the package inconsistently, as Computerized Swim League in the text and
Computer Swim League in the photograph caption.[^sw8406]

Meet Manager itself appears two years later, in an October 1986 advertisement pairing it
with Team Manager. The brand does not survive the scan of the advertisement, but HY-TEK is
listed in the same issue's advertiser index, which also carries Easy Meet and Lab Software
Associates, so rivals were already on sale.[^sw8610]

An archived Hy-Tek page of 2008 puts the first DOS version in 1985.[^mm08] That is the company looking back
more than twenty years, and no advertisement that early was found.

In 1988 the program gained its link to timing consoles through [The Interface](#the-interface). In
November of that year
Daktronics was advertising Meet Manager free with the purchase of one of its swim timing
systems and putting the software's value at $500, which is the only firm price the
magazines give for it.[^st8811]

A full-page
advertisement in February 1989 offered a trade-in against a buyer's existing Colorado board
and software.[^sw8902]

By May 1989 Hy-Tek was advertising six programs together for the IBM-PC, under the line
that they were written for swimming people and not computer people.[^st8905] A feature in
November 1990, editorial rather than advertising, names Bob Mroz as the company's president,
lists the same family with Workout Manager added, and sets it against competing packages
from James Burrill & Associates, ProGrams Sports Software and
[Easy Meet](easy-meet.md).[^st9011]

In September 1990 Hy-Tek announced Workout
Manager alongside updates to Meet Manager, Team Manager, Commlink and Business Manager, and
put the total at more than fifty enhancements: post-meet summary reports that included what
proportion of each team's entries beat their seed times, age scoring handled independently
within a single event, and wider top-times reporting.[^sw9009]

In 1991 the company described the program as suited to meets run for USS, the YMCA and YWCA,
colleges, high schools, Masters clubs and summer leagues, in A, B and C grades, as pentathlons,
flighted, prelims and finals, dual meets and national championships.[^sw9108mm]

The company was at Dayton, Maryland in 1991.[^sw9108] By 1997 it had moved to New Bern,
North Carolina, where it stayed; that year it also agreed to feed meet results directly to
Swimming World for publication, and promised Meet Manager 8.1 for that August.[^sw9704]

On 8 July 2008 The Active Network announced that it had bought Hodgson's Hurricanes, Inc.
and certain assets of T&C Products, Inc., the two entities that traded together as HY-TEK
Sports Software. The release quotes Tom Taylor as co-founder.[^active08] Two names in that
sentence appear elsewhere in the sources: the 1984 program author was B. Thomas
Taylor,[^sw8406] and Charlie Hodgson was Hy-Tek's Director of Product Development in a CTS
brochure of 2012.[^ctsbro] No source connects the corporate names to the people, and this
article does not.

[The Active Network](../../vendors/active-network.md) still owns and supports the products and
sells them from its own site.[^hytekreq][^hytekdl] It also owns
[Meet Mobile](../live-results/meet-mobile.md), the live-results app that publishes what Meet Manager is
scoring.[^meetmobile]

## The Hy-Tek family

Meet Manager has never been sold alone. The 1989 advertisement lists it beside Team Manager,
Commlink, The Interface,
[Business Manager](../team-management/hy-tek-business-manager.md) and a set of swim-training packages; the 1990
survey adds Workout Manager.[^st8905][^st9011] The division of labour that matters to this
wiki is between the two that survive:

- [Team Manager](../team-management/hy-tek-team-manager.md) belongs to a club and holds its roster, its
  swimmers' best times and its entries.
- Meet Manager belongs to whoever is running a particular competition.

[Commlink](../file-formats/commlink.md) was the product that moved data between them, and
[Workout Manager](../training/hy-tek-workout-manager.md) is the training-side program that CTS and
Daktronics pace clocks accept a session from.[^f901][^dakbro] The pace clock controller
article covers that export from the clock's side.

The sources disagree over which program performs the pace-clock export. CTS and the Daktronics
aquatics brochure credit Workout Manager, while the manual for the Daktronics
[PC-2001](../../equipment/common/pace-clock/pc-2001.md) pace clock credits Team
Manager.[^f901][^dakbro][^dakpc] Both are right for their period: Workout Manager began as a program
of its own and is now sold as a set of options inside Team Manager, where Hy-Tek's current guide
places the pace-clock export.[^tmpackages]

## Adoption

The company's own figures are the only ones available, and they should be read as such. At
the 2008 acquisition Active described Hy-Tek as serving over 95 percent of United States
swimming and track and field clubs, schools and organizations, and more than 20,000
organizations in over 30 countries.[^active08] The current Hy-Tek site claims thousands of
customers in over 100 countries.[^hytekabout] The two are not the same measure and cannot be
compared directly.

Documents from other bodies give independent evidence. Meet Manager prints its name and licence type
in the header of everything it produces, so its use is visible on paperwork the governing bodies
publish themselves. The official psych sheet for the 2026 NCAA Division III championships, hosted on
the NCAA's own site, is headed "For Office Use Only License HY-TEK's MM 8.0".[^ncaa] The complete
results of USA Swimming's 2025 Junior National Championships, 218 pages of them, carry the same kind
of header over a licence named for USA Swimming's national meets.[^usas]

Below that level it is written into the rules of local administration. The Metropolitan
Swimming policy manual requires entries to arrive as a Hy-Tek or Team Unify file, or
another program the governing body has approved, and Pacific Northwest Swimming's meet
directors' handbook tells hosts to confirm they are running a current and legal copy of
Meet Manager.[^metro][^pns] State high school associations do the same: Utah's swimming
handbook requires coaches to submit the Hy-Tek file with their entries, and goes further by
citing the program as the authority for the arithmetic, converting times from metres to
yards by dividing by 1.11 and attributing that figure to Hy-Tek in the rule
itself.[^uhsaa]

The Pacific Northwest handbook also warns hosts that entries from clubs using anything other than
Hy-Tek's software may not import their bonus events properly, and tells them the problem is the
entering club's to solve.[^pns]

Older sources show the same preference. A competing timing manufacturer was giving the
software away with its hardware in 1988.[^st8811] In December 1995 USA Swimming's age-group
office asked for postal meet results "preferably on HY-TEK", naming no
alternative.[^sw9512] From 1997 the sport's magazine of record built its own results
pipeline on the program.[^sw9704] Colorado Time Systems' architectural questionnaire treats
Hy-Tek as the default answer to what meet software a facility runs.[^arch]

One claim does not belong to Meet Manager. The assertion that a
program ran every NCAA national championship for a decade belongs to Championship
Technologies, a rival, in its own copy for the 1991 survey, which also claims the first
automatic timing-to-computer interface, built with Colorado Time Systems in
1982.[^sw9108cmm] That is the competitor's self-description, not Hy-Tek's record.

Two Daktronics consoles, the
[OmniSport 1000](../../equipment/swimming/timers/omnisport-1000.md) and the
[OmniSport 6000](../../equipment/swimming/timers/omnisport-6000.md), are now documented mainly
by Hy-Tek's interface guides, because Daktronics publishes nothing for them.

## See also

- [Hy-Tek Team Manager](../team-management/hy-tek-team-manager.md): the club-side counterpart
- [Track & Field Meet Manager](hy-tek-track-meet-manager.md): the sibling program for track and field
- [Hy-Tek Workout Manager](../training/hy-tek-workout-manager.md): the training-side program
- [Commlink](../file-formats/commlink.md): Hy-Tek's own data-exchange product
- [HY3](../file-formats/hy3.md) and [CL2](../file-formats/cl2.md): the file formats it writes today
- [SDIF](../file-formats/sdif.md): the published interchange standard it competed with
- [Business Manager](../team-management/hy-tek-business-manager.md): the club-accounting member of the family
- [Computerized Swim League](computerized-swim-league.md): the 1984 package that preceded it
- [Meet Mobile](../live-results/meet-mobile.md): the live-results app under the same owner
- [HY-WIRE](../live-results/hy-wire.md): the handheld results viewer sold beside version 2.0
- [Easy Meet](easy-meet.md) and
  [Championship Meet Management](championship-meet-management.md): the rivals the magazines name
- [Hy-Tek Sports Software](../../vendors/hy-tek.md): the company
- [The Active Network](../../vendors/active-network.md): its owner since 2008
- [Dolphin Wireless Stopwatch Timing System](../../equipment/swimming/semi-automatic/dolphin.md): the timing interface covered in detail
- [OmniSport 2000](../../equipment/swimming/timers/omnisport-2000.md): the console whose interface is best documented
- [DisplayLink Plus](../display/displaylink-plus.md): the CTS display program it feeds
- [Software](../index.md): the software reference

## References

[^options]: [HY-TEK, MM product options](https://hytek.active.com/user_guides_html/swmm8/win-mmproductoptions.htm).
[^licensing]: [HY-TEK, Support and licensing](https://hytek.active.com/support-licensing-swimming.html).
[^demo]: [HY-TEK, Evaluation edition](https://hytek.active.com/user_guides_html/swmm8/evaluationedition.htm).
[^consoles]: [HY-TEK, Timing console interface](https://hytek.active.com/user_guides_html/swmm8/timingconsoleinterface.htm) (the supported consoles and what each can do).
[^guide]: [HY-TEK, MEET MANAGER 8.0 for Swimming user guide](https://hytek.active.com/user_guides_html/swmm8/hmcontent.htm) (contents; the program's menu structure).
[^run]: [HY-TEK, Run the meet](https://hytek.active.com/user_guides_html/swmm8/runthemeet.htm).
[^heatmal]: [HY-TEK, Heat Malfunction](https://hytek.active.com/user_guides_html/swmm8/heatmalfunction.htm).
[^seeding]: [HY-TEK, Seeding basics and tips](https://hytek.active.com/user_guides_html/swmm8/seedingbasicsandtips.htm).
[^basicseed]: [HY-TEK, Basic seeding settings](https://hytek.active.com/user_guides_html/swmm8/basicseedingsettings.htm) (how many heats to circle seed; the 2013 FINA rule).
[^lanepref]: [HY-TEK, Standard lane preferences](https://hytek.active.com/user_guides_html/swmm8/standardlanepreferences.htm) (editable lane order; the ten-lane Australian case).
[^points]: [HY-TEK, Set up point scoring](https://hytek.active.com/user_guides_html/swmm8/setuppointscoring.htm).
[^scoring]: [HY-TEK, Scoring and awards preferences](https://hytek.active.com/user_guides_html/swmm8/scoringawards.htm).
[^whatsnew]: [Hy-Tek news release 21, 23 August 1999](https://web.archive.org/web/1999/http://www.hy-tekltd.com/whatsnew.htm) (MEET MANAGER for Windows production release 30 August 1999).
[^bulletin98]: [Hy-Tek, fall 1998 product releases](https://web.archive.org/web/1999/http://www.hy-tekltd.com/swnews98.html) (MEET MANAGER 8.2.1 for DOS).
[^store99]: [Hy-Tek online store, October 1999](https://web.archive.org/web/1999/http://www.hy-tekltd.com/swstore.html).
[^mm99]: [Hy-Tek, Meet Manager product page](https://web.archive.org/web/1999/http://www.hy-tekltd.com/swmmgr.html) (August 1999; consoles for The Interface).
[^rn14]: [HY-TEK, MEET MANAGER 1.4 release notes](https://hytek.active.com/swim/mm/MMReleaseNotes/currentupdates.htm).
[^rn2005]: [HY-TEK, MEET MANAGER 2.0 release notes for 2005](https://hytek.active.com/swim/mm/MM2ReleaseNotes/2005updates.htm).
[^rn4]: [HY-TEK, MEET MANAGER 4.0 release notes](https://hytek.active.com/swim/mm/MM4ReleaseNotes/currentupdates.htm).
[^rn5]: [HY-TEK, MEET MANAGER 5.0 release notes](https://hytek.active.com/swim/mm/MM5ReleaseNotes/currentupdates.htm).
[^rn6]: [HY-TEK, MEET MANAGER 6.0 release notes](https://web.archive.org/web/20150910003617/http://www.hy-tekltd.com/swim/mm/MM6ReleaseNotes/currentupdates.htm) (archived 2015).
[^rn7]: [HY-TEK, MEET MANAGER 7.0 release notes](https://hytek.active.com/swim/mm/MM7ReleaseNotes/currentupdates.htm).
[^rn8]: [HY-TEK, MEET MANAGER 8.0 release notes](https://hytek.active.com/swim/mm/MM8ReleaseNotes/currentupdates.htm).
[^new8]: [HY-TEK, New in MEET MANAGER 8.0](https://hytek.active.com/user_guides_html/swmm8/newinmeetmanager8_0.htm).
[^mmwin]: Hy-Tek, Meet Manager evaluation editions, releases 1.4Jg, 4.0Cf, 5.0Ca and 8.0Gh, opening screens.
[^support]: [HY-TEK, Technical support policy](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Hy-Tek-Technical-Support-Policy).
[^news00]: [Hy-Tek swim newsletter, August 2000](https://web.archive.org/web/20010719031554/http://www.hy-tekltd.com/swim/newsaug00/newsau00main.html) (WIN-MM at 1.4G; DOS features completed May 2000).
[^store01]: [Hy-Tek online store, MEET MANAGER for Windows](https://web.archive.org/web/20030416140849/http://www.hy-tekltd.com/store/swim/mmwin.html) (archived 16 April 2003).
[^store]: [HY-TEK, MEET MANAGER 8.0 store page](https://hytek.active.com/store/swim/mm8.0.html) (release date and current prices).
[^newin]: [HY-TEK, New in MEET MANAGER 7.0](https://hytek.active.com/user_guides_html/swmm7/newinmeetmanager2_0.htm) (the file name still carries the 2.0 release).
[^sw8406]: Industry item, *Swimming World*, June 1984 ("Hy-Tek Industries Support U.S. Swim Team"; Computerized Swim League, B. Thomas Taylor).
[^sw8610]: Hy-Tek advertisement, *Swimming World*, October 1986 (Team Manager and Meet Manager; HY-TEK in the issue's advertiser index).
[^sw8808]: Industry item, *Swimming World*, August 1988 (Meet Manager interfaces to five console makers through The Interface).
[^sw9209]: Hy-Tek advertisement, *Swimming World*, September 1992 (the only Macintosh claim found).
[^st9801]: Hy-Tek advertisement, *Swimming Technique*, January 1998 (Team Manager for Windows).
[^news0008]: [Hy-Tek newsletter, August 2000](https://web.archive.org/web/20010719031554/http://www.hy-tekltd.com/swim/newsaug00/newsau00main.html) (WIN-TM released April 1998).
[^sw0010]: Hy-Tek advertisement, *Swimming World*, October 2000 (Meet Manager for Windows).
[^sw9512]: USA Swimming Age Group Programs notice, *Swimming World*, December 1995 (results "preferably on HY-TEK").
[^sw9108cmm]: Championship Technologies product copy, *Swimming World*, August 1991 (Special Section: Computer), NCAA and 1982 interface claims.
[^st8811]: Daktronics advertisement, *Swimming Technique*, November 1988 (Meet Manager offered free with a Daktronics swim timing system, valued at $500).
[^st8905]: Hy-Tek advertisement, *Swimming Technique*, May 1989 (six programs for the IBM-PC, from $899.00).
[^st9011]: Swim software survey, *Swimming Technique*, November 1990 (Hy-Tek family and competing packages).
[^sw9108]: Hy-Tek Commlink advertisement, *Swimming World*, August 1991 (Dayton, Maryland address).
[^sw9108mm]: Hy-Tek Meet Manager product copy, *Swimming World*, August 1991 (Special Section: Computer), meet types and markets.
[^sw8902]: Hy-Tek advertisement, *Swimming World*, February 1989 (trade-in offered against a Colorado board and software).
[^sw9009]: Swim Biz News item, *Swimming World*, September 1990 (Workout Manager released; over fifty enhancements across the line).
[^sw9412]: United States Swimming news item, *Swimming World*, December 1994 (SDIF adoption and Top 16 tabulation).
[^sw0701]: Industry item, *Swimming World*, January 2007 (SwimmingWorldMagazine.com partnership; MEET MANAGER 2.0E).
[^sw9704]: Industry item, *Swimming World*, April 1997 (Swimming World partnership; Meet Manager 8.1; New Bern, North Carolina).
[^sw9805]: Times submission notice, *Swimming World*, May 1998 (SDIF-compatible format or Hy-Tek's Commlink).
[^tmpackages]: [HY-TEK, TM product packages](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/productoptions.htm) (Workout Manager options).
[^active08]: [The Active Network, Acquisition of HY-TEK Sports Software Businesses](https://info.activenetwork.com/news-and-events/active-press-releases/archive/the-active-network-establishes-leadership-position-in-swimming-and-track-and-field-markets-with-acquisition-of-hy-tek-sports-software-business) (8 July 2008).
[^hytekabout]: [HY-TEK Sports Software, About Us](https://hytek.active.com/about-us.html) (vendor claims, as of 2026).
[^meetmobile]: [The Active Network, Meet Mobile swim app](https://www.activenetwork.com/blog/meet-mobile-swim-app-launches).
[^hytekreq]: [HY-TEK Sports Software, System Requirements](https://activenetwork.my.salesforce-sites.com/hytekswimming/articles/en_US/Article/Hy-Tek-System-Requirements).
[^hytekdl]: [HY-TEK Sports Software, Downloads](https://hytek.active.com/downloads.html) (MEET MANAGER 8.0 for Swimming; build dates).
[^sdif]: [United States Swimming, Standard Data Interchange Format version 3](https://www.usms.org/admin/sdifv3f.txt) (28 April 1998; 162-byte fixed records).
[^convert]: [HY-TEK, Convert a Hy-Tek Export CL2 File to SDIF](https://hytek.active.com/user_guides_html/swmm8/converttosdif.htm) (Meet Manager 8 user guide).
[^ed13876]: Daktronics, OmniSport 2000, Pro Swimming and Hy-Tek Software Quick Guide (ED-13876 Rev 5, 19 August 2013).
[^omni2000]: Daktronics, OmniSport 2000 Timing Console and Pro Software Operation Manual (ED-13312).
[^dakbro]: Daktronics, Aquatics Solutions brochure (Meet Manager 5.0 over Ethernet; Workout Manager and the PC-2001).
[^dakpc]: Daktronics, PC-2001 Pace Clock System Display Manual (ED-13737), Team Manager workout download.
[^f1034]: Colorado Time Systems, Gen7 Serial Timer User Guide (F1034), Appendix: Meet Management Connectivity.
[^f902]: Colorado Time Systems, How to Import Start Lists for the Scoreboard from Hy-Tek software (F902 Rev. 1205).
[^f912]: Colorado Time Systems, Dolphin User Guide (F912 Rev. 202412).
[^f922]: Colorado Time Systems, Dolphin sheet (F922 Rev. 0607, Spanish).
[^f854]: Colorado Time Systems, DisplayLink AquaLink 1.6 and 1.7 User Guide (F854 Rev. 0404), team-score download.
[^f901]: Colorado Time Systems, Pace Clock Controller User Guide (F901 Rev. 1007, ©2007).
[^cat11]: Colorado Time Systems, Complete Timing, Scoring, Training and Display Solutions catalogue (2011).
[^cat15]: Colorado Time Systems, Complete Timing, Scoring, Training and Display Solutions catalogue (2015).
[^ctsbro]: Colorado Time Systems brochure (Rev. 08/12), quoting Charlie Hodgson of Hy-Tek.
[^ncaa]: [NCAA, Division III swimming official psych sheet, 2026](https://www.ncaa.com/_flysystem/public-s3/files/2025-26D3XSW_OfficialPsychSheet.pdf) (printed by HY-TEK's MM 8.0).
[^usas]: [USA Swimming, 2025 Speedo Junior National Championships complete results](https://www.usaswimming.org/docs/default-source/timesdocuments/meet-results/junior-nationals/lc-juniors-complete-results.pdf) (printed by HY-TEK's MEET MANAGER 8.0).
[^metro]: [Metropolitan Swimming, policy and procedures manual](https://www.gomotionapp.com/mrlsc/UserFiles/Image/QuickUpload/metro-policy-and-procedures-manual-updated-20251006_057192.pdf) (entries as a Hy-Tek or Team Unify file).
[^pns]: [Pacific Northwest Swimming, meet directors' handbook 2024-25](https://www.pns.org/pnws2/UserFiles/File/MeetDirectorToolBox/meet-director-s-handbook-2024-2025--updated-sept192024_039968.pdf).
[^uhsaa]: [Utah High School Activities Association, swimming handbook 2025-26](https://www.uhsaa.org/Publications/Handbook/SportSections/Swimming.pdf) (entries must include the Hy-Tek file).
[^arch]: Colorado Time Systems, Architectural Guidelines (facility questionnaire; console feature matrix).
[^mm02]: [Hy-Tek, MEET MANAGER for Windows product page](https://web.archive.org/web/20020213045501/http://www.hy-tekltd.com/swim/mm/index.html) (October 2001; archived February 2002).
[^mm08]: [Hy-Tek, MEET MANAGER product page](https://web.archive.org/web/20081220122727/http://www.hy-tekltd.com/swim/mm/index.html) (archived 20 December 2008).
[^mm10]: [Hy-Tek, MEET MANAGER 3.0 product page](https://web.archive.org/web/20100307022532/http://www.hy-tekltd.com/swim/mm/index.html) (archived 7 March 2010; 3.0 release date).
[^mm20]: [Hy-Tek, Upgrading to MEET MANAGER 2.0](https://web.archive.org/web/20080925235727/http://www.hy-tekltd.com/swim/mm/MM2.html) (archived 25 September 2008).
[^whatsnew09]: [Hy-Tek, What's New](https://web.archive.org/web/20090207143511/http://hy-tekltd.com/whatsnew.htm) (archived 7 February 2009; Dolphin support, January 2007).
[^store09]: [Hy-Tek online store, MEET MANAGER 2.0](https://web.archive.org/web/20090207032139/http://hy-tekltd.com/store/swim/mmwin.html) (archived 7 February 2009).
[^new2]: [HY-TEK, New in MEET MANAGER 2.0](https://hytek.active.com/User_Guides_HTML/SwMM2/HTML/newinmeetmanager2_0.htm).
[^new3]: [HY-TEK, New in MEET MANAGER 3.0](https://hytek.active.com/User_Guides_HTML/SwMM3/HTML/newinmeetmanager2_0.htm).
[^new4]: [HY-TEK, New in MEET MANAGER 4.0](https://hytek.active.com/User_Guides_HTML/SwMM4/HTML/newinmeetmanager2_0.htm).
[^new5]: [HY-TEK, New in MEET MANAGER 5.0](https://hytek.active.com/User_Guides_HTML/SwMM5/HTML/newinmeetmanager2_0.htm).
[^new6]: [HY-TEK, New in MEET MANAGER 6.0](https://hytek.active.com/user_guides_html/swmm6/newinmeetmanager2_0.htm).
[^lanemal]: [HY-TEK, Lane Malfunction](https://hytek.active.com/user_guides_html/swmm8/lanemalfunction.htm).
[^buavg]: [HY-TEK, Backup Times Preferences](https://hytek.active.com/user_guides_html/swmm8/backuptimeaveraging.htm).
[^heatwin]: [HY-TEK, Heat Window](https://hytek.active.com/user_guides_html/swmm8/heatwindow.htm).
[^bustats]: [HY-TEK, Backup Button Statistics](https://hytek.active.com/user_guides_html/swmm8/backupbuttonstats.htm).
[^cables]: [HY-TEK, Serial Cables](https://hytek.active.com/user_guides_html/swmm8/serialcables.htm).
[^gettimes]: [HY-TEK, Race # F2 and Get Times F3](https://hytek.active.com/user_guides_html/swmm8/gettimesf3andracef2sel.htm).
[^ctsguide]: [HY-TEK, Colorado Time Systems timers](https://hytek.active.com/user_guides_html/swmm8/ctstimer.htm).
[^dlcts]: [HY-TEK, Download Event Setups to the CTS 5 or CTS 6](https://hytek.active.com/user_guides_html/swmm8/dleventstocts.htm).
[^dak1000]: [HY-TEK, Daktronics OmniSport 1000](https://hytek.active.com/user_guides_html/swmm8/dak1000.htm).
[^osm6guide]: [HY-TEK, Omega OSM 6 or ARES 21](https://hytek.active.com/user_guides_html/swmm8/omegaosm6.htm).
[^powertime]: [HY-TEK, Omega Power Time](https://hytek.active.com/user_guides_html/swmm8/omegapowertime.htm).
[^quantumaq]: [HY-TEK, Omega Quantum-AQ](https://hytek.active.com/user_guides_html/swmm8/omegaquantum-aq.htm).
[^dlquantum]: [HY-TEK, Download Event Setups to the Quantum-AQ](https://hytek.active.com/user_guides_html/swmm8/downloadeventsetupstotheq.htm).
[^algetimy]: [HY-TEK, ALGE Timy](https://hytek.active.com/user_guides_html/swmm8/algetimy.htm).
[^wylas]: [HY-TEK, Wylas Timing UDP System](https://hytek.active.com/user_guides_html/swmm8/wylas-timing-udp-system.htm).
[^owbutton]: [HY-TEK, Open Water Button Timer Interfaces](https://hytek.active.com/user_guides_html/swmm8/openwaterbuttontimerinterf.htm).
[^scbd]: [HY-TEK, Scoreboard Interfaces](https://hytek.active.com/user_guides_html/swmm8/scoreboardinterface.htm).
[^meetsetup]: [HY-TEK, Meet Set-up](https://hytek.active.com/user_guides_html/swmm8/meetsetup.htm).
[^flighted]: [HY-TEK, Flighted Meet](https://hytek.active.com/user_guides_html/swmm8/flightedmeet.htm).
[^pentathlon]: [HY-TEK, Run a Combined Event](https://hytek.active.com/user_guides_html/swmm8/runpentathlonmeet.htm).
[^imx]: [HY-TEK, Run an IMX Meet](https://hytek.active.com/user_guides_html/swmm8/runanimxmeet.htm).
[^skins]: [HY-TEK, Run a Skins Event](https://hytek.active.com/user_guides_html/swmm8/runaskinsevent.htm).
[^parameet]: [HY-TEK, Para Meet](https://hytek.active.com/user_guides_html/swmm8/parameet.htm).
[^combined]: [HY-TEK, Run a Combined Able Bodied and Disabled Meet](https://hytek.active.com/user_guides_html/swmm8/runacombinedablebodiedand.htm).
[^netsetup]: [HY-TEK, Setup a Network](https://hytek.active.com/user_guides_html/swmm8/setupnetwork.htm).
[^netrun]: [HY-TEK, Run a Meet using a Network](https://hytek.active.com/user_guides_html/swmm8/runmeetusinganetwork.htm).
[^prooption]: [HY-TEK, Pro Option](https://hytek.active.com/user_guides_html/swmm8/prooption.htm).
[^psych]: [HY-TEK, Psych Sheet Report](https://hytek.active.com/user_guides_html/swmm8/psychsheetreport.htm).
[^program]: [HY-TEK, Meet Program Report](https://hytek.active.com/user_guides_html/swmm8/meetprogramreport.htm).
[^lanesheets]: [HY-TEK, Lane/Timer Sheets](https://hytek.active.com/user_guides_html/swmm8/lanetimersheets.htm).
[^session]: [HY-TEK, Session Report](https://hytek.active.com/user_guides_html/swmm8/sessionreport.htm).
[^exceptions]: [HY-TEK, Exceptions Report](https://hytek.active.com/user_guides_html/swmm8/exceptionsreport.htm).
[^popforms]: [HY-TEK, Record / POP Forms](https://hytek.active.com/user_guides_html/swmm8/recordpopforms.htm).
[^sw8805]: Hy-Tek advertisement, *Swimming World*, May 1988 (The Interface among the products).
[^st8808]: Colorado Time Systems advertisement, *Swimming Technique*, August 1988 (Meet Management software with an interface card).
[^sw9108omega]: Omega product copy, *Swimming World*, August 1991 (OSM6 with the Data Handling Module and Meet Manager).
