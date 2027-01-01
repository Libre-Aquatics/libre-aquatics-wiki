---
title: OES ISC-HHX
seoTitle: OES ISC-HHX handheld controller
description: >-
  The ISC-HHX is an OES handheld wireless scoreboard controller with a rechargeable battery,
  sport-specific controls and a programmable segment timer.
tags:
  - Equipment
  - Scoring
infoboxTitle: OES ISC-HHX
infobox:
  - label: Manufacturer
    value: '[OES](vendors/oes.md)'
  - label: Part number
    value: '`ISC-HHX` (900 MHz); `ISC-HHX24` (2.4 GHz)'
  - label: Type
    value: Handheld wireless scoreboard controller
  - label: Display
    value: 128 × 64 pixel LCD with three-colour backlight
  - label: Radio
    value: '902–928 MHz (`ISC-HHX`); 2.4000–2.4835 GHz (`ISC-HHX24`)'
  - label: Dimensions
    value: '150 × 90 × 25 mm, W × D × H (manual; paired inch figures differ)'
  - label: Weight
    value: Less than 1 kg (less than 2.2 lb)
  - label: Power
    value: Lithium-ion cell; 5 V, 1 A Micro-USB supply
  - label: Battery life
    value: About 10 hours (manufacturer figure)
  - label: Manual
    value: ISC-HHX User Manual, HHX-J2.1
    href: 'https://www.oes-inc.com/app/uploads/sites/2/2025/09/ISC-HHX-UserManual_J2.1v1.pdf'
maintenance: none
---

<!--
Research notes, OES ISC-HHX. Stub created 2026-12-30 from the ISC85X build-out;
expanded 2026-12-31.

Sources and verified findings:
- Intelligent Scoreboard Controller, Model ISC-HHX, User Manual, Rev HHX-J2.1:
  https://www.oes-inc.com/app/uploads/sites/2/2025/09/ISC-HHX-UserManual_J2.1v1.pdf
  Held in sources/vendors/oes/scoreboard-controllers/. Complete extraction read, including
  all sports, segment timer and appendices. PDF has 36 physical pages: cover, 33 numbered
  pages, blank page and rear cover. Body footers say issued 4 February 2022; rear cover
  says 2 February 2022. Rendered numbered pp5 and 30 to check hardware and specifications.
  Two radio versions: ISC-HHX 900 MHz, ISC-HHX24 2.4 GHz. ABS case with rubber inserts;
  128 × 64 LCD; three-colour backlight; internal antenna; lithium-ion cell, about 10 h;
  side power switch and Micro-USB, charger 5 V 1 A. More backlight or radio power reduces
  runtime. Capacity, battery part number and charging duration not stated.
  Generic features say 1000 ft range. Appendix A is more specific: HHX 300 ft indoors and
  1000 ft outdoors, HHX24 up to 300 ft; frequencies 902–928 MHz and 2.4000–2.4835 GHz.
  Appendix dimensions 150 × 90 × 25 mm W × D × H are paired with 5.75 × 3.50 × 1.00 in;
  these are not exact equivalents. Weight under 1 kg / under 2.2 lb; 0–50 C / 32–122 F.
  Radio options: channels 0–7, power 0–4, display groups A–H; protocol factory-set.
  Names on controller limited to five characters; scoreboard caption length configurable.
  General backlight yellow 10 s after a normal key press; red 5 s on clock stop/expiry,
  green 5 s on start. Startup recall timeout 60 s, then new game; power-off display response
  after 15 s. Game timer editing requires stopped timers. Ordinary game limit 99:59.99,
  with baseball using hours; scores 199; period 9; shot clock 99 s, two reset presets.
  Hockey queues four penalties per team, two active; protocol sends only last minute digit.
  Field/court modes described: basketball, football, baseball, soccer, rugby, hockey,
  volleyball, tennis, wrestling, lacrosse and track; separate shot-clock and segment functions.
  No swimming or water-polo mode found. Segment programming: indices through 99, duration
  at most 59:59 each, intermission and 0–9 s horn settings, selectable first/last segments;
  board uses time plus home/guest score fields. Menu diagrams not reproduced.
  Care check: entire manual contains no repeated care, cleaning, storage or charging task
  with a stated interval, so maintenance is none. Warranty periods are not replacement
  intervals: general ISC coverage 5 years, batteries/chargers 60 days in this edition.
- https://www.oes-scoreboards.com/product/controller-isc-hhx/
  and https://www.oes-scoreboards.com/product/controller-isc-hhx24/
  Separate current manufacturer listings verify both model names and multiboard marketing.
  They promote Controller Case-HHX and Bolt software; own stubs added for both. No price
  or stock statement used. Their labelled HHX specification link redirected to an ISC Wired
  Remote PDF when checked, so that link is not used as the controller's specification.
