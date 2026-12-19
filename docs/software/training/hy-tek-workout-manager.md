---
title: Hy-Tek Workout Manager
seoTitle: Hy-Tek Workout Manager training software
description: >-
  Hy-Tek Workout Manager is software for writing and analysing swimming workouts, first sold in
  1990 and now included in the Gold package of Team Manager.
updated: 2026-12-19
tags:
  - Software
  - Timing
  - Swimming
infoboxTitle: Hy-Tek Workout Manager
infobox:
  - label: Developer
    value: '[Hy-Tek](vendors/hy-tek.md)'
  - label: Type
    value: Workout planning and training pace software
  - label: Introduced
    value: '1990'
  - label: Sold as
    value: 'Options in [Team Manager](software/team-management/hy-tek-team-manager.md) 8.0 Gold'
  - label: Pace clock output
    value: Colorado Time Systems and Daktronics
---

<!--
Research notes, Hy-Tek Workout Manager. Stub built out 2026-12-19.

Press, all held:
  - Swimming World, November 1989, PDF p. 13: in development as Swim Workout Manager.
  - Swimming World, September 1990, PDF p. 13: on sale.
  - Swimming Technique, November 1990 to January 1991, p. 15 and the page after: Bob Mroz on running
    time, yardage and slower-lane projections; the Polar monitor. The article spells the Queensland
    researcher Trafene; probably Robert Treffene, so the name is left out of the text.
  - Swimming World, August 1991, p. 37 (PDF p. 39), checked on the scan because the text extraction
    drops the last lines of the entry: three threshold methods, an effort table and six energy levels.
  - Swimming World, November 2002, PDF p. 41: advert pairing Team Manager II with Workout Manager.
  - The Windows edition shipped on 29 October 2002 according to Hy-Tek's archived news page.

Hy-Tek's Team Manager 8 guide, pages read 2026-12-19 (hytek.active.com/User_Guides_HTML/SwTM8/HTML/):
workouts, creatingaworkout, setpermutations, memorizedsets, addingnotestoworkouts, saveas,
recordingattendanceandyarda, training, t-30, modifiedt-30, testsets, t-30tests, exportpaceclock,
productoptions, convertdatabase. The store page still sold Gold on the same date.

Which option the pace clock needs: Hy-Tek sells a separate Pace Clock option; the Daktronics PC-2001
manual (ED-13737) asks for the Basic option. All three options now come together in Gold, so the
difference only matters for older licences. The guide's two lists of supported clocks also differ: one
has the PC 2000, the other does not. PC 2000 is Hy-Tek's label for the PC-2001 and PC-2002 clocks, not a
separate product; both Daktronics manuals point to that button.

Name clash: International Sports Timing adverts in Swimming Technique (April 2001, April 2002) use the
name WORKWARE Workout Manager, and earlier ones (1998 to 2000) plain Workout Manager. See workware3.md.

Not found: the 1990 price, whether the Polar link was ever sold as a Hy-Tek product, when the program
stopped being sold separately from Team Manager, and the formulas behind the pace charts.
-->

Hy-Tek Workout Manager is software for planning swimming workouts, from
[Hy-Tek Sports Software](../../vendors/hy-tek.md). A coach uses it to write sets, see how long a
session will take, estimate training paces for each swimmer and send the result to a pace clock. It
was introduced in 1990 as a separate program for IBM-compatible computers.[^sw9009] It is now a set of
options inside [Hy-Tek Team Manager](../team-management/hy-tek-team-manager.md).[^packages]

## History

Hy-Tek said in November 1989 that it was developing Swim Workout Manager, which would track workouts and make training methods based on physiology easier to use.[^sw8911] The program was on
sale by September 1990 under its shorter name.[^sw9009]

