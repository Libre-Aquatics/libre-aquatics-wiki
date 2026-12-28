---
title: DiveMeets
seoTitle: DiveMeets diving meet management
description: >-
  DiveMeets is a diving meet management service from Meet Control LLC that pairs an entry and
  results website with a Windows program for running the meet.
updated: 2026-12-25
tags:
  - Software
  - Diving
  - Meet management
infoboxTitle: DiveMeets
infobox:
  - label: Developer
    value: '[Meet Control LLC](vendors/meet-control.md)'
  - label: Type
    value: Diving meet management service
  - label: Platform
    value: Website; Windows program for the score table
  - label: Introduced
    value: By March 2004
  - label: Website
    value: '[divemeets.com](https://www.divemeets.com/)'
---

<!--
Research notes, DiveMeets. Stub surfaced 2026-10-13 from gen7-wired-judging.md; built out 2026-12-25.

Access: divemeets.com, new.divemeets.com and secure.meetcontrol.com put a browser check in front of
automated readers in December 2026, so everything cited from them was read in Internet Archive
captures. What the sites show after March 2026 was not seen.

Publisher sources read:
  - Home page, captures of 25 March 2004 and 17 May 2008. The 2004 page gives no company name and
    advertises online sheets, online fees and live scores.
  - Meet directors page, captured 2 March 2008: copyright line 2005, Meet Control 7.9, free to hosts,
    computers not networked, pads for hire at 18 dollars a day each. An undated current version of the
    page is said by search summaries to give a 3.80 dollar charge per event paid by divers and
    pad hire at 50 dollars a day for seven. Neither figure was read, so neither is in the article.
  - Steps page, captured 17 October 2008: registration is free and done once.
  - System home page, captured 7 February 2014 and 9 January 2025; About page, 12 September 2024
    and 17 March 2026. The company name is printed Meet Control LLC on the older site and MeetControl
    LLC on the newer one. The About page lists four staff; names are not needed here.
  - Training page, captured 21 December 2020: tutorial list, plus drivers for J-Pads, an Edgeport
    switch box modified for Verifone key pads, a Radio Shack USB serial cable and Windows Media
    Encoder.
  - FAQ page, captured 17 March 2026: NCAA service and prices, version 17.0, IT notes. It describes the
    250 dollar price both as unchanged and as a reduction. The NCAA memos show 200 a year before.
  - PDFs: Meet SetUp (October 2022); Live Result Setup (October 2023); Championship and Invitation
    Meets (September 2024); Setting for Timing Systems (October 2024); download instructions (July
    2015, changed September 2019). Settings screens in the timing PDF name Colorado System 5 and 6 with
    minimum software versions, and have tabs for Colorado, Daktronics, DiveMeets Wireless and Swiss
    Timing. The PDF misspells a cable brand as Moxy, probably Moxa; left without a page for that reason.
  - DiveMeetScoring.pdf, version 1.0 of 1 July 2007, 24 pages: one club's own running instructions
    with a Colorado console, credited on the training page to a contributor.
  - OmniSport setup page, copyright 2008.
Independent: NCAA memos, USA Diving procedures of July 2023, June 2025 and April 2026, YMCA handbook,
GHSA, IHSA and NCHSAA documents, Masters diving history, DiveRecorder end-of-life page.
Held: CTS Gen7 Diving datasheet (Rev 08/23); Daktronics DD3109489 and ED-13312.

Checked and not found: independent support for the publisher's claims to have been first; the current
per-event fee; any mention of Gen7 in the DiveMeets documents read (the compatibility claim
is from CTS); a founding date for the company; the date of version 17.0; the standard price for
meets outside the NCAA service; layout of the serial or XML data. The LaVerne athletics copy of the
DiveMeets welcome text returned 403, but the same text is on the captured system home page.
Hawaii's 2026 state packet (held) also takes diving entries through the site.
Individual divers' profile pages were deliberately not opened.
-->

DiveMeets is a diving meet management service published by
[Meet Control LLC](../../vendors/meet-control.md). It has two parts: a website that takes entries and
publishes results, and a Windows program called Meet Control that runs the meet at the score
table.[^home14] It is used in the United States by college, club, high school, YMCA and Masters diving.
The NCAA uses it to qualify divers for its Division I and Division II
championships.[^ncaad1][^ncaad2]

## History

The DiveMeets website was online by March 2004. At that time it already advertised dive sheets
completed on the web, entry fees paid online and scores shown dive by dive.[^home04] Copyright notices
on later pages also begin in 2004.[^about26] A meet directors page with a 2005 copyright notice
offered version 7.9 of Meet Control when it was archived in March 2008.[^md08]

