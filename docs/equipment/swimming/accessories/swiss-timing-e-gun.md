---
title: Swiss Timing e-gun
seoTitle: Swiss Timing e-gun electronic start pistol
description: >-
  The e-gun is a Swiss Timing electronic start pistol with a built-in flash. Its trigger starts the
  race through a StartTime IV or StartTime V start system.
updated: 2026-12-24
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Swiss Timing e-gun
infobox:
  - label: Manufacturer
    value: '[Swiss Timing](vendors/swiss-timing.md)'
  - label: Part number
    value: '`3481.704` (StartTime V generation); none published for the StartTime IV generation'
  - label: Type
    value: Electronic start pistol
  - label: Connection
    value: 7 m cable; 8-pin (StartTime IV) or 10-pin (StartTime V)
  - label: Flash
    value: 0.1 s; 360° horizontal, 90° vertical
  - label: Protection
    value: IP65 (StartTime IV generation); IP64 (StartTime V generation)
  - label: Dimensions
    value: 280 × 35 × 140 mm
  - label: Weight
    value: 1 kg (StartTime IV generation) or 820 g (StartTime V generation), with cable
  - label: Power
    value: 7–18 V DC from the start system
  - label: Introduced
    value: '2010'
  - label: Used with
    value: '[StartTime IV](equipment/swimming/starter/starttime-iv.md) or [StartTime V](equipment/swimming/starter/starttime-v.md), by generation'
  - label: Manual
    value: Swiss Timing 3481.560.02
    href: https://www.swisstiming.com/pdfs/3481.560.02.pdf
maintenance: none
---

<!--
Research notes, Swiss Timing e-gun. Stub created 2026-12-11; built out 2026-12-24.

Generations and numbers
  - StartTime IV generation: no article number of its own in any document read, only the package
    3481.901. StartTime V generation: 3481.704 (StartTime V manual, ASC3 sheet of July 2015, MOSTRAC
    manual of January 2025).
  - Incompatibility: the StartTime V datasheet (10-2015) says the V's gun and microphone unit do not
    suit the StartTime IV. It gives no reason and does not mention the reverse case (older gun on a
    StartTime V). The body sets out the documented connector differences without calling them the
    cause. Pins from section 4.2 of each manual: IV, UTG/UTS 8-pin, A/B RS485, C flash command
    (minus), D signal ground, E +12 V, F power ground, G/H audio; V, UTS 10-pin, A/B RS485, C/D
    flash control plus and minus, E +12 V, F ground, G/H audio, J/K unused.
  - The figure in the two manuals is the same photograph, so it cannot show whether the housings
    differ.

