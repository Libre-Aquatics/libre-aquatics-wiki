---
title: Colorado Time Systems 2860 control board
seoTitle: CTS 2860 flip-digit scoreboard control board
description: >-
  The 2860 is the main control board fitted inside Colorado Time Systems flip-digit scoreboards
  built before December 1998, later replaced by the 0066-4290 board.
tags:
  - Equipment
  - Scoring
infoboxTitle: 2860 control board
infobox:
  - label: Manufacturer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md)'
  - label: Part number
    value: '`#2860`'
  - label: Type
    value: Scoreboard main control board (replacement part)
  - label: Used in
    value: 'CTS flip-digit [scoreboards](equipment/common/scoreboard/index.md) made before December 1998'
  - label: Succeeded by
    value: '[0066-4290](equipment/common/accessories/cts-0066-4290-control-board.md)'
---

<!--
Research notes, CTS #2860 scoreboard control board. Stub created 2026-12-11.

Existence check: no page under docs/ covered it. Named without a page only in the research
comment of common/scoreboard/led-r.md ("control boards numbered 2860 (before December 1998) and
0066-4290 (after)").

One page or two: the 2860 and the 0066-4290 get separate pages. F290 presents them as two types
of board with different part numbers, layouts (Figure 3 shows visibly different boards), DIP
switch counts and power circuits, used in different production years. They fill the same slot,
so each page links the other.

What the held documents say (all from Scoreboard Installation and Service Manual F290 Rev 0600,
2000):
  - The main control board is the "brain" of the scoreboard and its console, mounted inside on
    the right-hand side as you face the board (in the top module of two-line boards, except the
    BA-3, where it is in the bottom module). Reached by sliding the weather shield about 18 in to
    the left; never through the rear panel.
  - Boards made before December 1998 carry the #2860 (Figures 3, 29, 31, 44).
  - Connections common to both board types: two speaker connectors, two 1/4 in phone jacks for the
    data cable (the second daisy-chains a second scoreboard), an on/off slide switch, two battery
    connectors, a connector for the interconnect cable on two-line boards, the digit enable cable
    connectors and a red selector switch.
  - Selector switch on the 2860: five switches. Switches 1 to 4 are set at the factory; switch 1
    picks football or baseball on the FB-2 combination board (open for baseball, closed for
    football); switches 2 to 4 unused at the time; switch 5 allows or blocks the console's sports
    tunes (closed to enable). Change only with power removed.
  - Power: transformer T1 steps 115 VAC down to 24 V centre-tapped; D5 and D6 rectify it to about
    15 V unregulated DC, and regulators U17, U18 and U19 give 14 V, 8 V and 5 V (Figure 44).
  - A note in the same power section refers to a "#2402 type" board, on which a dead battery can
    shut down U1. No other mention of a 2402 exists in F290; it may be a still older board or a
    misprint. Not resolved. A U1 does appear in the unlabelled Figure 45 (p. 7-11), a schematic with
    a 7812 regulator feeding +14 V to the digit drivers, a battery-sense circuit and an optional
    battery. Figure 45 follows the 4290 text and shares its D1/D2, but not its regulator numbers,
    so "#2402" may name the board in Figure 45 or be a misprint (possibly for 4290). Checked
    2026-12-11; still no second source.
  - Shot Clocks User Guide F410 Rev 0595 describes a control board in each SC clock but gives no
    board number; a 1995 clock would predate December 1998, so a 2860 is plausible (inferred).

Not established: whether a 2860 can be swapped for a 0066-4290 in an older board, price, and
whether CTS still repairs either.

Sources:
  - Colorado Time Systems, Scoreboard Installation and Service Manual, F290 Rev 0600 (verified;
    Figure 3 checked on the rendered page).
  - Colorado Time Systems, Shot Clocks (SC1, 2, 4 & 5) User Guide, F410 Rev 0595 (verified; no
    board number).
-->

This article is a stub. The `#2860` is the main control board that
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) fitted inside its flip-digit
[scoreboards](../scoreboard/index.md), such as the [P-2](../../water-polo/scoreboard/cts-p-2.md),
before December 1998, when the [0066-4290](cts-0066-4290-control-board.md) board replaced it.

See the [common cables and accessories overview](index.md) for the shared background that
applies to every scoreboard accessory.
