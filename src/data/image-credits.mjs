// Author and licence of every photograph under public/assets/, keyed by its
// site path. This is the machine-readable twin of the table in
// docs/about/credits.md: photoObjects() in src/lib/seo.ts turns an entry into
// ImageObject licence metadata for image search, and scripts/check-seo.mjs
// fails the build when a photograph on a page has no entry here, or when one
// of our own photographs is missing that metadata. Add a row to both places
// whenever an image is added.
//
// `owned: true` marks a photograph the project holds the rights to. Only those
// carry license, acquireLicensePage, creator, creditText and copyrightNotice;
// a third-party image keeps its attribution on the credits page and makes no
// licensing claim in structured data. `year` is the year the photograph was
// taken (for copyrightNotice), recorded here because the files carry no EXIF
// date.
//
// Plain .mjs so the check script, which runs outside Astro, can import it.

const CC_BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/';
const OWN_PHOTO = { creator: 'Ethan Herstedt', license: CC_BY_SA_4, owned: true, year: 2026 };

// Scans from US issues of Swimming World published 1960–1963 whose copyright was not renewed, so they
// are in the public domain in the United States. No licence is claimed. See docs/about/historical-images.md.
const SWIMMING_WORLD = { creator: 'Swimming World (photographer not named)', license: '' };

