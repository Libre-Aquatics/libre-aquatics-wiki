---
title: Tools
seoTitle: Free aquatics tools in the browser
description: >-
  Free tools that run in the browser: readers for SDIF, CL2, HY3, EV3, HYV, REC, STD and
  GEN swimming files, and printable maintenance checklists for equipment.
tags:
  - Software
  - Equipment
  - Meet management
---

Free tools for competition files and equipment, built by this wiki and run entirely in the
reader's own browser. A file opened in one of them is not uploaded, sent anywhere or kept. The
maintenance checklist tool keeps an equipment list in the browser until the reader clears it, and
does not send it anywhere.

## What lives here

The other sections of the wiki describe equipment, software and the formats that carry
data between them. This section holds working tools built on that research: each one
applies what the articles document, such as a file format's record layouts or a product's
care routine, to a file or a list the reader supplies.

Each tool has its own page explaining what it does and where its limits are, with links back
to the articles it draws on.

The tools need JavaScript and no account. The SDIF reader accepts a results file from any program
that writes that format, the CL2 and HY3 readers cover Hy-Tek's own two results formats, and the EV3
and HYV readers cover its event lists. The REC and STD readers open its record and time standards files,
and the GEN reader opens the race files that timing systems write for it.
Each comes with an invented sample file for trying it out. The checklist tool
covers only products whose sources state how often a task is due, so equipment without a sourced
interval is missing from its list. It saves each checklist as a PDF that can be filled in on
screen, or as LaTeX source for a facility that wants to add its own tasks.

## Articles

- [Maintenance checklists](maintenance-checklists.md): printable checklists for a facility's own
  equipment, one for each interval the manufacturers' documents state
- [SDIF file reader](sdif-reader.md): opens an [SDIF](../software/file-formats/sdif.md) `.sd3` or Hy-Tek
  [CL2](../software/file-formats/cl2.md) results file, or the `.zip` that Meet Manager exports, and shows
  the meet results, every record field by field, a check against the version 3
  specification, and CSV exports
- [CL2 file reader](cl2-reader.md): opens a Hy-Tek [CL2](../software/file-formats/cl2.md) results,
  entries or roster file, decodes the columns CL2 adds to SDIF, names the program that
  wrote it, and checks every line's checksum
- [HY3 file reader](hy3-reader.md): opens a Hy-Tek [HY3](../software/file-formats/hy3.md) results,
  entries or roster file, shows its results with the written reasons for disqualifications,
  every record field by field, and checks every line's checksum
- [EV3 file reader](ev3-reader.md): opens the [EV3](../software/file-formats/ev3.md) event list Meet Manager
  exports for Team Manager, shows its sessions, events, fees and qualifying times, and tests its check
  code
- [HYV file reader](hyv-reader.md): opens the older [HYV](../software/file-formats/hyv.md) event list in any of
  its three layouts, and names the course of each qualifying time
- [REC file reader](rec-reader.md): opens a Hy-Tek [REC](../software/file-formats/rec.md) record file, whose times
  are stored in binary, and lists the records by age group with their holders and dates
- [STD file reader](std-reader.md): opens a Hy-Tek [STD](../software/file-formats/std.md) or ST2 time standards
  file as a table for each course, and points out times that look misplaced
- [GEN file reader](gen-reader.md): opens the [GEN](../software/file-formats/gen.md) file a timing program writes for
  one race, and shows its places, splits, backup times and reactions by lane

## See also

- [Equipment](../equipment/index.md): the products the checklists cover
- [Software](../software/index.md): the programs and file formats the tools work with
- [Meet management](../software/meet-management/index.md): how results files are produced and used
