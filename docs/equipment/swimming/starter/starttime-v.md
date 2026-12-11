---
title: Swiss Timing StartTime V
description: "The Swiss Timing StartTime V starting device: e-gun and microphone versions, sport presets, the Wireless Recaller, audio, connectors, specs, and part numbers."
updated: 2026-12-11
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: Swiss Timing StartTime V
infobox:
  - label: Manufacturer
    value: Swiss Timing
  - label: Part number
    value: '`3481.930` (microphone unit), `3481.931` (e-gun)'
  - label: Type
    value: Electronic starting device
  - label: Speaker
    value: Built-in loudspeaker and amplifier
  - label: Amplifier
    value: 'Up to 2 x 20 W; external load 3.2 to 16 Ω'
  - label: Flash
    value: 'Integrated optical flash (e-gun flash 0.1 s, sun-visible >200 m)'
  - label: Dimensions
    value: 395 × 192 × 160 mm
  - label: Weight
    value: 5.8 kg
  - label: Power
    value: 'Integrated 12 V, 7 Ah lead-acid battery'
  - label: Protection
    value: IP43 (main unit); IP64 (e-gun)
  - label: Manual
    value: Swiss Timing 3481.560.02
    href: >-
      https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3481.560.02_STV_Egun_User_Manual.pdf
maintenance: none
---

<!--
Maintenance checklist (25 November 2026): the manual (3481.560.02) was searched. Its maintenance chapter
covers the fuses and states no interval.
-->

The StartTime V is an electronic starting device made by Swiss Timing Ltd of
Corgémont, Switzerland, for swimming, athletics, and speed skating. It generates
the start signal for the race: a sound through the high-fidelity speaker
built into the unit and any connected external loudspeakers, an optical flash, and a
start pulse to the timing console.[^datasheet] It is sold in two versions, with
a start and microphone unit (article 3481.930) or with an e-gun trigger (article
3481.931); neither the e-gun nor the microphone unit is compatible with the
earlier [StartTime IV](starttime-iv.md).[^datasheet] The overview of
[swim start systems](index.md) covers the shared background that applies to every starter.

## Design and hardware

The main unit measures 395 by 192 by 160 mm, weighs 5.8 kg, and is protected to
IP43. Setup is menu-driven through an LCD and keypad, and power comes from an
integrated 12 volt, 7 Ah lead-acid battery with an indoor-only charger; the
battery holds its charge for up to 12 months when not in use, and a battery
indicator shows four levels of charge. The manual rates a full charge at 1,000 starts with
the unit working stand-alone.[^manual] The operating range is -10 to +50 degrees
C, the storage range -20 to +70 degrees C, and the unit is rated for 20 to 80
percent relative humidity, non-condensing.[^datasheet] Three LEDs on the main unit's front panel
report its state: a steady green light while it is on, a flashing green light while the battery
charges, and a flashing red light when the battery is low.[^manual]

In the microphone-unit version, the starter gives the start from the start and
microphone unit (SMU) while the microphone amplifies the verbal commands; in
the e-gun version, pulling the trigger of the electronic gun plays the sound,
fires the flash, and sends the start pulse, and a second pull within a
programmable delay plays the false-start sound. The e-gun replaces the
traditional powder gun, which Swiss Timing notes is difficult or prohibited to
import in most countries.[^datasheet]

### E-gun and microphone unit

The two trigger heads are interchangeable but not sold together: the unit runs
with the e-gun or the microphone unit depending on the sport and the client's
needs.[^datasheet]

The e-gun measures 280 by 35 by 140 mm, weighs 820 g with its cable, and carries
a 7 m cable. It takes a 7 to 18 volt DC input and is protected to IP64, a higher
rating than the main unit. Its integrated flash lasts 0.1 s, is visible in
sunlight beyond 200 m, and radiates 360 degrees horizontally and 90 degrees
vertically.[^datasheet]

The start and microphone unit measures 118 by 25 by 80 mm without its buttons,
weighs 650 g with its cable, carries a 7 m cable, and is protected to IP43. It
holds the START push button, the SPEAK connector for the microphone, the READY 1
and READY 2 indicators, and a LOW BATTERY warning.[^datasheet][^manual]

The e-gun carries its own small keypad and indicator lights. Its READY 1 light shows that the
main (primary) timing device is ready and its READY 2 light the backup (secondary) one, the
same pair the microphone unit has, and a FLASH CHARGE light stays on while the flash recharges.
The keypad sets the audio channel. One press puts the gun in SPEAK mode, so that the starter's
commands go out through the headset microphone, and a further key press selects a TEST mode that
fires the gun without the start sound.[^manual]

