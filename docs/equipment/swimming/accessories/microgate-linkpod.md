---
title: Microgate Linkpod
description: >-
  Linkpod is a Microgate system of chained input pods that adds up to 80 isolated wired timing
  lines to an REI2 or ReiPro chronometer, listed by Microgate for swimming.
tags:
  - Equipment
  - Timing
infoboxTitle: Linkpod
infobox:
  - label: Manufacturer
    value: '[Microgate](vendors/microgate.md)'
  - label: Type
    value: Timing line expansion pods
  - label: Channels
    value: '3-input and 8-input pods; up to 80 extra lines'
  - label: Connection
    value: 'Pods chained by a thin 6-pole cable; RS-485 port on the REI2'
  - label: Works with
    value: '[REI2](equipment/swimming/timers/microgate-rei2.md), [ReiPro](equipment/swimming/timers/microgate-reipro.md), [RTPro](equipment/swimming/timers/microgate-rtpro.md)'
---

<!--
Research notes, Microgate Linkpod (Microgate writes both "LinkPod" and "LINKPOD"; the REI2 and
ReiPro pages on this wiki write "Linkpod"). Stub created 2026-12-11. Named without a page in the
infoboxes and research comments of equipment/swimming/timers/microgate-rei2.md,
microgate-reipro.md and microgate-rtpro.md (80 lines by Linkpod).

Filed under swimming accessories because Microgate's own page lists swimming and diving among its
fields and gives the electrical isolation a swimming reason. It is also listed for Nordic skiing
and snowboard.

What the sources say:
  - Microgate timing site, Accessories > LinkPod (timing.microgate.it/en/products/accessories/linkpod,
    read through the Internet Archive copy of 19 January 2026, as the old timing site now redirects
    to microgate.it). Verified:
      - Line expansion for the REI2: besides the chronometer's own 4 inputs, up to 80 further lines.
      - Two pod sizes, 3 inputs and 8 inputs, daisy-chained with a small 6-pole cable.
      - The external lines are electrically isolated from the chronometer's supply, which
        Microgate ties to swimming regulations.
      - Pods can sit several hundred metres from the chronometer; each line can be disabled, given
        its own lockout time and mapped to another logical channel in software.
      - Listed sports: swimming and diving, snowboard, and Nordic skiing.
  - Current Microgate ReiPro and RTPro product pages (cited on those wiki pages): 80 lines by
    Linkpod. Verified there.
  - REI2 manual 1.07.9 contents summary (cited on microgate-rei2.md): Linkpod on RS-485. Verified
    there in summary only. So the pods probably talk to the chronometer over RS-485. Inferred.
  - Search summary only (not opened): a dealer describes a "LinkPod Radio hub" that relays pulses
    from up to 12 lines with programmable frequency, ID, line type and GPS sync, configured from the
    HiSettings app. This looks like a newer radio product sharing the name, not the wired pods
    above. Inferred; not checked.

Discrepancy, not resolved: the ReiPro wiki page gives 4 wired timing lines from the ReiPro product
page, while a dealer search summary gives 8 for the ReiPro. Not this product's figure, but it
changes the total line count.

Not established: part numbers of the 3- and 8-input pods; introduction date; how the 80-line limit
divides between pod sizes; and why
Microgate's swimming page gives a maximum of 64 connections where the ReiPro page gives 80.

Update 2026-12-19: Microgate's Systems for Swimming page still offers the wired pod (8 opto-isolated
inputs) and a LinkPod Radio with 12 ports, GPS and Bluetooth, which reaches the timer through HiLink.
The swimming field page puts one pod per 4 lanes, or per 2 lanes with start sensors. Verified.

REI2 manuals read in full, 2026-12-19 (R2U_2_1095_001_E, v1.09.5, pp 57-58; R2U_N_1079_003_E, pp 67-68).
Verified: at most 10 pods, each with 8 inputs in that manual, numbered by a setting on the pod; each input
set to normally open or closed; RS-485; the farthest pod about 1000 m from the chronometer, against
the several hundred metres of the accessory page; three twisted pairs in the cable, type CAB092;
every event sent with its time, even with all 80 closing at once, within 150 ms. Chlorine is a hazard to them, so the manual
asks for a fresh-water wash and a dry after each pool session, cables included. Ten lanes need 2 pods for buttons only, 3 for pads at one
end, 6 for both ends and 10 with start sensors. This confirms the RS-485 link inferred above.

Sources:
  - Microgate, REI2 manuals, https://support.microgate.it/products/REI2. Verified.
  - Microgate, Systems for Swimming, https://microgate.it/en/products/systems-for-swimming/. Verified.
  - Microgate, LinkPod accessory page,
    https://timing.microgate.it/en/products/accessories/linkpod (Internet Archive, 19 January
    2026). Verified.
  - Microgate, ReiPro product page, https://microgate.it/en/products/rei-pro/. Verified.
-->

This article is a stub. Linkpod is a [Microgate](../../../vendors/microgate.md) set of 3-input and
8-input pods, chained by a thin cable, that adds up to 80 electrically isolated timing lines to the
[REI2](../timers/microgate-rei2.md) and its successors, and which Microgate lists for swimming and
diving as well as Nordic skiing and snowboard.

See the [swimming accessories overview](index.md) for the other accessories this wiki covers.