Swimming Technique described it later that year. Hy-Tek's president, Bob Mroz, said that it
kept a running total of time and distance while a set was being written. It could also adjust
the set for slower swimmers, so that every lane ended at the same moment.[^st9011] The same article
reported that Hy-Tek and Polar had worked together on a monitor that read a swimmer's heart rate in
mid-stroke, with software to store and analyse the readings. It does not say whether
this was sold.[^st9011]

By August 1991 a training option was offered. It had three ways of estimating a swimmer's
anaerobic threshold. It also predicted six energy levels from a best 100, 200 or 400
freestyle time, using the categories of the International Center for Aquatic
Research.[^sw9108]

A Windows edition followed in October 2002 and was advertised together with Team Manager
II.[^whatsnew05][^sw0211] Team Manager can still convert workouts from the older DOS
program.[^convert]

## Options and price

Team Manager 8.0 divides Workout Manager into three options.[^packages]

| Option | Purpose |
|---|---|
| Basic | Writing, storing and analysing workouts |
| Training | Test results and training paces for each athlete |
| Pace Clock | Sending workouts to a timing console or pace clock |

All three come only with the Gold package, which Hy-Tek listed at $570 in December 2026. Moving up
from Silver cost $175 and from Bronze $400.[^store][^packages] Copies without the options allow
three trial workouts and accept training data for five athletes.[^create][^training]

## Writing a workout

A workout belongs to a date, a start time and a group of athletes. It is made of single sets, swum
once, and circuit sets, whose lines are repeated as a block.[^create] Each line can carry an energy
level, a stroke and a type of work, such as kicking or drill. The program recalculates
start times, distance and a stress value after every change.[^create] An analysis screen shows how the
session divides between energy levels, strokes and types of work, by distance and by
time.[^notes]

Finished workouts are kept in a daily library. A second library holds models that can be copied and
changed for another day.[^workouts] Sets used often can also be stored and inserted into any
workout.[^memorized]

### Parallel workouts

Hy-Tek designed the program for a coach who has several ability levels in the water at once. From one
set, it lists faster and slower versions that take the same total time.[^workouts][^permute] In
Hy-Tek's example, freestylers swim twelve repeats on 1:20 while breaststrokers swim eight on
2:00, and both groups finish after 16 minutes.[^permute]

## Training paces

The Training option estimates the pace at which each athlete reaches the anaerobic threshold, the point
at which lactate is cleared as fast as it forms. Hy-Tek calls the results approximate, generally
within a second either way.[^training] The estimate can come from:

- a T-30, in which the athlete swims as far as possible in 30 minutes;[^t30]
- a modified T-30 over a fixed distance, which can be extended to other strokes, kicking and
  pulling;[^modt30]
- the athlete's best times.[^training]

Pace charts are then printed for three intensities. The aerobic charts are 5% slower than the
threshold pace, and the MaxVO2 charts are 7% faster.[^training] Hy-Tek credits the underlying research
to Oerjan Madsen and says the charts match those used by the coach Jon Urbanchek.[^training]

Results of repeated test sets can be recorded with heart rates. Five standard sets also give a predicted
meet time. Hy-Tek cautions that two of them were derived from top male college swimmers and are less accurate for
women and younger swimmers.[^testsets]

## Attendance

When a workout is assigned to a group, every athlete in it is marked present and credited with
the full distance. The coach then corrects the entries of those who missed all or part of the
session.[^attendance] Absences, meets and dryland sessions have their own codes.[^attendance]

## Pace clock export

Each lane can have its own workout, and one transfer covers as many as ten lanes.[^workouts] Hy-Tek
lists these destinations:[^paceclock]

- Colorado Time Systems: the pace clock software of its System 4,
  [System 5](../../equipment/swimming/timers/system-5.md) and
  [System 6](../../equipment/swimming/timers/system-6.md) consoles.
- Daktronics: the [OmniSport 2000](../../equipment/swimming/timers/omnisport-2000.md),
  [OmniSport 6000](../../equipment/swimming/timers/omnisport-6000.md) and a setting named PC 2000.

