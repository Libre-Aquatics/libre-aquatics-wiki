---
title: Colorado Time Systems CMP-IO box
description: >-
  The CMP-IO is a Colorado Time Systems connection box drawn beside the 2004-era Championship Start
  System in on-deck setups, joining it to strobes, lane speakers and timers.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: CMP-IO box
infobox:
  - label: Manufacturer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md)'
  - label: Part number
    value: '`CMP-IO`'
  - label: Type
    value: On-deck connection box
  - label: Used with
    value: '[CHAMP-SSM](equipment/swimming/starter/champ-ssm.md) generation of the [Championship Start System](equipment/swimming/starter/championship-start-system.md)'
---

<!--
Research notes, CTS CMP-IO.

Surfaced 2026-12-11; already named without a page in the research comments of
cts-ces-strobe-cable.md and cts-sl-speedlight-cable.md.

What the held documents say:
  - The part number exists only as a label in one drawing: Figure D (on-deck configuration) of the
    Championship Start Instruction Guide F875 Rev 0604, page 12. The drawing is vector line art, so
    the .txt extraction does not contain it; checked by rendering the page with PyMuPDF.
  - In that figure the CMP-IO sits between the start module (labelled CHAMP-SSM) and everything on
    the deck. One short lead goes from the start module into it. From the CMP-IO run: an SJ-25
    start jumper to a CH41-6/-8/-10 timer harness and a System 5 or 6 console; an LS40-6/-8/-10/-12
    lane-speaker harness to SP-6/45 lane speakers; an SL-6/-8/-10 cable to speedlights or relay
    judging platforms; and a CMP-ES-Y split feeding two CMP-ES strobes over CES-25/-50/-100/-50m
    cables.
  - Figure C (in-deck) of the same guide has no CMP-IO: the start module feeds a wall plate over a
    CMP-WP5/25/50 cable, and the wall plate carries the same signals.
  - F875 Rev 0604 text: in the troubleshooting table, the speaker harness connector (twice) and the
    strobe connector (once) are to be checked at either the wall plate or an "I/O box". The rear panel
    has a single 10-pin military-style locking wallplate connector carrying the timer start line,
    lane-speaker audio, external strobe and speedlights. Reading these together, the CMP-IO is the
    "I/O box" of the text, and it breaks that one connector out into separate jacks for on-deck use
    (inferred; no source pairs the label with the phrase).
  - F875 Rev 202202: the on-deck figure (Figure E) no longer has the box; cables run straight from
    the start module (labelled CHAMP-SS). The troubleshooting table still mentions the I/O box,
    apparently carried over from the older revision.
  - Not in the 2008 Making Time Count catalogue, the 2011 or 2015 Complete Timing, Scoring,
    Training and Display Solutions catalogues, the rugged Championship datasheet Rev 09/22, or
    F1064 (Championship Elite). Checked by text search of each extraction.

Web: a search of the CTS manuals library page (coloradotime.com/support/manuals) and a general
web search for the part number found nothing.

Not established: housing, connectors, whether it was ever sold separately or only as part of an
on-deck package, the length of the lead to the start module, and the dates it was offered.

Sources:
  - Colorado Time Systems, Electronic Start System Championship Start Instruction Guide, F875
    Rev 0604, Figures C and D, rear panel description, troubleshooting table (verified; the box
    and I/O box being one item is inferred).
  - Colorado Time Systems, Electronic Start System Championship Start Instruction Guide, F875
    Rev 202202, Figures D and E and troubleshooting table (verified).
  - Colorado Time Systems catalogues 2008, 2011, 2015 and Championship datasheet Rev 09/22
    (verified absence).
-->

This article is a stub. The `CMP-IO` is a connection box made by
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) that a 2004 manual draws beside
the [CHAMP-SSM](../starter/champ-ssm.md) generation of the
[Championship Start System](../starter/championship-start-system.md) in on-deck setups, where it
feeds the timer start jumper, lane-speaker harness, speedlight cable and external strobes.

See the [cables and accessories overview](index.md) for the shared background that applies to
every timing accessory.