The publisher says it was the first to take diving entries online and to distribute meet software by
download instead of on CD.[^about26]

A second website, new.divemeets.com, was still marked as under construction in March 2026. Its notice
limited it to NCAA coaches setting up small meets for the 2025–26 season and sent everyone else to the
original site.[^new26]

## Entries and registration

Divers, coaches and judges each need a DiveMeets ID, which is free.[^steps] A meet director sends the
meet details to DiveMeets at least three weeks ahead, and the meet is then opened on the website. Divers enter their dives there, and entries usually close 24 hours before the meet
starts.[^home14]

The site checks a dive sheet against the rules as it is filled in. It also checks age, gender and
current membership of bodies such as USA Diving and the AAU.[^about26] Coaches have to be registered
before their divers enter, because the diver picks a coach from a list, and the judges for a meet are
drawn from the same records.[^steps]

## Meet Control

Meet Control is installed on the computer at each score table. The director downloads the closed meet
into it using a DiveMeets ID, a password and the meet number.[^setup] It is meant to be removed
afterwards and downloaded again for the next meet, so that rule changes reach every
user.[^md08][^about26]

The usual order of work is to set the dive order, build the judge panels, load the event into a module
named Scorekeeper and run it. Loading several events at once runs them as one combined
event.[^setup] Other functions include:[^about26]

- adding late entries, scratching divers and changing dives, before or during an event
- splitting an event between boards, and advancing divers to the next round
- printing dive sheets, start orders, announcer lists and results
- showing a leaderboard with the points needed to catch up on a second monitor

Marks can be typed in or received from judging equipment.[^home14] The publisher advises keeping a
handwritten record of the marks, so that an event can continue if a computer fails.[^about26]

### Versions and platform

| Version | Source |
|---|---|
| 7.9 | Offered on the page archived in March 2008; needed Windows 2000 or later[^md08] |
| 12.4 | Minimum version in download instructions written in 2015 and revised in 2019[^download] |
| 17.0 | Release that added the NCAA team event, named in the FAQ archived in March 2026[^faq] |

The download instructions tell users to set the installer to Windows XP compatibility mode. On some
Windows Vista, 7, 8 and 10 computers it must also run as an administrator.[^download] The FAQ warns
that university security software often blocks the program that e-mails results to DiveMeets, and asks
IT staff to allow its installation and exchange folders.[^faq]

## Judging and scoreboard connections

The publisher lists connections to Colorado Time Systems (CTS), Daktronics and Omega or Swiss Timing
equipment, and to separate wired and wireless score pads.[^about26]

| Equipment | Connection to Meet Control |
|---|---|
| CTS [System 5](../../equipment/swimming/timers/system-5.md) and [System 6](../../equipment/swimming/timers/system-6.md) | Serial port. The 2024 settings screen asks for version 3.22 or later, or 1.2xx on the System 6[^timing] |
| [OmniSport 2000](../../equipment/swimming/timers/omnisport-2000.md) | Serial cable to the expansion port, with the console left in its diving mode[^dak] |
| Omega and Swiss Timing | Files in a shared folder. Meet Control writes the event as XML and reads each diver's marks from a file[^timing] |
| [JPad](../../equipment/diving/jpad.md) wireless pads | Driver supplied on the DiveMeets training page[^training] |
| [Verifone key pads](../../equipment/diving/verifone-key-pad.md) | Through an [Edgeport](../../equipment/common/accessories/digi-edgeport.md) box modified for DiveMeets[^training] |

The training page also carries a driver for a
[Radio Shack USB serial cable](../../equipment/common/accessories/radio-shack-usb-serial-cable.md),
used to reach these systems from a USB port.[^training] The settings screen has a separate tab for
wireless pads under the DiveMeets name.[^timing] In 2008 the publisher rented out wireless pads
at $18 per pad per day.[^md08]

A club's 2007 instructions show how the CTS link worked in practice. The dive order was sent from Meet
Control to the console, which returned the awards once every judge had entered one. The operator
checked and saved them, then advanced both systems to the next diver. Scratched divers left in the
console's list could put the two out of step.[^club07]

CTS names DiveMeets as compatible with its [Gen7 Diving](gen7-diving.md) software.[^gen7ds] Daktronics
says its discontinued [OmniSport Pro Diving](omnisport-pro-diving.md) program can import from and
export to DiveMeets.[^prodiving] The diving program inside the OmniSport 2000 can also load dive sheets
from it.[^os2000]

## Results

Results are uploaded from Meet Control after the meet and added to a public database, where they can
be viewed by meet or by diver.[^home14] The site also ranks divers and gives average and highest
scores for each dive.[^about26] A counter on the site stood at about 5.3 million dive scores in September
2024.[^about24]

