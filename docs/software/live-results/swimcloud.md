---
title: Swimcloud
seoTitle: Swimcloud swimming results website
description: >-
  Swimcloud is a swimming results and recruiting website, begun as CollegeSwimming.com, that
  publishes complete meet results sent as Hy-Tek, SDIF or Lenex files.
updated: 2026-12-12
tags:
  - Software
  - Meet management
  - Swimming
---

<!--
Research notes, Swimcloud. Named on lenex.md and time-drops.md; stub created 2026-10-23;
built out 2026-12-12 after the SEO report of that date found a Bing query asking why an SDIF
results file is rejected when uploaded to Swimcloud.

Support site: support.swimcloud.com returned 403 in October 2026 but served normally with a
browser user agent on 2026-12-12, so the articles below were read in full, not through search
summaries. The "What is SwimCloud?" article now needs a login; the Internet Archive copy of
9 June 2023 was read instead.

Read 2026-12-12, verified:
  - "Submitting Meet Results to Swimcloud" (article 7159725331347, updated 3 February 2026):
    complete, official results only; single-team files refused unless the meet was set up as
    an intrasquad; no automatic sync with USA Swimming's SWIMS. Accepted: Hy-Tek Meet Manager
    zipped results, standalone .cl2 or .sd3; TeamUnify TouchPad .sd3; SwimTopia Meet Maestro
    .hy3 or .sd3 (create the meet on Swimcloud first, because that .hy3 lacks the meet details
    Swimcloud needs to create one); Lenex .len; Splash .xml. Refused: anything missing teams,
    image or document formats (PDF, HTML, screenshots), backup or merge files, and exports
    from Hy-Tek Team Manager. Three
    routes: run the meet in Swimcloud's own meet manager (published automatically); the meet
    administrator uploads to the meet's Files tab; or email results@swimcloud.com, where a file
    that matches a scheduled meet and its teams usually appears within minutes, and one that
    does not goes to manual review by staff or a regional administrator. FAQ: SWIMS results do
    not flow across; separate per-team files cannot be used; team names must match the meet
    page; duplicate athlete profiles are merged on request.
  - "Creating a Meet Result File from Hy-Tek Meet Manager" (360020261074, updated 18 August
    2026): calls Swimcloud a shared, neutral database and gives the reasons for refusing partial
    results (wrong rankings, missing relays, incomplete scoring, duplicate meets). Export from
    File, Export, Results for Team Manager / SWIMS / NCAA / USMS with Team blank and relays,
    standard, time trial and swim-off events and splits ticked; save the zip. Intrasquad results
    are processed but do not count for rankings, records or meet entries.
  - "Preparing Hy-Tek Meet Manager Results for Swimcloud" (24556038985235, updated 2 December
    2026): one new database per meet, never a reused one; set diving dive counts; check meet
    name, facility, location, dates (wrong dates put results in the wrong season), ID format,
    base country and altitude (3,000 ft / 914 m or more) in Meet Set-up.
  - "Altitude Adjustments" (360016124593, September 2024): altitude read from the result file;
    adjusted and actual times both shown; NCAA factors used (for example 20 s in the 1500 m
    between 4,251 and 6,500 ft); administrators can correct the altitude in the meet's About tab.
  - "Live Results" (33274641724563, 10 September 2024): Swimcloud can no longer take live
    results from Hy-Tek Meet Manager, for reasons it calls beyond its control; points users to
    Swimcloud Pro for Meets.
  - "Export a result file to Hy-Tek or MaxPreps" (24113885302035, October 2024): a visiting
    coach's export holds only that team; the home team's export from the Files tab holds all
    teams.
  - "What is SwimCloud?" (115004669773, signed Greg Earhart, updated August 2022; archive copy
    June 2023): founded more than twenty years earlier as CollegeSwimming.com to promote college
    programs; now team management, meet management, video and recruiting.
  - CSCAA, "Earhart Selected to Lead CSCAA" (23 October 2018; archive copy): Greg Earhart
    founded CollegeSwimming.com, now SwimCloud, in 1999. A search summary claimed the page said
    2014; the page itself says 1999.
  - Internet Archive: collegeswimming.com captures from March 2001; footer copyright from 2002
    (2002-2009 in January 2010, 2002-2020 in January 2020). swimcloud.com was a parked domain
    offered for sale in captures from 2013 to January 2016 and carries the Swimcloud name by
    July 2017. collegeswimming.com now returns a permanent redirect to Swimcloud's US college
    page (checked 2026-12-12).
  - Hy-Tek Meet Manager 7 and 8 guides, "Export Results to Swimcloud": a File, Export, Results
    for Swimcloud command that zips a CL2 and sends it by FTP over a live connection, with the
    user's email added to the file name; the guide suggests sending after every session or day.
    Swimcloud's own current articles instead ask for the ordinary Team Manager / SWIMS export.

