---
title: Tools
seoTitle: Free aquatics tools in the browser
description: >-
  Free tools that run in the browser: an SDIF and CL2 file reader, and printable
  maintenance checklists for timing equipment.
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

The tools need JavaScript and no account. The file reader accepts a results file from any program
that writes SDIF, and comes with an invented sample meet for trying it out. The checklist tool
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

## See also

- [Equipment](../equipment/index.md): the products the checklists cover
- [Software](../software/index.md): the programs and file formats the tools work with
- [Meet management](../software/meet-management/index.md): how results files are produced and used
