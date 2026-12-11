---
title: Seiko PS-107 Electronic Starter
description: "The Seiko PS-107, a discontinued electronic starter that replaced the PS-105, adding a second start sound and a semiconductor relay for the start contact."
updated: 2026-12-11
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Seiko PS-107 Electronic Starter
infobox:
  - label: Manufacturer
    value: Seiko
  - label: Part number
    value: '`PS-107` (system); `PS-77`, `PS-60`, `PS-50`, `PS-80` (components)'
  - label: Type
    value: Portable electronic starting device
  - label: Speaker
    value: 'Separate battery-powered speaker box `PS-50`, 6 W rated, 10 W maximum'
  - label: Flash
    value: Xenon strobe in the pistol
  - label: Start output
    value: 'Photo-MOS relay, 10 Ω or less on-resistance'
  - label: Power
    value: 'Dry cells only: 4 × AA (pistol), 4 × C (speaker box)'
  - label: Manufactured
    value: 1997–2002
  - label: Predecessor
    value: PS-105
  - label: Succeeded by
    value: PS-109
  - label: Status
    value: Discontinued
  - label: Manual
    value: Seiko R-I3003
    href: >-
      https://www.seiko-stc.co.jp/products/uploads/pdf/ps107.pdf
maintenance:
  - task: Check the batteries, and do not fit cells past their expiry date
    intervals: [before-use]
    cite: [manual]
  - task: Test the system at the venue for hum, noise or picked-up radio before the event
    intervals: [before-use]
    cite: [manual]
  - task: Take the batteries out and store them separately
    intervals: [after-use]
    cite: [manual]
---
<!--
Maintenance checklist (3 December 2026): PS-107 manual precautions were read.

Review (11 December 2026): the whole of manual R-I3003 (13 pages, Japanese) was reread
against this page, with the connection-and-test page and the troubleshooting table rendered
from the PDF to check the OCR. Added from it: the safety warnings (high-voltage strobe
circuit, wet hands, flash near the eyes, whistle near the ears, audio interference), the
ready-lamp behaviour, the headset's parts, the connection-and-test sequence, the
troubleshooting table, and a before-use task for the venue test that precaution 5 asks for.
The troubleshooting row for a dark ready lamp prints that the strobe still fires; that
appears to be a misprint, since the cause it gives is weak strobe cells, so the page reports
only the cause and the fix. No other document in sources/ names the PS-107 (source tracker
and a grep of every extraction checked).
-->

The Seiko PS-107 is a discontinued portable electronic starter made by
[Seiko](../../../vendors/seiko.md) Time Systems Inc. of Tokyo, the second documented
member of the company's
エレクトロニックスタータ line. It replaced the [PS-105](seiko-ps-105.md) and introduced
two changes that the rest of the line kept: a second selectable start sound, and a
semiconductor relay in place of the earlier mechanical start contact.[^manual] Like
every unit in this line it is general sports equipment rather than swimming-specific.
Seiko lists it under multi-timing rather than swimming and publishes no governing-body
certification for it, where its poolside [PS-1200](seiko-ps-1200.md) generator of the
same period was listed as conforming to FINA rules and certified by the Japan Swimming
Federation.[^discidx][^ps1200] The background common to every starter, including the
governing-body rules, is set out in the [start-systems overview](index.md).

## Models and naming

Seiko manufactured the PS-107 from 1997 to 2002.[^discidx] It replaced the
[PS-105](seiko-ps-105.md) and was replaced by the [PS-109](seiko-ps-109.md). The
company does not publish a parts-support end date for it; its general policy is that
repair and parts supply for a discontinued product run, as a rule, for seven years
from the end of production.[^discpolicy]

The system shipped as the starter pistol `PS-77`, the headset microphone `PS-60`, the
speaker box `PS-50` and a 5 m cable with box, `PS-80`, with four AA cells, four C
cells, the manual and a warranty card.[^manual] The manual is Japanese only and carries
the document number `R-I3003`.

The headset microphone and the speaker box are carried over unchanged from the
PS-105.[^manual] The pistol is new.

## Design and hardware

The pistol is moulded ABS in dark grey, 207 W × 153 D × 38 H mm, and weighs about 250 g
without batteries or cable. It runs on two lines of two AA cells and its strobe is a
xenon lamp.[^manual] It is dimensionally close to the `PS-70` it replaced but not
identical, and it is a different unit again from the aluminium pistols Seiko later used
on the [PS-110](seiko-electronic-starting-system.md).

The speaker box is ABS resin with an aluminium plate, in ivory, 266 W × 92 D × 176 H mm
and about 1.5 kg without cells, powered by four C cells at 6 V.[^manual]

The headset microphone is a condenser type of 160 W × 170 D × 68 H mm weighing about
45 g including its cable.[^manual]