Conflict, unresolved: Swimcloud's main submission article lists a standalone .cl2 as accepted.
Against it, read 2026-12-12: Swimcloud's own "Submitting Results for the YMCA Tom Warrick Virtual
Meet" (43932523541011, updated 18 August 2025) says not to use Meet Manager's Export Results to
Swimcloud, refuses Team Manager exports, and asks submitters to check the zip holds several
files rather than a lone .cl2; and a MISCA clinic deck, "Swimcloud for high school coaches"
(PDF created 12 September 2025), says not to use that command and not to send a .cl2, and to use
the Team Manager / SWIMS / NCAA / USMS export. Both verified. A search summary also cited a
Swimcloud coach quickstart mentioning .CL2 uploads; opened 2026-12-12 (article 18571761376019,
updated 23 January 2026): it does list uploading .CL2 result files among its Hy-Tek
integrations, alongside .HY3 entry import and export. Verified.

Expansion pass, read 2026-12-12 (all verified, support.swimcloud.com):
  - "Calculating Your Power Index (Recruiting Score)" (115005920128, updated 24 April 2026):
    new method from 1 July 2025 for the class of 2026 on. Points per swim from the swimmer's
    fastest official time against a base time (the actual NCAA Division I qualifying time,
    revised yearly): points = ((time / base)^3 - 1) x 100 + 1. Four best-scoring events, one
    course each; weights 100, 100, 25 and 2 per cent (the third because most swimmers are
    13-33 per cent weaker there; the fourth mainly to break ties); a missing third or fourth
    event scores a default 100. Stroke 50s eligible from 2025. Class of 2025 and earlier: five
    events, two best averaged, an adjustment of about 0.95 added, third at 75, fourth at 50,
    fifth at 25 per cent, plus the best 50 or 100 free at 10 per cent.
  - "Power Index FAQ's" (115007665108, updated 16 June 2025): lower is stronger (a higher score
    is called weaker); computed by graduation class, so identical times score differently by
    class; begins the summer after 9th grade; needs graduation year and at least two events;
    separate SCY, SCM and LCM base times, no converted times; open water excluded (no NCAA
    qualifying time); state and national recruit rankings recalculated overnight; scores shown
    to two decimals. Swimcloud's claim: formula built from analysis of millions of swims and
    coach consultation.
  - "How to Use Swimcloud for Recruiting" (115007505687, July 2023): vendor claims of over
    9,000 recruits a year and, since 2015, 18 NCAA and nearly 700 conference team titles
    for its clients, whom NCAA rules stop it naming. Parents get fan accounts.
  - "Register for your Swimcloud swimmer profile" (27070042882835, November 2024): profiles
    are built from submitted results; swimmers claim them free under the name used in
    results, with an optional nickname; false profiles breach the terms.
  - "I have duplicate profiles" (115004776054, May 2023): duplicates arise from name or team
    conflicts; merged by support request with both IDs, or by a coach in the team roster.
  - "Coach Registration and Approval" (18569702512787, August 2026): staff verify each coach
    against the team or school website, up to 48 hours; held for documents if not found. The
    quickstart says up to 72 hours. Discrepancy noted in the article.
  - "Creating a Meet on Swimcloud" (8684409591443, November 2025): meet builder, cloning (only
    meets built on Swimcloud or from an event file; not meets created from Hy-Tek results),
    or uploading a Hy-Tek .EV3 or Lenex .LXF / .LENEX event file, after which rules, fees and
    teams still need setting.
  - "Meet Entries Overview and Basics" (4416033129235, September 2025) and "Meet Entries in
    Swimcloud: Free vs. Pro" (44662821873683, October 2025): entries work with Splash, SwimTopia,
    TeamUnify and Hy-Tek; Free caps neither swimmers nor meets but no prefilled seed
    times; Pro adds prefilled best times, lineup suggestions, Swimcloud Meet Manager,
    advanced reports and unlimited video and race analysis; Pro is US$300 a year, as low as
    US$100 through association partnerships. Championship online entries prefill for all.
  - Coach quickstart: Swimcloud Meet Manager (SCMM) runs on Windows and Mac, on any number of
    devices; for a Hy-Tek meet, coaches import the event list, enter on Swimcloud and export a
    .HY3 entry file for the host.
  - "How to Analyze Your Race" (360008864433): video race analysis by tagging a swimmer.

