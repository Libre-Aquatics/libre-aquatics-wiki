---
title: Seiko Electronic Starting System
description: "The Seiko Electronic Starting System (PS-110J), a portable electronic starter that replaces a blank pistol: models, hardware, audio, and connections."
updated: 2026-12-11
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Seiko Electronic Starting System
infobox:
  - label: Manufacturer
    value: Seiko
  - label: Part number
    value: '`PS-110J` (system); `PS-78J`, `PS-61`, `PS-56`, `PS-81J` (components)'
  - label: Type
    value: Portable electronic starting device
  - label: Speaker
    value: 'Separate battery-powered horn speaker box; up to 10 boxes'
  - label: Amplifier
    value: '6 W rated, 10 W maximum; 93 dBV at 10 m'
  - label: Flash
    value: Xenon strobe in the pistol
  - label: Start output
    value: Photo-MOS relay contact
  - label: Power
    value: 'Dry cells only: 2 × AA (pistol), 8 × AA (speaker box)'
  - label: Predecessor
    value: PS-110 (manufactured 2009–2022)
  - label: Status
    value: Current
  - label: Manual
    value: Seiko I-7813-3
    href: >-
      https://www.seiko-stc.co.jp/products/uploads/pdf/st_ps-110j.pdf
maintenance:
  - task: Fit new AA alkaline cells in the pistol and the speaker box, never mixing old cells with new
    intervals: [before-use]
    cite: [manual]
    supplies: [aa-batteries]
  - task: Take the cells out and store the system away from water and dust
    intervals: [after-use]
    cite: [manual]
---
<!--
Maintenance checklist (3 December 2026): PS-110J manual I-7813-3 battery change (4-1), precautions and storage were read.

Review (11 December 2026): manual I-7813-3 and the undated PS-110 manual were both reread in
full (English halves; the Japanese halves match them section for section), along with the
PS-110 entry in the Track and Field Systems Catalogue. Added: the safety precautions, the
connection-and-test and disconnection procedures, the troubleshooting table, the push
action of the speaker box power switch, the strobe's position at the tip of the pistol (from
the catalogue), the one-year guarantee, and a section on competition use that answers
whether the system is used at World Aquatics events. The storage task moved from
end-of-season to after-use, because section 4-3 ends every disconnection by taking all the
cells out. Differences between the two manuals: the PS-110 manual has no 4-3 disconnection
section, and it gives the PS-78 pistol's weight as excluding batteries only, where the
PS-78J figure excludes batteries and cable. Both manuals defer the pistol's own operation and
battery fitting to a separate PS-78 or PS-78J instruction manual, which is not held and is
not in Seiko's download index; it is the document that would complete the pistol section.
The competition paragraph reuses sources already checked for the PS-1400 article.
-->

The Seiko Electronic Starting System is a portable electronic starter made by
[Seiko](../../../vendors/seiko.md) Time Creation Inc. of Tokyo and sold as model
`PS-110J`. It replaces a
blank-cartridge pistol: pulling the trigger sounds an electronic start tone through
a battery-powered speaker box, fires a xenon strobe in the pistol itself, and closes
a relay contact that starts a connected timer.[^manual][^ps110j] Seiko sells it as
general-purpose equipment, describing it for track and field and for events
generally rather than for swimming, and publishes no governing-body certification for
it, where its swimming starter, the
[PS-1400 Electronic Start Sound Generator](seiko-ps-1400.md), is listed as conforming
to World Aquatics rules and certified by the Japan Swimming
Federation.[^ipros][^en][^catalogue]
Background that applies to all starters, from the acoustic problem to the governing-body
rules, is in the [start-systems overview](index.md).

## Models and naming

The current system is the `PS-110J`. It is the fifth documented generation of Seiko's
エレクトロニックスタータ line, and the company's discontinued-product index dates the
earlier ones: the [PS-105](seiko-ps-105.md) to 1997, the
[PS-107](seiko-ps-107.md) from 1997 to 2002, the [PS-109](seiko-ps-109.md) from 2002 to
2008, and the `PS-110` from 2009 to 2022.[^discidx]

