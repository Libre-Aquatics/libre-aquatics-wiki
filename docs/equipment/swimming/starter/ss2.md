---
title: Colorado Time Systems SS2 Electronic Start System
seoTitle: CTS SS2 Electronic Start System
description: "The discontinued Colorado Time Systems SS2 Electronic Start System, a 1990s loudspeaker start system: models, start module, operation, and part numbers."
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Colorado Time Systems SS2 Electronic Start System
infobox:
  - label: Manufacturer
    value: Colorado Time Systems
  - label: Part number
    value: '`SS2-1`, `SS2-2`, `SS2-6`, `SS2-8`, `SS2-10`'
  - label: Type
    value: Loudspeaker swimming start system
  - label: Dimensions
    value: 13.25 × 18 × 4 in (33 × 45 × 10 cm)
  - label: Weight
    value: 17 lb (7.7 kg)
  - label: Power
    value: Internal 12 VDC gel-cell battery; external DC charger
  - label: Introduced
    value: '1990s'
  - label: Status
    value: Discontinued
  - label: Manual
    value: CTS F503
maintenance:
  - task: Switch the power off and leave the unit plugged in to charge
    intervals: [after-use]
    cite: [f503]
  - task: Store the unit somewhere cool and dry, with the battery charged overnight first
    intervals: [after-use]
    cite: [f503]
  - task: Swab the female connectors with silicone grease (Dow Corning Compound 111)
    intervals: [yearly]
    cite: [f503]
    supplies: [cotton-swabs, dielectric-grease]
    note: A badly corroded connector is cleaned with Lime-A-Way before it is greased.
---
<!--
Maintenance checklist (3 December 2026): F503 chapter 4 (battery, cable harness, storage) was read. The CTS 2024 checklist start-system rows were not applied, as the SS2 is discontinued and the checklist charge figures name only the current models.
-->

The SS2 Electronic Start System is a discontinued loudspeaker start system for
swimming made by
[Colorado Time Systems](../../../vendors/colorado-time-systems.md)
(CTS) during the 1990s. It consists of a battery-powered start module with a
built-in strobe light, a hand-held starter's microphone, and one or more
loudspeakers. The same speakers carry the starter's voice, so the system also
works as a small public-address system. In CTS's contemporary System 5
documentation the SS2 is the start system that shipped as standard with the
company's swimming timing packages.[^f503][^f506] The deck-wired
[Championship](championship-start-system.md) family and the portable
[Infinity](infinity-start-system.md) family later replaced it in the CTS line.

## Models and naming

The instruction guide (F503 Rev. 0897, first issued 1993) covers five
configurations, which differ only in the speakers supplied with the same start
module:[^f503]

- `SS2-1` is the base system: the strobe-equipped module, a single 40-watt
  speaker, a 25-foot microphone, the internal gel-cell battery, and a charger
  for that battery.
- `SS2-2` pairs a 125-foot cable with a further 40-watt speaker and a kit for
  mounting it on the backstroke flag poles, which brings a speaker within range
  of the far lanes.
- `SS2-6`, `SS2-8`, and `SS2-10` take the base system and add six, eight, or ten
  6-watt under-block speakers. Each count has its own harness: [`LS40-6`](../deck-cabling/cts-ls40-speaker-harness.md),
  `LS40-8`, or `LS40-10`.

The SS2 was the middle member of a series. The System 5 swimming software
guide of 1998 lists three families of CTS electronic start system,
the `SS-1`, the SS2, and the [LS systems](cts-ls-systems.md), alongside the [`ST-15`](../accessories/cts-st-15-transducer.md) start-pistol
transducer.[^f506] The SS2 manual's warranty covers the "Model SS-xx Series"
start-system modules as a family.[^f503] The name remained in use after the
product was discontinued: the current System 6 swimming software guide still
gives "a CTS Infinity, ChampStart or SS-2" as its examples of loudspeaker start
systems.[^f890]