Not used: aggregator profiles (CB Insights, Tracxn, PitchBook) giving a Colorado Springs base
and a second founder; not confirmed by a primary source. A 2023 accelerator listing, likewise.

Still to research: legal entity, headquarters, when the Swimcloud name replaced
CollegeSwimming.com exactly. swimcloud.com/pricing/ returned 403 on 2026-12-12.

From building the CL2 file reader, October 2026 (observed in files, not citable): CL2 files
downloaded from Swimcloud name swimcloud.com, LLC as contact, Hy-Tek, Ltd as software and "0.1
Alpha" as version, with file label "cl2"; every line passes the CL2 checksum. The CL2 reader
identifies Swimcloud as the writer from the contact field. One of them writes relay legs nobody
named as F0 records with the placeholder name "* NO SWIMMER NAME *" and the sex left blank. Hy-Tek
uses the same placeholder text, but only on split (G0) records, and fills the sex. The SDIF and CL2
readers report Swimcloud's form as a single note rather than as blank required fields.
-->

Swimcloud is a swimming results and rankings website. Teams, coaches and meet officials send it
complete meet results, which it publishes alongside athlete times, team pages and college
recruiting tools.[^submit][^what] It began as CollegeSwimming.com, a site for college swimming
and diving, and its company also sells a meet-management program,
[Swimcloud Meet](../meet-management/swimcloud-meet.md).[^what]

## History

Greg Earhart, a college coach who later became executive director of the College Swimming and
Diving Coaches Association of America, founded CollegeSwimming.com. The association dates the
founding to 1999; the company's own 2022 help article says only that it was founded more than
twenty years earlier.[^cscaa][^what] Archived copies of the site go back to March 2001 and carry
a copyright line starting in 2002.[^iacs]

The company describes Swimcloud as the name it took once it had grown past college swimming
and past a single website.[^what] The swimcloud.com address was a parked domain offered for sale
until at least January 2016 and carried the Swimcloud name by July 2017.[^iasc][^iasc17] Today the
CollegeSwimming.com address forwards to Swimcloud's United States college section.

## Results and rankings

Swimcloud publishes meet results and builds times, rankings and athlete profiles from them. Its
recruiting tools let swimmers share race video with college coaches, and its team pages carry
rosters, times and meet entries.[^what] Coaches and swimmers can tag a swimmer in uploaded race
video and step through the race in its analysis tool.[^analyze] The company describes the site as "a shared, neutral
database", one that coaches, athletes, regional bodies and governing bodies all rely on.[^create]

## Swimmer and coach accounts

Swimcloud builds a profile for every swimmer who appears in a submitted results file, so most
swimmers already have one before they register. A swimmer claims it free of charge, using the
name that appears in meet results so new results attach to the same profile, and may add a
nickname. Parents are directed to separate fan accounts. Creating a false profile or posing as
another swimmer breaks the site's terms.[^profile][^recruit] When a name or team conflict
produces a second profile for the same swimmer, support merges the two on request, or a coach
merges them from the team roster.[^dupes]

