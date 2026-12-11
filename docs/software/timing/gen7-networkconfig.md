---
title: Gen7 NetworkConfig
seoTitle: Gen7 NetworkConfig timer network utility
description: >-
  Gen7 NetworkConfig is a Colorado Time Systems Windows utility, installed with Gen7 Swimming,
  that sets a Gen7 timer's Ethernet address over a USB link.
tags:
  - Software
  - Timing
  - Swimming
---

<!--
Research notes, CTS Gen7 NetworkConfig (the Gen7 Network Config Utility).

Surfaced 2026-12-11 from the research comment on gen7-swimming.md, which records that the
utility ships inside the Gen7 Swimming package. No page under docs/ named it before this one,
and no mention of it exists in any article body; the only references are in that comment
(gen7-swimming.md lines 54-55 and 84 at the time of writing).

Names used for it. CTS is not consistent: the section heading in the guides calls it the Gen7
Network Config Utility, the start-menu shortcut is Gen7 NetworkConfig (one word), step 7 of the
procedure calls it the Gen7 Timer Network Configuration utility, and the title bar in the
screenshot reads GEN7 TIMER NETWORK CONFIGURATION. This page uses the shortcut name. No part
number is attached to it anywhere; it is not sold separately.

What the held documents establish (all three carry the same procedure, almost word for word
between them):
  - Introduced with v1.3.0 of the Gen7 software, dated June 2019. The 2018 Gen7 Swimming User
    Guide (F1034 Rev 201807) predates it and does not mention it, which agrees.
  - It is not a separate download. Running the main Gen7 Swimming installer puts it on the
    machine, under a Gen7 Swimming folder in the Windows start menu.
  - Purpose: changing the timer's network settings, in practice giving the timer a fixed IP
    address instead of its default behaviour (DHCP if a server answers, otherwise a self-assigned
    169.254.x.y link-local address).
  - It talks to the timer over USB, not over the network it is configuring. The guides tell the
    operator to boot the timer with only power attached, wait for the pulsing sweep on the case
    lights, and cable the laptop to the monitor USB port, with an explicit warning not to use the
    meet-management (MM) port. The F1066 photo shows the monitor port as the leftmost of four
    rear sockets, marked with a screen icon.
  - The window (from the F1066 screenshot, rendered with PyMuPDF because the text extraction
    drops it): an Ethernet heading, buttons Get Current Settings and Save Settings to Timer, a
    Physical Address group with a choice of Dynamic (DHCP) or Static (Manual), and fields for IP
    Address, Subnet Mask, Default Gateway and two Name Server(s). Only address and mask are
    needed; gateway and DNS may be left blank.
  - After saving, the USB cable comes out, the laptop joins the timer by Ethernet, and if Gen7
    Swimming does not discover the timer the operator types the address in by hand (Manual).
  - For a two-device standalone network CTS suggests 192.168.1.101 for the timer and
    192.168.1.102 for the laptop, mask 255.255.255.0.

Discrepancies and gaps:
  - The screenshot shows 192.168.1.1 typed in as the timer's address, not the 192.168.1.101 that
    the same document recommends a page later. Treat the screenshot value as illustrative.
  - Step 5a is cut off mid-sentence in all three documents (the sentence about gateway and DNS
    breaks off before its verb); the meaning, that they are optional, is clear from the laptop section.
  - The guides tie the utility to the Gen7 Swimming installer only. Whether the Diving or Artistic
    Swimming installers also carry it is not stated; F1022 (Diving guide) does not mention it.
  - Whether it can also set Wi-Fi or other options ("various network options" in CTS's phrasing)
    is not shown; the screenshot has only the Ethernet page.
  - No separate version number for the utility itself appears anywhere. The CTS software page
    (coloradotime.com/sware.htm, read 2026-12-11) lists Gen7 Swimming v2026.0.5 of 20 July 2026
    with no release notes and does not name the utility, so the copy that ships now is assumed,
    not confirmed, to be current with that release.
  - Web search on 2026-12-11 for the utility by name returned nothing relevant.

Sources:
  - Colorado Time Systems, Gen7 Networking Information, F1066 Rev 202201. Introduction date,
    installer, USB monitor-port procedure, screenshot of the window, ports and addressing.
    Verified, including the page images.
  - Colorado Time Systems, Serial Timer User Guide, F1034 Rev 202603, Appendix B (pp. 77-81).
    Same procedure. Verified.
  - Colorado Time Systems, Legacy Timer User Guide, F1058 Rev 202603, Appendix B. Same
    procedure. Verified.
  - Colorado Time Systems, Gen7 Swimming User Guide, F1034 Rev 201807. Checked; no mention,
    consistent with the 2019 introduction. Verified absence.
  - Colorado Time Systems, Diving Installation and User Guide, F1022 Rev 202510. Checked; no
    mention. Verified absence.
  - Colorado Time Systems, software downloads page, coloradotime.com/sware.htm, read
    2026-12-11. Current Gen7 Swimming release; utility not named. Verified.
-->

This article is a stub. Gen7 NetworkConfig is a
[Colorado Time Systems](../../vendors/colorado-time-systems.md) Windows utility, installed
alongside [Gen7 Swimming](gen7-swimming.md) since v1.3.0 (June 2019), that connects to a Gen7
timer over USB and stores a fixed or DHCP Ethernet address in it.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
