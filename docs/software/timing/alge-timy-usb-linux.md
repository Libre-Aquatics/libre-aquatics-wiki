---
title: Timy USB for Linux
seoTitle: ALGE Timy USB for Linux Python example
description: >-
  Timy USB for Linux is a short Python example script, offered by ALGE-Timing, that talks to a
  Timy timer over USB on Linux through pyusb and libusb.
tags:
  - Software
  - Timing
---

<!--
Research notes, ALGE "TIMY USB for Linux". Stub created 2026-12-11. Named without a page in the
research comment on software/timing/alge-timy-usb.md, which lists it among ALGE's downloads as a
Python/pyusb script (timy_hello.zip) and leaves it out.

Same thing as ALGE-Timy-USB.NET? No. That page (alge-timy-usb-net.md) covers a .NET class library
for Windows that goes through ALGE's USB driver; this is a single Python script that opens the
Timy directly through libusb, with no ALGE driver. Different file, platform and code. Not merged.

What the sources say (read 2026-12-11; verified unless marked):
  - ALGE downloads page, software section, lists the same file twice: "TIMY USB for Linux"
    (access to the Timy under GNU/Linux) and "Timy with Linux" (a Python example for Timy access
    through libusb on Linux or Android). Both: English, Linux, version "16.8.2022", file
    timy_hello.zip; prerequisites Python 2.6 or later, pyusb 1.0 or later and libusb 1.0 or
    later; both thank two named outside contributors for the script.
  - timy_hello.zip (950 bytes, last modified 16 August 2022) holds one file, timy_hello.py
    (1666 bytes), read in full:
      - It finds the device by USB vendor ID 0x0C4A and product ID 0x088B, marked as the Timy3;
        commented-out alternatives are 0x0889 (first Timy) and 0x088A (Timy2).
      - It uses interrupt endpoints 0x81 (in) and 0x01 (out), sets the configuration, then sends
        a list of Timy commands (among them TIMYINIT, NSF, KL0, CHK1, PRE4, RR0, BE1, DTS00.02,
        DTF00.02, EMU0, PRIIGN1, PRILF, PS1 and PROG), each ended with a carriage return, and
        prints whatever comes back once a second until stopped. Read timeouts are ignored;
        other USB errors end the loop and reset the device.
      - A comment points to a public Q&A page about running libusb without root rights.
  - linux-usb.org usb.ids: vendor 0C4A is ALGE-TIMING GmbH, with product 0889 "Timy" and 088A
    "Timy 2"; 088B is not listed there. Verified.

Discrepancy: the downloads page's "Linux/Android" wording against the script itself, which has
nothing Android-specific. The pyusb and libusb links on the page point to old SourceForge and
libusb.org addresses.

Not established: whether ALGE supports it; whether it runs on Python 3 unchanged (it uses print
as a function and should; untested); what each Timy command in the list does (the Timy RS232
command reference was not cross-checked here).

Sources:
  - ALGE-Timing, downloads page, https://alge-timing.com/en/service-and-contact/downloads.
    Verified.
  - ALGE-Timing, timy_hello.zip, https://alge-timing.com/alge/download/software/timy_hello.zip
    (script read). Verified.
  - Linux USB ID repository, http://www.linux-usb.org/usb.ids. Verified.
-->

This article is a stub. Timy USB for Linux (`timy_hello.zip`) is a short Python example,
published by [ALGE-Timing](../../vendors/alge-timing.md) in 2022, that finds a Timy3
[Timy](../../equipment/swimming/timers/alge-timy.md) on USB through pyusb and libusb, sends it a
list of setup commands and prints its replies, without the Windows driver installed by the
[Timy USB software](alge-timy-usb.md) or the [ALGE-Timy-USB.NET](alge-timy-usb-net.md) library.

See the [timing software overview](index.md) for the shared background that applies to every
timing program.