Live results need an internet connection at the pool. The operator turns them on in Meet Control's
internet scoring settings and keeps the event statistics page running during the event.[^live]

## Use by governing bodies

### NCAA

Division II was already using DiveMeets for its qualification and championship meets in the 2019–20
season.[^ncaad2old] For 2025–26, the two divisions set these requirements:

- Division I divers need a qualifying score from a meet run on DiveMeets before they can enter a zone
  meet. Paper sheets are not accepted.[^ncaad1]
- Division II coaches and meet directors must run all their meets on DiveMeets. The NCAA adds a score by hand
  only when the host was a Division III school or outside the NCAA and ran the meet some other way.[^ncaad2]
- In both divisions, results are due within 72 hours of the competition.[^ncaad1][^ncaad2]

### USA Diving

USA Diving's event procedures of June 2025 named DiveMeets as the only route for registration at
sanctioned events.[^usad25] The April 2026 edition allows either DiveMeets or
[Dive Live](dive-live.md). Both check membership and safety requirements directly with USA Diving's
membership system, and a person who does not meet them cannot register.[^usad26]

### Other organizations

- The YMCA requires online entry through DiveMeets for its 2026 national diving
  championships.[^ymca]
- Georgia's high school association takes state meet dive sheets through DiveMeets. It accepts
  computer-scored sheets as proof of performance only from that system.[^ghsa]
- Illinois lets hosts of high school sectionals use DiveMeets or [eDive](edive.md), but still requires
  a written record of the marks.[^ihsa]
- North Carolina used DiveMeets for its western regional high school diving in 2020.[^nchsaa]
- Masters diving credited DiveMeets at its United States national championships in 2015, 2016 and
  2017.[^masters]

## Pricing

In 2008 meet directors and coaches used DiveMeets free of charge. Entry fees were paid online and passed
on to the host after the results had been uploaded.[^md08] The developer of DiveRecorder, a British
program, wrote in 2025 that the business is funded by an administration fee that divers pay
for each event entered.[^dreol]

NCAA teams pay for a separate service that lets a coach create intrasquad meets and meets of two to
four teams without sending the details to DiveMeets.[^faq][^ncaad2] It cost $200 for a season or $100 for one meet
in 2024–25, and $250 or $125 in 2025–26.[^ncaad1old][^ncaad1] Larger meets are set up by
DiveMeets at its standard prices.[^ncaad2]

## Other diving programs

Two other programs, [DiveRecorder](diverecorder.md) from the United Kingdom and
[Divecalc](divecalc.md), first developed in Finland, also handle a meet from dive sheets to
results.[^dreol] eDive, which Illinois allows beside DiveMeets, and Dive Live, which USA Diving allows,
are American.[^ihsa][^usad26]

## See also

- [eDive](edive.md) and [Dive Live](dive-live.md): other American diving meet programs
- [Gen7 Diving](gen7-diving.md) and [OmniSport Pro Diving](omnisport-pro-diving.md): scoring programs that exchange data with DiveMeets
- [Diving equipment](../../equipment/diving/index.md): judges' terminals and scoring hardware
- [Diving and artistic swimming software](index.md): the other scoring programs
- [Meet Control LLC](../../vendors/meet-control.md): the publisher

## References