CTS's current power-supply compatibility list names two legacy start systems,
`SS-01` and `SS-02`.[^psu] Those are CTS's later catalog numbers for the
[`SS-1`](ss-1.md) and the SS2. Its start-system troubleshooting page covers both
under SS1 and SS2 headings while calling the units Model SS-01 and Model SS-02,
and it sells a [kit](../accessories/cts-ss-01-upgrade-kit.md) that brings an SS-01 up to SS-02 standard: a new battery,
circuit board, strobe and cabling, and an `M-25` microphone.[^ctsts] One detail
there conflicts with F503. When diagnosing a weak battery, the page suggests
running the start system from its AC charging supply and lists an internal power
transformer as a spare, whereas the 1990s guide says the SS2's charger cannot
power the unit. The support page is undated, so it may describe a later board
revision.[^ctsts][^f503]

Archived copies of Colorado Time Systems' own site bracket the product's withdrawal.
By November 2001 the company's aquatic listing offered the Infinity and no longer
showed the SS2, yet its manuals index of March 2003 still carried SS2 documentation,
and only the Infinity and the SS2 had start-system manuals at that date.[^wb2001][^wb2003]
The SS2 was therefore out of the catalogue while remaining a supported product. A CTS
history page of the same period counts four generations of electronic horn start by
2001, though it does not name them, so the place of the SS2 in that sequence is not
established.[^wbhist]

Sources outside Colorado Time Systems are almost silent on the SS2. No dealer catalogue
listed it: the earliest archived Recreonics page for CTS start systems, from 2003, sells
the Infinity alone. That page is still useful, because it describes the Infinity in the SS2's own
accessory vocabulary, down to the 40-watt corrosion-resistant speaker, the second
speaker on a 125-foot cable for the far lane, the 6-watt under-block speakers and the
internal gel-cell battery. The accessory line therefore carried forward
intact.[^recreonics] Colorado Time Systems holds patents on its touchpad and on the
textured surface later sold as AquaGrip, but none covering a start system, a starting
signal or a false-start recall, so the SS2's design appears never to have been
patented.[^pat940][^pat799] A Colorado Time Systems advertisement in the September 1992
issue of Swimming World and Junior Swimmer places the company in the trade press during
the SS2's production life, and gives its Loveland, Colorado address five years before
the F503 manual does. The advertisement names no product, and its description of
the firm as "the leader in precision sport timing" is the company's own.[^sw1992]

## Design and hardware

The start module is an open-frame unit 13.25 in high, 18 in wide, and 4 in
deep, and it weighs 17 lb. Hook-and-loop straps hold a sliding polycarbonate weather
cover over its circuit board, and every connection lands directly on that board:
two identical speaker jacks, three identical microphone jacks, two timer-start
outputs, a backup button-start connector, and the strobe, battery, and recharge
connectors. A single volume control on the board sets the public-address level;
the start and recall tones always sound at full volume. The rear panel carries a
moulded rest that the microphone hangs on when it is not in
use. The module sits on a tabletop or mounts through a standard
1/4-20 tripod bracket or an optional wall-mount kit; the manual's setup
chapter names the optional tripod [`TR-1`](../accessories/cts-tr-1-tripod.md) while its specifications page names
the [`TR-2`](../accessories/cts-tr-2-tripod.md), and it does not explain the difference.[^f503]

The module itself contains no built-in speaker: every speaker plugs into one
of the two speaker jacks on the circuit board. The base speaker is a reflex
design rated at 40 watts into 8 ohms and built to resist moisture and corrosion; the
multi-lane configurations use 6-watt under-block speakers on an `LS40` cable
harness, and the system can be expanded to a total of 20 speakers and three
microphones. Because starting blocks vary, CTS leaves permanent mounting of the
speakers to the customer.[^f503]

Power comes from an internal 12 VDC rechargeable gel-cell battery. CTS presents that as a
safety decision, since no mains supply then has to reach the deck. The
external charger (115 VAC, three-prong grounded) charges the battery only
with the module switched off, and the SS2 does not operate while charging;
CTS therefore advises recharging overnight after each day's use. A full
charge runs the system for one to two days of typical use, and heavy
public-address use shortens that; left unused, the battery drains by roughly a
fifth over a two- to three-month period. The optional [`BP-3`](../accessories/cts-bp-3.md) external
battery pack matches the internal battery's capacity and extends operating
time, but cannot recharge the internal battery. A 4 A automotive blade fuse
protects the battery circuit.[^f503]

