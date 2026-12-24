---
title: ALGE IDCam
seoTitle: ALGE IDCam finish-line video camera
description: >-
  The IDCam is an ALGE-Timing network video camera and Windows program that records finishes with the time of day, used in open water swimming.
updated: 2026-12-23
tags:
  - Equipment
  - Timing
  - Swimming
  - Open water
infoboxTitle: IDCam
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`IDCam`'
  - label: Type
    value: Finish-line video camera
  - label: Introduced
    value: '2011 (software)'
  - label: Resolution
    value: 2592 × 1944 pixels
  - label: Connection
    value: Ethernet, up to 100 m
  - label: Dimensions
    value: 214 × 80 × 57 mm
  - label: Weight
    value: 750 g
  - label: Power
    value: Power over Ethernet
  - label: Status
    value: Current
  - label: Manual
    value: E22-01-20
    href: 'https://alge-timing.com/downloads/userGuides/IDCam_Installation_BE.pdf'
maintenance:
  - task: Set the zoom and focus on a bib number at the finish line, then check a test picture
    intervals: [before-use]
    cite: [manual]
---

<!--
Research notes, ALGE IDCam. Built out from a stub 2026-12-23. All sources below were read.

Camera model. ALGE's manual says only "Axis". Its product page combines figures from two cameras:
- AXIS P1377: 214 x 80 x 57 mm, 750 g, 12-28 V DC, 9.7 W, and 30 frames a second at 5 MP or 180 at 720p (the leaflet's figures).
- AXIS P1387: 2.8-13 mm F1.4 lens, 0.1 and 0.02 lux, up to 60 frames a second at 5 MP without wide dynamic range.
So the supplied camera probably went from one to the other. Inferred; ALGE does not say. Neither matches the 4-8 mm lens of the leaflet and 2017 catalogue,
and the camera used in 2014 is a third, unidentified model (its serial numbers are visible in the open water leaflet, but were not looked up).

Berlin 2014. The open water leaflet (PDF created January 2016) shows the program with a competition named 2014-08-09 5 KM MEN EM BERLIN, two cameras found,
one running at 25 frames a second. The race was on 13 August; the name's date is unexplained. The pads carry LEN and event logos. ALGE's open water
schematic has more pictures from the same finish. No outside source names the camera there; the result sheets credit ALGE only for timing.

Disagreements: ball joint 482 (leaflet) or 484 (manual); power supply 90-280 V (leaflet) or 100-240 V (manual); contact mats CM20/60, CM60X43 or CM30/100 in the
open water parts, depending on the document.
Not found: what the IDCam2 is (the download page says that the program serves both), who wrote ALGE's program (see software/timing/dbnetsoft-idcampro.md),
a source for its use at a pool meet. ALGE's product page offers a sample open water database; not opened.
Maintenance: the manual asks for focusing before every competition and states no cleaning or service interval.
Swiss dealer price in December 2026: CHF 3,140 (Baer Timing), left out of the text because it will date.
World Aquatics rules cited: Competition Regulations in force from February 2026, Part Three, 12.3.3.1 and 12.4.2.2. The text is a mirror at Swiss Aquatics.
Other sources: Axis datasheets for the P1377 (January 2025) and P1387 (September 2026).
-->

The IDCam is a video camera system from the Austrian manufacturer [ALGE-Timing](../../../vendors/alge-timing.md) for recording finishes. It
consists of a network camera and a Windows program, which stores a burst of pictures each time the timing device receives a finish signal and marks
every picture with the time of day.[^product][^leaflet] In swimming it is mainly an open water product. ALGE's 2026 catalogue lists it as a video
backup for open water finishes, and the company's [OPTIc3](alge-optic3.md) camera for both open water and the pool.[^cat2026]

The IDCam does not measure times itself. The times come from the timing device, and the pictures show who finished and in what
order.[^leaflet]

## Role in the timing system

The camera watches the finish line and is connected to a PC, as is the timing device. A signal from a photocell, a contact mat or a push button
starts the recording.[^product][^openwater][^baer] The program keeps recent pictures in memory, so a recording can begin before the
signal. The time covered before and after it is adjustable.[^product][^log]

If the operator has entered a start number in the timing device, the program files the pictures under that number. Otherwise the number can be read
from the picture afterward. ALGE gives three uses for the recordings: settling the order of arrival, adding finishes that the timing missed, and adding or
correcting numbers.[^leaflet][^product] Recording can also be started by hand from the keyboard, or by motion in part of the
picture.[^leaflet][^manual]

## Use in swimming

### Open water

ALGE's open water layout places a row of [contact mats](../../swimming/touchpad/alge-cm30-100.md) across the finish. They connect through an [MC9](../../swimming/accessories/alge-mc9.md)
adapter to a [Timy3 WP](../../swimming/timers/alge-timy.md), with a push button as a further input. The Timy and the camera both connect to the PC. Each touch
on a mat triggers a recording, and the operator enlarges the picture to read the number on the swimmer's
body.[^openwater] Another ALGE diagram has two cameras, one at each end of the finish structure, with a network switch that powers
them.[^schematic]

ALGE's leaflet shows the system at the 2014 European championships in Berlin. The program's window is labeled with the men's 5 km race, and two cameras
are listed as found.[^openwater] The official results for that race, held on 13 August 2014, credit ALGE with the timing but do not mention
the camera.[^berlin]

Under the World Aquatics open water rules in force from February 2026, the chief referee decides the winner and the placings from the
automatic equipment and a video recording of the finish. Where the equipment has missed a swimmer's place but has a time, the place is decided from the
video.[^wa2026] The rules do not name particular cameras.

### Pool

ALGE's pool program, [SwimTime](../../../software/meet-management/swimtime.md), can control up to 32 IDCams over the network. Each is assigned to one side of
the pool and to one lane or a range of lanes.[^help] The IDCam program gained experimental support for swimming in March 2012 and more
remote-control options for it in September 2018.[^log] No account of its use at a particular pool meet has been found.

## Design and hardware

ALGE supplies a camera made by Axis but does not give its model.[^manual] The figures that ALGE has published differ, apparently because the camera has changed:

| Source | Lens | Pictures per second at full resolution |
|---|---|---|
| 2017 catalogue | 4–8 mm | 30[^cat2017] |
| Leaflet | 4–8 mm | 30, or 180 at 720p[^leaflet] |
| Product page, 2026 | 2.8–13 mm in one place, 2.8–8 mm in another | 60 in one place, 50 in another[^product] |

The size, weight and power figures on the product page are those of the AXIS P1377, a camera limited to 30 pictures a second at full
resolution and 180 at 720p. The lens and light sensitivity match the newer AXIS P1387, which can reach 60.[^p1377][^p1387] ALGE's 2026 catalogue still
gives 180 pictures a second, without saying that this applies only at the lower resolution.[^cat2026]

ALGE's manual advises choosing resolution over speed, because a sharp number matters more than extra pictures.[^manual]

The camera is powered through its network cable. A 20 m cable runs to the power supply and a 3 m cable from there to the PC, and
the camera cable may be up to 100 m long. More than one camera can be used on a network.[^leaflet][^manual]

## Mounting and setup

The camera goes on a tripod or a ball joint. It needs a clear view of the whole finish line, must not block the spectators' view, and has to be kept
dry.[^manual] The optional [WP-IDCam](../accessories/alge-wp-idcam.md) aluminum cover protects it from weather and
reduces glare. The manual suggests distances for running and mountain bike finishes only, not for swimming.[^manual]

The PC and the camera both need fixed network addresses. The manual recommends a shutter speed between 1/250 and 1/8000 of a second. It advises
lowering the gain in strong sun or where water reflects the light, since the picture is otherwise too bright.[^manual]

## Software

The IDCam program can be downloaded from ALGE's website, but without a license tied to the camera it runs as a demonstration version.[^product][^log]
Timing devices from other makers need an additional license.[^product] Since September 2011 the ALGE edition has been limited to Axis network
cameras, with the OPTIc3 added later.[^log]

ALGE released the first public version on 11 April 2011. Support for the OPTIc3 came in October 2016, and the program moved from 32-bit to 64-bit in
2020.[^log][^product] Version 2.6.11.1, of November 2026, added a line that can be laid over the picture for judging when a competitor crosses.
It runs on Windows 10 and 11.[^log][^product]

A separate program, [IDCamPro](../../../software/timing/dbnetsoft-idcampro.md), is sold by the Austrian company [dbnetsoft](../../../vendors/dbnetsoft.md).

### Use with a photo-finish camera

ALGE also sells the IDCam as a companion to the OPTIc3. A photo-finish picture gives the exact order at the line, but a number may be hidden in it. With both connected, a
double click on the photo-finish picture brings up the IDCam picture for the same moment. An adjustable offset allows for numbers that are easier to
read a few meters before the line. The two programs can share a fast PC or run on two.[^optic3] The OPTIc3 itself
can record two-dimensional video at 100 pictures a second, using the IDCam program.[^cat2017]

## Supported timers

| Timer | 2017 catalogue | Leaflet |
|---|---|---|
| [TdC8000 and TdC8001](../../swimming/timers/alge-tdc-8000.md) | Yes | Yes |
| [Timy, Timy2 and Timy3](../../swimming/timers/alge-timy.md) | Yes | Yes |
| [Timer S4](../../swimming/timers/alge-timer-s4.md) | Yes | Yes |
| [Timer S3](../../swimming/timers/alge-timer-s3.md) | Yes | Not listed |
| [TdC4000](../../swimming/timers/alge-tdc-4000.md) | Yes | Not listed |
| [Comet](../../swimming/timers/alge-comet.md) | Yes | Not listed |

Both documents also list the OPTIc2 and OPTIc3 photo-finish cameras.[^cat2017][^leaflet] Timers connect to the PC by RS-232 or
USB.[^leaflet]

## Care and maintenance

The manual asks for the focus to be set before every competition. Someone holding an unused bib number stands halfway along the line, the zoom and
focus are adjusted until the line and the number are both clear, and a test picture is taken.[^manual] It gives no cleaning or
service schedule.

## Specifications

| Specification | Value |
|---|---|
| Resolution | 2592 × 1944 pixels (5 megapixels)[^leaflet] |
| Lens mount | CS[^product] |
| Dimensions | 214 × 80 × 57 mm[^product] |
| Weight | 750 g[^product] |
| Operating temperature | −10 to 55 °C[^product] |
| Power supply input | 90–280 V AC in the leaflet, 100–240 V AC in the manual[^leaflet][^manual] |
| Recording time | Limited only by the PC's disk space[^leaflet] |

## Part numbers and accessories

| Part | Description |
|---|---|
| `K-RJ45G03`, `K-RJ45G20` | Network cables, 3 m and 20 m, supplied[^leaflet] |
| `WP-IDCam` | [Weather cover](../accessories/alge-wp-idcam.md)[^leaflet] |
| `KL-IDCAM` | [Transport case](../accessories/alge-kl-idcam.md)[^product] |
| `KT-RJ45G90` | [Cable reel](../../swimming/accessories/alge-kt-cable-reels.md)[^leaflet] |
| `TRI128`, `TRIMAN` | Tripods[^leaflet] |
| `482` | Ball joint; the manual numbers it `484`[^leaflet][^manual] |

## See also

- [OPTIc3](alge-optic3.md): ALGE's photo-finish camera
- [Photo finish](index.md): the overview of finish-line cameras
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Axis Communications](../../../vendors/axis-communications.md): maker of the camera