## Operation

The PS-107 offers two start sounds, selected on the pistol's power switch. At its
centre position the unit produces an electronic beep with the strobe flash and the
start signal; at the ON position it produces a simulated pistol shot with the same
flash and signal.[^manual] The [PS-105](seiko-ps-105.md) before it had only the one
simulated shot.

A ready lamp on the pistol lights when the strobe has finished charging. Pulling the
trigger before then still produces the start sound and the start signal, but the flash
is weaker than normal. If the lamp is still dark several minutes after power-on, Seiko
treats that as a possible fault and directs the user to check the cells and the
cables.[^manual]

The `PS-60` headset has a boom arm that is bent to bring the microphone near the mouth,
a headband, an ear pad, a clip that keeps the cable from tangling around the body, and a
pin plug that must be pushed fully home in the pistol's microphone connector. The
pistol's microphone volume control raises the level when turned to the right.[^manual]

A separate whistle switch on the speaker box sounds a whistle at a fixed, loud level
that the volume control does not affect, which Seiko warns to bear in mind when
operating it. The box's horn is to be aimed at the athletes.[^manual]

### Setup and testing

The manual sets out an eight-step check. With cells fitted in the pistol and the
speaker box, the pistol is connected to the cable with box, and the box's audio jack to
either the AUX or the MIC input of the speaker box; the small box is then fixed to the
side of the speaker box with the hook-and-loop strip there. The headset goes into the
pistol. The pistol is switched to ON and its ready lamp should light within a few
seconds; the speaker box is switched on with its volume at about the midpoint. A pull of
the trigger should then produce the flash and the pistol sound, and the headset's voice
should come out of the speaker box once the pistol's microphone volume is
adjusted.[^manual] Seiko adds that both volume controls may need resetting for each
venue to avoid feedback howl.[^manual]

The later [PS-110](seiko-electronic-starting-system.md) changed this sequence: its
manual has every volume control turned to minimum before power-on rather than the
speaker box set to the midpoint.[^ps110man]

### Safety and troubleshooting

The manual opens with warnings. The pistol contains a high-voltage circuit for the
strobe, so it is not to be taken apart or modified, and not to be used with wet hands,
because of the risk of electric shock. The flash is not to be fired close to anyone's
eyes, since it can blind for a moment, and the whistle is not to be sounded near
anyone's ears. Because the speaker box contains an audio amplifier, the installation
or the surroundings can let in noise or radio-frequency interference, heard as hum or
a broadcast station; Seiko asks for a test at the venue beforehand and for care over the
cabling, with shielded cable as the norm.[^manual]

The troubleshooting table pairs each symptom with a cause and a remedy:

| Symptom | Cause | Remedy |
|---|---|---|
| Neither sound nor flash at switch-on | Weak pistol cells, or cells fitted the wrong way round | Replace all four pistol cells |
| Pistol sound but no ready lamp | Weak strobe cells | Replace the pistol cells |
| Distorted or breaking-up sound | A volume control at maximum, or weak speaker-box cells | Turn the volume down, or replace the speaker-box cells |
| Noise on the sound | Poor connector contact | Reseat each connector |
| No start signal | Poor connector contact, weak pistol cells, or a faulty cable (long and high in resistance, broken or shorted) | Reseat the connectors, replace the cells, or replace the cable |

Seiko also disclaims responsibility for damage arising from improper use, from handling
contrary to the manual, from repair or modification by anyone it has not appointed,
from a faulty installation, or from fire, natural disaster and other outside
causes.[^manual]

## Audio

The speaker box is rated at 6 W with a maximum of 10 W and a practical sound pressure
level of 93 dB at 10 m, with an audio input of -20 dB into 100 kΩ. The pistol takes its
microphone input at -50 db, produces the simulated pistol sound at -18 db, and passes
microphone audio at up to -5 db at full volume.[^manual]

Seiko states that the speaker box works alone, in multiples, or connected to
other equipment, but the manual sets no limit on the number of boxes and gives no
maximum total cable length; the supplied cable is 5 m. It does treat cable length as a
fault condition, listing a long, high-resistance cable among the causes of a start
signal failing to appear.[^manual] The ten-box and 20 m limits appear only in the later
[PS-110](seiko-electronic-starting-system.md) manual.[^ps110man]

Against manganese cells the manual gives the speaker box about 3,000 pistol sounds,
measured until the sound pressure falls below 91 dB at 10 m, and the pistol's strobe
about 480 flashes, counted at one-minute intervals for as long as the ready lamp still
takes under a minute to relight.[^manual]

## Connections

