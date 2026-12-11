---
title: Colorado Time Systems 1004-0388 DB9 to RJ45 converter
seoTitle: CTS 1004-0388 DB9 to RJ45 converter
description: >-
  The 1004-0388 is the Colorado Time Systems DB9 to RJ45 converter that links the Pace Clock
  Controller to a computer serial port for downloading workouts.
tags:
  - Equipment
  - Timing
infoboxTitle: 1004-0388 converter
infobox:
  - label: Manufacturer
    value: '[Colorado Time Systems](vendors/colorado-time-systems.md)'
  - label: Part number
    value: '`1004-0388`'
  - label: Type
    value: DB9 to RJ45 serial converter
  - label: Used with
    value: '[Pace Clock Controller](equipment/common/pace-clock/upc-c.md), [015-342](equipment/common/accessories/cts-015-342-rj45-cable.md) RJ45 cable'
---

<!--
Research notes, CTS 1004-0388 DB9 to RJ45 converter. Stub created 2026-12-11.

Existence check: no page under docs/ covered it. Named without a page only in the body of
common/pace-clock/upc-c.md (parts table, line 268).

What the held documents say (Pace Clock Controller User Guide F901 Rev. 1007, copyright 2007;
both held copies agree):
  - Contents list: a DB9 to RJ45 converter, CTS part 1004-0388, ships with the controller.
  - Workout download: the 14 ft RJ45 cable (015-342) runs from the controller to the converter,
    and the converter plugs into the computer's COM port. The controller is then switched on and
    set to receive, and the Hy-Tek Workout Manager program sends the workouts.

Inferred, not stated: the converter is a passive DB9 shell with an RJ45 socket (a modular
adapter) rather than an active device, since F901 gives it no power; its pin mapping is not
given. A computer without a COM port would need a USB-to-serial adapter as well; F901 does not
say so (it predates that being common).

Not established: who makes it, pinout, whether CTS still supplies it.

Sources:
  - Colorado Time Systems, Pace Clock Controller User Guide, F901 Rev. 1007, 2007 (verified).
-->

This article is a stub. The `1004-0388` is a DB9 to RJ45 converter that
[Colorado Time Systems](../../../vendors/colorado-time-systems.md) supplies with the
[Pace Clock Controller](../pace-clock/upc-c.md) so that the controller's
[RJ45 cable](cts-015-342-rj45-cable.md) can plug into a computer's COM port to receive workouts.

See the [common cables and accessories overview](index.md) for the shared background that
applies to every scoreboard accessory.