The `PS-110` is close to this unit but not identical. It shipped with the starter
pistol `PS-78`, the same headset microphone `PS-61` and speaker box `PS-56`, and a 5 m
cable with box, `PS-81`; the PS-110J changed the pistol and cable to the J-suffixed
`PS-78J` and `PS-81J` and shortened the cable to 0.3 m.[^ps110man][^manual] The PS-110
has its own operating manual, which unlike this one carries no document
number.[^ps110man]

Seiko applies the English name "Electronic Starting System" both to this unit and, on
its English swimming pages, to the unrelated PS-1400, so the model number is the
reliable identifier rather than the name.[^en][^enps1400]

The manufacturer is Seiko Time Creation Inc., formed on 1 April 2021 by the merger of
Seiko Clock Inc. and Seiko Time Systems Inc., both of them consolidated subsidiaries
of Seiko Holdings Corporation, which was renamed Seiko Group Corporation in
2022.[^merger] The sports timing and measurement business reached it by an earlier
step in the same corporate line: in 1998 Seiko Corporation transferred that business
to the company then named Seiko C.S.T., which was renamed Seiko Time Systems at the
same time.[^history]

The system ships as four part-numbered components: the starter pistol `PS-78J`, the
headset microphone `PS-61`, the speaker box `PS-56`, and a short interface lead
called a cable with box, `PS-81J`. Eight AA cells for the speaker box and two for
the pistol are supplied.[^manual]

Seiko's manual records which of the company's other starting equipment the system
will not work with, which is where several otherwise undocumented model numbers
appear. The `PS-110J` cannot be used with the `PS-210S` pistol, which belongs to the
`PS-200B` start signal generator, nor with the `PF-125J` strobe pistol, which
belongs to the `PS-1300B` electronic start sound generator.[^manual]

The same note in the earlier PS-110 manual names the previous generation of both:
the `PS-210S` for the `PS-200B`, and a `PF-125` pistol belonging to the
[PS-1200](seiko-ps-1200.md) electronic start sound generator.[^ps110man] Read together,
the two editions show the pistol designation tracking the swimming generator it serves,
`PF-125` with the PS-1200 and `PF-125J` with the PS-1300B. These incompatibility notes
are the only place either pistol has been found in Seiko's published material, and
neither carries a specification anywhere.

## Design and hardware

The pistol is an aluminium die-cast body measuring 210 W × 145 D × 40 H mm and
weighing about 410 g without batteries or cable, with a transparent resin section
over the strobe and a black resin battery holder. It runs on two AA alkaline cells
and carries the trigger, the microphone jack, a microphone volume control, a ready
lamp, and the switch that selects between the two start sounds.[^manual] Seiko's Track
and Field catalogue places the strobe in the tip of the pistol.[^rikujyo] The manual
leaves the pistol's own operation and battery fitting to a separate instruction manual
packed with it.[^manual]

The speaker box is a moulded ABS enclosure in off-white, 102 W × 216 D × 219 H mm
and about 1.6 kg without cells, with a horn speaker on the front face that Seiko
directs be turned towards the athletes. Its top panel carries the volume control, a
battery-life indicator, a push-on, push-off power switch and a whistle switch; the rear carries a
voice switch, an external power input terminal that Seiko states is not used in this
system, the combined AUX and MIC input, and the battery cover. An M8 socket in the
base takes a tripod, for which Seiko suggests, for reference, one whose legs describe
a circle 1,300 mm across when opened, with a stand height of 1,000–1,600 mm.[^manual]

The headset microphone is a condenser type weighing about 45 g including its cable,
with a pin plug that goes into the pistol rather than directly into the speaker box.
Seiko warns that connecting it straight to the speaker box will not reproduce the
starter's voice correctly.[^manual]

Neither the pistol nor the speaker box is drip-proof. Seiko's manual states this three
times, once in the safety warnings and again in each of the two specification tables,
and directs that the equipment be kept clear of splashes and rain in use and in
storage. That is a material constraint for poolside use, and it is one of the points
on which the purpose-built PS-1400, which is supplied with a splash-proof cover,
differs from this unit.[^manual][^catalogue]

