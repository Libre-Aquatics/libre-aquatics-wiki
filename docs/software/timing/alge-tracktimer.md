---
title: ALGE TrackTimer
seoTitle: ALGE TrackTimer Timy lane timing program
description: >-
  TrackTimer is an ALGE-Timing program that runs on the Timy hand-held timer and records one
  start and a separate finish time for each lane, for swimming and athletics.
tags:
  - Software
  - Timing
  - Swimming
---

<!--
Research notes, ALGE TrackTimer. Stub created 2026-12-11.

Existence check, 2026-12-11: no page under docs/ covers it. It is cited as a footnote source
(the TrackTimer guide, version E23-11-02) on the Timy, MC8, MC9, TIDO, WTN, WTN-PB, E-START,
D-LINE and D-SW pages, and named in prose on the Timy and SwimTime pages, but has no page of its
own.

What it is. TrackTimer is not a PC program. It is one of the timing programs held in the Timy's
own firmware and chosen on the timer when it is switched on, alongside PC-Timer, Backup,
LapTimer, Training and the swim trainer program. It is filed under software/timing because it is
a program rather than a device, in the same way the Timy's other programs are described as
programs by ALGE. Its name is written TrackTimer in the guide and catalogues, Tracktimer in the
Timy2 manual and SwimTime, and TRACKTIMER on the Hy-Tek Meet Manager pages.

Variants. The program is listed for the Timy (general manual E101012), the Timy2 (E130522) and
the Timy3 (E25-03-10), each with the same one-line description (lane events, athletics and
swimming given as examples). Only one dedicated guide is held, version E23-11-02. Whether the
program differs between the three timer generations was not established.

What the guide (E23-11-02, 12 pages, read in full) says:
  - Built for events with one mass start and a finish on separate lanes; each lane can have its
    own finish input. It also suits a single competitor with intermediate times, the clock
    halting at each impulse and resuming on the OK key.
  - Lane timing needs a TIDO docking station or an MC9 multichannel unit in addition to the
    timer.
  - Two wiring diagrams: wired buttons, and WTN-PB radio buttons. With WTN-PB the WTN menu must
    be in socket mode from four lanes upward; up to nine channels; socket-mode times carry a "t"
    prefix. The E-START W cannot be made a socket device and stays in standard mode.
  - Operation: clear memory, set time of day and date, synchronise, then an ID number per race;
    start on channel 0 or the keyboard; one finish impulse per lane.
  - Display modes: lane (channel, lane and board address all equal; up to eight seven-digit GAZ
    or D-LINE boards, running time on board 1), rank (board address equals place), alternating
    (one eight-digit board showing time, rank and lane, address switch at 0) and standard
    (stopped time only, held for the delay time).
  - RS-232 output: TRACK-MODE setting NORM (memory print adds a count of how often each channel
    fired) or IDENT (memory print matches the online print). Default 38,400 baud, selectable
    2400 to 38,400, framed 8N1; lower-case c marks net time, upper-case C
    time of day. A command list follows (BE, BWF, DIT1, DIT2, DTF, DTS, KL, NSF?, PRI and its
    variants, RSM, SL, TIMYINIT).
  - Section 3 is headed in German (Anwendungsschema) and a sentence in section 4 is left in
    German; the English edition was not fully translated.

Discrepancy, already flagged on alge-timy.md and alge-mc8.md: the guide's channel table gives
channels 5 to 8 a best resolution of 1/100 s, while the Timy general manuals give channel 5
1/10,000 s.

Other sources:
  - D-LINE / D-SAT manual E240226: a D-LINE board is set to device address 00 for use with the
    Timy TrackTimer. Verified.
  - SwimTime change log, V1.8.9.2 of 27 September 2018: first SwimTime version to read a Timy
    over USB, supporting the PC Timer, Backup, Tracktimer and SwimTrainer programs. The SwimTime
    help repeats this. Verified.
  - Hy-Tek Meet Manager 6 and 8 guides, page ALGE Timy: the Timy runs TRACKTIMER when linked to
    Meet Manager through the ALGE HY-TEK Interface. Verified (see alge-hy-tek-interface.md).
  - ALGE 2017 general catalogue and Timy3 leaflet: TrackTimer in the list of Timy programs.
    Verified.

Not established: when the program first appeared, its version history (the guide's NSF? reply
example is NSFV03B2, which may be a program version but is not explained), and whether the
current Timy3 firmware still ships it unchanged.

Sources:
  - ALGE-Timing, Timy TrackTimer, Version E23-11-02,
    https://alge-timing.com/downloads/userGuides/Timy-TrackTimer-BE.pdf (held as
    timers-consoles/alge-timy-tracktimer-manual-e23-11-02). Verified.
  - ALGE-Timing, Timy General E101012, Timy2 General E130522, Timy3 General E25-03-10 (held).
    Program list and TRACK-MODE menu entry. Verified.
  - ALGE-Timing, D-LINE and D-SAT manual E240226 (held). Verified.
  - ALGE-Timing, SwimTime change log and help, v2.5.4.1 (held). Verified.
-->

This article is a stub. TrackTimer is a program in the firmware of the
[ALGE-Timing](../../vendors/alge-timing.md) [Timy](../../equipment/swimming/timers/alge-timy.md)
timers that takes one start and a separate finish time for each lane, with an
[MC9](../../equipment/swimming/accessories/alge-mc9.md) or
[TIDO](../../equipment/swimming/accessories/alge-tido.md) supplying the lane inputs.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