Coach accounts are checked by Swimcloud staff, who look for the coach on the team's or
school's website before granting access to a team. The registration article gives up to 48
hours for this and the coach quickstart up to 72 hours; an account is held until documents are
supplied when no listing is found.[^coachreg][^quick]

## Recruiting and the Power Index

The Power Index is Swimcloud's recruiting score. Each official time earns Power Points by
comparison with a base time, the actual qualifying time for the NCAA Division I Swimming and
Diving Championships, which Swimcloud revises every year:[^pi]

Power Points = ((time ÷ base time)³ − 1) × 100 + 1

A time equal to the base time scores 1, and slower times score more, so a lower index is a
stronger one.[^pi][^pifaq] For swimmers graduating in 2026 or later, under a method that took
effect on 1 July 2025, the index is a weighted average of the four best-scoring events, with
only the best course counted for each event. The two best count in full, the third at 25 per
cent and the fourth at 2 per cent, mainly to separate ties. A missing third or fourth event is
scored as 100, and 50 m and 50-yard stroke events have counted since 2025. For the class of
2025 and earlier the score used five events, weighted 100, 100, 75, 50 and 25 per cent after an
adjustment of about 0.95, plus the best 50 or 100 freestyle at 10 per cent.[^pi]

Each graduation class is scored separately. Because base times tend to drop from year to year,
identical swims can earn a different index in a younger class. An index appears from the summer
after a swimmer's ninth-grade year, once a graduation year and at least two events are on the
profile. Yards, short course metres and long course metres have their own base times and no
converted times are used; open water swims are left out because there is no NCAA qualifying
time for them. Swimcloud recomputes its state and national recruit rankings once a night.[^pifaq]

Swimcloud says more than 9,000 recruits start their college search on the site each year, and
that its clients, which NCAA rules keep it from naming, have taken 18 NCAA titles and close to
700 conference championships since 2015.[^recruit]

## Team tools and Swimcloud Pro

Coaches can build a meet in Swimcloud's meet builder, copy an earlier meet, or create one from
a Hy-Tek [EV3](../file-formats/ev3.md) or Lenex event file, which brings in the events but
leaves rules, fees and invited teams to be set by hand. A meet created from Hy-Tek results
cannot be copied, because results files do not hold the full event setup.[^createmeet] Entries
made on Swimcloud can be exported for Splash, [SwimTopia](../team-management/swimtopia.md),
[TeamUnify](../team-management/teamunify.md) and Hy-Tek; for a meet run in Hy-Tek, a visiting
coach imports the host's event list, enters swimmers on Swimcloud and sends the host an HY3
entry file.[^entries][^quick]

The free service sets no cap on how many swimmers or meets a team has, but best times have to be
typed in as seed times. Swimcloud Pro, at US$300 a year or as little as US$100 through
association partnerships according to Swimcloud, fills in best times automatically and adds
lineup suggestions, reports, unlimited race video and analysis, and Swimcloud Meet Manager, a
meet program for Windows and macOS.[^freepro][^quick] Online entries for championship meets
fill in best times on either plan.[^freepro]

## Results handling

Results are not copied from USA Swimming's [SWIMS](swims.md) times database. A meet appears on
Swimcloud only if its results are submitted there directly, even when the same meet is already
in SWIMS.[^submit] When a result file records the meet's altitude, Swimcloud shows an adjusted
time beside the actual one, using the NCAA adjustment factors.[^altitude] A home team can also
export a meet from Swimcloud as a Hy-Tek file or for [MaxPreps](maxpreps.md).[^export]

## Submitting results

A meet run in Swimcloud's own meet program is published as it happens. For any other program,
the meet administrator uploads one complete results file to the meet's Files tab, or anyone
emails it to Swimcloud's results address.[^submit] A file that matches a scheduled meet and
its teams usually appears within minutes; one that does not is held for review by Swimcloud
staff or a regional administrator.[^submit]

