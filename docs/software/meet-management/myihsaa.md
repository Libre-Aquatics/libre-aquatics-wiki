---
title: myIHSAA
seoTitle: myIHSAA Indiana high school athletics portal
description: >-
  myIHSAA is the online member portal of the Indiana High School Athletic Association, with a CSV
  format that CTS Gen7 Diving can import and export.
tags:
  - Software
  - Meet management
  - Swimming
  - Diving
---

<!--
Research notes, myIHSAA. Stub created 2026-12-11.

Existence check, 2026-12-11: no page under docs/ covers it. Named only in the research comment on
software/diving-artistic-swimming/gen7-diving.md (F1022 and the Gen7 Diving release notes).

Which association. IHSAA here is the Indiana High School Athletic Association, not the Iowa or
Idaho bodies that use similar initials (the wiki cites an Iowa HSAA copy of an NFHS rulebook on
ihsaa-static.s3.amazonaws.com, which is a different organisation), and not the Illinois IHSA.
CTS F1022 labels the export "myIHSAA (Indiana)". Verified.

Scope. In scope: the IHSAA uses it to hand swimming and diving sectional entries to meet hosts,
and CTS added import and export for it to Gen7 Diving.

What the sources say:
  - CTS, Diving Installation and User Guide F1022 Rev 202510, Export menu: alongside DisplayLink
    Plus names (XML) and plain CSV names, a CSV export for the myIHSAA reporting system, marked
    Indiana; CTS asks other state associations with their own formats to contact it. Verified.
  - CTS software page (read 2026-12-11, recorded on gen7-diving.md): Gen7 Diving v1.5.0 (23
    October 2025) added myIHSAA import and export; v1.5.2 (2 December 2025) added a sub-event
    export for it. Verified.
  - IHSAA, Hy-Tek Meet Manager instructions for sectional sites (Word document, PDF dated 3
    January 2022, served from the myIHSAA resource library at myihsaa-prod-ams.azurewebsites.net;
    read in full): every swimming sectional must run Hy-Tek Meet Manager 4.0 to 7.0; hosts get a
    link to two files per school, a CSV for the programme and alternates and an SD3 for import
    into Meet Manager; diving scores are kept in the timing console and keyed into Meet Manager
    after five, eight and eleven dives (a cut to 20 and then 16); final results go to the IHSAA as
    a Meet Manager backup by email, not through the portal. The document does not itself name
    myIHSAA as the source of the entry link; that it is hosted in the portal's library is the
    link. Partly inferred.
  - IHSAA girls 2023-24 tournament page: links coaches, officials and administrators to
    myIHSAA.net without saying what they do there. Verified.
  - Eventlink, association product page (https://eventlink.com/?p=105, read 2026-12-11): an IHSAA
    commissioner's quote says MyIHSAA is now called Eventlink Associations, built over about eight
    years for Indiana and now sold to other state associations; it lists school directories,
    seasonal tasks including roster lock-in, officials' assignments and ratings, and digital
    ticketing. No date for the rename. Verified as the vendor's statement.

Discrepancies: the IHSAA tournament pages still say myIHSAA in 2024, CTS still says myIHSAA in
October 2025, while Eventlink says the product has been renamed; the IHSAA may keep the old name
for its own instance. Capitalisation varies (myIHSAA at CTS, MyIHSAA at Eventlink).

Dead ends: myihsaa.net returned only a title to the fetch. The CSV layout Gen7 Diving reads and
writes was not found. Whether diving results reach the IHSAA through the portal, or only
through the emailed backup, is not established.

Sources:
  - Colorado Time Systems, Diving Installation and User Guide F1022 Rev 202510 (held). Verified.
  - Colorado Time Systems, software page, https://www.coloradotime.com/sware.htm, read
    2026-12-11. Verified.
  - IHSAA, Hy-Tek Meet Manager instructions,
    https://myihsaa-prod-ams.azurewebsites.net/api/resource-library/categories/93572b98-67cd-48c9-4206-08d644c3ff44/documents/7b25a302-5b40-4f48-094d-08d677db75f8/file,
    read 2026-12-11. Verified.
  - IHSAA, Girls swimming and diving 2023-24 tournament,
    https://www.ihsaa.org/sports/girls/swimming-diving/2023-24-tournament, read 2026-12-11.
  - Eventlink, https://eventlink.com/?p=105, read 2026-12-11.
-->

This article is a stub. myIHSAA is the online member portal of the
[Indiana High School Athletic Association](../../vendors/indiana-high-school-athletic-association.md),
built by [Eventlink](../../vendors/eventlink.md), and [Gen7 Diving](../diving-artistic-swimming/gen7-diving.md) can import and export
diver data in a CSV format made for it.

See the [meet management overview](index.md) for the shared background that applies to every
meet management program.