## Operation

The starter wears the headset, holds the pistol, and speaks to the field through
the microphone, whose voice is amplified through the same speaker box that will
sound the start. Pulling the trigger fires the strobe and plays the start sound
together, and the start signal leaves the interface lead at the same
moment.[^manual]

Two start sounds are selectable on the pistol, an imitation gunshot and an
electronic beep.[^manual][^ipros] A separate whistle switch on the speaker box
sounds a whistle for as long as it is held; its level is fixed and the volume
control does not affect it.[^manual]

The battery-life indicator on the speaker box lights steadily while the cells hold
sufficient charge and flashes when they need replacing. Seiko directs that batteries
be changed every day and that only fresh cells be fitted, on the grounds that old
cells cause malfunctions in use.[^manual]

The voice switch carries a timing consequence. Seiko directs that it be left off in
normal use, noting that switching it on reduces battery consumption but may leave
the flash and the tone out of step with each other.[^manual] Timers
are directed to start from the flash rather than the tone, as the
[start-systems overview](index.md) describes, so that setting works against the
reason the strobe is fitted.

Seiko also warns against firing the strobe towards anyone's eyes or looking directly
into it, which it says may cause a momentary loss of vision.[^manual]

### Setup and testing

Everything is connected with the power off. The cable with box plugs into the speaker
box's AUX or MIC terminal and is stuck to the side of the box with the
hook-and-loop strip there; the pistol's cable goes into the cable with box, and the
headset's pin plug into the pistol. The pistol's microphone volume is set to MIN before
the pistol is switched on, and its ready lamp should light within a few seconds. The
speaker box's volume is likewise turned fully down before it is switched on. The two
controls are then raised together until the starter's voice is heard from the box, and
a pull of the trigger should produce both the flash and the pistol sound.[^manual]
Seiko gives the reason for starting every control at minimum as the risk of a sudden
loud burst damaging the hearing of those nearby, and asks for the volume to be set to
suit each venue, since feedback howl can damage the equipment.[^manual] The
[PS-107](seiko-ps-107.md) and [PS-109](seiko-ps-109.md) manuals had the speaker box
switched on at mid-volume instead.

Taking the system down reverses the order: both volume controls to MIN, both units
off, the cables unplugged, and all the cells removed from the pistol and the speaker
box.[^manual] The PS-110 manual has no such section; it first appears in the PS-110J
edition.[^ps110man]

### Safety and troubleshooting

The manual's other precautions are general. If any part gives off smoke or a smell,
the cable is to be unplugged and the power switched off, and the unit returned to a
Seiko dealer; the same applies if a pin, wire or other metal object gets into an
opening. The equipment is not to be opened or modified, not to be operated, switched
or connected with wet hands, and not to be used with a mobile phone close by, whose
emissions Seiko says can interfere with it. The power is to be off before cells are
changed or any cable is plugged or unplugged, the connectors are to be kept out of
rain and other water, and only the supplied cables are to be used.[^manual]

| Symptom | Cause | Remedy |
|---|---|---|
| No strobe flash after switch-on | Pistol cells near exhaustion, or fitted the wrong way round | Replace or refit the cells |
| Distorted or breaking-up sound | Volume set too high | Turn the volume down |
| Noise on the sound | Poor connector contact | Reconnect according to the connection diagram |
| No start signal | Poor connector contact, exhausted pistol cells, or a faulty cable (long and high in resistance, broken or shorted) | Reconnect, replace the cells, or replace the cable |
| Headset voice not heard from the speaker box | Wrong connections, or the pistol's microphone volume at MIN | Reconnect, or raise the microphone volume |

The table comes from the PS-110J manual; the PS-110 edition carries the same
rows.[^manual][^ps110man]

## Audio

The speaker box is rated at 6 W with a maximum of 10 W, and Seiko gives its
practical sound pressure level as 93 dBV measured 10 m away. Its audio input is
rated at -20 dBV; the pistol delivers the start sound at -18 dBV and the microphone
at up to -5 dBV.[^manual] United States resellers quote the same figure as 93 dB at
30 feet, which is the same measurement in local units.[^reseller]

