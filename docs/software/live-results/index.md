---
title: Live results and rankings
seoTitle: Swimming live results and rankings services
description: "Services that publish swimming results: live meet results apps and spectator screens, and the rankings databases that collect finished meets."
updated: 2026-12-24
tags:
  - Software
---

Applications that show a meet's results to spectators while it is running, and the databases
that collect results afterwards.

## What lives here

- Live results, the applications and screens fed from meet or timing software.
- Rankings databases, the sites that hold results across meets.

## How results reach an app

This section covers what the organiser has to do; each article gives the details for its own
service. The apps do not read the timing console. They show what the meet's software has
published, and each is tied to particular programs.

SplashMe takes its data only from Splash Meet Manager. The organiser registers the meet with
swimrankings.net, matches the clubs and athletes to its database, and switches on live
results.[^splashme] Meet Mobile does the same job for meets scored in Hy-Tek Meet Manager.[^meetmobile]
The SST Scoreboard App reads the SST App Server.

Swimcloud works mainly from finished meets. It asks for one complete results file covering every
team, and refuses files that hold only one team from a larger meet. By September 2024 it had
stopped taking live results from Hy-Tek Meet Manager.[^swimcloud][^swimcloudlive] Results sent to
USA Swimming's [SWIMS](swims.md) database do not pass to Swimcloud, so a meet can appear in one and
be missing from the other.[^swimcloud]

## Articles

- [Meet Mobile](meet-mobile.md): The Active Network's phone application for heat sheets and
  results, fed from [Hy-Tek Meet Manager](../meet-management/hy-tek-meet-manager.md).
- [SplashMe](splashme.md): start lists and results from meets run on
  [Splash Meet Manager](../meet-management/splash-meet-manager.md).
- [SST Scoreboard App](sst-scoreboard-app.md): a spectator app fed from the
  [SST App Server](../timing/sst-app-server.md).
- [Time Drops Live!](time-drops-live.md): a spectator app for meets timed with the
  [Time Drops](../../vendors/time-drops.md) system.
- [Swimnerd Live](swimnerd-live.md): live results on internet-connected screens.
- [Swimrankings](swimrankings.md): the results and rankings database that issues the meet,
  club and athlete identifiers carried in [Lenex](../file-formats/lenex.md) files.
- [Swimcloud](swimcloud.md): a results and rankings website that takes Hy-Tek exports, CL2
  and SDIF files.

## See also

- [Meet management software](../meet-management/index.md): where the results come from
- [File formats](../file-formats/index.md): the files results are carried in
- [Display software](../display/index.md): programs that drive boards at the pool
- [Software](../index.md): the other programs and file formats

See everything tagged [Software](../../categories.md).

## References

[^splashme]: [Swim Wiki, Meet Manager: SplashMe](https://wiki.swimrankings.net/index.php/Meet_Manager:SplashMe).
[^meetmobile]: [The Active Network, Meet Mobile swim app](https://www.activenetwork.com/blog/meet-mobile-swim-app-launches).
[^swimcloud]: [Swimcloud, Submitting Meet Results to Swimcloud](https://support.swimcloud.com/hc/en-us/articles/7159725331347-Uploading-Meet-Results) (support article, February 2026).
[^swimcloudlive]: [Swimcloud, Live Results](https://support.swimcloud.com/hc/en-us/articles/33274641724563-Live-Results) (support article, September 2024).
