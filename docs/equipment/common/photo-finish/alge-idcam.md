---
title: ALGE IDCam
description: >-
  The IDCam is an ALGE-Timing high-speed video system used as a backup record for swimming and
  open water finishes.
tags:
  - Equipment
  - Timing
infoboxTitle: IDCam
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`IDCam`'
  - label: Type
    value: 'High-speed video backup'
  - label: Status
    value: 'Current'
---

<!--
Research notes, ALGE IDCam.

Surfaced 2026-11-04 while building out alge-tm-swim.md.

2026 catalogue: up to 180 pictures a second, listed as a backup for open water, where the images let
staff read swimmers' numbers with time of day. Manual 4.5.2.3: configured in the IDCam tab of SwimTime
network settings and called a high-speed video backup. SwimTime log: IDCam interface worked on in April
2015, sync of IDCams in November 2018. No product page read; no manual held. Update (2026-12-11): ALGE publishes an IDCam leaflet
(downloads/leaflets/IDCam-PE.pdf), IDCam installation manuals and HistoryIDCam.txt (1.0.0 of April
2011 to 2.6.11.1 of 23 November 2026, with dbnetsoft dongle editions from August 2011; see
dbnetsoft-idcampro.md). The software also covers IDCam2 and OPTIc3 2D mode.

Second pass (2026-12-11), all three read; the two PDFs are now held under
sources/vendors/alge-timing/photo-finish/:
  - IDCam leaflet (undated, 2 pp.): a 5 megapixel network camera with a 4-8 mm zoom lens, up to
    30 frames a second at 2592 x 1944 or up to 180 at 720p; Ethernet to the PC up to 100 m, powered
    over Ethernet (PoE supply, 90-280 VAC); the timer joins the PC by RS232 or USB; recording length
    limited only by disk space; Windows 7 to 11. Delivered with the camera, lens, 3 m and 20 m
    CAT5 cables (K-RJ45G03, K-RJ45G20), the PoE supply and the PC program. Options: WP-IDCam weather
    housing, TRI128 or TRIMAN tripod, ball joint 482, cable reel KT-RJ45G90. Works with the TdC8000
    and TdC8001, Timy, Timy2, Timy3, Timer S4, OPTIc2 and OPTIc3, or a key on the PC. A finish
    photocell triggers a burst of time-stamped images, which are filed under the bib entered on
    the timer beforehand. Its worked examples are cycling and athletics. Verified.
  - IDCam installation manual E22-01-20 (36 pp.; internal file name IDCam_v1.0.4371): the camera
    is an Axis network camera; covers positioning (sample distances for mountain bike and running
    finishes only), PoE, the weather housing, IP addressing, Axis image, shutter, gain and focus
    settings, and motion detection. Focus is to be set before each competition. No cleaning or
    service interval. Verified.
  - HistoryIDCam.txt (https://alge-timing.com/alge/download/software/HistoryIDCam.txt): 1.0.0 of
    11 April 2011 ("first public version") to 2.6.11.1 of 23 November 2026. 1.0.4230 (13 August 2011)
    added the split between an ALGE edition tied to the camera and a dbnetsoft edition tied to a
    dongle. 1.0.6842 (25 September 2018) added remote-control options for swimming, which matches
    the SwimTime log's November 2018 IDCam sync. Later entries add OPTIc3 control and sync, Axis
    defaults, Hikvision profiles (2023, "not 100% supported") and ARM64 (October 2026). Verified.
The installation manual's camera model is not named beyond "Axis"; which Axis model ALGE ships
is still open. The 180 pictures a second in the swimming catalogue is the 720p rate.

Sources:
  - ALGE-Timing, Aquatic Sports catalogue, June 2026 (alge-timing.com/downloads/leaflets/Swimming_KE.pdf)
  - ALGE-Timing, Swimming Timing System manual (Version E24-08-29, published at alge-timing.com/downloads/userGuides/Swimming-BE.pdf)
  - ALGE-Timing, History file for SwimTime (alge-timing.com/alge/download/software/Change_SwimTime.txt)
  - ALGE-Timing, IDCam leaflet (https://alge-timing.com/downloads/leaflets/IDCam-PE.pdf)
  - ALGE-Timing, IDCam Installation manual, E22-01-20 (https://alge-timing.com/downloads/userGuides/IDCam_Installation_BE.pdf)
  - ALGE-Timing, IDCam history file (https://alge-timing.com/alge/download/software/HistoryIDCam.txt)
-->

This article is a stub. The IDCam is an [ALGE-Timing](../../../vendors/alge-timing.md)
high-speed video system of up to 180 pictures a second, configured from
[SwimTime](../../../software/meet-management/swimtime.md) as a video backup.

See the [photo finish overview](index.md) for the shared background on photo-finish equipment.