One system drives at most ten speaker boxes, chained by 3.5 mm plug cables into
either the MIC or the AUX connector of the next box. Seiko sets two limits on the
arrangement: measured from the pistol to the farthest box, the cabling must total
20 m or less, and every connected box must be switched on, since a box left off
during use is not a supported configuration.[^manual]

Twenty metres of total cable is the practical ceiling on how far this system can
distribute a start. It is enough to place boxes along a pool deck, but it is not the
per-lane loudspeaker arrangement that World Aquatics requires for championship
swimming, which the [start-systems overview](index.md) describes.

## Connections

The start signal for external timers leaves the `PS-81J` cable with box. Seiko
specifies it as a Photo-MOS relay output: a semiconductor relay presents a
low-resistance closure, issued in sync with the electronic sound. The output appears
between pins 1 and 3 of an `MJ-192` connector made by Marushin Electric
Manufacturing, and the mating cable-side connectors are the `MP-132` or
`MP-132/8`.[^manual]

Because the output is a dry relay contact rather than a driven signal, Seiko sets a
load limit on whatever it is wired to: no more than 100 V AC or DC, and no more than
0.1 A.[^manual]

The same lead carries two further connections: a voice output plug, taken to whichever of
the speaker box's AUX and MIC terminals is in use, and an input connector for the pistol.
Seiko specifies that only the supplied cables be used.[^manual]

Sources disagree on the length of this lead. The `PS-110J` manual gives the `PS-81J`
as 0.3 m, while the B2B listing on IPROS gives 5 m for the same part number; Seiko's
own PS-110J page gives no length, and the earlier `PS-110` was supplied with a 5 m
`PS-81`. The manual is the more specific source for the current
system.[^manual][^ipros][^ps110j][^ps110man]

## Use in competition

The PS-110J carries no governing-body approval. Seiko attaches its World Aquatics
rule-conformance and Japan Swimming Federation certification lines to the
[PS-1400](seiko-ps-1400.md) and the rest of its swimming system, not to this
unit.[^catalogue] Its ten-box, 20 m speaker arrangement also falls short of the
per-block loudspeakers that World Aquatics requires, as described above.

In Japan, the swimming federation lists Seiko as its official timekeeping
partner.[^jasf] At the World Aquatics Championships, Seiko timed the swimming in 2001
in Fukuoka. Touchpad faults recurred during that meet, and the governing body, then
FINA, went on to contract Swiss Timing for the next three
championships.[^sw2001][^wp2001] Omega has been an official partner of the body since
1973.[^omega] The [PS-1400](seiko-ps-1400.md) article
sets out that record in more detail.

## Care and maintenance

Seiko asks for fresh cells in the pistol and speaker box at the start of every day's use, and
for the cells to be removed before the system is put away somewhere free of water and
dust. Its disconnection procedure takes all the cells out every time the system is packed
up, and the power must be off whenever cells are changed.[^manual]

## Specifications

Starter pistol (`PS-78J`):

| | |
|---|---|
| Power | DC 3 V (2 × LR06 AA alkaline) |
| Strobe | Xenon lamp |
| Strobe life | Approx. 1,200 flashes at one-minute intervals |
| Start signal | Photo-MOS relay output |
| Start sound | -18 dBV; two sounds selectable |
| Microphone level | -5 dBV at maximum volume |
| Enclosure | Aluminium die cast (black); transparent resin strobe section |
| Dimensions | 210 W × 145 D × 40 H mm |
| Weight | Approx. 410 g (excluding batteries and cable) |
| Operating temperature | -10 to +50 °C, non-condensing |
| Storage temperature | -15 to +60 °C, non-condensing |
| Environment | Outdoors; not drip-proof |

Speaker box (`PS-56`):

