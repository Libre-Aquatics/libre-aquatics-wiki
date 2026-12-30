---
title: ALGE SWT-DP swim terminal
description: "The SWT-DP is an ALGE-Timing swim lane terminal built into the pool deck for permanent wiring, with a built-in speaker amplifier, used with the TM-SWIM."
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: SWT-DP
infobox:
  - label: Manufacturer
    value: '[ALGE-Timing](vendors/alge-timing.md)'
  - label: Part number
    value: '`SWT-DP`'
  - label: Type
    value: 'Fixed swim lane terminal'
  - label: Connection
    value: '7-pin bus soldered in and out; 4 mm banana sockets for touchpad, starting block, three push buttons and a speaker'
  - label: Used with
    value: '[TM-SWIM](equipment/swimming/timers/alge-tm-swim.md)'
  - label: Speaker
    value: 'Class D amplifier, 20 W at 4 Ω or 10 W at 8 Ω'
  - label: Power
    value: '12 V from the TM-SWIM for timing; 9–24 V DC for audio'
  - label: Introduced
    value: 'By February 2025'
  - label: Status
    value: 'Current'
  - label: Manual
    value: '[Installation Manual SWT-DP (E25-05-13)](https://alge-timing.com/downloads/userGuides/Swimming-SWT-DP-Installation-BE.pdf)'
maintenance:
  - task: Look over every connection and plug, and have an authorised electrician replace any damaged lead
    intervals: [before-use]
    cite: [manual]
---

<!--
Research notes, ALGE SWT-DP. Mentioned on alge-swt3.md (from the firmware and SwimTime logs) as
of unknown status; given a page 2026-12-08 while building out alge-swt.md. Built out 2026-12-09.

