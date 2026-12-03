---
title: ALGE SO5 starting platform
description: >-
  The SO5 is an ALGE-Timing polyethylene starting platform, sold since about 2013, with a
  six-position footrest and an integrated sensor for reaction, relay take-off and block-off times.
updated: 2026-11-25
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: SO5
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`SO5` (`SO5-F` as delivered)'
  - label: Type
    value: 'Starting platform with relay take-off sensor'
  - label: Connection
    value: 'Banana cable to a [SWT3](equipment/swimming/deck-cabling/alge-swt3.md) swim terminal'
  - label: Dimensions
    value: '751 × 600 × 610 mm (2021 drawing); 740 × 560 × 400 mm in catalogues and leaflets'
  - label: Weight
    value: '24 kg (2017–2026 catalogues); 25 kg (manual); 35 kg (2013 catalogue)'
  - label: Introduced
    value: 'By September 2013'
  - label: Status
    value: 'Current'
maintenance:
  - task: Free the top plate by loosening its four labelled nuts
    intervals: [before-use]
    cite: [nuts, manual]
  - task: Tighten the four labelled nuts to 17 Nm before the block returns to public use
    intervals: [after-use]
    cite: [nuts, manual, product]
    supplies: [alge-torque-wrench]
---

<!--
Research notes, ALGE SO5 starting platform. Surfaced 2026-11-04 while building out alge-tm-swim.md.
Built out 2026-11-23.

Original stub notes:
  Manual 5.13: LDPE, indoor and outdoor, reports reaction and relay changeover times; M12 anchors;
  the front edge stands 10 mm proud of the deck so it matches the touchpads. Sensitivity 8 to 15 kg
  checked by pulling the top back with a dynamometer against a buzzer, adjusted on two screws, nuts
  loosened first. Six-position footrest, removable for public use. Product page delivers a torque
  wrench, banana cable 000-01, unit code SO5-F. 2026 catalogue adds stainless reinforcement, jump
  duration and block-off times. A SWT3 may sit inside the block. (Re-checked 2026-11-23: the
  manual's drawing gives 16 mm mounting slots, not an anchor size; "M12 anchors" was not found
  again in the held manual and is dropped from the body. The "10 mm proud" note is on the drawing
  and is about the pool edge, not the deck: with no touchpad fitted, the block front should
  overhang the pool edge by 10 mm so that it is flush with a mounted touchpad. "A SWT3 may sit
  inside the block" was not found in the held documents either; not used.)

Held documents (sources/vendors/alge-timing/):
  - timers-consoles/alge-swimming-timing-system-manual-e24-08-29.pdf, Swimming Timing System
    manual (TM-SWIM), 5.13 (pp. 42-44): LDPE; gives take-off and reaction times, which ALGE calls statistic data;
    indoor and outdoor; 740 x 560 x 400 mm "see drawing"; 25 kg; LDPE and other, surface treated.
    Calibration: loosen the fixing nuts first; target 8-15 kg; disconnect from the timing system,
    put a buzzer on the output, pull the top back with a dynamometer; adjust screws (1) and (2) with
    lock nuts, back each off about half a turn from the trigger point; retest. Maintenance page
    (photo of four labelled nuts under the SO5 top): loosen before competition, tighten to 17 Nm for
    public use, clean with mild cleanser, rinse with fresh water. Drawing "SO5 Dimensions /
    Abmessungen", dated 15 November 2021, scale 1:6 (p. 43, read from a rendered and rotated
    image): overall length 750.82 mm, width 600 mm (body 559.74, inner 490), height to front edge
    609.75 mm; top plate falls 8 degrees toward the front; rear footrest wedge at 30 degrees;
    tubular bar at the front at 75 and 150 mm spacing, 400.65 mm level marked; two mounting plates
    with 16 x 19 mm slots, 495.31 mm and 265 mm hole spacings; optional 60 mm hole in the base for
    permanent wiring from below; note that the block front must be flush with the touchpad, so
    without a touchpad it overhangs the pool edge by 10 mm.
  - catalogs-brochures/alge-swimming-catalogue-v1.113-2013 (PDF 2 September 2013), pp. 8 and 10:
    earliest SO5 document found. LDPE; 6-position footrest removable without tools in seconds;
    740 x 560 x 400 mm; 35 kg; system drawing with an SO5 per lane; SO4 (stainless 1.4571, 5
    positions, same 740 x 560 x 400 mm, 40 kg) alongside. FINA, SSCH, AAU, NCAA and LEN conformity
    claimed for all components.
  - catalogs-brochures/alge-general-catalogue-2017, pp. 101-102: plastic (polyethylene),
    chrome-steel reinforced; reaction-time and jump-duration sensor; 6-stage footrest removable
    without tools; "New: improved surface for optimum grip"; 740 x 560 x 400 mm; 24 kg; jump duration
    with the latest SWT3. Verified.
  - catalogs-brochures/alge-so5-swr7-leaflet-2017.pdf (English, PDF 11 April 2017; German edition
    the same date, not filed): LDPE; 740 x 560 x 400 mm; 35 kg; jump duration with the latest SWT3;
    shares the page with the SWR7. Verified.
  - catalogs-brochures/alge-so5-swr7-leaflet-2020.es.pdf (Spanish, PDF May 2020): polypropylene and
    steel ("polipropileno y acero"); 24 kg; footrest in 6 positions without screws; new grip
    surface. Material differs from every other document (polyethylene). Verified.
  - relay-judging/alge-so4-so5-nut-instructions-2017.pdf ("SO5 Schraubenanleitung", English and
    German, PDF July 2017): the same nut, torque and cleaning text as the manual; the page itself
    names no model.
  - catalogs-brochures/alge-aquatic-sports-catalogue-swimming-ke-2026, pp. 4, 10, 18 and 22:
    polyethylene reinforced with stainless steel; reaction, relay take-off and block-off times;
    a sensor that times reaction and jump duration; 6-stage footrest; 740 x 560 x 400 mm; 24 kg; in the
    system drawing one per lane; the stainless So7 (5-stage, 560 x 740 x 645 mm, 42 kg) listed
    beside it. Verified.
  - website-archive/alge-product-pages-2026-11: so5.html: LDPE; dimensions 600 x 740 x 610 mm;
    24 kg; delivered as SO5-F with banana cable 000-01 and a torque wrench with socket; accessories
    BSA, SWT3, SPA2, swim relay pad. Verified.