| | |
|---|---|
| Power | DC 12 V (8 × LR06 AA alkaline) |
| Current draw | Approx. 3 A on pistol sound; approx. 150 mA silent |
| Battery life | Approx. 8,000 pistol sounds |
| Audio input | -20 dBV |
| Rated output | 6 W (10 W maximum) |
| Sound pressure | 93 dBV at 10 m |
| Enclosure | ABS resin, off-white |
| Dimensions | 102 W × 216 D × 219 H mm |
| Weight | Approx. 1.6 kg (excluding batteries) |
| Operating temperature | -5 to +40 °C, non-condensing |
| Storage temperature | -15 to +50 °C, non-condensing |
| Environment | Outdoors; not drip-proof |

Headset microphone (`PS-61`):

| | |
|---|---|
| Type | Condenser microphone |
| Output impedance | 1.6 kΩ ±30% |
| Sensitivity | -68 dBV ±3 dBV |
| Dimensions | 160 W × 170 D × 68 H mm |
| Weight | Approx. 45 g (including cable) |

Seiko's battery-life figure for the speaker box is defined as the number of pistol
sounds it will produce before the sound pressure falls to 91 dB at 10 m, rather than
as a running time.[^manual]

The speaker box height differs between sources, and the split is largely generational.
The `PS-56` is 258 mm tall in the PS-110 manual, in the Track and Field catalogue and
on the discontinued `PS-110` listing, and 219 mm in the PS-110J manual and on the
Japanese PS-110J product page.[^ps110man][^rikujyo][^disc][^manual][^ps110j] United
States resellers, who list the older system, quote 10 inches.[^reseller] The split is
not clean, though: Seiko's own English page, which is headed PS-110J, gives 258 mm and
names the pistol `PS-78` rather than `PS-78J`, so it appears to carry PS-110-era
figures under the newer model name.[^en] The manuals are the more specific source for
each generation.

Battery life is reported differently and the manual is preferred. Seiko's Japanese
pages and the manual agree on approximately 8,000 pistol sounds for the speaker box,
while the company's English product page gives approximately 3,000
operations.[^manual][^ps110j][^en] Resellers also state that one set of batteries
powers the starter and speaker for up to 1,200 starts, which conflates the pistol's
strobe life with the speaker box's separate and much longer cell life.[^reseller]

## Part numbers and accessories

The system is `PS-110J`. Its components are the starter pistol `PS-78J`, the headset
microphone `PS-61`, the speaker box `PS-56`, and the cable with box
`PS-81J`.[^manual]

Additional `PS-56` boxes are the documented way to extend coverage, within the
ten-box and 20 m limits above.[^manual] A Malaysian distributor lists optional
`SP-1200` loudspeakers as an extension to the system.[^afn] Seiko itself documented an
`SP-1200` loudspeaker, but as an option for a different unit, the athletics
`PS-1200TR`, on its former traditional-Chinese site.[^tr] The part is therefore
attested, though no Seiko source connects it to this system.

Seiko lists the system in Japan at ¥286,000 including tax, ¥260,000 before
tax.[^ps110j] United States resellers list it at about US$2,595.[^reseller]

The guarantee printed in both manuals runs for one year from purchase and covers
faults arising in normal use, with the owner paying packing and carriage. It excludes
misuse, unauthorised repair or modification, damage from dropping after purchase,
natural disasters and similar outside causes, and wear to the case, and it is valid
only with the retailer's name and the purchase date entered.[^manual][^ps110man]

## See also

- [Seiko PS-109 Electronic Starter](seiko-ps-109.md): the previous generation, and
  through it the [PS-107](seiko-ps-107.md) and [PS-105](seiko-ps-105.md)
- [PS-1400 Electronic Start Sound Generator](seiko-ps-1400.md): Seiko's
  swimming-certified starter
- [Start systems](index.md): the start-system overview and governing-body
  requirements
- [External speakers](../external-speaker/index.md): the lane and auxiliary
  loudspeakers a deck-wired start system drives
- [Seiko](../../../vendors/seiko.md): the manufacturer
- [Equipment](../../index.md): the wider equipment reference

## References