The start signal is a Photo-MOS relay output with an on-resistance of 10 Ω or less,
rated for a load of no more than 100 V AC or DC and no more than 0.1 A. It appears
between pins 1 and 3 of a Hoshiden `TCS0250-01-0301` connector, with
`TCP0556-01-0201` as the mating cable-side part, and Seiko notes that the signal
duration is essentially the same as the duration of the electronic sound.[^manual]

This replaced the make contact of the [PS-105](seiko-ps-105.md), which stayed closed
for as long as the trigger was held. The connector part numbers are unchanged between
the two.

## Care and maintenance

Seiko asks for the batteries to be checked before each use, since weak cells can stop the starter
working properly, and for expired cells never to be used. Cells go in according to the polarity
marks. After each use the batteries are taken out and kept apart from the unit, because cells left
inside can leak and damage it.[^manual] The venue test described under
[Safety and troubleshooting](#safety-and-troubleshooting) is also a before-use step.[^manual]

The pistol's battery cover is held by a screw turned towards OPEN to release it and towards
CLOSE to secure it, and holds four AA cells as two pairs. The speaker box's
cover, on the back, is pressed at its OPEN mark and slid upward to remove it.[^manual]

## Specifications

Starter pistol (`PS-77`):

| | |
|---|---|
| Power | DC 3 V (2 × AA cells) × 2 lines |
| Strobe | Xenon lamp |
| Strobe life | Approx. 480 flashes (manganese cells) |
| Audio battery life | Approx. 125 hours (continuous use at normal temperature) |
| Start signal | Photo-MOS relay, 10 Ω or less; AC/DC 100 V, 0.1 A maximum |
| Microphone input | -50 db |
| Simulated pistol sound | -18 db |
| Microphone audio at full volume | -5 db |
| Current draw | Max. 50 mA or less (audio); max. approx. 3 A (strobe) |
| Enclosure | ABS resin, dark grey |
| Dimensions | 207 W × 153 D × 38 H mm |
| Weight | Approx. 250 g (excluding cells and cable) |
| Operating temperature | -10 to +50 °C |
| Storage temperature | -15 to +60 °C |

Speaker box (`PS-50`):

| | |
|---|---|
| Power | 6 V (4 × C cells) |
| Current draw | Approx. 3 A on pistol sound; approx. 150 mA silent |
| Battery life | Approx. 3,000 pistol sounds (manganese cells) |
| Audio input | -20 dB (100 kΩ) |
| Rated output | 6 W (10 W maximum) |
| Sound pressure | 93 dB at 10 m |
| Enclosure | ABS resin and aluminium plate, ivory |
| Dimensions | 266 W × 92 D × 176 H mm |
| Weight | Approx. 1.5 kg (excluding cells) |
| Operating temperature | -5 to 40 °C |
| Storage temperature | -15 to 50 °C |

Headset microphone (`PS-60`):

| | |
|---|---|
| Type | Condenser microphone |
| Output impedance | 1.6 kΩ ±30% |
| Sensitivity | -68 dB ±3 dB |
| Enclosure | ABS resin, black |
| Dimensions | 160 W × 170 D × 68 H mm |
| Weight | Approx. 45 g (including cable) |

The manual makes no statement about weather protection, and names no other Seiko
equipment.

## See also

- [Seiko PS-105 Electronic Starter](seiko-ps-105.md): the predecessor
- [Seiko PS-109 Electronic Starter](seiko-ps-109.md): the successor
- [Seiko Electronic Starting System](seiko-electronic-starting-system.md): the current
  unit in the same line
- [Start systems](index.md): the start-system overview and governing-body requirements
- [Seiko](../../../vendors/seiko.md): the manufacturer
- [Equipment](../../index.md): the wider equipment reference

## References

[^manual]: [Seiko Time Systems, エレクトロニックスタータ PS-107 取扱説明書](https://www.seiko-stc.co.jp/products/uploads/pdf/ps107.pdf) (document R-I3003, Japanese).
[^discidx]: [Seiko Time Creation, discontinued multi-timing products](https://www.seiko-stc.co.jp/support/discontinued_product/sports/multitiming/) (製造時期 1997年～2002年).
[^discpolicy]: [Seiko Time Creation, discontinued products](https://www.seiko-stc.co.jp/support/discontinued_product/) (repair and parts supply run, as a rule, for seven years from the end of production).
[^ps1200]: [Internet Archive, Seiko swimming products index, 18 April 2009 snapshot](http://web.archive.org/web/20090418201441if_/http://www.seiko-sts.co.jp/products/sports/cat01/001.html) (the PS-1200's FINA and Japan Swimming Federation certification lines).
[^ps110man]: [Seiko Time Creation, Electronic Starting System PS-110 Operating Manual](https://www.seiko-stc.co.jp/products/uploads/pdf/st_ps-110.pdf) (the ten-box and 20 m limits; section 4-2).