| Program | Files Swimcloud accepts |
|---|---|
| [Hy-Tek Meet Manager](../meet-management/hy-tek-meet-manager.md) | Zipped results export, or a standalone [CL2](../file-formats/cl2.md) or [SDIF](../file-formats/sdif.md) (`.sd3`) |
| [TeamUnify TouchPad](../meet-management/teamunify-touchpad.md) | SDIF (`.sd3`) |
| [SwimTopia Meet Maestro](../meet-management/meet-maestro.md) | [HY3](../file-formats/hy3.md) or SDIF (`.sd3`) |
| Any [Lenex](../file-formats/lenex.md) program | `.len` |
| [Splash Meet Manager](../meet-management/splash-meet-manager.md) | `.xml` |

For a SwimTopia HY3, the meet has to exist on Swimcloud first, because that file does not
carry enough meet detail for Swimcloud to create it.[^submit] From Meet Manager, Swimcloud asks
for the program's ordinary results export, with the team left blank and relays, time trials,
swim-offs and splits included.[^create] Meet Manager 7 and 8 also have a dedicated Results for
Swimcloud command that zips a CL2 and sends it over FTP.[^mm] Swimcloud's own instructions for
a 2025 national virtual meet tell submitters not to use that command and to check that the zip
holds several files rather than a single CL2, and a 2025 Michigan high school coaches' clinic
gave the same advice.[^ymca][^misca] The main submission article and the coach quickstart
differ: both still list a CL2 as an accepted upload.[^submit][^quick]

### Why an upload is refused

Swimcloud's support pages set out which files it will not process, and why:[^submit][^create]

- A results file holding only one team from a multi-team meet. Swimcloud requires every team
  and every event, so rankings, relays and team scores come out right. The only exception is
  a meet set up as an intrasquad, and those results do not count for rankings, records or
  meet entries.
- Separate files sent team by team instead of one complete export.
- Backup or merge files, PDFs, screenshots, HTML pages and exports from
  [Hy-Tek Team Manager](../team-management/hy-tek-team-manager.md).
- For some meets, a file made with Meet Manager's Results for Swimcloud command, or a single
  CL2 on its own; see above for how this differs between Swimcloud's articles.[^ymca]
- A file whose meet or team names do not match a meet on Swimcloud's schedule. It is not
  rejected outright, but waits for manual review.

Swimcloud also lists Meet Manager setup errors that put results in the wrong place: reusing an
old meet database, wrong meet dates (which file the meet under the wrong season), and a missing
altitude or diving setup.[^prepare]

By September 2024 Swimcloud had stopped taking live results from Hy-Tek Meet Manager, citing
changes it could not control, and it points meet directors to Swimcloud Pro for Meets, its own
meet product, for live results instead.[^live]

## See also

- [Live results and rankings](index.md): the other results sites and apps
- [Swimcloud Meet](../meet-management/swimcloud-meet.md): the company's meet-management program
- [SDIF](../file-formats/sdif.md) and [CL2](../file-formats/cl2.md): the results formats Swimcloud reads from Hy-Tek
- [Lenex](../file-formats/lenex.md): the European results format it also accepts

## References

