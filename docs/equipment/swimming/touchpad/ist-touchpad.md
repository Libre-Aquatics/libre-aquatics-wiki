---
title: International Sports Timing touchpad
seoTitle: International Sports Timing touchpads
description: >-
  International Sports Timing makes the sealed TP6022 and TP7822 swimming touchpads. The two models hang from custom gutter brackets and have vinyl faces.
tags:
  - Equipment
  - Timing
  - Swimming
infoboxTitle: IST touchpad
infobox:
  - label: Manufacturer
    value: '[International Sports Timing](vendors/international-sports-timing.md)'
  - label: Part number
    value: '`TP6022`, `TP7822`'
  - label: Type
    value: Sealed swimming touchpad
  - label: Connection
    value: Dual banana plug
  - label: Dimensions
    value: '60 × 22 in (1524 × 559 mm) or 78 × 22 in (1981 × 559 mm), W × H'
  - label: Weight
    value: '26 lb (11.8 kg) or 33 lb (15.0 kg), per the brochure'
  - label: Introduced
    value: 'By October 2006'
  - label: Source
    value: IST touchpad brochure
    href: 'https://cdn.shopify.com/s/files/1/0941/6169/9129/files/TOUCHPAD.pdf?v=1771874229'
maintenance:
  - task: Run the deck-cable diagnostic to check communication with the timing interface
    intervals: [before-use]
    cite: [premeet]
    when: With an IST timing interface connected
---

<!--
Research notes. The archived October 2006 manufacturer page identifies both part
numbers. The current brochure expressly ties both models to US 7,358,456 B1. The
example materials, groove pattern, and switch geometry in that patent do not
establish the production tolerances or a measured activation force.
The two-page brochure PDF has 2025 creation and 2026 modification dates, and the
one-page specification PDF has 2009 metadata. Prefer the brochure's weight and cord
figures, which agree with IST's 2006 page. Its thickness
notation conflicts with the specification sheet and does not agree internally.
The regional warranty PDF has 2007 metadata. Dates in PDF metadata are document
evidence and do not date a product revision. Earlier sources establish neither the
first sale nor World Aquatics approval for either model.
The brochures, specification, bracket selector, warranty and service sheets
contain no pad-specific calendar interval. The pre-meet system check comes
from IST's 2025 support article, with the timing-interface condition stated above.
-->

[International Sports Timing](../../../vendors/international-sports-timing.md) (IST)
makes the sealed `TP6022` and `TP7822` [touchpads](index.md) for recording
splits and finishes in swimming. Both have a vinyl touch surface and are supplied
with brackets made for the pool gutter. The `TP6022` is 60 in wide and the
`TP7822` is 78 in wide. IST published specifications for both sizes by October
2006.[^brochure][^old]

## Role in the timing system

The pad closes an electrical circuit at the finish wall. A deck cable carries that
lane signal to the [Computer Timing Interface](../timers/ist-cti.md), and IST's
[TIMEWARE](../../../software/timing/timeware3.md) or
[MEETWARE](../../../software/meet-management/meetware3.md) software uses the signal
to record the time. The 2017 Alaska Swimming Junior Olympic championship meet
packet lists an IST system with touchpads, a backup button, and two backup
watches per lane. The pad models are unspecified.[^patent][^diagnostic][^meet]

## Design and construction

The front has a textured vinyl surface. The back is slip-resistant, and the
molded polyurethane edging seals the assembly and protects the plates from knocks.
The cable entry has strain relief. IST describes both models as sealed and says
the design needs no adjustment of internal air pressure.[^brochure][^spec]

### Plate switch

The brochure identifies the design as US Patent 7,358,456 B1, filed by Ryan T.
Julian and Richard A. Farnsworth in 2005 and granted in 2008 to Industrial
Service Technology. The patent describes flexible and rigid plates with opposing
conductive faces. Insulating spacers seated in the rear plate hold the faces
apart. A swimmer's touch deflects the front plate far enough to close the circuit
between adjacent spacers. The plate springs back to open the circuit when the
swimmer lets go.[^brochure][^patent]

The patent illustrates hollow rubber spacers with narrower spacing and deeper
recesses near the upper lip. The retailer [CNX Swimming](../../../vendors/cnx-swimming.md)
lists sensing at the top and edges. It gives no measured activation force for
either size.[^patent][^dealer]

## Installation and mounting

IST's [touchpad brackets](../accessories/ist-touchpad-bracket.md) hang the pad off
the gutter. The bracket selector illustrates five gutter profiles and asks for
the cross-section dimensions and waterline. IST requests a separate drawing
for other gutter profiles. Where a gutter projects beyond the wall
below it, [touchpad spacers](../accessories/ist-touchpad-spacer.md) fit behind the
pad so it can hang vertically. The brochure describes rubber-covered knobs that
secure the brackets.[^selector][^brochure][^bracket]

## Connection to the timer

The standard pad lead ends in a dual banana plug. The
[IST SWDECK deck cable](../deck-cabling/ist-swdeck.md) carries pad and backup-button
inputs to the timing interface on a 25-pin connector. IST also offers a
[DECKLIGHT Adapter Kit](../accessories/ist-decklight-adapter-kit.md) for converting
banana-plug pads to its [optical deck connection](../deck-cabling/ist-decklight.md).
The conventional plug has a ground-side tab. A service check verifies continuity
from the tab-side pin to a mounting-bracket screw post.[^diagnostic][^polarity][^adapter][^faq]