Daktronics tells owners of its [PC-2001](../../equipment/common/pace-clock/pc-2001.md) and
[PC-2002](../../equipment/common/pace-clock/pc-2002.md) clocks to choose the PC 2000 setting, which sends one
workout only.[^dakpc][^dakpc2] The Colorado Time Systems
[pace clock controller](../../equipment/common/pace-clock/upc-c.md) is not on Hy-Tek's list, but its
manual says it accepts workouts sent in the way used for the same company's timing consoles.[^f901] The clock
articles describe the procedure.

The transfer uses a serial cable, except for the OmniSport 6000, which reads a floppy
disk.[^paceclock] The OmniSport 2000 accepts up to 50 steps in each lane.[^os2000]

The documents differ on the licence needed. Hy-Tek assigns the transfer to the Pace Clock option, while
the PC-2001 and PC-2002 manuals ask for the Basic option.[^packages][^dakpc][^dakpc2] The current Gold package
includes both.[^packages]

## See also

- [Hy-Tek Team Manager](../team-management/hy-tek-team-manager.md): the program that now contains it
- [Hy-Tek Pro SWIMMER](hy-tek-pro-swimmer.md): a discontinued Hy-Tek program for deck recording
- [WORKWARE3](workware3.md): workout software from International Sports Timing
- [Pace clocks](../../equipment/common/pace-clock/index.md): the displays that run a workout
- [Training software](index.md): the other training programs

## References

[^sw8911]: Hy-Tek product item, *Swimming World*, November 1989 (Swim Workout Manager in development).
[^sw9009]: Swim Biz News item, *Swimming World*, September 1990 (Workout Manager available).
[^st9011]: Swimming Technology in the '90s, *Swimming Technique*, November 1990–January 1991, p. 15.
[^sw9108]: Swimming by Computer survey, *Swimming World*, August 1991, p. 37.
[^sw0211]: Hy-Tek advertisement, *Swimming World*, November 2002 (Team Manager II and Workout Manager).
[^whatsnew05]: [Hy-Tek, What's new, 2002–2005](https://web.archive.org/web/20050101161310/http://www.hy-tekltd.com/whatsnew.htm) (Windows edition, October 2002).
[^packages]: [HY-TEK, TM product packages](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/productoptions.htm).
[^store]: [HY-TEK, Team Manager 8.0 store page](https://hytek.active.com/store/swim/TM8.html) (prices, December 2026).
[^convert]: [HY-TEK, Convert database](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/convertdatabase.htm).
[^workouts]: [HY-TEK, Workouts](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/workouts.htm).
[^create]: [HY-TEK, Creating a workout](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/creatingaworkout.htm).
[^notes]: [HY-TEK, Adding notes to workouts](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/addingnotestoworkouts.htm) (workout analysis).
[^memorized]: [HY-TEK, Memorized sets](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/memorizedsets.htm).
[^permute]: [HY-TEK, Set permutations](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/setpermutations.htm).
[^training]: [HY-TEK, Training](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/training.htm).
[^t30]: [HY-TEK, T-30](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/t-30.htm).
[^modt30]: [HY-TEK, Modified T-30](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/modifiedt-30.htm).
[^testsets]: [HY-TEK, Test sets](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/testsets.htm).
[^attendance]: [HY-TEK, Recording attendance and yardage](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/recordingattendanceandyarda.htm).
[^paceclock]: [HY-TEK, Export pace clock](https://hytek.active.com/User_Guides_HTML/SwTM8/HTML/exportpaceclock.htm).
[^os2000]: Daktronics, OmniSport 2000 Timing Console Operation Manual (ED-13312), Pace Clock Mode.
[^f901]: Colorado Time Systems, Pace Clock Controller User Guide (F901), Hy-Tek Workout Manager Download.
[^dakpc]: Daktronics, PC-2001 Pace Clock System Display Manual (ED-13737), Team Manager.
[^dakpc2]: Daktronics, PC-2002 Pace Clock System Display Manual (ED-14253), Team Manager.
