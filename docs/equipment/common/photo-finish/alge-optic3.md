---
title: ALGE OPTIc3
description: >-
  The OPTIc3 is an ALGE-Timing photo-finish camera with a 100 frames per second 2-D mode that
  ALGE sells as video backup for swimming.
tags:
  - Equipment
  - Timing
infoboxTitle: OPTIc3
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`OPTIc3`'
  - label: Type
    value: 'Photo-finish camera'
  - label: Connection
    value: 'Gigabit Ethernet; Wi-Fi (USB adapter); WTN radio (built into the OPTIc3-PRO, an upgrade on the OPTIc3)'
  - label: Power
    value: 'PoE+ or 10.6–13.4 V DC'
  - label: Software
    value: '[OPTIc3.NET](software/timing/alge-optic3-net.md)'
  - label: Status
    value: 'Current'
---

<!--
Research notes, ALGE OPTIc3.

Surfaced 2026-11-04 while building out alge-tm-swim.md.

2026 catalogue: up to 30,000 lines a second in line scan, 2,016 pixels vertical, 100 fps at 1024 x 768
or 2016 x 360 in 2-D mode; TCXO +/-0.06 ppm at 25 C; -20 to 50 C; recording length set by the PC.
ALGE markets it under a TimedVideo System with its own software, claiming two cameras cover 10 lanes
and a single start impulse is all it needs from a timing system. Product page: VoIP speech, WiFi,
1/100,000 s precision, multi-sport. Manual's double-sided diagram shows four cameras. SwimTime added
sync with OPTIc3 in October 2018. An OPTIc3-PRO name appears in the catalogue.

Sources:
  - ALGE-Timing, Aquatic Sports catalogue, June 2026 (alge-timing.com/downloads/leaflets/Swimming_KE.pdf)
  - ALGE-Timing product page (alge-timing.com/en/product/2287/photo-finish-camera-optic3, read 2026-11-04)
  - ALGE-Timing, Swimming Timing System manual (Version E24-08-29, published at alge-timing.com/downloads/userGuides/Swimming-BE.pdf)
  - ALGE-Timing, History file for SwimTime (alge-timing.com/alge/download/software/Change_SwimTime.txt)

Second pass, 2026-12-12: the OPTIc3 photo finish manual, Version E25-10-14, read in full (124 pages).

Models. Two versions share one camera body. The plain OPTIc3 is the base unit, sold with upgrade options;
the OPTIc3-PRO bundles most of them. The upgrade codes are O3-HiRes (vertical resolution raised from 1,360
to 2,016 pixels), O3-LS8 and O3-LS15 (scan rate from 3,000 to 8,000 and then 15,000 lines a second), O3-LD
(line doubling), O3-EL (eXtremLuX low-light processing), O3-WTN (built-in radio), O3-VoiP (speech link to
the starter), O3-MD (motion-triggered recording), O3-MZ (motor zoom control), O3-HSV (100 fps 2-D video),
O3-TSP (transponder evaluation) and O3-2EVAL (evaluation on a second PC). The PRO kit includes LS8, LS15,
LD, HiRes, EL, WTN, VoIP, MD and HSV, plus the KL-OPTIc3 case. Both kits ship without a lens, with a PoE+
injector, a USB Wi-Fi stick, the software on a USB stick, and 10 m and 3 m CAT5 cables. The declaration of
conformity (EN 60950-1, EN 55022/55024, dated 10 February 2017) names both the OPTIc3 and the OPTIc3-PRO.

Internal inconsistency on scan rate: the introduction gives 3,000 to 30,000 a second across the range, the
function section gives the top line rate as 3,000 for the OPTIc3 and 15,000 for the PRO, and the PRO kit
list reaches 30,000 by adding line doubling. Read 15,000 as the sensor rate and 30,000 as the doubled one;
that reading is inferred, not stated.

Specifications (technical data appendix): measuring range just under 24 hours to 1/10,000 s; 20 MHz TCXO;
frequency deviation +/-2.5 ppm over -10 to 70 C, ageing +/-1 ppm a year, set to +/-0.1 ppm at 25 C. That
does not match the June 2026 catalogue's +/-0.06 ppm at 25 C noted above; the manual figure is the one to
use until a datasheet settles it. Line-scan sensor 1,360 or 2,016 pixels by version; 2-D modes 2,016 x 360
or 1,024 x 768 at 100 fps and 1,920 x 1,080 at 30 fps. Needs at least 300 lux. Operating range -20 to 50 C.
Camera body 180 x 120 x 82 mm and 1.4 kg without lens. The tripod screw must not go deeper than 10 mm.

