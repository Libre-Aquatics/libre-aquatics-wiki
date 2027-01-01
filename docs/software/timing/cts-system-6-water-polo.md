---
title: CTS System 6 Water Polo
seoTitle: CTS System 6 Water Polo timing program
description: >-
  System 6 Water Polo is the Colorado Time Systems program for game and shot timing,
  exclusions, player statistics and scoreboard control on the System 6.
tags:
  - Software
  - Water polo
  - Timing
  - Scoring
---

<!--
Research notes, CTS System 6 Water Polo. Original stub surfaced 2026-12-19 from
cts-shot-clocks.md. Expanded after reading all 53 physical pages of F872 Rev202006.
Printed pp39-41 were rendered: the extraction omits their image-based channel map,
templates and equipment drawing. Main-text references to Appendix C for the map are
wrong; it is Appendix B. Verified operation throughout pp7-32, not just the introduction.

The package lists 012-415, WP-RS2R and two PB-6. Installation is at purchase, by
licensed CTS download or USB/floppy. Before-season updates are recommended. System 5
interface and supply are incompatible. Hardware care in Appendix A belongs on the
hardware pages, not in software maintenance tasks. Battery duration differs within
the guide (p5 about 45 minutes, p21 45 minutes to an hour); no battery figure is used here.

Appendix B channel numbers (decimal) are not destination module addresses:
1 game time; 2 period/shot; 3 exclusion B; 4 exclusion A; 5 scores; 6 timeout;
7 scores/game time; 8 scores/period/game time; 9 shot; 10 time of day; 11 exclusion C;
12 scores/timeout; 13 scorer; 14 cycling fouls;
15/16/19 dark-team fouls for caps1-7/8-14/15-22; 17/18/20 light-team equivalents;
21 period/shot on a six-digit module. Example matrix layouts show three exclusions
per side, scores, clock, period and shot time. Display Link requires Blue-left,
White-right orientation. Horn channels available: 01/02/07/08/09, usual game/shot 01/02.

Current CTS product page verifies discontinued status but not its date. Its release
note lists WaterPolo.1.130 dated 12 November 2024, firmware 1.36+, a requirement for
serial 6875 upward and loss of COM2 with new hardware. It does not require every older
console to update. Package text says one button, unlike F872. The historical rule
amendment advertised there is not treated as a statement of current rules.

Potomac Valley Swimming's independent 2013 printer guide was read through its final
test-page figure caption, five pages, using the publisher's extracted text. It confirms
parallel/USB printing, driver selection, testing and default selection in Sport Loader.
It concerns console printing, not a polo log format. Its screenshots
were not seen.

The held 2008 Making Time Count catalogue was reread in full. Printed p13 names
PoloBase compatibility; p14 distinguishes timer-driven and standalone polo systems.
Protocol, supported versions and transferred functions are unspecified. A separate
PoloBase stub retains the historical advertisement findings. No current integration
claim is made. Launch date, licence price and detailed System 5 program differences
remain unestablished. Dealer search results repeat vendor text and were not counted
as independent technical confirmation.

Sources and claim scope:
- Colorado Time Systems, System 6 Water Polo Software User Guide, F872 Rev202006:
  https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/System6/System_6_Water_Polo_Manual_F872.pdf
  Verified operation, parts, printing, storage and scoreboard mapping.
- https://coloradotime.com/products/system-6-water-polo
  Verified listing status, package text and 2024 release note.
- Potomac Valley Swimming, Colorado Timing System 6: Configuring a Printer,
  6 November 2013: https://web.archive.org/web/20240617092227/https://www.pvswim.org/official/training/CTS-6_Printer.pdf
  (archived June 2024; the original address returned 404 on 31 December 2026).
  Verified console printer setup, not a water polo user guide.
- Colorado Time Systems, Making Time Count: Complete Timing, Training, Scoring and
  Display Solutions, 2008, pp13-14. Local catalogue, copyright 2008, verified.
-->