## References

[^product]: [ALGE-Timing, IDCAM product page](https://alge-timing.com/en/product/2311/idcam) (read December 2026).
[^leaflet]: [ALGE-Timing, IDCam leaflet](https://alge-timing.com/downloads/leaflets/IDCam-PE.pdf) (PDF dated September 2021).
[^manual]: [ALGE-Timing, IDCam installation manual](https://alge-timing.com/downloads/userGuides/IDCam_Installation_BE.pdf) (E22-01-20).
[^log]: [ALGE-Timing, IDCam software change log](https://alge-timing.com/alge/download/software/HistoryIDCam.txt) (to November 2026).
[^openwater]: [ALGE-Timing, Swimming: Open Water leaflet](https://alge-timing.com/downloads/leaflets/OpenWater-KE.pdf) (PDF dated January 2016).
[^schematic]: [ALGE-Timing, Open Water Swimming](https://alge-timing.com/en/sports/aquatics/open-water-swimming), system schematic.
[^cat2026]: [ALGE-Timing, Aquatic Sports catalogue](https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf) (June 2026).
[^cat2017]: ALGE-Timing, general catalogue (2017), pp. 37 and 42.
[^optic3]: ALGE-Timing, OPTIc3 photo finish manual (E25-10-14), section 17.
[^help]: ALGE-Timing, SwimTime help, version 2.5.4.1, network settings.
[^baer]: [Bär Timing, Ziel-Protokollkamera IDCam](https://www.baertiming.ch/zubehoer/ziel-protokollkamera/) (Swiss dealer, in German).
[^berlin]: [SwimSwam, Berlin 2014 men's 5 km results](https://cdn.swimswam.com/wp-content/uploads/2014/08/CLS-ASM-5KM-FINALE-ALL.pdf) (13 August 2014), page footer.
[^wa2026]: [World Aquatics, Competition Regulations, Part Three](https://www.swiss-aquatics.ch/wp-content/uploads/2026/02/World-Aquatics_Competition-Regulations_2026-02-18_Open-Water.pdf) (February 2026), 12.3.3.1 and 12.4.2.2.
[^p1377]: [Axis Communications, AXIS P1377 datasheet](https://www.axis.com/dam/public/bd/13/0d/datasheet-axis-p1377-network-camera-en-US-463450.pdf).
[^p1387]: [Axis Communications, AXIS P1387 datasheet](https://www.axis.com/dam/public/29/70/fb/datasheet-axis-p1387-box-camera-en-US-555363.pdf).