export const IMAGE_CREDITS = {
  '/assets/hs-200-flagpole-mount.webp': OWN_PHOTO,
  '/assets/gen7-serial-timer.webp': OWN_PHOTO,
  '/assets/gen7-serial-timer-rear-panel.webp': OWN_PHOTO,
  '/assets/gen7-serial-timer-underside.webp': OWN_PHOTO,
  '/assets/gen7-serial-timer-front-panel.webp': OWN_PHOTO,
  '/assets/gen7-serial-timer-front-panel-lit.webp': OWN_PHOTO,
  // Screenshots of vendor software, used under fair use: not ours to license, so no licence is claimed.
  '/assets/displaylink-plus-license-activation.webp': { creator: 'Colorado Time Systems', license: '' },
  '/assets/displaylink-plus-not-activated.webp': { creator: 'Colorado Time Systems', license: '' },
  '/assets/gen7-swimming-2026-available-timers.webp': { creator: 'Colorado Time Systems', license: '' },
  '/assets/hy-tek-meet-manager-1-4-opening-screen.webp': { creator: 'Hy-Tek', license: '' },
  '/assets/hy-tek-meet-manager-4-opening-screen.webp': { creator: 'Hy-Tek', license: '' },
  '/assets/hy-tek-meet-manager-5-opening-screen.webp': { creator: 'Hy-Tek', license: '' },
  '/assets/hy-tek-meet-manager-8-opening-screen.webp': { creator: 'Hy-Tek', license: '' },
  '/assets/hy-tek-team-manager-ii-lite-opening-screen.webp': { creator: 'Hy-Tek', license: '' },
  '/assets/hy-tek-team-manager-8-opening-screen.webp': { creator: 'Hy-Tek', license: '' },
  // Public-domain images from Swimming World, 1960–1963.
  '/assets/age-group-start-1963.webp': SWIMMING_WORLD,
  '/assets/backyard-trampoline-diving-practice-1961.webp': SWIMMING_WORLD,
  '/assets/beth-kaufman-1963.webp': { creator: 'Virginia Roberts', license: '' },
  '/assets/box-starting-blocks-arlington-1962.webp': SWIMMING_WORLD,
  '/assets/camp-ak-o-mak-diving-dock.webp': SWIMMING_WORLD,
  '/assets/camp-ak-o-mak-lake-pool.webp': SWIMMING_WORLD,
  '/assets/clark-memorial-pool-warm-up-1961.webp': SWIMMING_WORLD,
  '/assets/counsilman-pace-clock-1962.webp': SWIMMING_WORLD,
  '/assets/counsilman-phoenix-forum-1962.webp': SWIMMING_WORLD,
  '/assets/dartmouth-pool-design-1962.webp': SWIMMING_WORLD,
  '/assets/digital-timer-scoreboard-1962.webp': SWIMMING_WORLD,
  '/assets/diving-training-rig-1962.webp': SWIMMING_WORLD,
  '/assets/dry-diving-bed-head-on.webp': SWIMMING_WORLD,
  '/assets/dry-diving-bed-in-use.webp': SWIMMING_WORLD,
  '/assets/dry-diving-bed-side.webp': SWIMMING_WORLD,
  '/assets/dutch-made-lane-time-board.webp': SWIMMING_WORLD,
  '/assets/ederle-abramson-burke-1960.webp': SWIMMING_WORLD,
  '/assets/el-conejito-pacer-1961.webp': SWIMMING_WORLD,
  '/assets/flip-card-lane-time-stand.webp': SWIMMING_WORLD,
  '/assets/fort-wayne-punched-entry-card.webp': SWIMMING_WORLD,
  '/assets/four-watch-clipboard-1961.webp': SWIMMING_WORLD,
  '/assets/glass-city-lane-time-boards-1963.webp': SWIMMING_WORLD,
  '/assets/goodyear-starting-platform-dimensions.webp': SWIMMING_WORLD,
  '/assets/goodyear-starting-platforms.webp': SWIMMING_WORLD,
  '/assets/goodyear-starting-platforms-in-use.webp': SWIMMING_WORLD,
  '/assets/guinand-648-split-timer.webp': SWIMMING_WORLD,
  '/assets/heuer-572-split-timer.webp': SWIMMING_WORLD,
  '/assets/high-school-water-polo-block-1962.webp': SWIMMING_WORLD,
  '/assets/high-school-water-polo-pass-1962.webp': SWIMMING_WORLD,
  '/assets/how-to-time-reading-the-dial.webp': { creator: 'R. C. Merten', license: '' },
  '/assets/how-to-time-start.webp': { creator: 'R. C. Merten', license: '' },
  '/assets/huntington-mile-swim-sign-1960.webp': SWIMMING_WORLD,
  '/assets/lifetime-aluminum-diving-board.webp': SWIMMING_WORLD,
  '/assets/los-coyotes-diving-platform-1960.webp': SWIMMING_WORLD,
  '/assets/lyndon-johnson-age-group-medals-1963.webp': SWIMMING_WORLD,
  '/assets/michigan-contact-unit-lowered.webp': SWIMMING_WORLD,
  '/assets/michigan-contact-unit-raised.webp': SWIMMING_WORLD,
  '/assets/michigan-contact-unit-swung-aside.webp': SWIMMING_WORLD,
  '/assets/michigan-pool-starting-blocks-1961.webp': SWIMMING_WORLD,
  '/assets/michigan-timer-sign-and-sequence-unit.webp': SWIMMING_WORLD,
  '/assets/minerva-137-split-timer.webp': SWIMMING_WORLD,
  '/assets/olympic-swim-club-chicago-1960.webp': SWIMMING_WORLD,
  '/assets/outdoor-championship-pool-1961.webp': SWIMMING_WORLD,
  '/assets/ridgeland-common-pool-1963.webp': SWIMMING_WORLD,
  '/assets/riviera-club-aerial-1961.webp': SWIMMING_WORLD,
  '/assets/sand-pit-diving-practice-1961.webp': SWIMMING_WORLD,
  '/assets/santa-barbara-ocean-swim-start-1962.webp': SWIMMING_WORLD,
  '/assets/sinn-andersen-marathon-swimmers-1963.webp': SWIMMING_WORLD,
  '/assets/sitzberger-kiefer-obrien-henning-1963.webp': SWIMMING_WORLD,
  '/assets/soichi-sakamoto-1961.webp': SWIMMING_WORLD,
  '/assets/stark-racing-lane.webp': SWIMMING_WORLD,
  '/assets/stark-racing-lane-in-use.webp': SWIMMING_WORLD,
  '/assets/starting-pistol-1961.webp': SWIMMING_WORLD,
  '/assets/sts-giant-pace-clock-poolside.webp': SWIMMING_WORLD,
  '/assets/sts-swim-pacer-balloon.webp': SWIMMING_WORLD,
  '/assets/sts-swim-pacer-columbia.webp': SWIMMING_WORLD,
  '/assets/sts-swim-pacer-drive-unit.webp': SWIMMING_WORLD,
  '/assets/sts-swimulator.webp': SWIMMING_WORLD,
  '/assets/swimulator-back-arm-pulls-1963.webp': SWIMMING_WORLD,
  '/assets/threlfall-swimming-timer-1961.webp': SWIMMING_WORLD,
  '/assets/timers-at-the-finish-1961.webp': SWIMMING_WORLD,
  '/assets/tri-timer-board-1963.webp': SWIMMING_WORLD,
  '/assets/tri-timer-board-watches-1961.webp': SWIMMING_WORLD,
  '/assets/wooden-starting-blocks-1960.webp': { creator: 'Frank Rogers', license: '' },
  '/assets/yoyogi-swimming-stadium-construction-1963.webp': { creator: 'Les Finnegan', license: '' },
};

// Short names for the licence URLs above, used in creditText and
// copyrightNotice. A licence used here must have a name.
export const LICENSE_NAMES = {
  [CC_BY_SA_4]: 'CC BY-SA 4.0',
};

// Where a reader finds the terms for every image; Google shows it as the
// "license details" link beside a result in image search. The credits page
// states that original photographs may be reused under CC BY-SA 4.0.
export const CREDITS_PAGE = '/about/credits/';