[^manual]: [Seiko Time Creation, Electronic Starting System PS-110J Operating Manual](https://www.seiko-stc.co.jp/products/uploads/pdf/st_ps-110j.pdf) (document I-7813-3, Japanese and English).
[^ps110j]: [Seiko Time Creation, PS-110J](https://www.seiko-stc.co.jp/products/detail/sts_2070.html) (specifications and Japanese list price).
[^en]: [Seiko Time Creation, Electronic Starting System PS-110J](https://www.seiko-stc.co.jp/e/products/detail/sts_781.html) (English product page; it names the pistol PS-78 and gives the speaker box as 258 mm tall).
[^disc]: [Seiko Time Creation, PS-110](https://www.seiko-stc.co.jp/support/discontinued_product/detail/sts_581.html) (discontinued-product listing; manufactured 2009–2022).
[^ipros]: [IPROS, Seiko Time Creation Electronic Starter](https://pr.www.ipros.com/en/seiko-stc/product/detail/2001512856/) (component part numbers and the track-and-field framing).
[^enps1400]: [Seiko Time Creation, Electronic Starting System PS-1400](https://www.seiko-stc.co.jp/e/products/detail/sts_2286.html).
[^catalogue]: [Seiko Time Creation, Swimming Systems Catalogue](https://www.seiko-stc.co.jp/products/uploads/pdf/s_swimming_c.pdf) (December 2025), p. 6.
[^merger]: [Seiko Holdings Corporation, notice of the merger forming Seiko Time Creation Inc.](https://www.seiko.co.jp/news/holdings/2020/202012151600.html) (15 December 2020; effective 1 April 2021; both companies described as consolidated subsidiaries).
[^history]: [Seiko Time Creation, company chronology](https://www.seiko-stc.co.jp/company/history/) (1998 transfer of the sports timing business from Seiko Corporation, with the rename to Seiko Time Systems).
[^reseller]: Dealer listings: [Competitive Edge International](https://www.stopwatches.com/products/seiko-ps-110-electronic-starting-system-with-portable-speaker); [Morley Athletic Supply](https://morleyathletic.com/products/seiko-ps-110-electronic-starter-system-with-portable-speaker); [Scheels](https://www.scheels.com/p/seiko-ps-110-starter-system-with-speaker/37738-PS-110.html).
[^afn]: [AFN Sports, Seiko Track and Field Electronic Starting System](https://www.afnsports.com.my/product/306/SEIKO-TRACK--FIELD-ELECTRONIC-STARTING-SYSTEM.html) (a distributor listing optional SP-1200 loudspeakers).
[^ps110man]: [Seiko Time Creation, Electronic Starting System PS-110 Operating Manual](https://www.seiko-stc.co.jp/products/uploads/pdf/st_ps-110.pdf) (Japanese and English; no document number printed).
[^discidx]: [Seiko Time Creation, discontinued multi-timing products](https://www.seiko-stc.co.jp/support/discontinued_product/sports/multitiming/) (manufacturing periods for the PS-105, PS-107, PS-109 and PS-110).
[^rikujyo]: [Seiko Time Creation, Track and Field Systems Catalogue](https://www.seiko-stc.co.jp/products/uploads/pdf/s_rikujyo_c.pdf), p. 26 (the PS-110 with the PS-78 pistol, its tip strobe, and the PS-56).
[^jasf]: [Japan Swimming Federation, スポンサー](https://aquatics.or.jp/sponsor/) (listing Seiko as 公式計時パートナー, official timekeeping partner).
[^sw2001]: [Swimming World, FINA Knocks USA As "Sore Losers"; Time Runs Out for Seiko](https://www.swimmingworldmagazine.com/news/fina-knocks-usa-as-sore-losers-time-runs-out-for-seiko/) (28 July 2001).
[^wp2001]: [Wikipedia, Swimming at the 2001 World Aquatics Championships](https://en.wikipedia.org/wiki/Swimming_at_the_2001_World_Aquatics_Championships).
[^omega]: [World Aquatics, Omega](https://www.worldaquatics.com/partners/omega) ("OMEGA has been an official partner of FINA since 1973").
[^tr]: [Internet Archive, Seiko PS-1200TR, 18 August 2016 snapshot](http://web.archive.org/web/20160818212734if_/http://www.seiko-sts.co.jp/ch-h/products/sports/track-field-systems/track-field/ps-1200tr.html) (naming the optional SP-1200 loudspeaker).