System 6 Water Polo is an optional [Colorado Time Systems](../../vendors/colorado-time-systems.md)
(CTS) program for the [System 6](../../equipment/swimming/timers/system-6.md) timing console.
It keeps game and shot time, records scores and player fouls,
and supplies data to scoreboards and [shot clocks](../../equipment/water-polo/shot-clock/index.md).
Each team can have three exclusion timers running at once.[^manual]
CTS marks the option as discontinued on its product page, which still provides the
manual and a software update.[^product]

## Installation and versions

The program runs on the timing console and is selected through
[Sport Loader](cts-system-6-sport-loader.md). The manual describes installation at
purchase, an authorized download from CTS, or installation from removable media.
Depending on the console, that medium is a USB drive or floppy disk. CTS recommends
checking for an update before the season. Water polo uses its own
[012-415 keyboard insert](../../equipment/water-polo/accessories/cts-012-415-keyboard-insert.md)
in place of the swimming insert.[^manual]

The listed release, `WaterPolo.1.130`, is dated 12 November 2024 and requires firmware
version 1.36 or later. CTS describes it as an update for revised internal hardware,
required for consoles with serial numbers of 6875 or higher. The same notice says
that COM2 is unsupported because of hardware limitations.[^product]

## Game and shot timing

The game clock controls the running state of the shot and exclusion clocks.
The keyboard provides start and stop controls, while the optional
[WP-RS2R Water Polo Interface Box](../../equipment/water-polo/accessories/cts-wp-rs2r.md)
provides a rocker switch and pushbutton connections. A console keyboard stop overrides
the interface's run position; restarting from the interface then requires moving its
switch through stop.[^manual]

Primary and alternate shot durations are configurable. The keyboard has separate
reset controls for them and an undo function for an erroneous reset. With the
interface box, a held reset button keeps the shot clock stopped; releasing it
restores the selected duration and permits timing to resume. The alternate button
operates when alternate shot timing is enabled. Game, shot and individual exclusion
times can be corrected while the game clock is stopped.[^manual]

Settings cover regulation periods, breaks, halftime and overtime. The game clock can
count upward or downward, with time measured separately for each period or across
the game. When a new shot duration exceeds the game time remaining, the shot display
can show the remaining game time, show the full shot duration, or go blank.[^manual]

Internally, the manual describes timing in thousandths of a second. Scoreboard
presentation is configured separately. Options include running tenths and fractions
when stopped. With running tenths disabled, the running display rounds upward to
whole seconds; a stopped display showing hundredths can therefore show a lower
value. CTS advises disabling running tenths for light-reflective boards.[^manual]

## Teams, exclusions and timeouts

Team scores and individual player records are separate entries. A goal can prompt
for the scorer's cap number, and an exclusion can prompt for the player's cap number
and add a foul to that record. Both prompts can be disabled. Correcting a team's
score and correcting a player's goal total use different controls.[^manual]

Each side has exclusion slots A, B and C. Starting an exclusion also resets the
shot clock. An optional roll-up setting moves a remaining exclusion into an earlier
display slot when that slot becomes vacant; disabling it keeps each exclusion on
its original line. A paired-key control clears all three exclusion times for one
team. Individual cap numbers, goals and foul totals can be edited.[^manual]

Timeout settings specify duration and the initial allowance for each team. Partial
timeouts have their own enable setting, duration and allowance. The scoreboard can
show used or remaining timeouts, with additional choices for totals or full timeouts
when partial timeouts are enabled. A timeout can be started while game timing is
stopped and cleared before its countdown finishes.[^manual]

## Scoreboard output

The scoreboard menu assigns each data channel to a destination module. This lets an
operator change the information shown by a numeric module without changing its
physical address switches. Channels can also be blanked. Testing exercises the
display segments, and a diagnostic mode shows module and channel numbers on the
board. LED numeric displays have intensity controls.[^manual]

Selected channels in the manual's Appendix B have these functions.[^manual]

| Channel | Information |
|---|---|
| 1 | Game clock |
| 2 | Period and shot clock |
| 4, 3, 11 | Exclusion slots A, B and C, respectively |
| 5 | Team scores |
| 9 | Shot clock |
| 10 | Time of day |
| 13 | Scorer's cap number and goal total |
| 14 | Cycling player foul records |
| 15–20 | Fixed groups of player foul totals for the two teams |
| 21 | Period and shot time on a six-digit display |