[^submit]: [Swimcloud, Submitting Meet Results to Swimcloud](https://support.swimcloud.com/hc/en-us/articles/7159725331347-Uploading-Meet-Results) (support article, February 2026).
[^create]: [Swimcloud, Creating a Meet Result File from Hy-Tek Meet Manager](https://support.swimcloud.com/hc/en-us/articles/360020261074) (support article, August 2026).
[^prepare]: [Swimcloud, Preparing Hy-Tek Meet Manager Results for Swimcloud](https://support.swimcloud.com/hc/en-us/articles/24556038985235-Preparing-Hy-Tek-Meet-Manager-Results-for-Swimcloud) (support article).
[^altitude]: [Swimcloud, Altitude Adjustments](https://support.swimcloud.com/hc/en-us/articles/360016124593-Altitude-Adjustments) (support article).
[^export]: [Swimcloud, Export a result file to Hy-Tek or MaxPreps](https://support.swimcloud.com/hc/en-us/articles/24113885302035-Export-a-result-file-to-Hy-Tek-or-MaxPreps) (support article).
[^live]: [Swimcloud, Live Results](https://support.swimcloud.com/hc/en-us/articles/33274641724563-Live-Results) (support article, September 2024).
[^what]: [Swimcloud, What is SwimCloud?](https://web.archive.org/web/20230609154346/https://support.swimcloud.com/hc/en-us/articles/115004669773-What-is-SwimCloud-) (support article, 2022; Internet Archive copy).
[^cscaa]: [CSCAA, Earhart Selected to Lead CSCAA](https://web.archive.org/web/20191111200459/http://www.cscaa.org/news/20181023/earhart-selected-to-lead-cscaa) (23 October 2018; archived).
[^iacs]: [Internet Archive, CollegeSwimming.com, 1 January 2010 snapshot](https://web.archive.org/web/20100102034013/http://collegeswimming.com/) (copyright 2002–2009).
[^iasc]: [Internet Archive, swimcloud.com, 12 January 2016 snapshot](https://web.archive.org/web/20160112024257/http://swimcloud.com/) (domain offered for sale).
[^mm]: [HY-TEK, Export Results to Swimcloud](https://hytek.active.com/user_guides_html/swmm7/export-results-to-swimcloud.htm) (Meet Manager 7 user guide).
[^iasc17]: [Internet Archive, swimcloud.com, 26 July 2017 snapshot](https://web.archive.org/web/20170726165745/http://swimcloud.com/).
[^ymca]: [Swimcloud, Submitting Results for the YMCA Tom Warrick Virtual Meet](https://support.swimcloud.com/hc/en-us/articles/43932523541011-Submitting-Results-for-the-YMCA-Tom-Warrick-Virtual-Meet) (August 2025).
[^profile]: [Swimcloud, Register for your Swimcloud swimmer profile](https://support.swimcloud.com/hc/en-us/articles/27070042882835-Register-for-your-Swimcloud-swimmer-profile) (support article).
[^recruit]: [Swimcloud, How to Use Swimcloud for Recruiting](https://support.swimcloud.com/hc/en-us/articles/115007505687-How-to-Use-Swimcloud-for-Recruiting) (support article, 2023).
[^dupes]: [Swimcloud, I have duplicate profiles](https://support.swimcloud.com/hc/en-us/articles/115004776054-I-have-duplicate-profiles) (support article).
[^coachreg]: [Swimcloud, Coach Registration and Approval](https://support.swimcloud.com/hc/en-us/articles/18569702512787-Coach-Registration-and-Approval) (support article, August 2026).
[^quick]: [Swimcloud, Coach Quickstart](https://support.swimcloud.com/hc/en-us/articles/18571761376019-Coach-Quickstart-Getting-Started-with-Swimcloud) (support article, January 2026).
[^pi]: [Swimcloud, Calculating Your Power Index](https://support.swimcloud.com/hc/en-us/articles/115005920128-Calculating-Your-Power-Index-Recruiting-Score) (support article, April 2026).
[^pifaq]: [Swimcloud, Power Index FAQ's](https://support.swimcloud.com/hc/en-us/articles/115007665108-Power-Index-FAQ-s) (support article, June 2025).
[^createmeet]: [Swimcloud, Creating a Meet on Swimcloud](https://support.swimcloud.com/hc/en-us/articles/8684409591443-Creating-a-Meet-on-Swimcloud) (support article, November 2025).
[^entries]: [Swimcloud, Meet Entries Overview and Basics](https://support.swimcloud.com/hc/en-us/articles/4416033129235-Meet-Entries-Overview-and-Basics) (support article, September 2025).
[^freepro]: [Swimcloud, Meet Entries in Swimcloud: Free vs. Pro](https://support.swimcloud.com/hc/en-us/articles/44662821873683-Meet-Entries-in-Swimcloud-Free-vs-Pro) (support article, October 2025).
[^analyze]: [Swimcloud, How to Analyze Your Race](https://support.swimcloud.com/hc/en-us/articles/360008864433-How-to-Analyze-Your-Race) (support article).
[^misca]: [MISCA, Swimcloud for high school coaches](https://www.miscaonline.net/misca/UserFiles/File/Clinic/swimcloud-for-high-school-coaches_059692.pdf) (clinic slides, September 2025).