ALGE Installation Manual SWT-DP, Version E25-05-13, 12 pp., PDF made 13 May 2025; live at
alge-timing.com/downloads/userGuides/Swimming-SWT-DP-Installation-BE.pdf (HTTP 200 on 2026-12-09,
last modified 13 May 2025) and archived by the Wayback Machine on 15 March 2026 (the only capture
the availability API returned). Held as
sources/vendors/alge-timing/accessories/alge-swt-dp-installation-manual-e25-05-13. Read in full;
the drawings on pp. 6, 8 and 9 were rendered with PyMuPDF and read, since the text extraction has
none of their labels. Verified from it:
  - Cover carries both "Version-E190726" and "Version-E25-05-13". The TM-SWIM manual cover
    (E24-08-29) carries the same E190726 string, so it is most likely a carry-over from the
    template and not evidence of a 2019 SWT-DP edition. Inferred.
  - Declaration of conformity dated Lustenau, 12 May 2025, signed by the general manager, for
    "TM-SWIM with accessories SWT-DP": IEC 60950:1999 / EN 60950:2000 and EN 60335-1 (with
    amendments to 2006) for safety; EN 55022, EN 55024, EN 61000-3-2 and 3-3 for EMC; cites the old
    Low Voltage Directive 73/23/EEC and EMC Directive 2004/108/EC; CE marked.
  - Section 1: a terminal for swim timing with 4 mm banana connections for touchpad, start block,
    three hand buttons and a speaker output; one per lane and side; single- or double-ended pools.
    For floor mounting, a 4 x 4 x 6 inch junction box set in the deck is recommended, Cantex
    5133707 or Carlon E989NNR named; 2 inch PVC conduit on both sides; a drain at the bottom of the
    box is mandatory, with a 1 inch PVC pipe suggested. The ALGE label faces the pool edge so that
    the hand-button leads run to the rear. Timing part powered from the TM-SWIM; the external 24 V
    supply is needed only for the speaker output; the two supplies must never be joined.
  - p. 6 drawing: an eight-lane pool timed at both ends, with an under-floor box behind each lane
    at each end and further boxes along both side walls, cable runs to a timing room, and a
    scoreboard. Legend: SWT-DP data on 8 x 0.25 mm2 (AWG 23) shielded LiYCY; audio on 2 x 0.22 mm2
    shielded microphone cable; 24 V amplifier supply on 2 x 2.5 mm2 (AWG 13) Lapp OLFLEX CLASSIC
    110 CY 2X2.5; display on 8 x 0.25 mm2 LiYCY, or two Cat 5 runs under 70 m, or four single-mode
    fibres over 70 m for an LED video screen. A 12 x 12 x 6 under-floor box with 110-240 V mains is
    marked as required inside the wall plate (written with foot marks, plainly meaning inches).
    The side-wall boxes are not explained.
  - p. 7: 24 V fed in at the first and last lane to limit the voltage drop, polarity observed;
    2.5 mm2 (AWG 13) for most jobs, 4 mm2 (AWG 11) for the first and last feed when the run to the
    first lane exceeds 70 m or a bus has more than 10 terminals. 24 V and audio (Sound A and B)
    run in parallel to every SWT-DP; audio shield not needed, twisted pair acceptable, but audio
    and data must not share a cable. The 7-pin data cable goes in from the timer side and out to
    the next terminal.
  - Section 3 and p. 8 schematic: the distribution box in the timing room is built by a qualified
    electrician, sited according to IEC 60364-7; only 12 V AC or 30 V DC allowed in zones 0 and 1.
    An earth-leakage breaker (marked optional, 30 mA in the drawing) is recommended. A 24 V supply
    of at least 600 W for a double-sided 10-lane pool; such supplies are open-frame only, so ALGE
    recommends closed-frame supplies of 280-360 W "for each lane" for safety. Read against the
    1.25 A (30 W) per terminal maximum, 20 terminals need 600 W and ten need 300 W, so "each lane"
    most likely means each side of the pool. Inferred; the text is ambiguous and the article says
    so. Inside the box no hotter than 120 F (only Fahrenheit given; not converted). An optional
    relay switches the supply off when the system is idle. The schematic shows inputs from the
    TM-SWIM for the start-unit line, start-side bus, turn-side bus and an audio line, mains
    110-240 V AC, a 600 W 24 V supply behind a power-on relay, and outputs: start-unit line,
    start-side and turn-side SWT bus lines (8 x 0.25 mm2 shielded), audio lines and 2 x 2.5 mm2
    speaker power lines rated 12 A max per side.
  - Section 4 and p. 9 photo: circuit board marked "Swim-Panel P-241101-1". Screw posts for +24 V,
    GNDA, Sound_B and Sound_A, connected by cable lugs; 7-pin headers SWT_IN and SWT_Out, pins
    Nr in/out, GND, +12 V, RS485_A, RS485_B, SH, CLK; data soldered on site. The board number may
    encode November 2024; inferred only, not stated.
  - Test after installation: speaker in each terminal, TM-SWIM on, start and false start to hear
    the tones; PC connected to check that every lane appears; a demo race with each touchpad input
    shorted. Then seal every joint within a day, because pool air corrodes connections quickly.
  - Section 5, care: damp cloth only; rinse mildew-cleaner or similar residue off with clean water;
    no high-pressure cleaner; no cleaning machine driven over it; do not stand or jump on it; a
    loose banana contact is cured by twisting the plug both ways, never by drilling. General
    section: soft cloth, no detergent, no hose. No cleaning interval anywhere.
    The safety page asks for connections and plugs to be checked before use, which is a task (30 December 2026).
  - Section 6: audio 9-24 V DC, 1.25 A max; 4-8 ohm speakers; class D; 20 W at 4 ohm (SPP2) or 10 W
    at 8 ohm max; digital 12 V from the TM-SWIM; contacts 5 V, normally open for touchpad and
    buttons, normally closed for the block. 6.1: at least 4 and at most 16 per bus, tested to 12;
    no speaker under 4 ohm. No dimensions, weight, material or price anywhere.
  - Silent on: an SWT-END terminator; whether SWT-DP and SWT3 can share a bus.

Other held documents:
  - TMS firmware history V24.C1 (4 December 2024): SWT hardware extended so that a touchpad going
    low-resistance holds channel 5, now passed to the PC. Verified (sources/.../software/).
  - SwimTime history V2.5.2.1 (13 February 2025): support for the SWT-DP touchpad failure
    pre-warning. SwimTime help v2.5.4.1, Flash update: with SWT-DP fixed installations use firmware
    V24.C1 or later; other installations are fine on V16.B1. Verified.
  - TM-SWIM manual E24-08-29: no SWT-DP; SWT3 setup and SPA2/SPP2 speakers (SPP2 is the passive
    lane speaker). June 2026 aquatics catalogue: no SWT-DP.
  - ALGE Swim USA, Installation References PDF (2026, sources/vendors/alge-timing/case-studies/):
    several 2025-2026 US and Canadian installs with "ALGE-TIMING deck plates" (Southwest HS
    Minneapolis, Loyalist Barr Homes Kingston, Elkhorn HS, Transit MS "plates"). The product is never
    named, so these are not asserted to be SWT-DP.
  - Carlon E989NNR 4 x 4 x 6 in box is also the box in the Daktronics Section 11480 specification and
    the CTS Gen7 Legacy guidelines (recorded on daktronics-lane-interface.md and
    cts-titanium-deckplate.md). Junction boxes and cable are generic electrical stock and, following
    those pages, get no stubs.