The e-gun is the current form of Swiss Timing's electronic start gun, a flash gun
the company introduced to replace the powder pistol and its transducer. Swiss
Timing first used the electronic gun at the 2010 Vancouver Winter Olympic Games,
initially with the earlier StartTime IV; the StartTime V succeeds that unit, which
is why the StartTime IV cannot use its e-gun or microphone unit.[^egunds][^datasheet] Independent coverage of the design notes that
the gun makes no report of its own and sounds only through the loudspeakers, so
that every athlete hears the start at the same instant rather than as the sound
reaches them across the pool or track.[^core77][^swisswatches]

## Operation

The power key is held for 5 seconds to switch on and 3 seconds to switch off, and the unit
turns itself off after 90 minutes under all three presets.[^manual] At power-on the unit runs
a self-test: the LOW BAT (red), READY 1, and READY 2
(green) indicators light in sequence and the display shows the Swiss Timing
logo, followed by a WAITING READY message. If no sport is chosen within 5 seconds, the
unit takes the one used last. Setup is menu-driven, with presets for swimming, athletics, and
speed skating; changing any value within a preset switches the sport selection to a
custom mode (CUS). The stand-by and power-off settings are the two that do not carry
over.[^manual]

The presets differ in the sounds they use. The manual's factory settings table reads as
follows:[^manual]

| Setting | Athletics | Swimming | Speed skating |
|---|---|---|---|
| Start sound | BANG | BIP | BANG |
| False-start sound | BANG | OFF | WHISTLE |
| False-start timeout | 4 s | NO | 19 s |
| False-start repeat | 1x | OFF | 1x |
| Contacts | N.O. | N.O. | N.O. |

The timeout is the window in which a second trigger pull is read as a recall. A swimming
preset therefore gives no false-start signal until one is set up, which moves the unit to
custom mode. The timeout has a range of 1 to 90 seconds, and the repeat of 1 to 5
times.[^manual] Version 1.1 of the manual, dated April 2016, records a change to these
protected presets.[^manual]

The unit runs in two ways. Connected to a Quantum timer, it waits for the READY signal: the
green LED on the trigger head comes on and the display reads EXTERNAL READY before the starter
fires. Used independently, with no e-gun or microphone unit, the starter presses a key on the
main unit to force MANUAL READY, and then uses the START button for the start and any
false start.[^manual]

### Wireless Recaller

The Wireless Recaller is a handheld option that lets a judge call a false start away from the
starter. It works only with a StartTime V fitted with the Recaller module (`3481.773`), whose
menu entry appears only when the module is present. Each handset is paired through that menu,
and several can be paired in turn. The handset's trigger then makes the recall.[^manual]

The handset ([`3481.705`](../accessories/swiss-timing-wireless-recaller.md)) has the same 280 by 35 by 140 mm outline as the e-gun, weighs 320 g,
and is protected to IP64. Its battery takes about 4 hours to charge by micro USB and runs for
about 10 hours, and it switches off after 30 minutes. The table lists the radio frequency as
868 MHz for the EMEA region. The manual's Recaller steps name athletics, speed skating and
custom as the sport choices and leave out swimming, and the Recaller first appears in the
March 2018 version of the manual.[^manual]

## Audio

Inside the StartTime V are a high-fidelity speaker and what Swiss Timing calls an "enhanced"
amplifier, with a public-address output of up to 2 x 20 W. A SPEAKER connection
drives external loudspeakers, and a LINE OUT feeds an external amplifier with
its own speakers; internal speaker, external speaker, headset, line out, and
microphone levels are adjusted separately.[^datasheet][^manual]

The user manual specifies the limits for external speakers: the recommended
load per amplifier is between 3.2 and 16 ohms, and any speaker combination
inside that range is acceptable; a 2 ohm load also works, but the manual warns
that it raises distortion and costs output power. Speaker polarity must
be kept consistent or sound quality degrades. Loudspeaker cables can be
extended to 30 m with 0.75 mm² cable or 50 m with 1 or 1.5 mm² cable, and the
microphone cable to 30 m. Longer runs do not harm the unit; past those lengths the speakers lose
quality and the microphone line picks up noise and hum. As an example of a valid load, the manual
gives five 16 Ω speakers on one output, which come to 3.2 Ω. The two speaker outputs must never be
joined to each other or connected to ground, which the manual warns can badly damage the
amplifiers.[^manual]

In swimming, the external outputs drive Swiss Timing's
[in-block lane speakers and mobile loudspeaker sets](../external-speaker/swiss-timing.md),
sited so the start reaches every swimmer at the same instant.[^datasheet]