- https://www.oes-inc.com/app/uploads/sites/2/2025/01/Controllers-ISC-HHX-Jan-8th-2025.pdf
  Correct one-page HHX sheet read in full: confirms both bands, LCD and plastic enclosure.
  Claims all-sport compatibility but names no aquatic mode; no range or runtime detail.
- Danvers Indoor Sports, How To Operate The Scoreboard Remote, January 2022, two-page guide.
  Publisher access page: https://danversindoorsports.com/schedules/referees-schedule/
  Its indexed file is named OES-Scoreboard-Remote-Operation.pdf; complete text read through
  the download link on that page. Independent
  user-authored source, not a copy of the OES manual. Confirms the physical controls, soft-key
  workflow, battery indicator, charging while operating and stopped-clock time editing.
  Its advice to ignore saved-game recall is local practice, not a product limitation; use
  the manual's distinction between CLEAR/new and ENTER/saved. Its 75% charge suggestion is
  also local guidance and not a manufacturer maintenance interval. The page lists it as
  How to operate the OES Scoreboard Remote. No facility-specific workflow
  is presented as the universal operation of the controller.
- https://www.oes-scoreboards.com/product/controller-controller-case-hhx/
  Case page gives 3 lb and foam compartments and describes resistance to water/dust;
  those case claims are not transferred to the controller. Full findings on case stub.
- https://www.oes-scoreboards.com/bolt/
  Publisher identifies live-event software with graphics/video, playlists, hotkeys and
  controller-fed data. No specific ISC-HHX interface or protocol established; own stub.

Unresolved: launch date; driver/radio module manufacturer; an ingress rating; exact battery
capacity and replacement procedure; compatibility with other scoreboard brands or pool
timing consoles. Similar naming does not establish that the Colorado Time Systems ISC-HH
is an ancestor of this model. An earlier HHX-J2.1 manual with 2017 issue headers and a 2011
specification surfaced in searches but were not read completely; they do not establish a
launch date here. No independent range or runtime measurement was found.
-->

The ISC-HHX is a handheld wireless scoreboard controller made by [OES](../../../vendors/oes.md).
It combines a game clock, scoring controls and a programmable segment timer in a unit with a
rechargeable battery. The `ISC-HHX` uses the 900 MHz band; the `ISC-HHX24` uses 2.4 GHz.[^manual]
OES markets the family for multiple sports and for controlling more than one scoreboard.[^sheet]

## Role in the scoreboard system

The handheld supplies the game data and transmits it to the scoreboard's radio system. Its
selected sport determines which clock, score and statistics controls appear on the screen.
The protocol setting is assigned at the factory, while the sport can be changed in setup.[^manual]

The 2022 manual covers field and court sports, including a stand-alone shot-clock mode. It
does not document a swimming or water-polo mode. The manufacturer's broader all-sport
description does not provide a pool-specific configuration.[^manual][^sheet]

## Design and hardware

The enclosure is ABS plastic with rubber inserts. A 128 × 64-pixel LCD sits between the
number keypad and a column of dedicated `RUN`, `STOP`, `HORN` and `MENU` buttons. Four keys
below the screen take the functions shown immediately above them.[^manual][^operator]

The backlight uses colour to indicate clock activity. Red appears for five seconds when the
clock stops or expires, and green for five seconds when it starts. Ordinary key presses
activate yellow lighting for ten seconds. Display contrast and backlight brightness are
adjustable and retained after power-off.[^manual]

## Radio connection and range

Both versions have an internal antenna. The manual specifies eight radio channels, five
transmit-power settings and display groups identified by letters A–H. Channel and group
settings associate the controller with the intended displays. OES requires other controllers
to be switched off during radio setup.[^manual]

The range depends on the model and location.[^manual]

| Model | Frequency band | Manufacturer's range figure |
|---|---|---|
| `ISC-HHX` | 902–928 MHz | 300 ft indoors; 1000 ft outdoors |
| `ISC-HHX24` | 2.4000–2.4835 GHz | Up to 300 ft |

These are the model-specific figures in Appendix A. The manual's introductory feature list
gives a general 1000 ft figure without distinguishing the two radios; the appendix supplies
the narrower limits. Higher transmit-power settings reduce battery life.[^manual]

## Software and operation

At startup, the controller offers a new game or the saved data from its previous session.
If the operator does not choose within 60 seconds, it starts a new game. The main menu is
reached by holding `MENU` on the main screen after stopping the game clock.[^manual]

An operator first selects a field with a key below the screen, then enters a number or
chooses an available setting. `ENTER` accepts the entry.[^manual][^operator]

