---
title: ALGE SPA2 and SPP2 lane speakers
description: >-
  The SPA2 and SPP2 are ALGE-Timing lane speakers for swimming starts. The battery-backed
  SPA2 drives one passive SPP2 beside the next lane.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: SPA2 and SPP2
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`SPA2`, `SPP2`'
  - label: Type
    value: 'Lane speakers, active and passive'
  - label: Connection
    value: '[`201-07`](equipment/swimming/accessories/alge-cable-201.md) between active units; 3.5 m passive-speaker lead'
  - label: Output
    value: 'SPA2: 2 × 10 W maximum (2024 manual), 2 × 20 W (2023 manual); SPP2: 25 W at 4 Ω (product page)'
  - label: Dimensions
    value: '193 × 188 × 156 mm (product pages); 250 × 180 × 180 mm (manual, `SPA2`)'
  - label: Weight
    value: '3 kg (`SPA2`); 3222 g (`SPP2`)'
  - label: Power
    value: '12 V, 2.2 Ah battery in the `SPA2`, charged by the TM-SWIM'
  - label: Status
    value: Listed by ALGE-Timing and distributors
  - label: Manual
    value: Swimming Timing System, E24-08-29
    href: 'https://alge-timing.com/downloads/userGuides/Swimming-BE.pdf'
maintenance:
  - task: Inspect the plugs and connections, and have damaged leads replaced immediately by an authorised electrician
    intervals: [before-use]
    cite: [manual]
  - task: Recharge the internal battery through the TM-SWIM
    intervals: [three-monthly]
    cite: [manual]
    when: SPA2 units while the system is out of use
---

<!--
Research notes, ALGE SPA2 and SPP2 lane speakers. Surfaced 2026-11-04 while building out
alge-tm-swim.md; expanded 2026-12-31.

Sources and verified findings:
- Swimming Timing System manual E24-08-29, 48 pp., held in
  sources/vendors/alge-timing/timers-consoles/. Complete extraction read;
  checked again at pp2/15/26/27/40 and rendered pp16/17/26/40 for this article.
  https://alge-timing.com/downloads/userGuides/Swimming-BE.pdf
  Section 2 places active units behind odd lanes and passive units behind even lanes; cable
  201-07 joins active units and fixed leads join passive speakers. Section 5.10 names SPA2
  explicitly in its technical table: 250 × 180 × 180 mm, 3 kg, 12 V/2.2 Ah, powder-coated steel
  1.4404, maximum output 2 × 10 W. One SPP2 per SPA2. Active units form a chain from TM-SWIM
  on SWSPAn cable sets; console mains power maintains their charge. The text says in series;
  this describes the chain, not a verified circuit diagram for the speaker voice coils.
  The p15 text puts SPA behind odd lanes, but the p16 and p17 diagrams label SPA behind even
  lanes at the start end (p16 turn end: odd). P16 note requires speakers at both ends of a 50 m pool; p17 draws two end chains. Connector
  locking rings receive light finger tightening, not a tool torque. P26 screenshot shows
  1800 Hz, speaker length 20 and headset length 50; screenshot units are seconds, p27 text
  gives tenths. No duration is inferred. Controls belong to SwimTime/TM-SWIM, not the speaker.
  Care: dry cloth and silicone grease for contacts without a fixed period; recharge idle
  batteries every three months. General p2 requires plug/connection checks before use and
  immediate replacement of damaged leads by an authorised electrician. No battery part number,
  running time, charging duration or replacement period found.
- https://alge-timing.com/en/product/2230/spa2
  Verified active amplifier, 12 V/2.2 Ah internal battery, splash resistance, powder-coated
  steel identified as 1.4004, 193 × 188 × 156 mm, 3000 g, charging via console on mains.
  Explicit warning against mixing older SPA with SPA2. Lists 201-07, SPP2 and cable sets.
- https://alge-timing.com/en/product/2231/spp2
  Verified passive version with 3.5 m banana-plug cable, 25 W at 4 ohms, same page dimensions
  and steel grade as SPA2, 3222 g. Explicit warning against mixing older SPP with SPP2.
  Lists KT201Z10. It is not an active amplifier despite the page's informal use of amplifies.
- The Specialist for Swimming, V1.113, 16 pp., PDF metadata 2 September 2013, complete text read.
  https://www.freker.se/dokument/ALGE%20Swimming-KE-1.PDF
  P8 names SPA/SPP without suffix 2, with gel-cell and amplifier in SPA and one SPP per SPA.
  The held extraction is Windows-1252; no bulk regeneration performed. Separate older-speaker
  stub added. This catalogue does not establish an SPA2 introduction date or interchangeability.