## Care and maintenance

IST calls for running the deck-cable diagnostic before a meet to verify
communication with the timing interface. Its troubleshooting sheet recommends
checking for broken springs in the banana-plug prongs and cleaning the contacts
when investigating input problems. The sheet names
[Rid-Ox Contact Protector](../accessories/ist-rid-ox.md) as an example. A damaged plug
can be replaced with the [IST banana plug assembly](../accessories/ist-replacement-banana-plug.md).
The service sheets give no recurring interval for contact cleaning or plug
replacement.[^premeet][^diagnostic][^plug]

IST's one-page specification lists a two-year limited warranty. The separate
warranty sheet for sales outside North America gives a one-year term. The
one-page specification does not state a region.[^spec][^warranty]

## Specifications

The current brochure and the archived 2006 specifications agree on the model
widths, weights, and cord lengths shown here.[^brochure][^old]

| Specification | `TP6022` | `TP7822` |
| --- | --- | --- |
| Width × height | 60 × 22 in (1524 × 559 mm) | 78 × 22 in (1981 × 559 mm) |
| Gutter lip width | 2.125 in (53.97 mm) | 2.125 in (53.97 mm) |
| Cord length | 68 in (1727 mm) | 78 in (1981 mm) |
| Weight | 26 lb (11.8 kg) | 33 lb (15.0 kg) |

The one-page specification repeats the 60 in pad's weight and cord length for the
78 in model. The published thickness figures also disagree. The archived page
gives 0.3 in (8 mm), the one-page specification prints 0.3 in with 0.8 mm, and
the brochure prints 0.03 in with 8 mm. The imperial and metric figures do not
agree in the latter two documents. The one-page sheet specifies an operating range
of 0–55 °C and an operating humidity limit of 90% without condensation. It lists
−55–85 °C for storage.[^old][^spec][^brochure]

## Part numbers and accessories

IST lists brackets with both pad sizes. The [Touchpad Cart](../accessories/ist-touchpad-cart.md)
holds up to ten pads of either width. It has a tubular aluminum frame and locking
casters.[^catalog][^brochure][^cart]

## See also

- [Touchpads](index.md): the touchpad overview
- [International Sports Timing](../../../vendors/international-sports-timing.md): the manufacturer
- [Equipment](../../index.md): the equipment reference

## References

[^brochure]: [International Sports Timing, Touchpad brochure](https://cdn.shopify.com/s/files/1/0941/6169/9129/files/TOUCHPAD.pdf?v=1771874229).
[^old]: [International Sports Timing, Touchpad specifications](https://web.archive.org/web/20061025210722/http://www.istime.com/Products/Specs/SpecTouch.htm) (October 2006).
[^spec]: [International Sports Timing, IST Touchpad product specifications](https://cdn.shopify.com/s/files/1/0941/6169/9129/files/Touchpads.pdf?v=1760991714).
[^patent]: [US Patent 7,358,456 B1, Swimming pool touchpad](https://patents.google.com/patent/US7358456B1/en) (2008).
[^meet]: [Central Area Swimming, Alaska Junior Olympic championship meet packet](https://www.gomotionapp.com/aknaac/UserFiles/File/Meets/2016-2017/JO/JO%20Meet%20Invite.pdf) (2017), p. 1.
[^dealer]: [CNX Swimming, IST Touchpad](https://cnxswimming.com/product/ist-touchpad/).
[^selector]: [International Sports Timing, Touchpad Bracket Selector](https://cdn.shopify.com/s/files/1/0941/6169/9129/files/Touchpad_Bracket_Selector.pdf?v=1765988809).
[^bracket]: [International Sports Timing, Touchpad Bracket](https://istime.com/products/touchpad-bracket).
[^diagnostic]: [International Sports Timing, Diagnosing touchpad, backup button and deck cable problems](https://cdn.shopify.com/s/files/1/0941/6169/9129/files/Diagnosing_IST_Deck_Cable_Problems.pdf?v=1765988852).
[^polarity]: [International Sports Timing, Touchpad Polarity Test](https://cdn.shopify.com/s/files/1/0941/6169/9129/files/Touchpad_Polarity_Test.pdf?v=1765988710).
[^adapter]: [International Sports Timing, DECKLIGHT Adapter Kit](https://istime.com/products/decklight-adapter-kit).
[^faq]: [International Sports Timing, FAQ](https://istime.com/pages/faq).
[^premeet]: [International Sports Timing, Check Your Settings](https://istime.com/blogs/news/check-your-settings) (October 2025).
[^plug]: [International Sports Timing, Replacing Banana Plugs](https://cdn.shopify.com/s/files/1/0941/6169/9129/files/Banana_Plug_Replacement.pdf?v=1765988680).
[^warranty]: [International Sports Timing, Touchpad warranty for sales outside North America](https://cdn.shopify.com/s/files/1/0941/6169/9129/files/Touchpad-Warranty.pdf?v=1760992427).
[^cart]: [International Sports Timing, Touchpad Cart brochure](https://cdn.shopify.com/s/files/1/0941/6169/9129/files/TOUCHPAD_CART.pdf?v=1771874306).
[^catalog]: [International Sports Timing, Touchpad catalogue](https://istime.com/collections/touchpads).
