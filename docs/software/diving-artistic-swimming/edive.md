---
title: eDive
seoTitle: eDive diving meet management software
description: >-
  eDive is Windows software from CleanEntries LLC for running diving meets. It manages dive lists, takes judges' marks, and publishes results online.
tags:
  - Software
  - Diving
  - Meet management
---

<!--
Research notes, eDive. Built out from the stub created during OmniSport Pro Diving research.
The primary version history reaches back through version 2.0.1 under its collection of
2005 and earlier notices. The exact first release date is unverified. The company page
dates the business to 2001. The 2010 guide and the version 4.4 notice establish its
former name. Use the 2010 guide for period-specific workflows and the release notes
and current help for later behavior.
Colorado System 6 setup in the old guide specifies console firmware 1.32 and sport-loader
version 1.110. Its older OmniSport upload uses the RTD port, while the 6.0 notes describe
a direct serial link at the expansion port. These are different workflows.
The Gen7 Diving datasheet spells its listed third-party product "ieDive"; the identity
of that product and current eDive compatibility with Gen7 remain unverified.
-->

eDive is a Windows program from [CleanEntries](../../vendors/cleanentries.md) for managing
diving meets. The desktop program records entries and dive lists, runs events, and produces
results. Meet hosts can collect entries and publish scores through
[CleanEntries.com](cleanentries-online.md), and judges can send marks from their phones
through [eJudge](ejudge.md).[^about][^company][^ejudge]

## History

The program was sold under the Overly Nifty LLC name. Early release notices describe
integration with Hy-Tek Meet Manager in version 2.2 and with the Daktronics OmniSport 2000
in a 2006 update. Overly Nifty published the version 2.8 user guide in May 2010.
Version 3.0 added eJudge support in 2017. The version 4.4 notes announced the company's
name change to CleanEntries LLC in 2020.
Version 10.0 revised the event screen and introduced a redesigned eJudge in 2026.
Version 10.2 added judging-panel management and extended support for event PINs.[^guide][^news]

## Meet setup and scoring

An operator can use a meet type to load a set of events or reuse an existing meet as a
template. CleanEntries lists support for high school, NCAA, age-group, masters, and
custom league events. Meet staff can enter dive lists in the desktop program or bring
in entries collected online.[^about][^faq][^company]

The Missouri State High School Activities Association's 2023 district booklet describes
a workflow in which the association collects dive sheets online and sends the host an
[eDive Data file](../file-formats/edive-data.md) for import. The host uses eDive to set
the initial order and print dive sheets, an announcer's script, and a list of the dives
in competition order. During an 11-dive event the operator can make cuts after rounds
5 and 8 and reorder the finalists by score. Afterward the host saves the summary and
detailed reports as PDFs. The booklet pairs the laptop with a paper backup and treats
eJudge as optional.[^district]

## Judging and results

A judge using [eJudge](ejudge.md) can join from a phone by scanning a QR code and send
marks to the designated eDive computer. The version 6.0 release notes describe taking
marks from eJudge and timing-system judging terminals in the same panel. The operator
can also enter marks read from cards, as described in the Missouri booklet.[^ejudge][^news][^district]

Live results send judges' marks to CleanEntries.com while an event is underway. That
requires internet access at the scoring computer and an active maintenance agreement.
The site can also host completed results, including the standings and scored dive
sheets. CleanEntries's support page documents manual upload, and the version 7.1 notes
say event posting began uploading results automatically by default.[^live][^results][^news]

## Timing systems and results exchange

The version 2.8 guide documents serial connections to the Colorado Time Systems
[System 4000](../../equipment/swimming/timers/system-4000.md),
[System 5](../../equipment/swimming/timers/system-5.md), and
[System 6](../../equipment/swimming/timers/system-6.md). It describes writing a text
report with diver names in competition order for use with
[DisplayLink](../display/displaylink.md). The publisher's FAQ describes selecting a
serial port to receive marks from a Colorado timing system. CleanEntries announced
Swiss Timing support in the version 6.6 and 6.8 notes in 2024, with no model names
given.[^guide][^faq][^news]

Daktronics documents transferring dive sheets from eDive into an
[OmniSport 2000](../../equipment/swimming/timers/omnisport-2000.md). Its
[OmniSport Pro Diving](omnisport-pro-diving.md) manual also names eDive as a program
with which Pro Diving can exchange data. CleanEntries's version 6.0 notes describe
a separate direct connection over serial or a local network. With that connection the
operator runs the event in eDive and can use the OmniSport to drive the scoreboard
without a preliminary event upload.[^dakfaq][^dakmanual][^news]

For [Hy-Tek Meet Manager](../meet-management/hy-tek-meet-manager.md), eDive documents
a [HY3](../file-formats/hy3.md) merge-results export for high school and NCAA events.
The operator supplies the corresponding Meet Manager event number before exporting.[^hytek]

## Licensing

CleanEntries offers team, site, championship, and league licenses. The version 10
download starts in demo mode, which permits up to three divers in a six- or eleven-dive
high school event. The desktop program can still run after the maintenance agreement
expires. Updates, live results, and the separately licensed eJudge add-on require an
active agreement.[^pricing][^download][^faq][^ejudge]

## See also

- [Diving and artistic swimming software](index.md): the software overview
- [DiveMeets](divemeets.md): another diving meet management system
- [CleanEntries](../../vendors/cleanentries.md): the publisher

## References

[^about]: [CleanEntries, About eDive](https://www.edive.info/about.aspx).
[^company]: [CleanEntries, Company information](https://www.edive.info/companyinfo.aspx).
[^guide]: [Overly Nifty, eDive User Guide](https://www.edive.info/downloads/edivehelp.pdf) (v2.8, May 2010).
[^news]: [CleanEntries, eDive release notes](https://www.edive.info/latestnews.aspx).
[^faq]: [CleanEntries, eDive FAQ](https://www.edive.info/faq.aspx).
[^district]: [MSHSAA, District Diving Managers' Booklet](https://www.mshsaa.org/resources/Activities/SwimmingandDiving/District%20Managers%20Booklet.pdf) (2023), §§ 1, 4.
[^ejudge]: [CleanEntries, eJudge wireless judging](https://www.edive.info/ejudge.aspx).
[^live]: [CleanEntries, Live Results FAQ](https://www.edive.info/liveresultsfaq.aspx).
[^results]: [CleanEntries, Online Meet Results](https://www.edive.info/meetresults.aspx).
[^dakfaq]: [Daktronics, Entering OmniSport 2000 dive sheets](https://www.daktronics.com/en-us/support/kb/DD2212249).
[^dakmanual]: [Daktronics, OmniSport 2000 Pro Diving Manual](https://www.daktronics.com/web-documents/customer-service-manuals/dd3109489.pdf) (DD3109489, 2015), introduction and Share tab.
[^hytek]: [CleanEntries, Export to Meet Manager](https://www.edive.info/howtommexport.aspx).
[^pricing]: [CleanEntries, eDive pricing](https://www.edive.info/pricing.aspx).
[^download]: [CleanEntries, eDive downloads](https://www.edive.info/downloads.aspx).