## Operation

The starter's microphone has a push-to-talk switch on its side and a
start button on top. Pressing push-to-talk alone carries the starter's voice
to the speakers as a public-address system. Holding push-to-talk and pressing
the start button fires the start: a 0.5-second dual-tone blast, a
simultaneous strobe flash, and a start pulse to the timer. Pressing the start
button a second time within five seconds signals a false-start recall, a
repeating dual tone; after five seconds the module resets and accepts another
start. With more than one microphone connected, a recall fails if two
starters press their buttons at the same time, so the manual directs that one
starter be designated to control recalls.[^f503]

<figure class="wiki-figure">
  <audio controls preload="metadata" src="/assets/start-tone-cts-classic-half-second.mp3" aria-label="CTS classic start beep, half-second version"><a href="/assets/start-tone-cts-classic-half-second.mp3">CTS classic start beep, half-second version (MP3)</a></audio>
  <figcaption>An illustration of the classic CTS beep at the half-second length documented for this model, built from recordings of later CTS start systems. This model itself was not recorded.</figcaption>
</figure>

No SS2 has been recorded for this wiki, so its frequencies are not measured. The
clip is the classic CTS beep as recorded on later CTS start systems, 600 Hz with a
weaker 800 Hz component, played for the half second that CTS documents for the SS2.
It assumes the dual tone itself did not change between models. The [start-systems
overview](index.md) gives the measurements and how they were made.[^tones]

The camera-type strobe flashes automatically with every start pulse and needs
about 30 seconds between flashes to recharge; a start given before the strobe
circuit has recharged sounds the tone without a flash. The manual tells anyone
timing by hand to watch for the flash rather than listen for the tone: sound
takes a measurable time to cross the deck, so a watch started on the tone runs
late by an amount that grows with distance from the nearest speaker. Research on
sprint starts has measured that penalty directly: reaction times lengthen
the farther a competitor sits from the source of the sound.[^brown] CTS notes a second
benefit, that a visible signal serves swimmers with a hearing impairment; see
the overview of [swim start systems](index.md) for the governing-body rules behind this
practice.[^f503] A weaker or longer start tone indicates a low battery.[^f503]

Both the tone and the flash are required by rule. USA Swimming's rule on
loudspeaker start systems obliges a meet to provide an electronic device that
generates both the starting and the recall signal. The same device must
fire a strobe, or some comparable visual signal, placed about 15 feet down the pool
from the starting end on whichever side the starter occupies, so that hand timers and
swimmers who cannot hear the tone still get the start. The rule leaves the speakers themselves to the installer,
and allows them under or beside each block, between alternate blocks, along the sides,
or behind the blocks, provided the sound reaches every lane
evenhandedly.[^usas103] USA Swimming prefers a system that meets that rule as
the starting device.[^usas103]

## Connections

The SS2 has two timer-start outputs on its circuit board: a
normally-open (N.O.) output used by all CTS timers, such as the
[System 5](../timers/system-5.md) Sports Timer, and a normally-closed (N.C.)
output for other manufacturers' timers. The later
[Championship](championship-start-system.md) dropped the built-in N.C.
output, which on that system requires factory modification.[^f503][^f875]
The start connection runs through a start jumper cable, model [`SJ-25`](../accessories/cts-r-sj-start-jumper-cable.md)
(25-foot) or `SJ-50M` (50-metre), to the timer's cable harness or to an
in-deck wiring plate; in System 5 installations it plugs into the start
connector of the touchpad-and-button-A cable harness.[^f503][^f506] Should the
microphone's start button fail, an optional hand-held pushbutton wired to the
button-start connector can fire the start instead.[^f503]

