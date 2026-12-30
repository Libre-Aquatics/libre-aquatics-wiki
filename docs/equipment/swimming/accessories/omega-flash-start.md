---
title: OMEGA Flash Start
seoTitle: OMEGA Flash Start LED start light
description: >-
  The OMEGA Flash Start is a Swiss Timing LED light that flashes when a race starts, as a signal for
  deaf swimmers and swimmers who are hard of hearing.
updated: 2026-12-29
tags:
  - Equipment
  - Timing
  - Swimming
  - Para-aquatics
infoboxTitle: OMEGA Flash Start
infobox:
  - label: Manufacturer
    value: '[Swiss Timing](vendors/swiss-timing.md)'
  - label: Part number
    value: '`3481.951.25` (25 m cable), `3481.951.05` (additional flash, 5 m cable); `3399.951` on the StartTime IV datasheet'
  - label: Type
    value: LED start light
  - label: Connection
    value: Tuchel 4-pin in and out, up to 10 in series
  - label: Protection
    value: IP65
  - label: Dimensions
    value: 105 × 124 × 68 mm
  - label: Weight
    value: 0.51 kg, without cable
  - label: Power
    value: 10–18 V DC from the start system
  - label: Used with
    value: 'StartTime [II](equipment/swimming/starter/starttime-ii.md), [III](equipment/swimming/starter/starttime-iii.md), [IV](equipment/swimming/starter/starttime-iv.md) and [V](equipment/swimming/starter/starttime-v.md)'
  - label: Manual
    value: Swiss Timing 3481.502
    href: https://www.swisstiming.com/pdfs/3481.502.pdf
  - label: Datasheet
    value: April 2014
    href: https://www.swisstiming.com/pdfs/DOCM_AQ_FlashLight_0414_EN.pdf
maintenance:
  - task: Unplug the flash from the StartTime
    intervals: [after-use]
    cite: [manual]
---

<!--
Research notes, OMEGA Flash Start. Stub created 2026-12-11 from the part list on starttime-v.md; built out 2026-12-29.

