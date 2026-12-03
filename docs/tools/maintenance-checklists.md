---
title: Maintenance checklists
seoTitle: Swim timing maintenance checklists
schemaType: none
noindex: false
description: >-
  A free tool that turns a list of competition equipment into printable maintenance
  checklists, one for each interval, as a PDF or LaTeX file.
tags:
  - Equipment
  - Timing
  - Reference
---

<!--
Notes on the maintenance checklist tool.

Built November 2026. Tasks live in each supported article's front matter under
`maintenance:` and cite that article's own footnotes; src/pages/maintenance.json.ts
collects them. The tool is src/components/MaintenanceTool.tsx, the bar on each
supported page is src/plugins/rehype-maintenance.mjs with src/components/MaintenancePanel.astro, and both use
src/lib/maintenance/. PDFs are compiled by Typst (typst.ts 0.7.0, Apache-2.0) in a Web
Worker; LaTeX is written out but not compiled here. Tests:
scripts/test-maintenance.mjs, run with Node's test runner.

The first eight products were Colorado Time Systems deck equipment, because the company's
September 2024 checklist gives an interval for each task. That checklist has no yearly
column, so no yearly checklist is offered for those products.
-->

This tool makes printable maintenance checklists for the equipment a facility owns. Pick the
products below and save a checklist for any interval that their sources state, such as after each
use or monthly.

The equipment list, the facility name, reminder dates and settings are kept in this browser and are
not sent anywhere. The PDF is made in the browser as well.

<div class="maint" data-maintenance-tool>
<p><em>The tool needs JavaScript. With it turned off, each supported article still describes its care routine under Care and maintenance.</em></p>
</div>

## Using it

The product list can be searched by product, maker or type, and narrowed with the menus beside the
search box. Picked products are listed under My equipment, each with a link to its article.

A product can also be added from its own article. Each supported page has a short bar at the end of
its Care and maintenance section, which adds the product to the same list and saves that product's
checklists on their own.

Each checklist covers one interval and lists the picked products in turn, with a box to tick for
each task. Pages are landscape.

The facility name, if given, is printed on the checklists. There are two file formats:

- PDF is ready to print. The first one takes longer because the browser downloads the program
  that typesets it, about 12 MB; after that it is reused. Its boxes and lines can be filled in on
  screen and saved in the file.
- LaTeX is the same checklist as a `.tex` source file, for changing the layout or adding local
  tasks. It needs a LaTeX installation or an online LaTeX editor to become a PDF, which is not
  fillable.

Two further sheets go with the checklists. Supplies lists what the tasks call for, such as cleaning
materials and test equipment, with the products that need each item. Sources lists the documents
the tasks come from. The code in the corner of each sheet opens the product's article, or the tool
with the same list picked. Lists of more than forty products open the tool without the list.

## Sharing a list

Copy link makes an address that opens the tool with the same products picked, on another device or
for another person. The address holds the products and nothing else. Someone who already has a
list is asked whether to replace it, add to it or ignore the link.

## Calendar reminders

A reminder can be set for each checklist that falls due on a date, such as a monthly one. Each takes
a first date and repeats from there. The downloaded calendar file adds them as all-day events, with a
link to the checklists. Checklists for before and after use have no date and no reminder. Changing
the list later does not change reminders already in a calendar.

## Where the tasks come from

Every task is written from a document cited in the product's article. The sources are a separate
file, and the number in a task's Source column refers to it. Numbers are assigned across the whole
equipment list, so one sources file serves every checklist made from that list, and a new one is
needed after the list changes. A task appears only at the intervals its
source gives, so there is no yearly checklist for products whose sources name no yearly task.

The small year beside each source number is the date of that document, so it shows how old the
advice is. It is left off where the document carries no date. A task that applies only to some
units or in some situations, such as a model with a battery or a system out of use, has that
condition in grey beneath it.

Where a manufacturer's documents disagree, the task carries a note saying so and the article gives
the details.

## Limits

The checklists are compiled by this wiki and are not manufacturer documents. The manual for the
equipment takes precedence where the two differ. Repairs are not covered. Only products with a
sourced interval can be supported, and equipment not listed above has no checklist yet. Products
whose articles are waiting on a document are listed at the end of this page.

## See also

- [Tools](index.md): the tools overview
- [Deck cabling](../equipment/swimming/deck-cabling/index.md): harnesses, deck plates and wall plates
- [Touchpads](../equipment/swimming/touchpad/index.md): care and lifespan of touchpads in general
- [Relay judging](../equipment/swimming/relay-judging/index.md): relay take-off platforms