<figure class="wiki-figure">
  <audio controls preload="metadata" src="/assets/start-tone-swiss-timing.mp3" aria-label="Swiss Timing start tone"><a href="/assets/start-tone-swiss-timing.mp3">Swiss Timing start tone (MP3)</a></audio>
  <figcaption>A StartTime V start tone, rebuilt from a recording: a rough two-note tone lasting about 0.15 seconds.</figcaption>
</figure>

A StartTime V recorded for this wiki was set to an electronic tone rather than a bang, which
is consistent with the swimming preset's BIP, although the manual gives no frequencies for
that sound. The tone measured as two notes, 892.5 and 1020 Hz, lasting about
0.15 seconds, and matches the alternate beep of the CTS Championship Elite to within
0.05 Hz. The [start-systems overview](index.md) compares the two and describes how
they were measured.[^manual][^tones]

## Connections

The unit connects to Swiss Timing's Quantum timing console. Its front panel
carries connections for the microphone or e-gun, timer, external flash,
speakers, line out, and charger, and the internal flash and speaker sit at the
rear.[^datasheet][^manual] A cable on winder (article
[1865.050](../accessories/quantum-start-cable.md)) links the StartTime V to the timing device over a 50 m cable.[^datasheet]

The OMEGA Flash Start, a visual start signal for athletes who are deaf or hard
of hearing, is powered by the StartTime and connects with a 25 m cable (article
3481.951.25); a variant with an extension cable is also sold (article
3481.951.05).[^datasheet]

The connectors are as follows:[^manual]

| Connector | Type | Use |
|---|---|---|
| E-GUN / MICRO | UTS 10-pin | E-gun or microphone unit, detected automatically |
| START | Tuchel 4-pin | Start pulse out and ready signal in |
| FLASH | Tuchel 4-pin | 12 V supply and control for an external flash |
| SPEAKER | Tuchel 4-pin | Left and right channels, 20 W RMS each |
| LINE OUT | XLR 3-pin | External sound system, typical impedance 10 kΩ |
| CHARGER | DIN 3-pin | 12 V DC battery charger |

The pin assignments show what each cable carries. The E-GUN / MICRO lead combines an RS485 data
pair, a 12 V DC supply and ground, the flash control pair and a balanced audio pair, with two
pins unused. On START, one pair takes the ready signal in and the other sends the start pulse
out. FLASH supplies 12 V DC to an external flash alongside its control pair, and LINE OUT is a
balanced pair with ground.[^manual]

## Care and maintenance

The unit is fused by a fast fuse F1 (10 A) and a slow fuse F3 (5 A), and spare
fuses are supplied. Swiss Timing directs that only the supplied charger, or one
it has approved, be used, to avoid damaging the battery.[^manual] The manual's
specification table rates that charger at 12 V DC and "2Ah", while its package lists name it
12 V DC, 2 A; the second reading fits a charger and the first looks like a misprint.[^manual]

The case holds no user-serviceable parts. If it has to be opened, Swiss Timing asks for a
qualified technician and for the power cable to be unplugged first. The unit should be kept out
of splashing water, rain and strong sun. Swiss Timing expects the unit to travel in its reusable
carrying case, including when it is sent back for repair, and reserves the right to refuse
warranty cover when it was not.[^manual]

## Specifications

Main unit:

| | |
|---|---|
| Part numbers | 3481.930 (microphone unit), 3481.931 (e-gun) |
| Dimensions | 395 × 192 × 160 mm |
| Weight | 5.8 kg |
| Speaker | Built-in loudspeaker and amplifier |
| Start tone (measured) | Electronic tone setting: 892.5 and 1020 Hz, about 0.15 s |
| Public address output | Up to 2 x 20 W |
| External speaker load | 3.2 to 16 Ω recommended; 2 Ω with increased distortion |
| Speaker cable runs | 30 m at 0.75 mm²; 50 m at 1 or 1.5 mm² |
| Battery | Integrated 12 V, 7 Ah lead-acid; self-discharge 12 months |
| Battery autonomy | 1,000 starts, stand-alone |
| Battery indicator | 4 levels |
| Operating temperature | -10 to +50 C |
| Storage temperature | -20 to +70 C |
| Relative humidity | 20 to 80%, non-condensing |
| Protection | IP43 |
| Certifications | CE, RoHS |

E-gun and microphone unit:

| | E-gun | Microphone unit |
|---|---|---|
| Dimensions | 280 × 35 × 140 mm | 118 × 25 × 80 mm (without buttons) |
| Weight | 820 g (with cable) | 650 g (with cable) |
| Cable length | 7 m | 7 m |
| Power | 7 to 18 V DC input | (from main unit) |
| Flash | 0.1 s; sun-visible >200 m; 360° horizontal, 90° vertical | (none) |
| Protection | IP64 | IP43 |