Scorer displays can hold the latest scorer for a chosen interval before resuming a
cycle of scoring leaders. Fouls and scoring leaders can cycle continuously, between
periods, or remain off. Matrix and video displays use templates for the same game
information. The guide specifies blue on the left and white on the right for
compatibility with [DisplayLink](../display/displaylink.md) template fields.[^manual]

Game and shot horn signals have separate duration and channel settings. They can
operate different horns or share one. The manual identifies channel 01 as the usual
game-horn choice and 02 as the usual shot-horn choice. Simultaneously pressing the
two horn keys sounds both signals without changing the clocks.[^manual]

## Settings and game logs

Changed settings remain temporary until recorded in the console's memory. A separate
save operation copies the current setup to removable media for later restoration or
transfer to another System 6. Starting a new game clears the current game data after
confirmation. Changing sports and shutting down also require confirmation that the
game data will be discarded.[^manual]

The event log records goals and exclusions with the team, cap number, game time and
score. Selected logs can be printed, deleted or saved to the console's supported
removable medium. The guide describes parallel and USB printer connections and
printer-specific formatting settings.[^manual]

Potomac Valley Swimming's independent System 6 printer guide also documents both
connections. It describes adding a printer in Sport Loader, selecting a driver,
testing the output and assigning a default printer. This is console setup that
precedes printing from a sport program.[^pvs]

## Specifications

The software's timing and storage functions depend on the host console.[^manual]

| Item | Detail |
|---|---|
| Host | CTS System 6 |
| Internal time resolution | 0.001 s |
| Simultaneous exclusions | Three per team |
| Game-clock modes | Count up or down; per-period or whole-game timing |
| Removable storage | USB or floppy, according to console hardware |

## Part numbers and accessories

The 2020 manual lists the interface, keyboard insert, two pushbuttons and guide as
the water polo package. The current product page instead lists one pushbutton;
the sources do not explain the difference. Horns, shot clocks and a scoreboard
are listed separately on that page.[^manual][^product]

| Item | Role |
|---|---|
| [012-415 keyboard insert](../../equipment/water-polo/accessories/cts-012-415-keyboard-insert.md) | Labels the water polo keys |
| [WP-RS2R Water Polo Interface Box](../../equipment/water-polo/accessories/cts-wp-rs2r.md) | External game switch and shot-reset inputs |
| [PB-6 pushbutton](../../equipment/swimming/semi-automatic/pushbutton/cts.md) | Shot-reset control connected to the interface |
| [015-383 Y-Adaptor](../../equipment/water-polo/accessories/cts-015-383-y-adaptor.md) | Splits the console output between scoreboard and chained shot clocks |
| [Water Polo Horn](../../equipment/water-polo/accessories/cts-water-polo-horn.md) | Wall-mounted horn cabled to the scoreboard |
| [Wireless Water Polo Horn](../../equipment/water-polo/accessories/cts-wireless-water-polo-horn.md) | Wireless horn listed among CTS accessories |

The numbered parts and wired connection arrangement are documented in F872; both
horns are listed on the product page.[^manual][^product]

## See also

- [Sport Loader](cts-system-6-sport-loader.md): the System 6 program selector and setup utility
- [PoloBase](polobase.md): a water polo event program named in CTS's 2008 compatibility listing.[^catalogue]
- [System 6](../../equipment/swimming/timers/system-6.md): the host timing console
- [Timing software](index.md): the timing-program overview
- [Colorado Time Systems](../../vendors/colorado-time-systems.md): the developer

## References

[^manual]: [Colorado Time Systems, Water Polo guide F872](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/System6/System_6_Water_Polo_Manual_F872.pdf) (Rev202006).
[^product]: [Colorado Time Systems, System 6 Water Polo](https://coloradotime.com/products/system-6-water-polo).
[^pvs]: [Potomac Valley Swimming, Configuring a Printer](https://web.archive.org/web/20240617092227/https://www.pvswim.org/official/training/CTS-6_Printer.pdf) (2013).
[^catalogue]: Colorado Time Systems, Making Time Count catalogue (2008), p. 13.