Held under sources/vendors/swiss-timing/start-systems/: Flash Start datasheet (file DOCM_AQ_FlashLight_0414_EN, PDF dated 22 April
2014); LED Flash manual 3481.502 v1.1 (two copies with the same text; the publisher's current file matches the one marked alt);
StartTime II, III, IV and V manuals; StartTime IV and V datasheets. The drawings of the manual and the datasheet were viewed.

Identity of the manual: it prints neither the product name nor an article number. The datasheet gives the same weight, size,
supply, pulse, temperatures and IP rating under the name Flash Start and number 3481.951.25, and both show the same white box with a
dome. This settles the match, which was only inferred on the stub.

Part numbers:
- 3481.951.05 is a further flash with a 5 m cable (Flash Start datasheet). The StartTime V datasheet only calls it a version
  with extension cable, which the stub had read as a cable option.
- 3399.951 is on the undated StartTime IV datasheet and on the page of the Australian distributor for the StartTime V. No
  document links it to 3481.951.25, and no difference in hardware is described.
- AVK Group lists 3481.951 without a suffix, with FINA approval, and a tripod and ball head as options.

Drawings in the manual (not in the text extraction): p. 3, one flash beside the pool, on the left or right, ahead of the blocks, or one behind each
of lanes 0 to 9; p. 4, cable 1865.025 from the StartTime to the first flash, 100 m limit for the whole run, cap on the free socket of the
last flash; p. 7, dimensions. 25 m plus nine cables of 5 m is 70 m, worked out here.

Contact setting: jumper J2 in the StartTime II; menus in the III and IV; the V has one setting for its contacts, N.O. in each factory
setup. The factory value of the flash output in the III and IV is not legible in the text extractions.

Maintenance: the manual says to unplug the flash after the event and before storage, which is the one task with a time. Drying it
when wet and keeping it from water and sun have no interval.

Other findings: at the 2015 World Deaf Swimming Championships in San Antonio every lane had lights in three colors, one for each stage of
the start (Sports Illustrated Kids). The maker is not named, and it is not the Flash Start, which has one function.

Not found: introduction date; LED type, color and brightness; price; a named meet that used it; whether it is still sold (the 2015
StartTime V datasheet is the latest Swiss Timing sheet that lists it, and the March 2018 manual still does).
-->

The OMEGA Flash Start is an LED light that flashes at the instant a race starts. [Swiss
Timing](../../../vendors/swiss-timing.md) makes it as an addition to its StartTime [start systems](../starter/index.md), giving
deaf athletes, and athletes who are hard of hearing, a visible signal.[^stvds] It is powered and fired by the start
system.[^ds] One unit can serve the pool, or up to ten can be linked so that each lane has its own.[^manual]

## Role in the timing system

A StartTime already has a flash built into its case. Swiss Timing's manuals offer a separate one because it can be placed near
the athlete who needs it.[^st2][^stvman] The main start system plays the tone, fires the flash and sends the start pulse to the timer
together.[^stvman]

The company also presents the light as useful to swimmers in earplugs and to spectators in a noisy venue.[^ds][^manual] The
manual describes it as an addition to the start sound and not a substitute for it.[^manual]

## Design and construction

The unit is a white box, 105 mm square and 68 mm high, with a milky white dome over the light and four feet
underneath. Two sockets on one side bring the depth to 124 mm.[^manual] When it lies flat, the light can be seen from all
directions.[^ds] A [ball head](swiss-timing-3481-751-ball-head.md) and a [tripod](swiss-timing-9051-6336-tripod.md) are
options, and the datasheet pictures the box on a tripod with the dome facing sideways.[^ds]

The flash follows the start pulse by no more than 1 ms and lasts up to 100 ms.[^ds] The documents describe a single flash at the start and
mention no light for the commands that come before it.[^ds][^manual]

## Positioning

The manual draws two arrangements:[^manual]

- One flash beside the pool, a short way ahead of the blocks, where it can be seen from every lane. It can be on either side.
- A chain of ten, with one behind each block from lane 0 to lane 9.

## Connection to the start system

The first flash plugs into the FLASH output of the StartTime. The manual's drawing shows a [`1865.025`](quantum-start-cable.md)
cable for this.[^manual] Each unit has a male and a female 4-pin Tuchel socket, so the next flash connects to the one before
it. The free socket on the last unit is closed with its cap.[^manual]

| Pin | Male socket (in) | Female socket (out) |
|---|---|---|
| 1 | +12 V | +12 V |
| 2 | Signal in, positive | Signal out, positive |
| 3 | Signal in, negative | Signal out, negative |
| Ground | 0 V | 0 V |

Source: the manual.[^manual]

The limit for the whole run is 100 m.[^ds][^manual] Ten units on the supplied cables, one of 25 m and nine of 5 m, take up 70 m.

### Output setting

The flash works only from a StartTime whose flash output is set to normally open. The pulse has to last at least 50 ms and
must not exceed 100 ms. According to the manual, the wrong setting or a longer pulse can ruin the unit.[^manual]

The setting is made differently on each model:

- [StartTime II](../starter/starttime-ii.md): jumper J2 on the circuit board.[^st2]
- [StartTime III](../starter/starttime-iii.md) and [StartTime IV](../starter/starttime-iv.md): the Flash Output item in the setup
  menu.[^st3][^st4man]
- [StartTime V](../starter/starttime-v.md): the Contacts item, which is normally open in the factory setups.[^stvman]

If a flash does not light, the manual says to check its connection and how much charge the StartTime battery has.[^manual]

## Governing-body requirements

World Para Swimming rules call for a start light whenever an athlete has a hearing impairment. Under its facility rules the light should be
at that athlete's starting platform, in a position that suits the athlete and is also visible to the referee and starter.[^wps]

USA Swimming and the NCAA accept a strobe light, arm signals from the starter, or both.[^usas][^ncaa] For the strobe of the start system
itself, USA Swimming gives a position on the starter's side, about 15 ft ahead of the starting end.[^usas] In backstroke the
light should be where swimmers can see it without turning their heads.[^usas]

The NCAA also permits lights that reproduce the earlier signals of the referee and starter, as an addition to arm signals. Such a system
has to be integrated with the automatic timing.[^ncaa] The Flash Start has no documented function of this kind.

The dealer AVK Group describes the light as FINA approved, without naming a certificate.[^avk] The [start systems
overview](../starter/index.md#governing-body-requirements) covers the rules for start equipment.

## Care and maintenance

The manual says to unplug the flash after the event and before it is stored, and to dry it if it gets wet. It should be kept away from
splashes, rain and direct sun, although its housing is rated IP65.[^manual] There are no parts inside for the user to service.[^manual]

## Specifications

| Specification | Value |
|---|---|
| Dimensions | 105 × 124 × 68 mm, with sockets |
| Weight | 0.51 kg, without cable |
| Housing | White, with a milky white dome[^manual] |
| Supply | 10–18 V DC, from the StartTime only |
| Current | 500 mA maximum in the flash; 25 mA minimum load[^manual] |
| Start pulse | Normally open contact, 50–100 ms[^manual] |
| Delay | 1 ms or less |
| Flash duration | 100 ms maximum |
| Units in series | Up to 10 |
| Total cable length | 100 m maximum |
| Operating temperature | 0 to +50 °C |
| Storage temperature | -10 to +60 °C |
| Protection | IP65 |

Except where noted, the figures are from the April 2014 datasheet.[^ds]

## Documentation discrepancies

- Start systems: the 2014 datasheet names only the StartTime IV as the driver. The July 2015 manual covers the StartTime II to V.[^ds][^manual]
- `3481.951.05`: an additional flash with a 5 m cable on the Flash Start datasheet, and a Flash Start "with extension cable" on the StartTime V
  datasheet.[^ds][^stvds]
- `3399.951`: the number on the StartTime IV datasheet, also with a 25 m cable. An Australian distributor uses it with the StartTime V
  too.[^st4ds][^ast] No document explains how it relates to `3481.951.25`.
- Name: the manual is titled LED Flash and does not use the name Flash Start. Its figures match the datasheet.[^ds][^manual]

## Part numbers and accessories

| Part | Description |
|---|---|
| `3481.951.25` | Flash Start with 25 m cable |
| `3481.951.05` | Additional flash with 5 m cable |
| `3399.951` | Flash Start with 25 m cable, StartTime IV datasheet[^st4ds] |
| [`3481.751`](swiss-timing-3481-751-ball-head.md) | Ball head |
| [`9051.6336`](swiss-timing-9051-6336-tripod.md) | Tripod, for loads up to 2.5 kg |
| [`1865.025`](quantum-start-cable.md) | Cable from the StartTime to the first flash[^manual] |

Except where noted, the numbers are from the April 2014 datasheet.[^ds]

## See also

- [StartTime V](../starter/starttime-v.md): the latest StartTime listed with the flash
- [E-gun](swiss-timing-e-gun.md): the Swiss Timing start pistol, which has its own flash
- [ALGE FLASH XL](alge-flash-xl.md): a start light from another manufacturer
- [Start systems](../starter/index.md): the start-systems overview
- [Cables and accessories](index.md): the accessories overview
- [Swiss Timing](../../../vendors/swiss-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^ds]: [Swiss Timing, Flash Start LED Starting Signal datasheet](https://www.swisstiming.com/pdfs/DOCM_AQ_FlashLight_0414_EN.pdf) (April 2014).
[^manual]: [Swiss Timing, LED Flash User's Manual](https://www.swisstiming.com/pdfs/3481.502.pdf) (3481.502, Version 1.1, July 2015).
[^stvds]: [Swiss Timing, StartTime V Electronic Starting Device datasheet](https://www.swisstiming.com/pdfs/DOCM_MS_StartTimeV_1015_EN.pdf) (October 2015).
[^stvman]: [Swiss Timing, StartTime V User's Manual](https://www.swisstiming.com/pdfs/3481.560.02.pdf) (3481.560.02, Version 1.2, March 2018).
[^st2]: Swiss Timing, StartTime II User's Manual (3399.502.02), sections 3.3 and 6.1.
[^st3]: Swiss Timing, StartTime III User's Manual (3399.504.02, Version 1.1, August 2009), section 3.3.2.
[^st4man]: Swiss Timing, E-Gun / StartTime IV User's Manual (3481.501.02, Version 1.1, August 2011), section 3.4.3.
[^st4ds]: Swiss Timing, StartTime IV Electronic Starting Device datasheet (document 3481.0511-01).
[^avk]: [AVK Group, Flash LED Starting Signal](https://www.avkgroup.at/catalog/3481.951/) (dealer page, December 2026).
[^ast]: [Australasia Sports Timing, StartTime V](https://www.sportstiming.com.au/shop/Aquatic+Sports/Swimming/Starttime+V+-+Electronic+Starting+Device?sku=STARTTIME.html) (distributor page, December 2026).
[^wps]: [World Para Swimming, Rules and Regulations](https://www.paralympic.org/sites/default/files/2026-01/2025_12_06_World%20Para%20Swimming%20Rules%20and%20Regulations%201%20February%202026%20-FINAL%20_0.pdf) (February 2026), 11.1.6 and facilities 1.4.4.3.
[^usas]: [USA Swimming, 2026 Rules and Regulations](https://www.usaswimming.org/rulebook), 103.18 and 105.3.
[^ncaa]: [NCAA, Swimming and Diving Rules Book 2025–26 and 2026–27](https://ncaaorg.s3.amazonaws.com/championships/sports/swimdive/rules/PRXSW_RulesBook.pdf), Rule 2, Section 1, Art. 1, pp. 21–22.