The manual specifies placing the module at least 10 feet (3 m) from the pool
edge, and choosing a spot where the strobe stays in view of the officials and
the crowd.[^f503]

## Care and maintenance

F503 says the SS2 needs no routine maintenance beyond a few habits. The battery lasts longest
when it is never run flat, so the unit is switched off and left on charge after every use, and a
start tone that goes quieter or longer is the sign that it needs charging. Speakers, harness
terminals and start-cable connectors should not be left wet. Once a year the female connectors are
swabbed with silicone grease, after a Lime-A-Way clean if they are badly corroded, and the unit is
stored cool and dry after a night on charge.[^f503] The SS2 predates CTS's 2024 maintenance
checklist, which names only current start systems.

## Specifications

| | |
|---|---|
| Dimensions (H × W × D) | 13.25 × 18 × 4 in (33 × 45 × 10 cm) |
| Weight | 17 lb (7.7 kg) |
| Power | Internal 12 VDC gel-cell battery; 115 VAC external charger |
| Charging | Module must be off; does not operate while charging |
| Battery life | One to two days typical; about 20% self-discharge in 2 to 3 months idle |
| Fuse | Automotive blade, 4 A |
| Built-in speaker | None; speakers connect to the two board jacks |
| Speakers | 1 or 2 × 40 W, 8 Ω reflex, or 6/8/10 × 6 W under-block; expandable to 20 |
| Microphones | Up to 3, on identical interchangeable jacks |
| Start outputs | Normally-open (CTS timers) and normally-closed (other timers) |
| Start tone | 0.5 s dual-tone blast with simultaneous strobe flash |
| Recall | Repeating dual tone, within 5 s of the start pulse |
| Strobe | Camera strobe, about 30 s recharge between flashes |
| Mounting | Tabletop, 1/4-20 tripod bracket, or wall-mount kit |

## Part numbers and accessories

- `SS2-1` / `SS2-2` / `SS2-6` / `SS2-8` / `SS2-10`, the five sold
  configurations.[^f503]
- `LS40-6` / `-8` / `-10`, lane-speaker cable harness; the number is the lane
  count. The naming continues on the later Championship, which uses `LS40-6`
  through `LS40-12`.[^f503][^f875]
- [`SP-125`](../external-speaker/cts-r-sp-40w.md), an extra 40 W speaker on a 125-foot lead, used to reach the far
  lanes; [`SMK-1`](../accessories/cts-smk-1.md), the backstroke-flag mounting kit that carries it.[^f503]
- [`SP-4`](../external-speaker/cts-sp-4.md), a 40 W speaker on a short 6-foot lead.[^f503]
- [`M-50`](../accessories/cts-m-microphone.md) / `M-100` / `M-200`, replacement microphones; the number is the cable
  length in feet.[^f503]
- `SJ-25` / `SJ-50M`, start jumper cable to the timer (25 ft or 50 m).[^f503]
- `BP-3`, external battery pack.[^f503]
- `TR-1` / `TR-2`, optional tripod (the manual names both); wall-mount
  kit.[^f503]
- Factory replacement parts: circuit board, speakers, cables, strobe, battery,
  battery charger, and front panel.[^f503]

## See also

- [SS-1](ss-1.md): the predecessor, new in 1984
- [Championship Start System (CHAMP-SSM)](champ-ssm.md): the pre-2005
  deck-wired generation that followed the SS series
- [Championship Start System](championship-start-system.md) and
  [Championship Elite Start System](championship-elite-start-system.md): the
  current deck-wired line
- [Infinity Start System](infinity-start-system.md): the portable CTS start
  family
- [System 5](../timers/system-5.md): the timing console of the SS2's era
- [Colorado Time Systems lane speakers](../external-speaker/cts.md): the
  under-block speakers this system drives
- [Start systems](index.md): the full CTS start-system lineup
- [Colorado Time Systems](../../../vendors/colorado-time-systems.md): the
  manufacturer

## References