Discrepancies
  - Dimensions: 118 x 25 x 80 mm on the e-GUN sheet against 280 x 35 x 140 mm in the StartTime IV
    datasheet, both manuals and the MOSTRAC sheet. The odd figure equals the microphone unit's.
  - AVK Group (Austrian dealer, https://www.avkgroup.at/catalog/3481.931/) lists 3481.931 as a
    StartTime V but prints StartTime IV figures. Not used.
  - The StartTime IV manual v1.1 dates the e-gun's addition to 1 August 2011 and v1.0 to 5 May 2011,
    after the Vancouver Games of February 2010. The equipment at Vancouver may have been
    pre-production; not established.
  - e-GUN sheet date: code EGUN_3434_1303, PDF created 22 May 2013, file name 0913.
  - Swisswatches Magazine (July 2024) names short track and speed skating as the first events. Its
    passage on loudspeakers behind each block is about Omega's 1984 system, not the e-gun.
  - Quill & Pad and Wallpaper both give two seconds for the second pull; the manuals make it a
    setting with 4 s (athletics) and 19 s (speed skating) defaults.
  - French StartTime V manual 3481.560.01 dates v1.1 to 25/08/16 and v1.2 to 13/03/18, the English
    one to 08/04/16 and 12/03/18.

Swimming
  - No source was found that shows or states the e-gun in use at a swimming meet. Both manuals have a
    swimming preset and allow either trigger head. Swiss Timing's swimming page
    (https://www.swisstiming.com/sports/swimming) describes the starter's equipment without naming a
    model. World Aquatics' 2023 article on Omega in swimming describes a beep, no gun.

Patent: none found for the gun. US 8,992,386 B2 (Swiss Timing; Zanetta, Grimm, Galli; priority 7 June
2011) covers a starting block with force sensors and only names an electronic pistol as an example
of a start signal source.

Maintenance checked 2026-12-24: StartTime IV manual section 7 (fuses only), StartTime V manual section
7 (fuses only) and safety pages, e-GUN, StartTime IV, StartTime V and ASC3 datasheets, MOSTRAC manual.
None states a care task for the gun with a timing.

Not established: housing maker, flash type, price, dates of sale, whether 3481.704 is sold alone,
which generation of extension fits which gun beyond what the lists say. Refused automated access:
Smithsonian Magazine, Saudi Gazette. The Atlantic piece that Core77 credits was not found.

Sources
  - e-GUN datasheet EGUN_3434_1303 (held and online). StartTime IV datasheet 3481.0511-01 (held).
  - StartTime IV manual 3481.501.02 v1.1, August 2011, sections 1.1-1.4, 2.2, 3.4, 4.2, 5.1 (held).
  - StartTime V manual 3481.560.02 v1.2, March 2018, sections 1.3-1.10, 2.2, 3.3, 4.2, 5 (held and
    online). StartTime V datasheet 10-2015 (held and online).
  - ASC3 datasheet ASC3/07-2015, MOSTRAC datasheet of 21 February 2020 and MOSTRAC manual
    3508.500.02 v1.3, January 2025 (online, not held).
  - Popular Science, Core77, Quill & Pad, Swisswatches Magazine, read online 2026-12-24.
-->

The e-gun is an electronic start pistol made by
[Swiss Timing](../../../vendors/swiss-timing.md) of Corgémont, Switzerland. It fires no cartridge.
Pulling the trigger makes the attached start system play the start sound, fires a flash in the nose
of the gun, and starts the timing device with an electrical pulse.[^egunds] There are two generations, one for
the [StartTime IV](../starter/starttime-iv.md) and one, article `3481.704`, for the
[StartTime V](../starter/starttime-v.md).[^st4ds][^stvman] Swiss Timing sells it for several sports.
Both start systems have a swimming preset, but the published accounts of the gun in use concern
skating and athletics.[^st4man][^stvman][^quill][^popsci]

See the [start-systems overview](../starter/index.md) for how a start system works and the rules that
apply to every one.

## Role in the timing system

The e-gun is a trigger and a light. The start sound comes from the loudspeakers of the start system
it is plugged into. Swiss Timing introduced it to take the place of two items, the powder gun and the
transducer that picked up the shot.[^egunds] The company also points to import and security laws,
which it says make powder guns very hard or impossible to bring into most countries.[^st4ds][^stvds]

A start system runs with either the e-gun or the
[start and microphone unit](swiss-timing-start-microphone-unit.md), and the two share one socket.
Swiss Timing leaves the choice to the sport, the discipline and the customer.[^stvds][^stvman]

## History

Swiss Timing states that the gun was first used at the Vancouver Winter Olympic Games, held in
February 2010.[^egunds][^omega] Swisswatches Magazine names short track and speed skating as the first
events.[^swisswatches] The StartTime IV manual is later than the Games: its first version is dated May
2011, and the e-gun was added in version 1.1 of August 2011.[^st4man]

Press coverage in 2012 dealt with athletics. Popular Science reported that loudspeakers at an equal
distance from each runner replaced a single report heard first by the nearest one. It quoted Omega
Timing board member Peter Hürzeler on the choice of sound: "we program it to sound like a
pistol."[^popsci] Core77 wrote that a live pistol had earlier been wired to loudspeakers, and that
runners still reacted to the shot itself.[^core77] For the 2014 Winter Games in Sochi, Quill & Pad
reported five of the electronic pistols for speed skating and short track.[^quill]

The StartTime V generation followed in 2015, the year of the first StartTime V manual.[^stvman] In July
2015 Swiss Timing also listed the `3481.704` gun in its [ASC3](../starter/swiss-timing-asc3.md)
false-start detection cabinet for athletics, and it is part of the later
[MOSTRAC](../starter/swiss-timing-mostrac.md) athletics kit.[^asc3][^mostrac]

## Design and construction

The gun is a red, closed-loop handle with a black trigger inside the loop and a clear nose that holds
the flash and four indicator lights. The cable leaves the base of the grip, beside two jacks for an
external microphone and headphones.[^st4man][^stvman]

| Light | Meaning |
|---|---|
| TALK (blue) | Audio channel selected with the keypads |
| READY 1 | Main timing device ready |
| READY 2 | Backup timing device ready |
| FLASH CHARGE (red) | Steady while the flash recharges; flashing in TEST mode |

Swiss Timing gives the flash a duration of 0.1 s, a spread of 360° horizontally and 90° vertically,
and a visibility of more than 200 m in sunlight.[^egunds][^stvman] The gun has no battery listed and
takes 7–18 V DC through its cable.[^st4ds][^stvman]

## Operation

The starter speaks through a headset plugged into the gun and works the audio with keypads on its
sides. One press selects SPEAK, and pressing both keypads together selects TEST, in which the StartTime
V manual says the shot sound is left out. The StartTime IV gun has a third mode, TEL: two quick
presses route the starter's voice to the Swiss Timing telephone line. The StartTime V manual has no TEL
mode.[^st4man][^stvman]

When a timer is connected, for example the [Quantum](../timers/quantum.md), the starter waits for the
READY light before pulling the trigger. If the start system is set to require that signal, the timing
room can hold back a start until it is ready.[^st4man]

A second pull within a set time plays the false-start sound.[^egunds] The time is a setting on the
start system, not on the gun. Quill & Pad gave it as two seconds at Sochi, while the factory values in
the table below are longer.[^quill]

### Presets by sport

This table compares the factory settings that decide what the trigger does.[^st4man][^stvman]

| Setting | Athletics | Swimming | Speed skating |
|---|---|---|---|
| Start sound, both systems | BANG | BIP | BANG |
| False-start sound, StartTime IV | BANG | BEEP, 4 times | WHISTLE |
| False-start sound, StartTime V | BANG | Off | WHISTLE |
| Time for the second pull, StartTime IV | 4 s | 4 s | 19 s |
| Time for the second pull, StartTime V | 4 s | None | 19 s |

On a StartTime V left at its swimming preset, a second pull therefore gives no recall sound. The
[Wireless Recaller](swiss-timing-wireless-recaller.md), a radio handset with the same outline as the
e-gun, is documented for athletics, speed skating and the custom setting, and not for
swimming.[^stvman]

## Use in swimming

Swiss Timing's documents allow the e-gun in swimming but do not describe a meet at which it was
used. World Aquatics' equipment rules require a microphone for the starter and, where a pistol is
used, a transducer with it. Both must feed a loudspeaker at every starting block.[^wacr] The rules do
not mention an electronic pistol that has no report. With the e-gun, the spoken commands come from the
headset and the start system generates the start sound. Both go to that system's
loudspeakers.[^stvman]

## Connection to the start system

The gun's 7 m cable plugs into the GUN/MICRO socket of the StartTime IV or the E-GUN / MICRO socket of
the StartTime V.[^st4man][^stvman] The StartTime V detects whether a gun or a microphone unit is
attached.[^stvman]

Swiss Timing states that the StartTime V's e-gun does not work with the StartTime IV, without giving a
reason. It does not say whether the older gun works on a StartTime V.[^stvds] The manuals show that the
two sockets differ:[^st4man][^stvman]

| Pins | StartTime IV | StartTime V |
|---|---|---|
| Connector | UTG/UTS, 8-pin | UTS, 10-pin |
| A, B | RS485 data | RS485 data |
| C | Flash command, negative | Flash control, positive |
| D | Signal ground | Flash control, negative |
| E, F | +12 V DC and ground | +12 V DC and ground |
| G, H | Audio | Audio |
| J, K | Not present | Not used |

Two 20 m extensions are listed. The e-GUN datasheet offers the
[`1893.020`](swiss-timing-1893-020-extension-cable.md) for use with the StartTime IV, and the ASC3
datasheet offers the [`1929.020`](swiss-timing-1929-020-extension-cable.md) with the `3481.704`
gun.[^egunds][^asc3]

## Care and maintenance

Neither manual gives a care schedule for the e-gun. Their general precautions say to keep the equipment
away from splashes, rain and strong sun, although the gun itself is rated IP65 or IP64. Repairs are
left to qualified personnel, and a unit supplied with a reusable case is to travel in
it.[^st4man][^stvman]

## Specifications

The two generations have the same published size, cable length and flash.[^st4ds][^stvman]

| | StartTime IV generation | StartTime V generation |
|---|---|---|
| Dimensions | 280 × 35 × 140 mm | 280 × 35 × 140 mm |
| Weight with cable | 1 kg | 820 g |
| Weight without cable | 350 g | Not stated |
| Cable | 7 m | 7 m |
| Supply | 7–18 V DC | 7–18 V DC |
| Current at 12 V DC | 1.6 A maximum; 10 mA standby, flash charged | Not stated |
| Flash | 0.1 s; visible beyond 200 m in sunlight | 0.1 s; visible beyond 200 m in sunlight |
| Flash spread | 360° horizontal, 90° vertical | 360° horizontal, 90° vertical |
| Operating temperature | 0 to +50 °C | −10 to +50 °C |
| Storage temperature | −20 to +70 °C | −20 to +70 °C |
| Protection | IP65 | IP64 |
| Certifications | CE, RoHS | CE, RoHS |

The e-GUN datasheet prints different dimensions, 118 × 25 × 80 mm.[^egunds] Those are the figures the
StartTime IV datasheet gives for the microphone unit, and that datasheet and both manuals give the
gun as 280 × 35 × 140 mm.[^st4ds][^st4man][^stvman] This article uses the larger figure.

## Part numbers and accessories

This section lists the packages that include the gun and the items named for use with it.

| Item | Part number | Source |
|---|---|---|
| StartTime IV with e-gun, charger and headset | `3481.901` | e-GUN datasheet[^egunds] |
| StartTime V with e-gun | `3481.931` | StartTime V datasheet[^stvds] |
| E-gun, StartTime V generation | `3481.704` | StartTime V manual[^stvman] |
| [Starter headset, one ear](swiss-timing-starter-headsets.md) | `3481.981`; `3431.921` on the e-GUN datasheet | StartTime IV datasheet[^st4ds][^egunds] |
| [Starter telephone, two ears](swiss-timing-starter-headsets.md) | `3481.982` | StartTime IV datasheet[^st4ds] |
| [Headset](swiss-timing-9051-8155-headset.md) | `9051.8155` | StartTime V manual[^stvman] |
| [Headset with microphone](swiss-timing-9051-8162-headset.md) | `9051.8162` | MOSTRAC manual[^mostrac] |
| [Transportation case](../../common/accessories/swiss-timing-9072-6001-case.md) | `9072.6001` | StartTime V manual[^stvman] |
| [Transportation case](../../common/accessories/swiss-timing-9072-6012-case.md) | `9072.6012` | MOSTRAC manual[^mostrac] |
| [20 m extension, StartTime IV](swiss-timing-1893-020-extension-cable.md) | `1893.020` | e-GUN datasheet[^egunds] |
| [20 m extension, ASC3](swiss-timing-1929-020-extension-cable.md) | `1929.020` | ASC3 datasheet[^asc3] |

## See also

- [Start and microphone unit](swiss-timing-start-microphone-unit.md): the trigger head used in place of the e-gun
- [Wireless Recaller](swiss-timing-wireless-recaller.md): the radio handset for calling false starts
- [StartTime IV](../starter/starttime-iv.md) and [StartTime V](../starter/starttime-v.md): the start systems it plugs into
- [Start systems](../starter/index.md): the start-systems overview
- [Cables and accessories](index.md): the accessories overview
- [Swiss Timing](../../../vendors/swiss-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^egunds]: [Swiss Timing, e-GUN Electronic Starting System datasheet](https://www.swisstiming.com/pdfs/DOCM_MS_EgunStartingSystem_0913_EN.pdf) (EGUN_3434_1303, 2013).
[^st4ds]: Swiss Timing, StartTime IV Electronic Starting Device datasheet (document 3481.0511-01).
[^st4man]: Swiss Timing, E-Gun / StartTime IV User's Manual (3481.501.02, Version 1.1, August 2011).
[^stvds]: [Swiss Timing, StartTime V Electronic Starting Device datasheet](https://www.swisstiming.com/pdfs/DOCM_MS_StartTimeV_1015_EN.pdf) (October 2015).
[^stvman]: [Swiss Timing, StartTime V User's Manual](https://www.swisstiming.com/pdfs/3481.560.02.pdf) (3481.560.02, Version 1.2, March 2018).
[^asc3]: [Swiss Timing, ASC3 False Start Detection System datasheet](https://www.swisstiming.com/pdfs/DOCM_AT_ASC3_FalseStartDetectionSystem_0715_EN.pdf) (July 2015).
[^mostrac]: [Swiss Timing, MOSTRAC User's Manual](https://www.swisstiming.com/pdfs/3508.500.02.pdf) (3508.500.02, Version 1.3, January 2025), section 1.1.
[^omega]: [Omega, Endgame for the Starting Pistol](https://www.omegawatches.com/chronicle/2010-endgame-for-the-starting-pistol) (Vancouver 2010).
[^swisswatches]: [Swisswatches Magazine, To a Millionth of a Second](https://swisswatches-magazine.com/omegas-timekeeping-lab/) (July 2024).
[^popsci]: [Popular Science, The Fully Electronic, Futuristic Starting Gun](https://www.popsci.com/technology/article/2012-07/electronic-futuristic-starting-gun-eliminates-advantages-races/) (August 2012).
[^core77]: [Core77, Omega's Olympic Electronic Starting Pistol Redesign](https://www.core77.com/posts/23073/omegas-olympic-electronic-starting-pistol-redesign-23073) (August 2012).
[^quill]: [Quill & Pad, How Omega Masters the World of Sports Timing in Sochi](https://quillandpad.com/2014/02/12/how-omega-masters-the-world-of-sports-timing-in-sochi/) (February 2014).
[^wacr]: [World Aquatics, Competition Regulations](https://resources.fina.org/fina/document/2026/02/18/e6815ecc-06d9-4f0b-98e9-4c441cf5e6a3/2026-02-18_World-Aquatics_CR-Final.pdf), Part Two, Swimming Rules, starting devices.