Independent sources: none found (searches for installations and distributor pages returned
nothing ALGE-specific).
Not established: exact introduction date; whether the change from 35 to 24 kg reflects a redesign
(the 2017 catalogue announces a new surface and steel reinforcement in the same edition).

Sources:
  - ALGE-Timing, Swimming Timing System manual, Version E24-08-29 (https://alge-timing.com/downloads/userGuides/Swimming-BE.pdf)
  - ALGE-Timing, The Specialist for Swimming, catalogue V1.113, 2013 (https://www.freker.se/dokument/ALGE%20Swimming-KE-1.PDF)
  - ALGE-Timing, General catalogue 2017 (held locally)
  - ALGE-Timing, Starting Block leaflet, 2017 (https://alge-timing.com/downloads/leaflets/Startsockel%20SO5-PE.pdf)
  - ALGE-Timing, Bloque de Salida SO5 leaflet, 2020 (https://alge-timing.com/downloads/leaflets/Startsockel%20SO5-PES.pdf)
  - ALGE-Timing, SO5 nut instructions, 2017 (https://alge-timing.com/downloads/userGuides/SO5%20Schraubenanleitung-D-E.pdf)
  - ALGE-Timing, Aquatic Sports catalogue, 2026 (https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf)
  - ALGE-Timing, SO5 product page (https://alge-timing.com/en/product/1983/so5)
-->

The SO5 is a starting platform made by [ALGE-Timing](../../../vendors/alge-timing.md) of
Lustenau, Austria, from polyethylene with stainless-steel reinforcement.[^cat2026] It has a
footrest for the track start that can be set in six positions or removed, and a sensing top plate
that reports the instant the swimmer leaves it, giving reaction times at the start and relay
take-off times at each changeover.[^cat2017][^manual] ALGE sells it as part of its
[TM-SWIM](../timers/alge-tm-swim.md) swimming system, built for permanent installation indoors or
outdoors.[^cat2026] The earliest document found that names it is ALGE's swimming catalogue of
September 2013.[^cat2013]

See the [starting blocks overview](index.md) for the shared background that applies to every
starting block, including the World Aquatics rules on platform height, size and slope.

## Role in the timing system

The SO5 is the start-end platform of an ALGE automatic timing installation, one per lane. Its
sensor is wired to the lane's [SWT3](../deck-cabling/alge-swt3.md) swim terminal, which also takes
the lane's touchpad and push buttons and passes everything to the TM-SWIM.[^cat2026][^product] At
the start, the moment the swimmer leaves the plate gives the reaction time. In a relay, comparing
that moment against the touch of the incoming swimmer on the [touchpad](../touchpad/index.md) shows whether
the take-off was early.[^leaflet17][^cat2017] ALGE's catalogues also list a block-off time, and
since about 2017 a jump duration measured with the SWT3.[^cat2017][^cat2026]

The SO5 replaces the whole block. Pools that keep their existing blocks can add the [SWR7](../relay-judging/alge-swr7.md) or SWR7M relay take-off plate instead,
which ALGE describes as the retrofit option; the two share a leaflet.[^leaflet17][^cat2026]

## Design and construction

This section covers the body, top plate and footrest. The body is a moulded polyethylene shell. The
2013 catalogue and the 2017 leaflet call it LDPE; the 2017 catalogue and the 2026 catalogue add
stainless-steel reinforcement; and a 2020 Spanish leaflet describes it as polypropylene and
steel.[^cat2013][^leaflet17][^cat2017][^cat2026][^leaflet20] The 2017 catalogue also announced a new
top surface for better grip.[^cat2017]

ALGE's dimension drawing of November 2021 shows the block about 751 mm long and 600 mm wide, with
the front edge of the top plate 610 mm above the base. The plate falls 8° toward the pool, and the
footrest at the rear is set at 30°. A tubular bar runs across the front of the block.[^manual] The
footrest locks into six positions and can be taken off without tools, so the block can stay in
place for public swimming.[^cat2013][^cat2017]

The figures for size and weight disagree across ALGE's documents:

| Source | Dimensions | Weight |
|---|---|---|
| 2013 catalogue | 740 × 560 × 400 mm | 35 kg |
| 2017 English leaflet | 740 × 560 × 400 mm | 35 kg |
| 2017 general catalogue | 740 × 560 × 400 mm | 24 kg |
| 2020 Spanish leaflet | 740 × 560 × 400 mm | 24 kg |
| TM-SWIM manual (2024) | 740 × 560 × 400 mm, "see drawing" | 25 kg |
| 2021 drawing in the manual | 751 × 600 × 610 mm | — |
| Product page (2026) | 600 × 740 × 610 mm | 24 kg |
| 2026 aquatics catalogue | 740 × 560 × 400 mm | 24 kg |

The 740 × 560 × 400 mm figure is also the one ALGE gives for its stainless SO4 block.[^cat2013] The
drawing and the product page agree with each other and not with that figure.[^manual][^product] The drop from 35 kg to 24 kg coincides with the 2017 catalogue's
announcement of steel reinforcement and a new surface; whether the block was redesigned then is not
stated.[^cat2017]

## Relay take-off sensing

The top plate rests on the sensor, whose trigger point is set between 8 and 15 kg. To check it, the timing system is disconnected, a buzzer is connected to the
block's output, and the top plate is pulled back with a spring balance until the buzzer
sounds.[^manual] If the reading falls outside the range, two adjusting screws under the plate are
reset in turn: each is screwed in until the buzzer sounds, backed off about half a turn and locked,
and the test is repeated.[^manual]

The plate is held by four nuts, marked with labels, at the front and back. Before a competition
they must be loosened so that the plate can move; for public use they are tightened to 17 N·m.
The block comes with a torque wrench for this.[^manual][^nuts][^product]

## Installation and mounting

The block has two mounting plates with slotted holes for fixing it to the deck.[^manual] ALGE's
drawing requires its front edge to be flush with the touchpad hanging on the wall, so a block on a
wall without a touchpad overhangs the pool edge by 10 mm.[^manual] For permanent wiring, ALGE can
supply the block with a hole in the base so that the cable conduit enters it from below.[^manual]

## Connection to the timer

The block's sensor output connects to the lane's SWT3 with a banana cable, which is part of the
delivery.[^product] ALGE lists the SWT3, the [BSA](../backstroke-start/alge-bsa.md) backstroke start
aid and its [SPA2](../external-speaker/alge-spa2-spp2.md) lane speaker as accessories.[^product]
The 2026 catalogue's system drawing places an SO5, a touchpad, push buttons and an SWT3 at each
lane.[^cat2026]

## Care and maintenance

ALGE recommends occasional cleaning of the block with a mild cleaner, followed by a rinse with fresh
water, to avoid corrosion.[^manual][^nuts] The sensor's trigger point should be checked
with the plate's nuts loosened.[^manual]

The plate's four labelled nuts are set with each change of use, loosened before a competition and
tightened to 17 N·m for public operation.[^nuts][^manual]

## Compared with the SO4 and So7

ALGE has sold stainless-steel blocks alongside the SO5. In 2013 the [SO4](alge-so4.md), in steel
1.4571, had a five-position footrest and weighed 40 kg; in 2026 the So7, in steel 1.4404, also has
five positions and weighs 42 kg. The SO5 is the lighter plastic block with six footrest
positions.[^cat2013][^cat2026] All three report reaction and relay take-off times.[^cat2013][^cat2026]
The earlier [SO 2](alge-so2.md) was the block of the SWIM 2000 system.[^arch]

## Specifications

| Item | Value |
|---|---|
| Material | Polyethylene with stainless-steel reinforcement (LDPE in early documents) |
| Footrest | Six positions, removable without tools |
| Top plate | Falls 8° toward the pool |
| Sensor | Integrated; trigger at 8–15 kg pull-back |
| Times | Reaction, relay take-off, block-off; jump duration with SWT3 |
| Dimensions | 751 × 600 × 610 mm (2021 drawing) |
| Weight | 24 kg (current documents) |
| Use | Indoor and outdoor, permanent installation |
| Conformity | FINA, SSCH, AAU, NCAA and LEN rules (ALGE claim) |

Sources: TM-SWIM manual, catalogues and product page.[^manual][^cat2017][^cat2026][^product]

## Part numbers and accessories

| Item | Part number | Notes |
|---|---|---|
| Starting platform | `SO5` (`SO5-F`) | Delivered with banana cable and torque wrench |
| Swim terminal | [`SWT3`](../deck-cabling/alge-swt3.md) | One per lane; jump-duration measurement |
| Backstroke start aid | [`BSA`](../backstroke-start/alge-bsa.md) | Fits all starting platforms, per ALGE |
| Retrofit sensor | [`SWR7`](../relay-judging/alge-swr7.md) | For existing third-party blocks |

Sources: product page and catalogues.[^product][^cat2026]

## See also

- [ALGE SO4 and So7](alge-so4.md): ALGE's stainless-steel starting platforms
- [ALGE SO 2](alge-so2.md): the starting block of the SWIM 2000 system
- [ALGE SWR7](../relay-judging/alge-swr7.md): the take-off plate for existing blocks
- [Starting blocks](index.md): the starting-blocks overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [ALGE-Timing, Swimming Timing System](https://alge-timing.com/downloads/userGuides/Swimming-BE.pdf) (manual, Version E24-08-29), 5.13 and drawing dated November 2021.
[^cat2013]: [ALGE-Timing, The Specialist for Swimming](https://www.freker.se/dokument/ALGE%20Swimming-KE-1.PDF) (catalogue V1.113, 2013), pp. 8–10.
[^cat2017]: ALGE-Timing, General catalogue (2017), pp. 101–102.
[^cat2026]: [ALGE-Timing, Aquatic Sports](https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf) (catalogue, June 2026), pp. 4, 10 and 22.
[^leaflet17]: [ALGE-Timing, Starting Block](https://alge-timing.com/downloads/leaflets/Startsockel%20SO5-PE.pdf) (SO5 and SWR7 leaflet, April 2017).
[^leaflet20]: [ALGE-Timing, Bloque de Salida SO5](https://alge-timing.com/downloads/leaflets/Startsockel%20SO5-PES.pdf) (leaflet in Spanish, May 2020).
[^nuts]: [ALGE-Timing, SO5 nut instructions](https://alge-timing.com/downloads/userGuides/SO5%20Schraubenanleitung-D-E.pdf) (English and German, July 2017).
[^product]: [ALGE-Timing, SO5](https://alge-timing.com/en/product/1983/so5) (product page, as of November 2026).
[^arch]: [ALGE, SWIM2000 Architectural Guidelines](https://www.splitsecond.com.au/manuals/swim2000-be-architectural.pdf) (Version E-02-01-24).