## Part numbers and accessories

The datasheet and the manual number the product differently. The datasheet's `3481.930` and
`3481.931` are the two sale versions, while the manual lists the items inside each
package.[^datasheet][^manual]

- StartTime V main unit: `3481.770`; with Recaller module, `3481.773`
- [Start and microphone unit](../accessories/swiss-timing-start-microphone-unit.md): `3481.772`
- [E-gun](../accessories/swiss-timing-e-gun.md) (electronic start device): `3481.704`
- Wireless Recaller: `3481.705`
- Headset: [`9051.8155`](../accessories/swiss-timing-9051-8155-headset.md)
- Charger, 12 V DC, 2 A: [`3418.753`](../accessories/swiss-timing-3418-753-charger.md)
- Mains cable for the charger, 2 m: [`9051.3569`](../accessories/swiss-timing-9051-3569-mains-cable.md) (Europe and Switzerland), `9051.3570` (UK),
  `9051.3571` (US) and `9051.3572` (Australia)
- Wireless Recaller kit items: a five-port USB charger ([`9051.6084`](../accessories/swiss-timing-9051-6084-usb-charger.md)) and a 1 m USB-A to micro-USB
  cable ([`9051.1344`](../accessories/swiss-timing-9051-1344-usb-cable.md)), shipped in a transportation case
- Transportation case: [`9072.6001`](../../common/accessories/swiss-timing-9072-6001-case.md), packed with the e-gun and Recaller versions and the Wireless
  Recaller, but not listed in the microphone-unit package
- [OMEGA Flash Start](../accessories/omega-flash-start.md): `3481.951.25`; with extension cable, `3481.951.05`
- Cable on winder to the timing device, 50 m: `1865.050`
- Multipurpose tripod, for loads up to 8 kg: [`9051.6339`](../accessories/swiss-timing-9051-6339-tripod.md)
- Mobile loudspeaker sets: `3399.933.06` (3 with 6 m cables), `3399.934.06` and `3399.934.03`
  (4), `3399.935.06` and `3399.935.03` (5), `3399.936.03` (6), `3399.938.03` (8) and
  `3399.940.03` (10); the 3 m cable sets end in `.03` and the 6 m sets in `.06`
- Mobile loudspeakers with 5 m cable for a deckplate: `3399.930`

## See also

- [StartTime IV](starttime-iv.md): the predecessor electronic starting device
- [Start systems](index.md): the start-system overview and governing-body
  requirements
- [Swiss Timing lane speakers](../external-speaker/swiss-timing.md): the
  in-block and mobile loudspeakers this device drives
- [Timers](../timers/index.md): timing consoles generally

## References

[^tones]: [Libre Aquatics Wiki, Start systems: start tones](index.md#start-tones) (recordings measured for the wiki, 2026).
[^datasheet]: [Swiss Timing, StartTime V Electronic Starting Device datasheet (10-2015)](https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_MS_StartTimeV_1015_EN.pdf).
[^manual]: [Swiss Timing, StartTime V User's Manual (3481.560.02, Version 1.2, March 2018)](https://www.swisstiming.com/fileadmin/Resources/Instruction_Manuals/3481.560.02_STV_Egun_User_Manual.pdf).
[^egunds]: [Swiss Timing, e-GUN Electronic Starting System datasheet (EGUN_3434_1303, 09-2013)](https://www.swisstiming.com/fileadmin/Resources/Data/Datasheets/DOCM_MS_EgunStartingSystem_0913_EN.pdf) (the e-gun as a new-generation flash gun replacing the powder gun and its transducer, debuting at the Vancouver Winter Games and run from the earlier StartTime IV).
[^core77]: [Core77, Omega's Olympic Electronic Starting Pistol Redesign](https://www.core77.com/posts/23073/omegas-olympic-electronic-starting-pistol-redesign-23073) (the electronic gun debuted at the 2010 Vancouver Olympics, makes no report of its own, and sounds only through speakers wired behind each competitor).
[^swisswatches]: [Swisswatches Magazine, To a Millionth of a Second: How Omega's Timekeeping Lab Revolutionised Olympic Timing](https://swisswatches-magazine.com/omegas-timekeeping-lab/) (the electronic starting pistol replaced the traditional revolver at the 2010 Vancouver Winter Olympics, first for short track and speed skating, with loudspeakers behind each starting block so all competitors hear the start simultaneously).
