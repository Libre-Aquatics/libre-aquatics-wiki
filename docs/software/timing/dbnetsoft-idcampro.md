---
title: dbnetsoft IDCamPro
description: >-
  IDCamPro is a dbnetsoft Windows program that records finish-line video from IP or NDI cameras
  and stamps each frame with time and bib data as a backup to timing.
tags:
  - Software
  - Timing
infoboxTitle: IDCamPro
infobox:
  - label: Developer
    value: '[dbnetsoft](vendors/dbnetsoft.md)'
  - label: Platform
    value: 'Windows (x64 and ARM64)'
  - label: Released
    value: 'October 2022 (version 1.0.0)'
  - label: Latest version
    value: '26.12.2 (9 December 2026)'
  - label: Website
    value: dbnetsoft.com
    href: 'https://www.dbnetsoft.com/software/idcampro/'
---

<!--
Research notes, dbnetsoft IDCamPro. Stub created 2026-12-11. Named without a page in the research
comment on vendors/dbnetsoft.md.

Not merged with equipment/common/photo-finish/alge-idcam.md. That page is ALGE's IDCam hardware
and software, sold by ALGE. IDCamPro is a separate product sold by dbnetsoft with its own version
line. The two are plainly related (see below) but the exact lineage is inferred.

ALGE's IDCam page was built out 2026-12-23 and holds the camera details.

No swimming source for IDCamPro. dbnetsoft's examples are motocross and running finishes. (ALGE's
own IDCam software does have swimming support; see below.)

What the sources say:
  - dbnetsoft IDCamPro page and its release notes (read 2026-12-11). Verified:
      - Records the finish line from one or more cameras and adds time and bib data, as a backup
        to photo-finish or transponder timing and to let an operator time manually by jumping to
        a frame and entering a bib.
      - Cameras: IP cameras streaming MJPEG or H.264 (AXIS, Hikvision, ONVIF, Reolink, Ubiquiti
        presets) and NDI sources, including phones. dbnetsoft says it is an AXIS development
        partner and recommends AXIS.
      - Timing inputs: ALGE Timy USB and other ALGE devices; USB, RS-232 or TCP/IP devices; release
        notes add TAG Heuer, Microgate, Feibot, Ubidium, C3Timing, MyLaps P3, the FDS protocol and
        Trident Time Machine.
      - Sends manually entered bibs to RACE RESULT 14 and evaluation software such as Time.NET 2;
        can run beside Photofinish.NET on one PC.
      - Licences: one-year 600 euros; camera licence 2,400 euros tied to one AXIS camera; USB
        dongle 2,400 euros.
      - 1.0.0 on 12 October 2022; year-month numbering since 2025; current 26.12.2 of 9 December
        2026. Motion detection added July 2026; ARM64 build September 2026.
      - A remote camera relay service (idcam.remoteredirect.com) is in private beta.
  - dbnetsoft IDCamPro documentation (dbnetsoft.github.io/IDCamProDocumentation), search summary
    only: recordings triggered by a light beam or transponder at the finish. Inferred.
  - ALGE-Timing IDCam software change log (HistoryIDCam.txt, read 2026-12-11). Verified:
      - First public version 1.0.0 on 11 April 2011; current 2.6.11.1 of 23 November 2026.
      - 13 August 2011: "infrastructure for ALGE (camera) and dbnetsoft version (dongle)" and
        dongle support, so from 2011 the same program came in an ALGE camera-licensed edition
        and a dbnetsoft dongle-licensed edition.
      - Also records impulses from a dbnetsoft TransponderManager, and has experimental, then
        fuller, swimming support.
    Taken with the 2022 start of IDCamPro's own numbering, IDCamPro looks like dbnetsoft's
    separately branded line of the same software family. Inferred.
  - Time.NET 2 change log: talks to "IDCam software" from March 2014. Verified.

Not established: whether ALGE's current IDCam and IDCamPro share code today; who wrote ALGE's
IDCam (dbnetsoft is likely; not stated by ALGE).

Sources:
  - dbnetsoft, IDCamPro, https://www.dbnetsoft.com/software/idcampro/. Verified.
  - dbnetsoft, IDCamPro documentation, https://dbnetsoft.github.io/IDCamProDocumentation (search
    summary). Inferred.
  - ALGE-Timing, IDCam change history,
    https://alge-timing.com/alge/download/software/HistoryIDCam.txt. Verified.
  - ALGE-Timing, Time.NET 2 change history,
    https://alge-timing.com/alge/download/software/HistoryTimeNET2.txt. Verified.
-->

This article is a stub. IDCamPro is a [dbnetsoft](../../vendors/dbnetsoft.md) Windows program,
first released in 2022, that records the finish line from IP or NDI cameras and marks each frame
with time and bib data as a backup to timing, and appears to be a separately sold relative of the
software behind ALGE-Timing's [IDCam](../../equipment/common/photo-finish/alge-idcam.md).

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