Web, 2026-12-09: no SWT-DP product page on alge-timing.com (site search 404; swimming page and SWT3
page silent); a web search found nothing; alge-swimusa.com home, modules and systems pages name no
deck plate or SWT-DP. The North American units in the manual (inch boxes, AWG, US-made junction
boxes, Fahrenheit) suggest it was written for that market. Inferred.

Sources:
  - ALGE-Timing, Installation Manual SWT-DP, Version E25-05-13 (https://alge-timing.com/downloads/userGuides/Swimming-SWT-DP-Installation-BE.pdf)
  - ALGE-Timing, History file for Time Manager Swim (https://alge-timing.com/alge/download/uC/Change_TMS.txt)
  - ALGE-Timing, History file for SwimTime and SwimTime help v2.5.4.1 (https://alge-timing.com/alge/download/software/Change_SwimTime.txt)
  - ALGE-Timing, Swimming Timing System manual E24-08-29; Aquatic Sports catalogue, June 2026
  - ALGE-Swim USA, Installation References (https://www.alge-swimusa.com/wp-content/uploads/2026/11/ALGE-TIMING_Installation_References_5.pdf)
-->

The SWT-DP is a swim lane terminal made by [ALGE-Timing](../../../vendors/alge-timing.md) of
Lustenau, Austria, for permanent installation in the pool deck. One sits behind each lane at each
timed end. It has 4 mm banana sockets for the lane's touchpad, starting block and three push
buttons, plus a speaker output driven by its own amplifier.[^manual] It works with the
[TM-SWIM](../timers/alge-tm-swim.md) timer, which powers its timing side over the bus.[^manual] The portable terminal for the same
system is the [SWT3](alge-swt3.md).[^tmswim]

See the [deck cabling overview](index.md) for the shared background that applies to all on-deck
wiring.

## Role in the timing system

This section places the SWT-DP in ALGE's TM-SWIM system. Like the SWT3, it collects the timing
impulses for one lane at one end of the pool and passes them along a bus to the TM-SWIM, with a
separate bus for the start end and the turn end.[^manual][^tmswim] A pool may be timed at one end or
at both.[^manual] Each bus takes at least 4 and at most 16 SWT-DP terminals; ALGE says it has tested
up to 12.[^manual]

Unlike the SWT3, the SWT-DP also feeds a lane speaker. A shared audio line and a 24 V supply run
past every terminal, and each terminal amplifies the start signal for the speaker plugged into
it.[^manual]

## History

ALGE has not published a product page for the SWT-DP, and it is not in the June 2026 aquatics
catalogue.[^cat2026] Its first appearance in the sources is in ALGE's software records. In December
2024, version 24.C1 of the TM-SWIM firmware let the terminal hardware report a touchpad whose
resistance is dropping, as a held signal on channel 5.[^tms] SwimTime 2.5.2.1, of February 2025,
added support for what it calls the "SWT-DP touchpad failure pre-warning".[^swimtime] The SwimTime
help advises firmware 24.C1 or later for SWT-DP installations, while other installations can stay
on 16.B1.[^swimtimehelp] The installation manual is dated May 2025.[^manual]

ALGE-Swim USA's 2026 list of reference installations includes several pools in the United States
and Canada fitted with ALGE "deck plates" but does not say which product they are.[^refs]

## Design and construction

The SWT-DP is a circuit board with its connectors on one face. The banana sockets for the timing
inputs and the speaker are on the deck side. Screw posts take the 24 V supply and the two audio
wires on cable lugs, and two 7-pin headers carry the data bus in from the timer and out to the next
terminal.[^manual] The board is labelled "Swim-Panel P-241101-1".[^manual]

The inputs are 5 V contacts. The touchpad and push-button inputs are normally open, and the
starting-block input is normally closed.[^manual] The amplifier is class D and drives a 4–8 Ω
speaker, giving up to 20 W into 4 Ω (ALGE names its SPP2 lane speaker here) or 10 W into
8 Ω.[^manual] The manual does not give the terminal's size, weight or materials.

## Installation

This section summarizes the manual's installation instructions.

### In the deck

For a floor mounting, ALGE recommends setting a 4 × 4 × 6 in junction box into the deck, naming
the Cantex [5133707](cantex-5133707.md) and Carlon [E989NNR](carlon-e989nnr.md). Conduit of 2 in PVC enters from both sides. A drain in the
bottom of the box is mandatory, and ALGE suggests 1 in PVC pipe for it.[^manual] The same Carlon
box appears in Daktronics' and Colorado Time Systems' guidance for their deck plates.[^dakspec][^ctsg7]
The terminal is fitted with its ALGE label toward the pool edge, so that the push-button leads run
away from the water.[^manual]

The manual's sample layout shows an eight-lane pool timed at both ends, with a box behind each
lane at each end and cable runs to a timing room. There, a 12 × 12 × 6 in box with the mains
supply sits inside the wall plate.[^manual]

### Cabling

The manual's layout names a cable for each circuit:[^manual]

| Circuit | Cable |
|---|---|
| Data bus | 8 × 0.25 mm² (AWG 23) shielded LiYCY |
| Audio | 2 × 0.22 mm² shielded microphone cable |
| 24 V amplifier supply | 2 × 2.5 mm² (AWG 13), [ÖLFLEX CLASSIC 110 CY](olflex-classic-110-cy.md) 2X2.5 |

The 24 V supply and the audio pair are wired in parallel to every terminal. The supply is fed in
at the outermost lane on each end of the chain, to keep the voltage drop small, and the polarity has to be
right. A 4 mm² (AWG 11) cable is advised for those two feeds when the first lane is more than 70 m
from the timing room, or when one bus has more than ten terminals. The audio pair needs no shield,
and a twisted pair will do, but it must not run in the same cable as the data. The data bus is
soldered to each terminal on site, in from the timer side and out to the next lane.[^manual]

The timing electronics take 12 V from the TM-SWIM. The 24 V supply powers only the speaker
amplifier, and a pool without lane speakers does not need it. ALGE warns that the two supplies
must never be connected together.[^manual]

### Distribution box

In the timing room the cables meet in a distribution box, which a qualified electrician builds on
site. Its position must follow IEC 60364-7, the standard for electrical installations around
swimming pools, which allows only 12 V AC or 30 V DC in zones 0 and 1.[^manual] The manual's
schematic shows the box taking mains and the TM-SWIM's start-unit line, both bus lines and its
audio line. It sends them on to the deck with a 24 V supply for each side's speaker power, rated to
12 A.[^manual]

For ten lanes timed at both ends, the 24 V supply must deliver at least 600 W. ALGE notes that supplies of that
size are only made as open-frame units, and for safety recommends closed-frame supplies of
280–360 W instead. The manual says these are for "each lane"; with the 600 W figure covering the
whole pool, it appears to mean each side.[^manual] A residual-current breaker is drawn as optional
but recommended, and a relay is suggested to switch the supply off when the system is idle. The
inside of the box should stay below 120 °F.[^manual]

### Testing and sealing

After installation the system is switched on and tested. ALGE's procedure is to plug a speaker
into each terminal, switch on the TM-SWIM and fire a start and a false start to check the audio.
Next, with a PC attached to the TM-SWIM, the operator confirms that every lane appears, and a demo race is run
while each touchpad input is shorted in turn.[^manual]

Once the tests pass, every connection must be fully sealed within one day. ALGE warns that pool air
is corrosive enough to destroy unsealed joints quickly.[^manual]

## Care and maintenance

ALGE asks for the connections and plugs to be looked over before use, and for an authorised
electrician to replace any damaged lead at once.[^manual]

The manual asks for the SWT-DP to be cleaned only with a damp cloth. If mildew remover or another
harsh chemical has been used on the deck, its residue must be rinsed off with clean water. ALGE
rules out high-pressure cleaners, driving cleaning machines over the terminal, and standing or
jumping on it.[^manual]

If a banana plug makes poor contact, ALGE says to twist it briefly in both directions. Drilling out
the socket or similar would damage the contact surface.[^manual] The manual gives no cleaning
interval.

## Compared with the SWT3

The two terminals take the same five inputs per lane, and both run from the TM-SWIM over a bus.
The SWT3 is a portable sealed box. Its bus is chained with screw-lock cables and ends in an
`SWT-END` terminator.[^swt3][^tmswim] The SWT-DP is built into the deck, its bus is soldered on
site, and it adds the speaker amplifier and the 24 V supply that goes with it.[^manual] The SWT-DP
manual does not mention a terminator, or say whether the two terminals can share a bus.

## Specifications

| Specification | Value |
|---|---|
| Inputs | Touchpad, starting block, 3 push buttons; 4 mm banana sockets |
| Contacts | 5 V; normally open (touchpad, buttons), normally closed (block) |
| Timing supply | 12 V from the TM-SWIM |
| Bus | 7-pin, soldered in and out; 4–16 terminals per bus, tested to 12 |
| Audio supply | 9–24 V DC, 1.25 A max. |
| Amplifier | Class D; 20 W at 4 Ω, 10 W at 8 Ω max. |
| Speaker | 4–8 Ω; never below 4 Ω |
| Mounting | 4 × 4 × 6 in junction box in the deck, with drain |
| Conformity | CE, declaration dated 12 May 2025 |

Figures are from the May 2025 installation manual.[^manual]

## Part numbers and accessories

| Item | Part number | Notes |
|---|---|---|
| Fixed swim terminal | `SWT-DP` | One per lane per timed end |
| Timer | [TM-SWIM](../timers/alge-tm-swim.md) | Powers the timing side; firmware 24.C1 or later advised |
| Lane speaker | [`SPP2`](../external-speaker/alge-spa2-spp2.md) | Named for the 20 W at 4 Ω rating |
| Junction box | [Cantex 5133707](cantex-5133707.md) or [Carlon E989NNR](carlon-e989nnr.md) | 4 × 4 × 6 in, third-party |

Sources: installation manual and SwimTime help.[^manual][^swimtimehelp]

## See also

- [ALGE SWT3](alge-swt3.md): the portable terminal of the same system
- [ALGE SWT](alge-swt.md) and [SWT2](alge-swt2.md): the earlier terminal generations
- [ALGE TM-SWIM](../timers/alge-tm-swim.md): the timer the terminals connect to
- [ALGE SPA2 and SPP2](../external-speaker/alge-spa2-spp2.md): ALGE's lane speakers
- [Deck cabling](index.md): the deck cabling overview
- [ALGE-Timing](../../../vendors/alge-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^manual]: [ALGE-Timing, Installation Manual SWT-DP](https://alge-timing.com/downloads/userGuides/Swimming-SWT-DP-Installation-BE.pdf) (Version E25-05-13).
[^tmswim]: [ALGE-Timing, Swimming Timing System](https://alge-timing.com/downloads/userGuides/Swimming-BE.pdf) (manual, Version E24-08-29).
[^swt3]: [ALGE-Timing, SWT3](https://alge-timing.com/en/product/2229/swt3) (product page, as of December 2026).
[^tms]: [ALGE-Timing, History file for Time Manager Swim](https://alge-timing.com/alge/download/uC/Change_TMS.txt) (version 24.C1, December 2024).
[^swimtime]: [ALGE-Timing, History file for SwimTime](https://alge-timing.com/alge/download/software/Change_SwimTime.txt) (version 2.5.2.1, February 2025).
[^swimtimehelp]: ALGE-Timing, SwimTime help (version 2.5.4.1, 2025), Flash update.
[^cat2026]: [ALGE-Timing, Aquatic Sports](https://alge-timing.com/downloads/leaflets/Swimming_KE.pdf) (catalogue, June 2026).
[^refs]: [ALGE-Swim USA, Installation References](https://www.alge-swimusa.com/wp-content/uploads/2026/11/ALGE-TIMING_Installation_References_5.pdf) (2026).
[^dakspec]: [Daktronics, Section 11480 specification (SL-06027)](https://www.centaurproducts.com/wp-content/uploads/2021/07/sl06027-9.doc), 2.05–2.06; dealer copy.
[^ctsg7]: Colorado Time Systems, Gen7 Legacy Architectural Guidelines (©2026), deck plates and conduit.