- https://alge-timing.com/en/product/2298/swspa10
  Verified ten-lane speaker set: four 201-07 and one KT201Z10. Page describes turn-end use and
  suggests 201-20 is often sufficient on the start side. Says set suits SPA and SPA2; cable
  compatibility does not override speaker-generation warnings. Current cable-set page
  https://alge-timing.com/en/product/2216/cable-set lists 4/6/8/10-lane choices.
- https://alge-timing.com/en/product/2115/kt201z10
  Verified 100 m reel for TM-SWIM to turn-side speakers; Amphenol F/M connector labels;
  350 × 310 × 230 mm, 10200 g. Exact connector series and pinout not given; own stub added.
- https://alge-timing.com/en/product/2073/201-07
  Verified 7 m, Amphenol F plugs, 674 g, suitable for SPA and SPA2. The cable-family stub
  records 201-07 and 201-20.
- https://shop.timingireland.ie/products/spp2-passive-speaker-alge-timing
  Retailer's own listing verifies separate distribution under SKU SPP2. Its description repeats
  manufacturer specifications; it is not an independent performance test. Stock text conflicts
  with generic availability labels; no stock or price claim used in the article.

Discrepancies: product pages give other SPA2 dimensions and steel grade than the manual.
The original stub guessed a steel-grade typo; no source identifies which value is wrong,
so that guess has been removed. SPP2's 25 W load rating and SPA2's 2 × 10 W amplifier output
describe different components and are not treated as a numerical contradiction.
The earlier manual, Version 23-11-02, 40 pp., https://alge-timing.com/downloads/userGuides/swimming-TMS_ADE.pdf,
p12 gives the SPA2 2 × 20 W, 1.4004 steel, 250 × 180 × 180 mm and 3 kg. Its speaker, trolley, touchpad
and P6-8 entries were read, not the whole document. Sources are manufacturer-led; no independent acoustic
test, speaker driver manufacturer, frequency response, SPL, IP rating, launch date, or evidence
of compatibility with other timing brands was established.
-->

The SPA2 and SPP2 are lane speakers made by [ALGE-Timing](../../../vendors/alge-timing.md) for
the [TM-SWIM](../timers/alge-tm-swim.md) swimming timing system. Each SPA2 contains an amplifier
and rechargeable battery and can drive one passive SPP2. The pair carries the starter's voice
and the start tone to two neighbouring lanes.[^manual][^spa][^spp]

## Role in the timing system

ALGE's setup places an SPA2 behind each odd-numbered lane and an SPP2 behind the next
even-numbered lane. The active units connect in a chain to the timing console, while each
passive unit connects to its active partner.[^manual] The manual's two system diagrams differ from
that text, labelling the active speakers behind the even-numbered lanes at the start
end.[^manual] The system diagram specifies speakers
at both ends for a 50 m pool; the double-sided competition diagram shows a separate chain at
each end.[^manual]

The [external-speakers overview](index.md) covers the shared acoustic role of lane speakers.
Each SPA2 provides the amplification and battery power for its own pair of lanes.[^spa]

## Design and construction

The SPA2 contains a 12 V, 2.2 Ah battery and an amplifier rated in the swimming-system manual
at a maximum of 2 × 10 W. Its SPP2 partner is a passive speaker rated on the product page at
25 W and 4 Ω.[^manual][^spp] These ratings describe the amplifier and its connected speaker,
respectively. ALGE's November 2023 manual rates the SPA2 amplifier higher, at 2 × 20 W.[^manual23]

ALGE describes both enclosures as resistant to splashes and made of powder-coated stainless
steel. Its product pages and the 2023 manual identify the steel as 1.4004, whereas the 2024 manual
specifies 1.4404 for the SPA2.[^spa][^spp][^manual23][^manual]

## Earlier SPA and SPP speakers

ALGE's 2013 swimming catalogue lists [SPA and SPP](alge-spa-spp.md) speakers with the same
active/passive arrangement and a gel-cell battery in the SPA.[^catalogue] The current product
pages explicitly exclude mixing the older SPA with SPA2 units, or the older SPP with SPP2
units.[^spa][^spp] The catalogue does not establish when the second generation was introduced.
Timing Ireland also lists the SPP2 separately under that model code.[^dealer]

## Installation and connection to the timer

The manual identifies cable [`201-07`](../accessories/alge-cable-201.md) for the links between
active speakers. The SPP2 has a fixed 3.5 m lead ending in banana plugs for connection to its
SPA2.[^manual][^spp] ALGE specifies light finger tightening for the system's screw-locking
connectors.[^manual]