Game-time editing requires stopped timers. The ordinary game clock accepts values through
99 minutes, 59.99 seconds; baseball uses an hours-based display. In most modes, the scoreboard
shows tenths during the final minute, with exceptions for football and soccer;
a football setup option turns the tenths on. Team scores
can reach 199 and periods can reach 9.[^manual]

The shot-clock function has two reset presets and accepts values through 99 seconds.
Sport-specific functions include hockey penalty queues, football field position, baseball
counts and innings, and tennis or volleyball sets. In hockey, four penalties can be stored
for each team, with two running and two waiting. The manual warns that its message protocol
transmits only the final digit of the penalty minutes.[^manual]

Team captions on the handheld can contain five characters. The scoreboard's caption length
is configured separately.[^manual]

## Segment timer

The segment timer runs a programmed sequence of intervals separated by an intermission
setting. The time display carries the interval duration. Segment positions are shown as
home and guest scores: the current segment on the home side and the sequence's total on
the guest side.[^manual]

The operator can program segment numbers through 99. Each interval can last up to 59 minutes,
59 seconds, with a horn duration of 0–9 seconds. A zero horn setting suppresses the sound.
The first and last segments to run are selectable, so a stored sequence can be used in
part.[^manual]

## Power and charging

The controller has an internal lithium-ion cell, a battery-level indicator and a side-mounted
Micro-USB connection. The specified charger supplies 5 V at 1 A. OES gives an approximate
operating time of ten hours; greater backlight brightness and higher radio power shorten
that time.[^manual]

Operation can continue during charging, with an animated indicator showing that the battery
is receiving charge.[^operator] After the controller is switched off, the manual gives the
scoreboard 15 seconds before it blanks or returns to its time-of-day display.[^manual]

## Care and maintenance

The 2022 user manual specifies no repeating cleaning, storage or battery-recharge interval.
It identifies the charger requirements and battery indicator but gives no charging duration
or battery replacement period.[^manual]

OES sells a separate [Controller Case-HHX](../accessories/oes-controller-case-hhx.md) with
foam compartments for the controller and accessories. The company describes the case as
resistant to water and dust; that description applies to the case.[^case]

## Specifications

These figures come from the 2022 user manual; radio range is qualified by model above.[^manual]

| Item | Value |
|---|---|
| Enclosure | ABS plastic with rubber inserts |
| Display | 128 × 64 pixels; yellow, red and green backlight |
| Radio | 900 MHz or 2.4 GHz, depending on model; internal antenna |
| Battery | Lithium-ion cell; about 10 hours of use |
| Charger | 5 V, 1 A, Micro-USB |
| Operating temperature | 0–50 °C (32–122 °F) |
| Dimensions | 150 × 90 × 25 mm, W × D × H; paired inch figures 5.75 × 3.50 × 1.00 in |
| Weight | Less than 1 kg (less than 2.2 lb) |

The manual's metric and inch dimensions are not exact equivalents.[^manual]

## Part numbers and accessories

This section lists the two controller versions and the related products OES names with them.

- `ISC-HHX` is the 900 MHz model, and `ISC-HHX24` is the 2.4 GHz model.[^manual]
- [Controller Case-HHX](../accessories/oes-controller-case-hhx.md) is the separately listed
  carrying case.[^case]
- [Bolt](../../../software/display/oes-bolt.md) is OES event-production software promoted
  alongside the controller. Its product page describes controller-fed scoring data, without
  specifying the ISC-HHX connection.[^product][^bolt]

## See also

- [OES ISC-9000](oes-isc-9000.md): another OES scoreboard controller
- [OES ISC Edge](oes-isc-edge.md): the touchscreen controller
- [Colorado Time Systems ISC-HH handheld controller](cts-isc-hh.md): a separately documented handheld
- [Scoreboard control](index.md): the scoreboard control overview
- [OES](../../../vendors/oes.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [OES, ISC-HHX User Manual](https://www.oes-inc.com/app/uploads/sites/2/2025/09/ISC-HHX-UserManual_J2.1v1.pdf) (HHX-J2.1, February 2022).
[^sheet]: [OES, Controllers: ISC-HHX](https://www.oes-inc.com/app/uploads/sites/2/2025/01/Controllers-ISC-HHX-Jan-8th-2025.pdf).
[^product]: [OES, ISC-HHX](https://www.oes-scoreboards.com/product/controller-isc-hhx/).
[^operator]: [Danvers Indoor Sports, Scoreboard remote operation](https://danversindoorsports.com/schedules/referees-schedule/) (January 2022 guide).
[^case]: [OES, Controller Case-HHX](https://www.oes-scoreboards.com/product/controller-controller-case-hhx/).
[^bolt]: [OES, Bolt](https://www.oes-scoreboards.com/bolt/).