Power. PoE+ (ALGE's own injector; ordinary PoE is not enough) or 10.6 to 13.4 V DC from a PS12A supply,
a 12 V battery or the BB1 battery backup. The previous infobox gave 9 to 13.4 V; no held source supports
the 9 V figure, so it was corrected to the manual's range. ALGE advises putting the PoE+ injector on a UPS.
Ethernet runs up to 100 m, further through a switch.

Connections (rear panel): two DIN photocell sockets (start, stop and intermediate channels plus 5 V out and
an external-supply pin), gear-head and motor-zoom sockets, gigabit RJ45, two USB 2.0 ports, banana sockets
for two start inputs, a finish input, and RS232 and RS485 scoreboard outputs, plus power and ready LEDs and
a spirit level. The scoreboard output is 2,400 baud ASCII, a 24-character string ten times a second, in
ALGE or Omega protocol (ALGE by default); it carries only the unofficial winner's time and can feed two
boards (D-LINE or GAZ named). Wi-Fi needs the USB stick and a separate supply; the camera then appears as
its own network named O3 plus its serial number. A separate OPTIc3 IP Configurator program sets DHCP or a
static address.

Timing. The camera takes the PC clock on start-up; with more than one timing device, the start channel C0
of every device is wired in parallel and a synchronizing impulse sets them to a common time of day (two
OPTIc3 and a Timy3 is the manual's example). Start times can also come from a TED2 by data, from an MT1 or
from a Timy3. Keyboard F5, F6 and F7 give manual start, intermediate and stop impulses; F8 records at will.
Several cameras can share one PC, either for different finish lines or one on each side of the same line.

Sports. The sport menu offers general, track and field with and without an anemometer, horse racing, dog
racing, rowing and canoe, and cycling. Swimming is not mentioned anywhere in the manual; the swimming use
rests on the catalogue and SwimTime sources above. The PF55 polarizing filter is listed for cutting bright
back light, with reflection off water given as the example.

Software and updates: OPTIc3.NET on Windows 10 or 11 x64, Core i5 or better, at least 4 GB RAM, gigabit
Ethernet. Disk is 256 GB in section 1.2 and 250 GB in the appendix; monitor 1920 x 1080 in one place and
1920 x 1024 in the other. The software checks for updates online; a separate OPTIc3 Firmware Updater
updates the camera. IDCam integrates for 2-D video; transponder times (Race Result, Mylaps) can be merged.
The tips chapter refers to a SELTEC TAF3 preset.

Accessories (chapter 24): patch cables K-RJ45G03, K-RJ45G10, K-RJ45G20 and the KT-RJ45G90 reel; lenses
Z75 (manual zoom, 12.5-75 mm, F1.2), MZ75C (motor zoom, same range), MZ160G (16-160 mm, F1.8, for distant
finish lines), MZ48C (8-48 mm, F1.2, 1,360-pixel cameras only) and L8C (8 mm, F1.4); tripods TRIMAN
(2.27 m) and STATIV6 (3.66 m); CLAMP3/8; Gear Head 410 and the motorized 410-E3; weather cover WPC3-75;
case KL-OPTIc3; PoE injector; an 8-port gigabit PoE switch; BB1 battery backup; PF55 filter.

Care: wipe the outside with a soft dry cloth only, no detergents, no water, no hose. No interval is given,
so no maintenance tasks would follow from this manual if the page is built out.

Still to check: the 9 V low end (catalogue or older datasheet?), the TCXO figure, and whether the swimming
video-backup bundle in the catalogue uses the plain OPTIc3 or the PRO. None of the accessories, lenses or
upgrade codes above has a page yet; they are listed in sources/_tracking/unstubbed-names.md.

Source: ALGE-Timing, Manual Photo Finish OPTIc3, Version E25-10-14 (held locally; published by ALGE-Timing
at alge-timing.com downloads).
-->

This article is a stub. The OPTIc3 is an [ALGE-Timing](../../../vendors/alge-timing.md)
photo-finish camera with up to 30,000 lines a second in line-scan mode and a 100 frames per
second 2-D mode, sold as video backup for a [TM-SWIM](../../swimming/timers/alge-tm-swim.md)
system.

See the [photo finish overview](index.md) for the shared background on photo-finish equipment.