The [`SWSPA10`](../deck-cabling/alge-swim-cable-sets.md) ten-lane speaker set combines four
201-07 cables with a [`KT201Z10`](../accessories/alge-kt201z10.md) reel. ALGE describes this set
principally for the turn end and says a [`201-20`](../accessories/alge-cable-201.md) cable is
usually sufficient for the link at the start end.[^set] The reel carries 100 m of cable between
the console and the turn-end speakers.[^reel]

## Operation and charging

Mains power to the TM-SWIM enables charging of the connected SPA2 batteries.[^manual] In
[SwimTime](../../../software/meet-management/swimtime.md), the advanced settings control the
start signal's frequency and duration.[^manual] The screenshot gives a frequency setting of
1800 Hz. Duration uses inconsistent units between the screenshot and the text; the
[TM-SWIM](../timers/alge-tm-swim.md) page documents the difference.[^manual]

## Care and maintenance

ALGE requires inspection of the plugs and connections before use. An authorised electrician
must replace damaged leads immediately.[^manual]

For the speakers, ALGE specifies occasional wiping with a dry cloth and light greasing of the
contacts with silicone grease to limit corrosion. It gives no fixed interval for either task. During
storage, the SPA2 batteries require recharging every three months through the
TM-SWIM.[^manual]

## Specifications

The technical table in the 2024 manual names the SPA2; the product pages provide separate figures
for both models.[^manual][^spa][^spp]

| Item | SPA2 | SPP2 |
|---|---|---|
| Function | Active speaker with amplifier | Passive speaker driven by SPA2 |
| Battery | 12 V, 2.2 Ah | Not specified for passive unit |
| Rating | 2 × 10 W maximum amplifier output (2024 manual); 2 × 20 W (2023 manual) | 25 W at 4 Ω |
| Dimensions, product pages | 193 × 188 × 156 mm | 193 × 188 × 156 mm |
| Dimensions, manual | 250 × 180 × 180 mm | No separate dimensions |
| Weight, product pages | 3000 g | 3222 g |
| Weight, manual | 3 kg | No separate weight |
| Steel grade, product pages | 1.4004 | 1.4004 |
| Steel grade, 2024 manual | 1.4404 | No separate grade |
| Connection | Chained to TM-SWIM; one passive output | Fixed 3.5 m lead with banana plugs |

The 2023 and 2024 manuals both give the larger enclosure dimensions, and only for the
SPA2.[^manual23][^manual]

## Part numbers and accessories

This section lists the speakers and their named wiring accessories.

| Part | Description |
|---|---|
| `SPA2` | Active lane speaker with battery and amplifier[^spa] |
| `SPP2` | Passive lane speaker for an SPA2[^spp] |
| [`201-07`](../accessories/alge-cable-201.md) | 7 m cable between active speakers[^manual][^cable] |
| [`201-20`](../accessories/alge-cable-201.md) | Console-to-speaker cable suggested for the start end[^set] |
| [`KT201Z10`](../accessories/alge-kt201z10.md) | 100 m speaker-cable reel[^reel] |
| [`SWSPA10`](../deck-cabling/alge-swim-cable-sets.md) | Ten-lane speaker wiring set[^set] |

## See also

- [ALGE SPA and SPP lane speakers](alge-spa-spp.md): the older generation
- [External speakers](index.md): the external-speakers overview
- [TM-SWIM](../timers/alge-tm-swim.md): the timing console that supplies audio and charging
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [ALGE-Timing, Swimming Timing System](https://alge-timing.com/downloads/userGuides/Swimming-BE.pdf) (E24-08-29), §§2, 5.10.
[^manual23]: [ALGE-Timing, aquatics timing manual](https://alge-timing.com/downloads/userGuides/swimming-TMS_ADE.pdf) (Version 23-11-02), §3.1.1.10.
[^spa]: [ALGE-Timing, SPA2](https://alge-timing.com/en/product/2230/spa2).
[^spp]: [ALGE-Timing, SPP2](https://alge-timing.com/en/product/2231/spp2).
[^catalogue]: [ALGE-Timing, The Specialist for Swimming](https://www.freker.se/dokument/ALGE%20Swimming-KE-1.PDF) (V1.113, 2013), p. 8.
[^dealer]: [Timing Ireland, SPP2 passive speaker](https://shop.timingireland.ie/products/spp2-passive-speaker-alge-timing).
[^cable]: [ALGE-Timing, 201-07](https://alge-timing.com/en/product/2073/201-07).
[^set]: [ALGE-Timing, SWSPA10](https://alge-timing.com/en/product/2298/swspa10).
[^reel]: [ALGE-Timing, KT201Z10](https://alge-timing.com/en/product/2115/kt201z10).