[^home04]: [DiveMeets, home page](https://web.archive.org/web/20040325021005/http://divemeets.com/), archived 25 March 2004.
[^md08]: [DiveMeets, Meet Directors Page](https://web.archive.org/web/20080302081936/http://www.divemeets.com/meetdirectors.html), archived 2 March 2008.
[^steps]: [DiveMeets, Steps to use DiveMeets](https://web.archive.org/web/20081017053421/http://www.divemeets.com/steps.html), archived 17 October 2008.
[^home14]: [DiveMeets, Welcome to DiveMeets](https://web.archive.org/web/20140207134212/https://secure.meetcontrol.com/divemeets/system/index.php), archived 7 February 2014.
[^about24]: [DiveMeets, About Us](https://web.archive.org/web/20240912200808/https://secure.meetcontrol.com/divemeets/system/aboutus.php), archived 12 September 2024.
[^about26]: [DiveMeets, About Us](https://web.archive.org/web/20260317061417/https://new.divemeets.com/AboutUs), archived 17 March 2026.
[^new26]: [DiveMeets, new site home page](https://web.archive.org/web/20260317054907/https://new.divemeets.com/), archived 17 March 2026.
[^faq]: [DiveMeets, FAQs](https://web.archive.org/web/20260317055804/https://new.divemeets.com/FAQs), archived 17 March 2026.
[^setup]: [DiveMeets, Meet Set Up](https://web.archive.org/web/20260305163517/https://new.divemeets.com/library/Meet%20SetUp.pdf) (October 2022).
[^live]: [DiveMeets, Live Result Setup](https://web.archive.org/web/20260305164618/https://new.divemeets.com/library/Live%20Result%20Setup.pdf) (October 2023).
[^timing]: [DiveMeets, Setting for Timing Systems](https://web.archive.org/web/20260305162223/https://new.divemeets.com/library/Setting%20for%20Timing%20Systems%20Instructions.pdf) (October 2024).
[^download]: [DiveMeets, Meet Download Instructions](https://web.archive.org/web/20220419204941/http://www.divemeets.com/instant_demo/How%20to%20Download%20the%20DiveMeet%20Software%20and%20Meet.pdf) (2015, revised 2019).
[^training]: [DiveMeets, Meet Directors Information Page](https://web.archive.org/web/20201221180925/http://www.divemeets.com/instant_demo/online_training_index.htm), archived 21 December 2020.
[^dak]: [DiveMeets, Daktronics OmniSport setup](https://web.archive.org/web/20160404025640/http://www.divemeets.com/instant_demo/dak/dak_setup.html) (2008).
[^club07]: [Dive Meet Scoring Instructions](https://web.archive.org/web/20160403212307/http://www.divemeets.com/instant_demo/DiveMeetScoring.pdf) (version 1.0, July 2007), hosted by DiveMeets.
[^gen7ds]: [Colorado Time Systems, Gen7 Diving datasheet](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Datasheets/Gen7_Diving.pdf) (Rev 08/23).
[^prodiving]: Daktronics, OmniSport 2000 Pro Diving Software Installation and Operation Manual (DD3109489 Rev 0, 2015).
[^os2000]: [Daktronics, OmniSport 2000 Timing Console Operation Manual (ED-13312 Rev 16, 2019)](https://www.daktronics.com/web-documents/customer-service-manuals/ed13312.pdf), section 7.
[^ncaad1]: [NCAA, Division I Diving Entry Process 2025–26](https://ncaaorg.s3.amazonaws.com/championships/sports/swimdive/d1/2025-26D1XSW_MEMODivingEntryProcess.pdf) (September 2025).
[^ncaad1old]: [NCAA, Division I Diving Entry Process 2024–25](https://ncaaorg.s3.amazonaws.com/championships/sports/swimdive/d1/2024-25D1XSW_MEMODivingEntryProcess.pdf) (September 2024).
[^ncaad2]: [NCAA, Division II Diving Results Reporting 2025–26](https://ncaaorg.s3.amazonaws.com/championships/sports/swimdive/d2/2025-26D2XSW_DivingResults.pdf) (September 2025).
[^ncaad2old]: [NCAA, Division II Diving Results Reporting 2019–20](https://ncaaorg.s3.amazonaws.com/championships/sports/swimdive/d2/2019-20D2XSW_DivingResults.pdf).
[^usad25]: [USA Diving, Event Organizer Athlete Safety Procedures](https://assets.contentstack.io/v3/assets/blteb7d012fc7ebef7f/blt25340ba73ec6f994/685dbf6a4641884faf601777/Event_Organizer_Athlete_Safety_Procedures_Updated_June_19_2025.pdf) (June 2025).
[^usad26]: [USA Diving, Event Organizer Athlete Safety Procedures](https://assets.contentstack.io/v3/assets/blteb7d012fc7ebef7f/bltb5a13663ae93c64b/69d52ef453df7291175c66f7/Event_Organizer_Athlete_Safety_Procedures_Updated_April_2_2026.pdf) (April 2026).
[^ymca]: [YMCA of the USA, National Diving Championships handbook](https://www.ymcaswimminganddiving.org/yusa/UserFiles/Image/QuickUpload/2026-diving-handbook-1-31-26_040429.pdf) (January 2026).
[^ghsa]: [GHSA, Constitution section, Swimming and Diving 2026–27](https://www.ghsa.net/constitution-section-2026-2027-swimming-and-diving).
[^ihsa]: IHSA, Swimming and Diving Manual for Schools and Managers, girls (2026–27), terms and conditions.
[^nchsaa]: [NCHSAA, 2020 West DiveMeets Instructions](https://nchsaa.org/wp-content/uploads/2020/01/2020-West-DiveMeets-Instructions.pdf) (January 2020).
[^masters]: [Masters Diving, 2015–2019 championships](https://mastersdiving.org/wiki/2015-2019/).
[^dreol]: [DiveRecorder, End of Life?](https://web.archive.org/web/20251212225127/https://diverecorder.co.uk/dive/end_of_life.php), archived 12 December 2025.