[^f503]: Colorado Time Systems, Electronic Start System Model SS2 Instruction Guide (F503 Rev. 0897, ©1993), formerly on the CTS Spanish-language site.
[^tones]: [Libre Aquatics Wiki, Start systems: start tones](index.md#start-tones) (recordings measured for the wiki, 2026).
[^f506]: [Colorado Time Systems, Swimming 5 for the System 5 Sports Timer user guide (F506, Rev. 0698)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/System5/System5swim-man.pdf), hardware-setup chapter (the SS2 as the standard package start system) and start-system appendix (the `SS-1`/SS2/LS series).
[^f890]: [Colorado Time Systems, Swimming 6 for the System 6 Sports Timer user guide (F890)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/System6/System_6_Swimming_Manual_F890.pdf), timing-corrections section ("a CTS Infinity, ChampStart or SS-2").
[^psu]: [Colorado Time Systems shop, Start System Power Supply (R-920-059)](https://shop.coloradotime.com/products/start-system-power-supply-920-029), compatibility list covering `SS`/`SSF`/`WSS`/`WSSF`, `INF-SSM`/`INF-SSMF`, and legacy `SS-01`/`SS-02`.
[^ctsts]: [Colorado Time Systems, Start System Troubleshooting Guide](https://coloradotime.com/support/start-system-troubleshooting-guide), SS1 and SS2 sections (`SS-01`, `SS-02`, upgrade kit).
[^f875]: [Colorado Time Systems, Championship Start Instruction Guide (F875 Rev. 202202)](https://coloradotime.com/hubfs/CTS%20Website%20%20Assets/Manuals/Swim%20Timing%20Components/Start%20Systems/Champ_Start_User_Guide_F875.pdf).
[^usas103]: [USA Swimming, 2025 Rulebook](https://websitedevsa.blob.core.windows.net/sitefinity/docs/default-source/governance/governance-lsc-website/rules_policies/rulebooks/2025-mini-rulebook.pdf), 103.18 Loudspeaker Start System and 101.1.1 (the preferred starting device).
[^brown]: [Brown, Kenwell, Maraj and Collins, "Go" Signal Intensity Influences the Sprint Start](https://sites.ualberta.ca/~dcollins/Articles/Brown2008.pdf), Medicine & Science in Sports & Exercise 40(6), 2008 (PMID 18460990).
[^wbchamp]: [Colorado Time Systems, Championship Start System](https://web.archive.org/web/20031202233251/http://www.coloradotime.com/aquaticproducts/light_reflective/prod_champ_start.asp) (archived 2 December 2003), fixed 110 V or portable battery operation.
[^wb2001]: [Colorado Time Systems, Aquatic products](https://web.archive.org/web/20011117074620/http://www.coloradotime.com/aquatic.htm) (archived 17 November 2001), the Infinity listed and the SS2 absent.
[^wb2003]: [Colorado Time Systems, Manuals](https://web.archive.org/web/20030303121715/http://www.coloradotime.com/customersupport/manuals.asp) (archived 3 March 2003), Infinity and SS2 the only start-system manuals.
[^wbhist]: [Colorado Time Systems, History](https://web.archive.org/web/20011117080053/http://www.coloradotime.com/history.htm) (archived 17 November 2001), four generations of electronic horn start; founded 1972.
[^recreonics]: [Recreonics, Colorado Time Systems start systems](https://web.archive.org/web/20030604000000/http://www.recreonics.com/fyi/colorado_start.htm) (archived 4 June 2003), the Infinity and its speaker and battery accessories.
[^pat940]: [US Patent 3,920,940, Pressure actuated switch and method for making same](https://patents.google.com/patent/US3920940A/en) (Colorado Time Systems, filed 1974, issued 1975; the touchpad switch).
[^pat799]: [US Patent 5,702,799, Slip resistant texture for wet skin contact surfaces](https://patents.google.com/patent/US5702799A/en) (Colorado Time Systems, filed 1995; the texture later sold as AquaGrip).
[^sw1992]: Colorado Time Systems advertisement, *Swimming World and Junior Swimmer*, September 1992, p. 68. [Issue PDF](https://www.swimmingworldmagazine.com/premium/samples/199209sw.pdf).
