---
title: Colorado Time Systems ISC85X scoreboard controller
seoTitle: CTS ISC85X scoreboard controller
description: >-
  The ISC85X is a keypad scoreboard controller with a backlit LCD that Colorado Time Systems
  supplied with its Colorado Display Systems LED sports scoreboards.
tags:
  - Equipment
  - Scoring
infoboxTitle: ISC85X scoreboard controller
infobox:
  - label: Manufacturer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md) (Colorado Display Systems division); drawings by OES, Inc.'
  - label: Part number
    value: '`ISC85X` (also printed `ISC-85X`)'
  - label: Type
    value: Keypad scoreboard controller with sport keyboard overlays
  - label: Display
    value: Backlit LCD
  - label: Power
    value: AC, DC (powered from the scoreboard) or radio (RF) wireless
  - label: Used with
    value: '[5000 basketball](equipment/common/scoreboard/cts-5200-basketball.md), [6000 hockey](equipment/common/scoreboard/cts-6200-hockey.md), [7000 baseball](equipment/common/scoreboard/cts-7200-baseball.md), [8000 football](equipment/common/scoreboard/cts-8200-football.md) and [4000 soccer](equipment/common/scoreboard/cts-4200-soccer.md) LED scoreboards'
---

<!--
Research notes, CTS ISC85X scoreboard controller. Stub created 2026-12-11 (stub wave 7).

Existence check: no page covered it. Named without a page in the research comments of
common/scoreboard-control/cts-isc850.md (lines 29-51, as the ISC850's sibling) and
common/scoreboard/cts-9210.md (line 41, as the likely larger controller option).

Separate page from the ISC850: the two share one catalogue entry, but the photographs show two
different units (a black wedge console with many colour-coded keys for the ISC85X, a flat grey
panel for the ISC850), and only the ISC85X is supplied with the fixed LED sports boards.

What the held documents say:
  - Colorado Display Systems Scoreboard Catalog, revised 03/06 (copyright 2006), Basic
    Controllers, p. 3, and Making Time Count catalogue (2008), printed p. 22: shared entry
    "ISC85X ISC850"; AC, DC or optional RF wireless; backlit LCD that mirrors the board;
    microprocessor timing. Each sport page then says the ISC85X is included with every 4000
    soccer, 5000 basketball, 6000 hockey, 7000 baseball and 8000 football LED board, and the
    catalogue calls it an intelligent scoreboard controller. Verified.
  - Basketball Scoreboard 5240 console operating instructions (CDS, undated; held as
    timers-consoles/cts-basketball-5240-console-operating-instructions.pdf and an -alt copy).
    Verified, read in full:
      - Installation drawings (dated 2003) and a data cable specification are OES, Inc. drawings
        (London, Ontario), titled OES Electronic Scoreboards, with OES's proprietary notice.
      - Controller link: 4-pin Neutrik connectors (NC4MX on the cable, NC4FX on the board); pins
        1 and 2 carry DC power for the DC controller only, pins 3 and 4 an RS data pair; cable is
        shielded two twisted pairs, 24 AWG, sold made up in 25 ft steps or as a site kit. The DC
        controller draws power from the board; AC and RF controllers need a 120 VAC outlet.
      - Configure menu (reached by holding the fifth-column key next to CLEAR with RUN/STOP at
        STOP): board blank, sport and feature selection, time of day, LCD contrast, board test
        (all on, then digits rotating 0-9), exit. Boards blank by themselves 15 s after the last
        message, except a few baseball models.
      - Feature tables per model: 5200, 5210, 5240 (player fouls, team fouls, last foul,
        time-outs remaining, shot clocks) and 6200/6220, 6210/6225, 6240 (shots on goal, penalties, player
        numbers, shot clocks, shift timer). For 52xx boards basketball, volleyball and wrestling
        are valid; for 62xx only hockey.
      - 5240 keyboard: game time to tenths, intermission timer, period, scores with +1/+2/+3,
        possession, bonus 0-1-2, time-outs, optional shot clock set and reset, a rocker switch
        to run the clock, a horn button, and an automatic 1.5 s horn at zero.

Inferred: the 85X suffix may stand for a family of sport keyboards on one controller; the
catalogue never says. The OES drawings suggest the controller, like the boards, came from OES
(see cts-5200-basketball.md); OES's own current controllers also carry the ISC (intelligent
scoreboard controller) prefix, for example the ISC-9000 and the handheld ISC-HHX (OES user
manual Rev HHX-J2.1, issued 4 February 2022). Not confirmed that OES sold an ISC85X under its own
name; web search found none (2026-12-11).

Not in the 2011 or 2015 CTS catalogues.

Not established: dates, price, radio band, keyboard layouts for the other sports.

Sources:
  - Colorado Display Systems (Colorado Time Systems), Scoreboard Catalog, revised 03/06, pp. 3,
    6, 8, 9, 11, 12 (verified).
  - Colorado Time Systems, Making Time Count catalogue, 2008, printed pp. 22, 26-32 (verified;
    p. 22 photograph read from the rendered page).
  - Colorado Display Systems, Basketball Scoreboard 5240 console operating instructions,
    undated, with OES drawings dated 2003 (verified).
  - OES Scoreboards, ISC-HHX user manual, Rev HHX-J2.1, 2022,
    https://www.oes-inc.com/app/uploads/sites/2/2025/09/ISC-HHX-UserManual_J2.1v1.pdf
    (verified for the ISC naming only).
-->

This article is a stub. The `ISC85X` is a keypad scoreboard controller with a backlit LCD that
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) supplied, through its Colorado
Display Systems division, with each of its LED sports scoreboards in the 2000s, such as the
[5000 basketball](../scoreboard/cts-5200-basketball.md) boards, in AC, DC or radio versions;
it is the larger sibling of the [ISC850](cts-isc850.md).

See the [scoreboard control overview](index.md) for the shared background that applies to every
scoreboard controller.
