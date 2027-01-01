// The site navigation tree, transcribed from the `nav:` section of
// mkdocs.yml (same order, same titles). Leaves carry docs-relative source
// paths. Groups that open with their section's index.md carry it as `index`
// (with its original nav title preserved in `indexTitle`); vendor-name
// grouping labels are children-only groups without an index page.

export type NavLeaf = { title: string; page: string };
export type NavGroup = {
  title: string;
  index?: string;
  indexTitle?: string;
  children: NavNode[];
};
export type NavNode = NavLeaf | NavGroup;

export function isGroup(node: NavNode): node is NavGroup {
  return 'children' in node;
}

export const nav: NavNode[] = [
  { title: 'Main Page', page: 'index.md' },
  {
    title: 'About',
    index: 'about/index.md',
    indexTitle: 'About Libre Aquatics Wiki',
    children: [
      { title: 'Sources & Citations', page: 'about/sources.md' },
      { title: 'Image Credits', page: 'about/credits.md' },
      { title: 'Historical Images', page: 'about/historical-images.md' },
      { title: 'Accessibility', page: 'about/accessibility.md' },
    ],
  },
  {
    title: 'Equipment',
    index: 'equipment/index.md',
    indexTitle: 'Equipment Overview',
    children: [
      {
        title: 'Swimming',
        children: [
          {
            title: 'Start Systems',
            index: 'equipment/swimming/starter/index.md',
            indexTitle: 'Start Systems Overview',
            children: [
              {
                title: 'ALGE-Timing',
                children: [
                  { title: 'SU3 Start Unit', page: 'equipment/swimming/starter/alge-su3.md' },
                  { title: 'SU2 Start Unit', page: 'equipment/swimming/starter/alge-su2.md' },
                  { title: 'SU Start Unit (SWIM 2000)', page: 'equipment/swimming/starter/alge-su.md' },
                  { title: 'E-START', page: 'equipment/swimming/starter/alge-e-start.md' },
                  { title: 'Start Judge', page: 'equipment/swimming/starter/alge-start-judge.md' },
                  { title: 'SA1 Start Acoustic', page: 'equipment/swimming/starter/alge-sa1.md' },
                  { title: 'STB1 Startbeep', page: 'equipment/swimming/starter/alge-stb1.md' },
                  { title: 'ASC3 Start Clock', page: 'equipment/swimming/starter/alge-asc3.md' },
                  { title: 'ASC2 Start Clock', page: 'equipment/swimming/starter/alge-asc2.md' },
                ],
              },
              {
                title: 'Microgate',
                children: [
                  { title: 'Starting Horn', page: 'equipment/swimming/starter/microgate-starting-horn.md' },
                ],
              },
              {
                title: 'Lynx System Developers',
                children: [
                  { title: 'ReacTime', page: 'equipment/swimming/starter/lynx-reactime.md' },
                ],
              },
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'Infinity Start System', page: 'equipment/swimming/starter/infinity-start-system.md' },
                  { title: 'Infinity Pro Start System', page: 'equipment/swimming/starter/infinity-pro-start-system.md' },
                  { title: 'SS-1', page: 'equipment/swimming/starter/ss-1.md' },
                  { title: 'Loudspeaker Start System', page: 'equipment/swimming/starter/cts-loudspeaker-start-system.md' },
                  { title: 'SS2 Electronic Start System', page: 'equipment/swimming/starter/ss2.md' },
                  { title: 'LS Systems', page: 'equipment/swimming/starter/cts-ls-systems.md' },
                  { title: 'Championship Start System (CHAMP-SSM)', page: 'equipment/swimming/starter/champ-ssm.md' },
                  { title: 'Championship Start System', page: 'equipment/swimming/starter/championship-start-system.md' },
                  { title: 'Championship Elite Start System', page: 'equipment/swimming/starter/championship-elite-start-system.md' },
                  { title: 'Dolphin Starter Unit', page: 'equipment/swimming/starter/dolphin-starter-unit.md' },
                ],
              },
              {
                title: 'Daktronics',
                children: [
                  { title: 'HS-200 Horn Start', page: 'equipment/swimming/starter/hs-200.md' },
                  { title: 'HS-100', page: 'equipment/swimming/starter/daktronics-hs-100.md' },
                ],
              },
              {
                title: 'International Sports Timing',
                children: [
                  { title: 'SWIMSTART Electronic Start', page: 'equipment/swimming/starter/swimstart.md' },
                  { title: 'IST Remote Start', page: 'equipment/swimming/starter/ist-remote-start.md' },
                ],
              },
              {
                title: 'Kyrotech',
                children: [
                  { title: 'Tec-Start', page: 'equipment/swimming/starter/kyrotech-tec-start.md' },
                ],
              },
              {
                title: 'M.C.T.',
                children: [
                  { title: 'Champion P/A-Starter MC 201A', page: 'equipment/swimming/starter/mct-champion-mc-201a.md' },
                ],
              },
              {
                title: 'Seiko',
                children: [
                  { title: 'PS-1200 Electronic Start Sound Generator', page: 'equipment/swimming/starter/seiko-ps-1200.md' },
                  { title: 'PS-1300 Electronic Start Sound Generator', page: 'equipment/swimming/starter/seiko-ps-1300.md' },
                  { title: 'PS-1400 Electronic Start Sound Generator', page: 'equipment/swimming/starter/seiko-ps-1400.md' },
                  { title: 'PS-105 Electronic Starter', page: 'equipment/swimming/starter/seiko-ps-105.md' },
                  { title: 'PS-107 Electronic Starter', page: 'equipment/swimming/starter/seiko-ps-107.md' },
                  { title: 'PS-109 Electronic Starter', page: 'equipment/swimming/starter/seiko-ps-109.md' },
                  { title: 'Seiko Electronic Starting System', page: 'equipment/swimming/starter/seiko-electronic-starting-system.md' },
                ],
              },
              {
                title: 'Superior Swim Timing',
                children: [
                  { title: 'Atlantis Swimming Starter System', page: 'equipment/swimming/starter/atlantis.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'StartTime', page: 'equipment/swimming/starter/starttime.md' },
                  { title: 'StartTime II', page: 'equipment/swimming/starter/starttime-ii.md' },
                  { title: 'StartTime III', page: 'equipment/swimming/starter/starttime-iii.md' },
                  { title: 'StartTime IV', page: 'equipment/swimming/starter/starttime-iv.md' },
                  { title: 'StartTime V', page: 'equipment/swimming/starter/starttime-v.md' },
                  { title: 'ASC3 False-Start Detection System', page: 'equipment/swimming/starter/swiss-timing-asc3.md' },
                  { title: 'MOSTRAC False-Start System', page: 'equipment/swimming/starter/swiss-timing-mostrac.md' },
                  { title: 'Omega ORA2', page: 'equipment/swimming/starter/ora2.md' },
                ],
              },
              {
                title: 'Time Drops',
                children: [
                  { title: 'SA-1 Start and Touchpad Adapter', page: 'equipment/swimming/starter/time-drops-sa-1.md' },
                  { title: 'ST-1 Mini-Starter', page: 'equipment/swimming/starter/time-drops-st-1.md' },
                ],
              },
              {
                title: 'Taroda Industries',
                children: [
                  { title: 'Kyroscope AH-1200', page: 'equipment/swimming/starter/kyroscope-ah-1200.md' },
                ],
              },
            ],
          },
          {
            title: 'External Speakers',
            index: 'equipment/swimming/external-speaker/index.md',
            indexTitle: 'External Speakers Overview',
            children: [
              {
                title: 'ALGE-Timing',
                children: [
                  { title: 'SPA2 and SPP2', page: 'equipment/swimming/external-speaker/alge-spa2-spp2.md' },
                  { title: 'SPA and SPP', page: 'equipment/swimming/external-speaker/alge-spa-spp.md' },
                  { title: 'LK1', page: 'equipment/swimming/external-speaker/alge-lk1.md' },
                  { title: 'BANG Speaker Systems', page: 'equipment/swimming/external-speaker/alge-bang.md' },
                  { title: 'BANG SPK Speaker', page: 'equipment/swimming/external-speaker/alge-bang-spk.md' },
                ],
              },
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'Lane Speakers', page: 'equipment/swimming/external-speaker/cts.md' },
                  { title: '40 W External Speaker (R-SP)', page: 'equipment/swimming/external-speaker/cts-r-sp-40w.md' },
                  { title: 'Infinity External Speaker (INF-SP)', page: 'equipment/swimming/external-speaker/cts-inf-sp.md' },
                  { title: 'SP-UND Underwater Speaker', page: 'equipment/swimming/external-speaker/cts-sp-und.md' },
                  { title: 'SP-4 Speaker', page: 'equipment/swimming/external-speaker/cts-sp-4.md' },
                  { title: 'SP-10/8 Auxiliary Speaker', page: 'equipment/swimming/external-speaker/cts-sp-10-8.md' },
                ],
              },
              {
                title: 'Daktronics',
                children: [
                  { title: 'Lane Speakers', page: 'equipment/swimming/external-speaker/daktronics.md' },
                ],
              },
              {
                title: 'International Sports Timing',
                children: [
                  { title: 'Lane Speakers', page: 'equipment/swimming/external-speaker/ist.md' },
                ],
              },
              {
                title: 'Superior Swim Timing',
                children: [
                  { title: 'Lane Speakers', page: 'equipment/swimming/external-speaker/sst.md' },
                ],
              },
              {
                title: 'Seiko',
                children: [
                  { title: 'SPS Start Speakers', page: 'equipment/swimming/external-speaker/seiko-sps.md' },
                ],
              },
              {
                title: 'Omega Electronics',
                children: [
                  { title: '2850.712 External Loudspeaker', page: 'equipment/swimming/external-speaker/omega-2850-712.md' },
                ],
              },
              { title: 'Swimmingly Portable PA and Starter', page: 'equipment/swimming/external-speaker/swimmingly-portable-pa.md' },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'Lane Speakers', page: 'equipment/swimming/external-speaker/swiss-timing.md' },
                ],
              },
            ],
          },
          {
            title: 'Backstroke Start Devices',
            index: 'equipment/swimming/backstroke-start/index.md',
            indexTitle: 'Backstroke Start Overview',
            children: [
              {
                title: 'ALGE-Timing',
                children: [
                  { title: 'BSA', page: 'equipment/swimming/backstroke-start/alge-bsa.md' },
                ],
              },
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'Backstroke Start Device', page: 'equipment/swimming/backstroke-start/cts.md' },
                ],
              },
              {
                title: 'FINIS',
                children: [
                  { title: 'Backstroke Start Wedge', page: 'equipment/swimming/backstroke-start/finis.md' },
                ],
              },
              {
                title: 'Seiko',
                children: [
                  { title: 'Backstroke Ledge', page: 'equipment/swimming/backstroke-start/seiko-backstroke-ledge.md' },
                ],
              },
              {
                title: 'S.R. Smith',
                children: [
                  { title: 'Backstroke Start System', page: 'equipment/swimming/backstroke-start/srsmith-backstroke-start-system.md' },
                  { title: 'Backstroke Start Training Device', page: 'equipment/swimming/backstroke-start/srsmith-backstroke-start-training-device.md' },
                ],
              },
              {
                title: 'Spectrum Aquatics',
                children: [
                  { title: 'Stationary Backstroke Start Wedge', page: 'equipment/swimming/backstroke-start/spectrum.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'Omega OBL2 Pro Backstroke Ledge', page: 'equipment/swimming/backstroke-start/swiss-timing.md' },
                  { title: 'Omega OBL1 Backstroke Ledge', page: 'equipment/swimming/backstroke-start/obl1.md' },
                ],
              },
            ],
          },
          {
            title: 'Touchpads',
            index: 'equipment/swimming/touchpad/index.md',
            indexTitle: 'Touchpads Overview',
            children: [
              {
                title: 'ALGE-Timing',
                children: [
                  { title: 'CM30/100 Touchpad', page: 'equipment/swimming/touchpad/alge-cm30-100.md' },
                  { title: 'TP Touchpads', page: 'equipment/swimming/touchpad/alge-tp-touchpads.md' },
                ],
              },
              {
                title: 'Microgate',
                children: [
                  { title: 'FINA Norm Contact Pads', page: 'equipment/swimming/touchpad/microgate-fina-contact-pads.md' },
                  { title: 'Training Pads', page: 'equipment/swimming/touchpad/microgate-training-pads.md' },
                ],
              },
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'AquaGrip Touchpad', page: 'equipment/swimming/touchpad/aquagrip.md' },
                  { title: 'Standard Touchpad', page: 'equipment/swimming/touchpad/standard.md' },
                  { title: 'Multizone Pads', page: 'equipment/swimming/touchpad/multizone.md' },
                ],
              },
              {
                title: 'Daktronics',
                children: [
                  { title: 'T-7000 Series Touchpad', page: 'equipment/swimming/touchpad/t-7000.md' },
                ],
              },
              {
                title: 'Data-Time',
                children: [
                  { title: 'Data-Time Touch Pads', page: 'equipment/swimming/touchpad/data-time-touch-pads.md' },
                ],
              },
              {
                title: 'International Sports Timing',
                children: [
                  { title: 'IST Touchpad', page: 'equipment/swimming/touchpad/ist-touchpad.md' },
                ],
              },
              {
                title: 'Kyrotech',
                children: [
                  { title: 'Kyrotech Touchpads', page: 'equipment/swimming/touchpad/kyrotech-touchpads.md' },
                ],
              },
              {
                title: 'Seiko',
                children: [
                  { title: 'AQUA Touch Plate', page: 'equipment/swimming/touchpad/seiko-aqua-touch-plate.md' },
                  { title: 'Full-Frame Touch Plate', page: 'equipment/swimming/touchpad/seiko-full-frame-touch-plate.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'OCP5 Touchpad', page: 'equipment/swimming/touchpad/ocp5.md' },
                ],
              },
              {
                title: 'Taroda Industries',
                children: [
                  { title: 'Kyroscope Touch Pads', page: 'equipment/swimming/touchpad/kyroscope-touch-pads.md' },
                ],
              },
            ],
          },
          {
            title: 'Deck Cabling',
            index: 'equipment/swimming/deck-cabling/index.md',
            indexTitle: 'Deck Cabling Overview',
            children: [
              {
                title: 'Harnesses and Lane Modules',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'SWT3 Swim Terminal', page: 'equipment/swimming/deck-cabling/alge-swt3.md' },
                      { title: 'SWT-DP Swim Terminal', page: 'equipment/swimming/deck-cabling/alge-swt-dp.md' },
                      { title: 'SWT2 Swim Terminal', page: 'equipment/swimming/deck-cabling/alge-swt2.md' },
                      { title: 'SWT Swim Terminal (SWIM 2000)', page: 'equipment/swimming/deck-cabling/alge-swt.md' },
                      { title: 'SWT-END Terminator', page: 'equipment/swimming/deck-cabling/alge-swt-end.md' },
                      { title: 'S4-SWIM Lane Box', page: 'equipment/swimming/deck-cabling/alge-s4-swim.md' },
                      { title: 'FIN1 Finish Adapter', page: 'equipment/swimming/deck-cabling/alge-fin1.md' },
                      { title: 'MC8 Push-Button Cable', page: 'equipment/swimming/deck-cabling/alge-mc8.md' },
                      { title: 'Swimming Cable Sets', page: 'equipment/swimming/deck-cabling/alge-swim-cable-sets.md' },
                      { title: 'Cable 078', page: 'equipment/swimming/deck-cabling/alge-cable-078.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'Cable Harness', page: 'equipment/swimming/deck-cabling/cts-cable-harness.md' },
                      { title: 'Gen7 Serial Cable Harness', page: 'equipment/swimming/deck-cabling/gen7-serial-cable-harness.md' },
                      { title: 'CHE-41 Harness Extension', page: 'equipment/swimming/deck-cabling/cts-che-41-harness-extension.md' },
                      { title: 'LS40 Speaker Harness', page: 'equipment/swimming/deck-cabling/cts-ls40-speaker-harness.md' },
                      { title: 'R-SL Speedlight Harness', page: 'equipment/swimming/deck-cabling/cts-r-sl-speedlight-harness.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'Lane Module', page: 'equipment/swimming/deck-cabling/daktronics-lane-module.md' },
                      { title: 'Lane Extension Module', page: 'equipment/swimming/deck-cabling/daktronics-lane-extension-module.md' },
                    ],
                  },
                  {
                    title: 'Seiko',
                    children: [
                      { title: 'Lane Box', page: 'equipment/swimming/deck-cabling/seiko-lane-box.md' },
                      { title: 'Start Box', page: 'equipment/swimming/deck-cabling/seiko-start-box.md' },
                      { title: 'CB-70 Converter', page: 'equipment/swimming/deck-cabling/seiko-cb-70-converter.md' },
                      { title: 'Connector Box', page: 'equipment/swimming/deck-cabling/seiko-connector-box.md' },
                      { title: 'Lane Box Terminator', page: 'equipment/swimming/deck-cabling/seiko-lane-box-terminator.md' },
                    ],
                  },
                  {
                    title: 'Superior Swim Timing',
                    children: [
                      { title: 'Lane Harness', page: 'equipment/swimming/deck-cabling/sst-lane-harness.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: 'Quantum Mobile Harness', page: 'equipment/swimming/deck-cabling/quantum-mobile-harness.md' },
                      { title: 'Quantum Harness Cable', page: 'equipment/swimming/deck-cabling/quantum-harness-cable.md' },
                      { title: 'Quantum Harness Terminator', page: 'equipment/swimming/deck-cabling/quantum-harness-terminator.md' },
                      { title: 'PowerTime Swimming Harness', page: 'equipment/swimming/deck-cabling/powertime-swimming-harness.md' },
                      { title: 'PowerTime Extension Boxes', page: 'equipment/swimming/deck-cabling/powertime-extension-boxes.md' },
                      { title: 'StartTime Loudspeaker Harness', page: 'equipment/swimming/deck-cabling/omega-2850-616-loudspeaker-harness.md' },
                      { title: '2850.617 Harness Cable', page: 'equipment/swimming/deck-cabling/omega-2850-617-harness-cable.md' },
                      { title: '2850.717 Harness Cable', page: 'equipment/swimming/deck-cabling/omega-2850-717-harness-cable.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Deck Plates and Connect Hubs',
                children: [
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'Gen7 Serial Connect Hubs', page: 'equipment/swimming/deck-cabling/gen7-serial-connect-hubs.md' },
                      { title: 'Titanium Deckplate', page: 'equipment/swimming/deck-cabling/cts-titanium-deckplate.md' },
                      { title: 'TDPS-200 Start Deck Plate', page: 'equipment/swimming/deck-cabling/cts-tdps-200.md' },
                      { title: 'QuickConnect Deck Plate', page: 'equipment/swimming/deck-cabling/cts-quickconnect-deck-plate.md' },
                      { title: 'DP-7 Deck Plate', page: 'equipment/swimming/deck-cabling/cts-dp-7-deck-plate.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'Deck Plates', page: 'equipment/swimming/deck-cabling/daktronics-deck-plate.md' },
                    ],
                  },
                  {
                    title: 'International Sports Timing',
                    children: [
                      { title: 'DECKLIGHT', page: 'equipment/swimming/deck-cabling/ist-decklight.md' },
                      { title: 'SWDECK Deck Cable', page: 'equipment/swimming/deck-cabling/ist-swdeck.md' },
                      { title: 'DECKLIGHT Adapter Kit', page: 'equipment/swimming/accessories/ist-decklight-adapter-kit.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: 'Deck Plate', page: 'equipment/swimming/deck-cabling/swiss-timing-deck-plate.md' },
                      { title: 'Deckplate Adapter', page: 'equipment/swimming/deck-cabling/swiss-timing-deckplate-adapter.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Wall Plates and Distribution Boxes',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'SWIM-FIX', page: 'equipment/swimming/deck-cabling/alge-swim-fix.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'Wall Plate', page: 'equipment/swimming/deck-cabling/cts-wall-plate.md' },
                      { title: 'Wall Plate Cover', page: 'equipment/swimming/deck-cabling/cts-wall-plate-cover.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'Wall Plate', page: 'equipment/swimming/deck-cabling/daktronics-wall-plate.md' },
                      { title: 'Lane Interface', page: 'equipment/swimming/deck-cabling/daktronics-lane-interface.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: 'ODB10-SW', page: 'equipment/swimming/deck-cabling/odb10-sw.md' },
                      { title: 'ODB10', page: 'equipment/swimming/deck-cabling/odb10.md' },
                      { title: 'Wall Socket', page: 'equipment/swimming/deck-cabling/swiss-timing-wall-socket.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Junction Boxes and Cable',
                children: [
                  {
                    title: 'Cantex',
                    children: [
                      { title: '5133707 Junction Box', page: 'equipment/swimming/deck-cabling/cantex-5133707.md' },
                    ],
                  },
                  {
                    title: 'Carlon',
                    children: [
                      { title: 'E989NNR Junction Box', page: 'equipment/swimming/deck-cabling/carlon-e989nnr.md' },
                      { title: 'E989R Junction Box', page: 'equipment/swimming/deck-cabling/carlon-e989r.md' },
                      { title: 'E987 Junction Box', page: 'equipment/swimming/deck-cabling/carlon-e987.md' },
                    ],
                  },
                  {
                    title: 'IPEX (Scepter)',
                    children: [
                      { title: 'JB446 Junction Box', page: 'equipment/swimming/deck-cabling/scepter-jb446.md' },
                    ],
                  },
                  {
                    title: 'Lapp',
                    children: [
                      { title: 'ÖLFLEX CLASSIC 110 CY', page: 'equipment/swimming/deck-cabling/olflex-classic-110-cy.md' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            title: 'Semi-Automatic Timing',
            index: 'equipment/swimming/semi-automatic/index.md',
            indexTitle: 'Semi-Automatic Timing Overview',
            children: [
              {
                title: 'Pushbuttons',
                index: 'equipment/swimming/semi-automatic/pushbutton/index.md',
                indexTitle: 'Pushbuttons Overview',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: '023-02 Push Button', page: 'equipment/swimming/semi-automatic/pushbutton/alge-023-02.md' },
                      { title: 'WTN-PB Radio Push Button', page: 'equipment/swimming/semi-automatic/pushbutton/alge-wtn-pb.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'Pushbutton', page: 'equipment/swimming/semi-automatic/pushbutton/cts.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'Pushbutton', page: 'equipment/swimming/semi-automatic/pushbutton/daktronics.md' },
                    ],
                  },
                  {
                    title: 'Seiko',
                    children: [
                      { title: 'Grip Switch', page: 'equipment/swimming/semi-automatic/pushbutton/seiko-grip-switch.md' },
                    ],
                  },
                  {
                    title: 'Superior Swim Timing',
                    children: [
                      { title: 'Pushbutton', page: 'equipment/swimming/semi-automatic/pushbutton/sst.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: 'Omega OIT8 Pushbutton', page: 'equipment/swimming/semi-automatic/pushbutton/oit8.md' },
                      { title: 'OIT3 Pushbutton', page: 'equipment/swimming/semi-automatic/pushbutton/swiss-timing.md' },
                      { title: 'OIT5 Pushbutton', page: 'equipment/swimming/semi-automatic/pushbutton/oit5.md' },
                    ],
                  },
                  {
                    title: 'Time Drops',
                    children: [
                      { title: 'PB-2 Button', page: 'equipment/swimming/semi-automatic/pushbutton/time-drops-pb-2.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Timing Systems',
                children: [
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'Dolphin Wireless Stopwatch Timing System', page: 'equipment/swimming/semi-automatic/dolphin.md' },
                    ],
                  },
                  {
                    title: 'Seiko',
                    children: [
                      { title: 'DPS Backup Timing System', page: 'equipment/swimming/semi-automatic/seiko-dps.md' },
                      { title: 'BG-9S Backup System', page: 'equipment/swimming/semi-automatic/seiko-bg-9s.md' },
                    ],
                  },
                  {
                    title: 'Maker not established',
                    children: [
                      { title: 'DIGI Sport-Event-Timer', page: 'equipment/swimming/semi-automatic/digi-sport-event-timer.md' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            title: 'Relay Take-Off Platforms',
            index: 'equipment/swimming/relay-judging/index.md',
            indexTitle: 'Relay Take-Off Overview',
            children: [
              {
                title: 'ALGE-Timing',
                children: [
                  { title: 'SWR7', page: 'equipment/swimming/relay-judging/alge-swr7.md' },
                  { title: 'SWR 2', page: 'equipment/swimming/relay-judging/alge-swr2.md' },
                  { title: 'SWR1', page: 'equipment/swimming/relay-judging/alge-swr1.md' },
                  { title: 'R1 False Start Detector', page: 'equipment/swimming/relay-judging/alge-r1.md' },
                ],
              },
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'RJP', page: 'equipment/swimming/relay-judging/cts.md' },
                ],
              },
              {
                title: 'Daktronics',
                children: [
                  { title: 'RTOP', page: 'equipment/swimming/relay-judging/daktronics.md' },
                ],
              },
              {
                title: 'Data-Time',
                children: [
                  { title: 'Data-Time Relay Take-Off Pads', page: 'equipment/swimming/relay-judging/data-time-relay-takeoff-pads.md' },
                ],
              },
              {
                title: 'Dexstar Communications',
                children: [
                  { title: 'DC 204 Sports Timer', page: 'equipment/swimming/relay-judging/dc-204-sports-timer.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'Omega OSB6', page: 'equipment/swimming/relay-judging/osb6.md' },
                  { title: 'Omega OSB-3', page: 'equipment/swimming/relay-judging/osb-3.md' },
                ],
              },
            ],
          },
          {
            title: 'Starting Blocks',
            index: 'equipment/swimming/starting-blocks/index.md',
            indexTitle: 'Starting Blocks Overview',
            children: [
              {
                title: 'Platforms',
                children: [
                  {
                    title: 'Seiko',
                    children: [
                      { title: 'Seiko Starting Block', page: 'equipment/swimming/starting-blocks/seiko-starting-block.md' },
                    ],
                  },
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'SO5', page: 'equipment/swimming/starting-blocks/alge-so5.md' },
                      { title: 'SO4 and So7', page: 'equipment/swimming/starting-blocks/alge-so4.md' },
                      { title: 'SO 2', page: 'equipment/swimming/starting-blocks/alge-so2.md' },
                      { title: 'SO1', page: 'equipment/swimming/starting-blocks/alge-so1.md' },
                    ],
                  },
                  {
                    title: 'AVK Group',
                    children: [
                      { title: 'Pro', page: 'equipment/swimming/starting-blocks/avk-pro.md' },
                      { title: 'Classic', page: 'equipment/swimming/starting-blocks/avk-classic.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'Colorado Block', page: 'equipment/swimming/starting-blocks/colorado-block.md' },
                    ],
                  },
                  {
                    title: 'Goodyear Aircraft',
                    children: [
                      { title: 'Goodyear Starting Platforms', page: 'equipment/swimming/starting-blocks/goodyear-starting-platforms.md' },
                    ],
                  },
                  {
                    title: 'L.A. Steelcraft Products',
                    children: [
                      { title: 'Steelcraft Starting Platform', page: 'equipment/swimming/starting-blocks/steelcraft-starting-platform.md' },
                    ],
                  },
                  {
                    title: 'Kiefer',
                    children: [
                      { title: 'HT Starting Blocks', page: 'equipment/swimming/starting-blocks/kiefer-ht-starting-blocks.md' },
                    ],
                  },
                  {
                    title: 'Myrtha Pools',
                    children: [
                      { title: 'Track Start Racing Pro', page: 'equipment/swimming/starting-blocks/myrtha-track-start-racing-pro.md' },
                      { title: 'Track Start Absolute', page: 'equipment/swimming/starting-blocks/myrtha-track-start-absolute.md' },
                    ],
                  },
                  {
                    title: 'Paragon Aquatics',
                    children: [
                      { title: 'Standard Platforms', page: 'equipment/swimming/starting-blocks/paragon-standard-platforms.md' },
                      { title: 'Track Start Platforms', page: 'equipment/swimming/starting-blocks/paragon-track-start-platforms.md' },
                      { title: 'Competitor', page: 'equipment/swimming/starting-blocks/paragon-competitor.md' },
                      { title: 'Varsity', page: 'equipment/swimming/starting-blocks/paragon-varsity.md' },
                    ],
                  },
                  {
                    title: 'Quikblox Inc.',
                    children: [
                      { title: 'Conquest', page: 'equipment/swimming/starting-blocks/quikblox-conquest.md' },
                    ],
                  },
                  {
                    title: 'S.R. Smith',
                    children: [
                      { title: 'Velocity', page: 'equipment/swimming/starting-blocks/velocity.md' },
                      { title: 'Legacy', page: 'equipment/swimming/starting-blocks/srsmith-legacy.md' },
                      { title: 'Legacy II', page: 'equipment/swimming/starting-blocks/srsmith-legacy-ii.md' },
                      { title: 'Legacy Launch', page: 'equipment/swimming/starting-blocks/srsmith-legacy-launch.md' },
                      { title: 'RecordQuest', page: 'equipment/swimming/starting-blocks/srsmith-recordquest.md' },
                      { title: 'RecordQuest Side Mount', page: 'equipment/swimming/starting-blocks/srsmith-recordquest-side-mount.md' },
                      { title: 'Starting Block Configurator', page: 'equipment/swimming/starting-blocks/srsmith-starting-block-configurator.md' },
                      { title: 'Universal', page: 'equipment/swimming/starting-blocks/srsmith-universal.md' },
                      { title: 'Varsity Deluxe', page: 'equipment/swimming/starting-blocks/srsmith-varsity-deluxe.md' },
                      { title: 'Varsity Cantilever', page: 'equipment/swimming/starting-blocks/srsmith-varsity-cantilever.md' },
                      { title: 'Anti Wave Starting Blocks', page: 'equipment/swimming/starting-blocks/srsmith-anti-wave-starting-blocks.md' },
                      { title: 'Anti Wave 550', page: 'equipment/swimming/starting-blocks/srsmith-anti-wave-550.md' },
                      { title: 'Quikblox', page: 'equipment/swimming/starting-blocks/quikblox.md' },
                    ],
                  },
                  {
                    title: 'Spectrum Aquatics',
                    children: [
                      { title: 'Fusion Starting Platform', page: 'equipment/swimming/starting-blocks/fusion-starting-platform.md' },
                      { title: 'Dash', page: 'equipment/swimming/starting-blocks/spectrum-dash.md' },
                      { title: 'Xcellerator', page: 'equipment/swimming/starting-blocks/spectrum-xcellerator.md' },
                      { title: 'Record Breaker', page: 'equipment/swimming/starting-blocks/spectrum-record-breaker.md' },
                      { title: 'Bighorn', page: 'equipment/swimming/starting-blocks/spectrum-bighorn.md' },
                      { title: 'Cougar', page: 'equipment/swimming/starting-blocks/spectrum-cougar.md' },
                      { title: 'Growler', page: 'equipment/swimming/starting-blocks/spectrum-growler.md' },
                      { title: 'Grizzly', page: 'equipment/swimming/starting-blocks/spectrum-grizzly.md' },
                      { title: 'Quicksilver', page: 'equipment/swimming/starting-blocks/spectrum-quicksilver.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: 'OSB14', page: 'equipment/swimming/starting-blocks/osb14.md' },
                      { title: 'OSB11', page: 'equipment/swimming/starting-blocks/osb11.md' },
                      { title: 'OSB9', page: 'equipment/swimming/starting-blocks/osb9.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Deck Anchors',
                children: [
                  {
                    title: 'Seiko',
                    children: [
                      { title: 'SB-10 Anchor', page: 'equipment/swimming/starting-blocks/seiko-sb-10-anchor.md' },
                    ],
                  },
                  {
                    title: 'Paragon Aquatics',
                    children: [
                      { title: 'Quickset Anchor', page: 'equipment/swimming/starting-blocks/paragon-quickset.md' },
                      { title: 'Paraflyte Anchor', page: 'equipment/swimming/starting-blocks/paragon-paraflyte-anchor.md' },
                      { title: 'Competitor Dual-Wedge Anchor', page: 'equipment/swimming/starting-blocks/paragon-competitor-anchor.md' },
                      { title: 'Competitor Anchor Setting Jig', page: 'equipment/swimming/starting-blocks/paragon-setting-jig.md' },
                      { title: 'Competitor Anchor Wedge Assembly', page: 'equipment/swimming/starting-blocks/paragon-competitor-anchor-wedge.md' },
                      { title: 'Competitor Anchor Cover', page: 'equipment/swimming/starting-blocks/paragon-competitor-anchor-cover.md' },
                      { title: 'Anchor Cover Removal Tool', page: 'equipment/swimming/starting-blocks/paragon-anchor-cover-tool.md' },
                      { title: 'Competitor Anchor Shim', page: 'equipment/swimming/starting-blocks/paragon-competitor-anchor-shim.md' },
                      { title: 'Competitor Anchor Cap', page: 'equipment/swimming/starting-blocks/paragon-competitor-anchor-cap.md' },
                      { title: 'Basketball Hoops', page: 'equipment/swimming/starting-blocks/paragon-basketball-hoops.md' },
                    ],
                  },
                  {
                    title: 'Quikblox Inc.',
                    children: [
                      { title: 'Rotational Anchor', page: 'equipment/swimming/starting-blocks/quikblox-rotational-anchor.md' },
                      { title: 'Square Deck Anchor', page: 'equipment/swimming/starting-blocks/quikblox-square-anchor.md' },
                      { title: 'RockSolid Adapter Shim', page: 'equipment/swimming/starting-blocks/quikblox-rocksolid-adapter-shim.md' },
                    ],
                  },
                  {
                    title: 'S.R. Smith',
                    children: [
                      { title: 'RockSolid Anchor', page: 'equipment/swimming/starting-blocks/srsmith-rocksolid-anchor.md' },
                      { title: 'Dual-Post Anchor', page: 'equipment/swimming/starting-blocks/srsmith-dual-post-anchor.md' },
                      { title: 'Flush Anchor', page: 'equipment/swimming/starting-blocks/srsmith-flush-anchor.md' },
                      { title: 'Flush Anchor Bolt', page: 'equipment/swimming/starting-blocks/srsmith-flush-anchor-bolt.md' },
                      { title: 'Anchor Set Tool', page: 'equipment/swimming/starting-blocks/srsmith-anchor-set-tool.md' },
                    ],
                  },
                  {
                    title: 'Spectrum Aquatics',
                    children: [
                      { title: 'Single-Post Anchor', page: 'equipment/swimming/starting-blocks/spectrum-single-post-anchor.md' },
                      { title: 'Dual-Post Anchor', page: 'equipment/swimming/starting-blocks/spectrum-dual-post-anchor.md' },
                      { title: 'Square Single-Post Anchor', page: 'equipment/swimming/starting-blocks/spectrum-square-single-post-anchor.md' },
                      { title: 'Expansion Post Anchoring System', page: 'equipment/swimming/starting-blocks/spectrum-expansion-post-anchor.md' },
                      { title: 'Bulkhead Anchor', page: 'equipment/swimming/starting-blocks/spectrum-bulkhead-anchor.md' },
                      { title: 'Anchor Set Tool', page: 'equipment/swimming/starting-blocks/spectrum-anchor-set-tool.md' },
                      { title: 'Anchor Alignment Tool', page: 'equipment/swimming/starting-blocks/spectrum-anchor-alignment-tool.md' },
                      { title: 'Basketball Hoops', page: 'equipment/swimming/starting-blocks/spectrum-basketball-hoops.md' },
                      { title: 'Basketball Hoop Anchors and Parts', page: 'equipment/swimming/starting-blocks/spectrum-basketball-hoop-anchors.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Add-ons',
                children: [
                  {
                    title: 'Retrofit Tops',
                    children: [
                      {
                        title: 'AVK Group',
                        children: [
                          { title: 'Track Start Top', page: 'equipment/swimming/starting-blocks/avk-track-start-top.md' },
                        ],
                      },
                      {
                        title: 'FINIS',
                        children: [
                          { title: 'Swim Block Track-Start', page: 'equipment/swimming/starting-blocks/finis-swim-block-track-start.md' },
                        ],
                      },
                      {
                        title: 'S.R. Smith',
                        children: [
                          { title: 'Anti Wave Retrofit Platform', page: 'equipment/swimming/starting-blocks/srsmith-anti-wave-retrofit-platform.md' },
                        ],
                      },
                      {
                        title: 'Spectrum Aquatics',
                        children: [
                          { title: 'Sprint with Rapid Lock', page: 'equipment/swimming/starting-blocks/spectrum-sprint-rapid-lock.md' },
                          { title: 'Sprint Adapters', page: 'equipment/swimming/starting-blocks/spectrum-sprint-adapters.md' },
                          { title: 'Record Breaker to Xcellerator Upgrade Kit', page: 'equipment/swimming/starting-blocks/spectrum-xcellerator-upgrade-kit.md' },
                          { title: 'Fusion Top', page: 'equipment/swimming/starting-blocks/spectrum-fusion-top.md' },
                        ],
                      },
                      {
                        title: 'Swiss Timing',
                        children: [
                          { title: 'OSB12', page: 'equipment/swimming/starting-blocks/osb12.md' },
                        ],
                      },
                    ],
                  },
                  {
                    title: 'Backplates and Wedges',
                    children: [
                      {
                        title: 'Kiefer',
                        children: [
                          { title: 'HT Foot Chock', page: 'equipment/swimming/starting-blocks/kiefer-ht-foot-chock.md' },
                        ],
                      },
                      {
                        title: 'Paragon Aquatics',
                        children: [
                          { title: 'Track Start PLUS+', page: 'equipment/swimming/starting-blocks/track-start-plus.md' },
                          { title: 'Backplate Support Bracket', page: 'equipment/swimming/starting-blocks/paragon-backplate-support-bracket.md' },
                          { title: 'Varsity Mounting Step', page: 'equipment/swimming/starting-blocks/paragon-varsity-mounting-step.md' },
                        ],
                      },
                      {
                        title: 'Quikblox Inc.',
                        children: [
                          { title: 'Track Start Kickplate', page: 'equipment/swimming/starting-blocks/quikblox-kickplate.md' },
                        ],
                      },
                      {
                        title: 'S.R. Smith',
                        children: [
                          { title: 'Track Start Upgrade Kit', page: 'equipment/swimming/starting-blocks/srsmith-track-start-upgrade-kit.md' },
                        ],
                      },
                    ],
                  },
                  {
                    title: 'Timing Adapter Kits',
                    children: [
                      {
                        title: 'Paragon Aquatics',
                        children: [
                          { title: 'Colorado Block Adapter Kit', page: 'equipment/swimming/starting-blocks/paragon-colorado-block-adapter-kit.md' },
                        ],
                      },
                      {
                        title: 'Quikblox Inc.',
                        children: [
                          { title: 'Integrated Deck Plate', page: 'equipment/swimming/starting-blocks/quikblox-integrated-deck-plate.md' },
                          { title: 'Integrated Speaker', page: 'equipment/swimming/starting-blocks/quikblox-integrated-speaker.md' },
                        ],
                      },
                    ],
                  },
                  {
                    title: 'Side Handles',
                    children: [
                      {
                        title: 'Quikblox Inc.',
                        children: [
                          { title: 'Side Handles', page: 'equipment/swimming/starting-blocks/quikblox-side-handles.md' },
                        ],
                      },
                      {
                        title: 'S.R. Smith',
                        children: [
                          { title: 'Side Handles', page: 'equipment/swimming/starting-blocks/srsmith-side-handles.md' },
                        ],
                      },
                    ],
                  },
                  {
                    title: 'Covers',
                    children: [
                      {
                        title: 'Paragon Aquatics',
                        children: [
                          { title: 'Platform Safety Covers', page: 'equipment/swimming/starting-blocks/paragon-platform-safety-covers.md' },
                          { title: 'Platform Safety Labels', page: 'equipment/swimming/starting-blocks/paragon-platform-safety-labels.md' },
                        ],
                      },
                      {
                        title: 'S.R. Smith',
                        children: [
                          { title: 'Starting Block Safety Covers', page: 'equipment/swimming/starting-blocks/srsmith-starting-block-safety-covers.md' },
                        ],
                      },
                      {
                        title: 'Spectrum Aquatics',
                        children: [
                          { title: 'Starting Block Covers', page: 'equipment/swimming/starting-blocks/spectrum-starting-block-covers.md' },
                        ],
                      },
                    ],
                  },
                  {
                    title: 'Replacement Parts',
                    children: [
                      {
                        title: 'FINIS',
                        children: [
                          { title: 'Track-Start Handle', page: 'equipment/swimming/starting-blocks/finis-track-start-handle.md' },
                          { title: 'Track-Start Strap', page: 'equipment/swimming/starting-blocks/finis-track-start-strap.md' },
                          { title: 'Track-Start Platform Grip Tape', page: 'equipment/swimming/starting-blocks/finis-track-start-platform-grip-tape.md' },
                          { title: 'Track-Start Foot Wedge Grip Tape', page: 'equipment/swimming/starting-blocks/finis-track-start-wedge-grip-tape.md' },
                        ],
                      },
                      {
                        title: 'S.R. Smith',
                        children: [
                          { title: 'Legacy Top', page: 'equipment/swimming/starting-blocks/srsmith-legacy-top.md' },
                          { title: 'Legacy 24 × 30 in Top', page: 'equipment/swimming/starting-blocks/srsmith-legacy-30-in-top.md' },
                          { title: 'Legacy II Top', page: 'equipment/swimming/starting-blocks/srsmith-legacy-ii-top.md' },
                          { title: 'Legacy II Side Mount Top', page: 'equipment/swimming/starting-blocks/srsmith-legacy-ii-side-mount-top.md' },
                          { title: 'Legacy Launch Top', page: 'equipment/swimming/starting-blocks/srsmith-legacy-launch-top.md' },
                          { title: 'RecordQuest Top', page: 'equipment/swimming/starting-blocks/srsmith-recordquest-top.md' },
                          { title: 'Universal Top', page: 'equipment/swimming/starting-blocks/srsmith-universal-top.md' },
                          { title: 'Varsity Deluxe Top', page: 'equipment/swimming/starting-blocks/srsmith-varsity-deluxe-top.md' },
                          { title: 'Legacy Step', page: 'equipment/swimming/starting-blocks/srsmith-legacy-step.md' },
                          { title: 'Universal Step', page: 'equipment/swimming/starting-blocks/srsmith-universal-step.md' },
                          { title: '20 in Plastic Tread', page: 'equipment/swimming/starting-blocks/srsmith-plastic-tread.md' },
                          { title: '20 in Elite Tread', page: 'equipment/swimming/starting-blocks/srsmith-elite-tread.md' },
                          { title: 'Legacy Escutcheon', page: 'equipment/swimming/starting-blocks/srsmith-square-escutcheon.md' },
                          { title: 'Dual-Post Escutcheon', page: 'equipment/swimming/starting-blocks/srsmith-round-escutcheon.md' },
                          { title: 'Varsity Deluxe Backstroke Bar', page: 'equipment/swimming/starting-blocks/srsmith-varsity-deluxe-backstroke-bar.md' },
                          { title: 'Varsity Deluxe Anchor Plate', page: 'equipment/swimming/starting-blocks/srsmith-varsity-deluxe-anchor-plate.md' },
                          { title: 'Varsity Deluxe Frame Parts', page: 'equipment/swimming/starting-blocks/srsmith-varsity-deluxe-frame.md' },
                          { title: 'Legacy II Frames', page: 'equipment/swimming/starting-blocks/srsmith-legacy-ii-frames.md' },
                          { title: 'Universal Frame', page: 'equipment/swimming/starting-blocks/srsmith-universal-frame.md' },
                          { title: 'Backstroke Hand Grip', page: 'equipment/swimming/starting-blocks/srsmith-backstroke-hand-grip.md' },
                          { title: 'Starting Block Lane Numbers', page: 'equipment/swimming/starting-blocks/srsmith-lane-numbers.md' },
                          { title: 'Starting Block Hardware', page: 'equipment/swimming/starting-blocks/srsmith-starting-block-hardware.md' },
                        ],
                      },
                    ],
                  },
                  {
                    title: 'Surfaces and Finishes',
                    children: [
                      {
                        title: 'Quikblox Inc.',
                        children: [
                          { title: 'SeaDek Platform Surface', page: 'equipment/swimming/starting-blocks/quikblox-seadek-surface.md' },
                          { title: 'Custom Gelcoat Colors', page: 'equipment/swimming/starting-blocks/quikblox-custom-colors.md' },
                          { title: 'Custom Vinyl Graphics', page: 'equipment/swimming/starting-blocks/quikblox-vinyl-graphics.md' },
                        ],
                      },
                      {
                        title: 'S.R. Smith',
                        children: [
                          { title: 'SureFoot Tread', page: 'equipment/swimming/starting-blocks/srsmith-surefoot-tread.md' },
                          { title: 'SolidStart Edge', page: 'equipment/swimming/starting-blocks/srsmith-solidstart-edge.md' },
                          { title: 'SealedSteel Coating', page: 'equipment/swimming/starting-blocks/srsmith-sealedsteel.md' },
                        ],
                      },
                    ],
                  },
                  {
                    title: 'Start Strobes',
                    children: [
                      {
                        title: 'S.R. Smith',
                        children: [
                          { title: 'Strobe Interface Box', page: 'equipment/swimming/starting-blocks/srsmith-strobe-interface-box.md' },
                          { title: 'Strobe Cables', page: 'equipment/swimming/starting-blocks/srsmith-strobe-cables.md' },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            title: 'Timers',
            index: 'equipment/swimming/timers/index.md',
            indexTitle: 'Timers Overview',
            children: [
              {
                title: 'ALGE-Timing',
                children: [
                  { title: 'TM-SWIM', page: 'equipment/swimming/timers/alge-tm-swim.md' },
                  { title: 'SJC-TM-B', page: 'equipment/swimming/timers/alge-sjc-tm-b.md' },
                  { title: 'Timy', page: 'equipment/swimming/timers/alge-timy.md' },
                  { title: 'MT1 Mobile Timing', page: 'equipment/swimming/timers/alge-mt1.md' },
                  { title: 'SWC', page: 'equipment/swimming/timers/alge-swc.md' },
                  { title: 'SWIM 2000', page: 'equipment/swimming/timers/alge-swim-2000.md' },
                  { title: 'Timer S4', page: 'equipment/swimming/timers/alge-timer-s4.md' },
                  { title: 'Timer S3', page: 'equipment/swimming/timers/alge-timer-s3.md' },
                  { title: 'Timer S1', page: 'equipment/swimming/timers/alge-timer-s1.md' },
                  { title: 'Self Timer SF2', page: 'equipment/swimming/timers/alge-sf2.md' },
                  { title: 'TdC 8000', page: 'equipment/swimming/timers/alge-tdc-8000.md' },
                  { title: 'TdC 4000', page: 'equipment/swimming/timers/alge-tdc-4000.md' },
                  { title: 'TdC 2000', page: 'equipment/swimming/timers/alge-tdc-2000.md' },
                  { title: 'Comet', page: 'equipment/swimming/timers/alge-comet.md' },
                ],
              },
              {
                title: 'Microgate',
                children: [
                  { title: 'REI2', page: 'equipment/swimming/timers/microgate-rei2.md' },
                  { title: 'ReiPro', page: 'equipment/swimming/timers/microgate-reipro.md' },
                  { title: 'RTPro', page: 'equipment/swimming/timers/microgate-rtpro.md' },
                  { title: 'Racetime2', page: 'equipment/swimming/timers/microgate-racetime2.md' },
                  { title: 'REI', page: 'equipment/swimming/timers/microgate-rei.md' },
                ],
              },
              {
                title: 'Seiko',
                children: [
                  { title: 'PT-6000 Printing Timer', page: 'equipment/swimming/timers/seiko-pt-6000.md' },
                  { title: 'PT-7000 Printing Timer', page: 'equipment/swimming/timers/seiko-pt-7000.md' },
                  { title: 'PT-8000 Printing Timer', page: 'equipment/swimming/timers/seiko-pt-8000.md' },
                  { title: 'PT-9000 Printing Timer', page: 'equipment/swimming/timers/seiko-pt-9000.md' },
                ],
              },
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'Gen7 Serial Timer', page: 'equipment/swimming/timers/gen7-serial.md' },
                  { title: 'Gen7 Legacy Timer', page: 'equipment/swimming/timers/gen7-legacy.md' },
                  { title: 'System 6', page: 'equipment/swimming/timers/system-6.md' },
                  { title: 'System 5', page: 'equipment/swimming/timers/system-5.md' },
                  { title: 'Swim IV', page: 'equipment/swimming/timers/swim-iv.md' },
                  { title: 'System 4000', page: 'equipment/swimming/timers/system-4000.md' },
                  { title: 'Swimming III', page: 'equipment/swimming/timers/cts-swimming-iii.md' },
                  { title: 'Swimming II', page: 'equipment/swimming/timers/cts-swimming-ii.md' },
                  { title: 'Printing Timer', page: 'equipment/swimming/timers/cts-printing-timer.md' },
                  { title: '60A to 8000A', page: 'equipment/swimming/timers/cts-60a.md' },
                ],
              },
              {
                title: 'Daktronics',
                children: [
                  { title: 'OmniSport 2000', page: 'equipment/swimming/timers/omnisport-2000.md' },
                  { title: 'OmniSport 6000', page: 'equipment/swimming/timers/omnisport-6000.md' },
                  { title: 'OmniSport 1000', page: 'equipment/swimming/timers/omnisport-1000.md' },
                  { title: 'Swimmaster 100', page: 'equipment/swimming/timers/daktronics-swimmaster-100.md' },
                ],
              },
              {
                title: 'International Sports Timing',
                children: [
                  { title: 'Computer Timing Interface', page: 'equipment/swimming/timers/ist-cti.md' },
                  { title: 'IST Computer Interface', page: 'equipment/swimming/timers/ist-computer-interface.md' },
                ],
              },
              {
                title: 'Kyrotech',
                children: [
                  { title: 'Tec-Timer', page: 'equipment/swimming/timers/kyrotech-tec-timer.md' },
                ],
              },
              {
                title: 'Superior Swim Timing',
                children: [
                  { title: 'SST timer', page: 'equipment/swimming/timers/sst-timer.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'Quantum Aquatics', page: 'equipment/swimming/timers/quantum.md' },
                  { title: 'ARES 21', page: 'equipment/swimming/timers/ares-21.md' },
                  { title: 'OSM6', page: 'equipment/swimming/timers/osm6.md' },
                  { title: 'OSM-5', page: 'equipment/swimming/timers/osm-5.md' },
                  { title: 'OSM-4', page: 'equipment/swimming/timers/osm-4.md' },
                  { title: 'OSM-3', page: 'equipment/swimming/timers/osm-3.md' },
                  { title: 'Swim-O-Matic', page: 'equipment/swimming/timers/swim-o-matic.md' },
                  { title: 'Power Time III', page: 'equipment/swimming/timers/powertime-iii.md' },
                  { title: 'PowerTime II', page: 'equipment/swimming/timers/powertime-ii.md' },
                  { title: 'OGM5005', page: 'equipment/swimming/timers/omega-ogm5005.md' },
                  { title: 'OTR7', page: 'equipment/swimming/timers/omega-otr7.md' },
                  { title: 'PowerTime', page: 'equipment/swimming/timers/powertime.md' },
                ],
              },
              {
                title: 'Time Drops',
                children: [
                  { title: 'STC-1 Controller', page: 'equipment/swimming/timers/time-drops-stc-1.md' },
                ],
              },
              {
                title: 'Taroda Industries',
                children: [
                  { title: 'Kyroscope', page: 'equipment/swimming/timers/kyroscope.md' },
                  { title: 'Kyroscope Mark II', page: 'equipment/swimming/timers/kyroscope-mark-ii.md' },
                  { title: 'Kyrosplit', page: 'equipment/swimming/timers/kyrosplit.md' },
                  { title: 'Kyroprinter', page: 'equipment/swimming/timers/kyroprinter.md' },
                ],
              },
              {
                title: 'Data-Time',
                children: [
                  { title: 'Data-Time', page: 'equipment/swimming/timers/data-time.md' },
                ],
              },
              {
                title: 'Chronomix',
                children: [
                  { title: 'CC721', page: 'equipment/swimming/timers/chronomix-cc721.md' },
                  { title: 'Compusport 834', page: 'equipment/swimming/timers/chronomix-compusport-834.md' },
                  { title: 'Compusport 727', page: 'equipment/swimming/timers/chronomix-compusport-727.md' },
                  { title: 'Compusport 737', page: 'equipment/swimming/timers/chronomix-compusport-737.md' },
                ],
              },
              {
                title: 'M.C.T.',
                children: [
                  { title: 'Champion MC 301', page: 'equipment/swimming/timers/mct-champion-mc-301.md' },
                ],
              },
              {
                title: 'Swim Training Supply',
                children: [
                  { title: 'Michigan Judging and Timing System', page: 'equipment/swimming/timers/avionic-timing-system.md' },
                  { title: 'Judge-Aid', page: 'equipment/swimming/timers/sts-judge-aid.md' },
                ],
              },
              {
                title: 'Maker not established',
                children: [
                  { title: 'ZES99', page: 'equipment/swimming/timers/zes99.md' },
                ],
              },
            ],
          },
          {
            title: 'Cables and Accessories',
            index: 'equipment/swimming/accessories/index.md',
            indexTitle: 'Cables and Accessories Overview',
            children: [
              {
                title: 'S.R. Smith Backstroke Start Hardware',
                children: [
                  { title: '13-600 In-Deck Anchoring Kit', page: 'equipment/swimming/accessories/srsmith-bss-13-600.md' },
                  { title: '13-601 Pool Wall Mounting Kit', page: 'equipment/swimming/accessories/srsmith-bss-13-601.md' },
                  { title: '13-603 Platform Post Mounting Kit', page: 'equipment/swimming/accessories/srsmith-bss-13-603.md' },
                  { title: '17-61-009 deck anchor', page: 'equipment/swimming/accessories/srsmith-bss-17-61-009.md' },
                  { title: '05-33-130 thumb screw', page: 'equipment/swimming/accessories/srsmith-bss-05-33-130.md' },
                  { title: '05-145-MG flat washer', page: 'equipment/swimming/accessories/srsmith-bss-05-145-mg.md' },
                  { title: '4-180-VW pool-edge bracket', page: 'equipment/swimming/accessories/srsmith-bss-4-180-vw.md' },
                  { title: '05-33-129 socket-head screw', page: 'equipment/swimming/accessories/srsmith-bss-05-33-129.md' },
                  { title: '5-156 acorn nut', page: 'equipment/swimming/accessories/srsmith-bss-5-156.md' },
                  { title: '8-551 pool-wall mounting strap', page: 'equipment/swimming/accessories/srsmith-bss-8-551.md' },
                  { title: '4-184 post mounting plate', page: 'equipment/swimming/accessories/srsmith-bss-4-184.md' },
                  { title: '5-151-MG lock washer', page: 'equipment/swimming/accessories/srsmith-bss-5-151-mg.md' },
                  { title: '4-185F front post bracket', page: 'equipment/swimming/accessories/srsmith-bss-4-185f.md' },
                  { title: '4-185B rear post bracket', page: 'equipment/swimming/accessories/srsmith-bss-4-185b.md' },
                  { title: '5-14-820 post bracket screw', page: 'equipment/swimming/accessories/srsmith-bss-5-14-820.md' },
                  { title: '05-14-111 post bracket washer', page: 'equipment/swimming/accessories/srsmith-bss-05-14-111.md' },
                  { title: '05-33-123 post bracket lock nut', page: 'equipment/swimming/accessories/srsmith-bss-05-33-123.md' },
                  { title: 'BSS1000-1 base subassembly', page: 'equipment/swimming/accessories/srsmith-bss-bss1000-1.md' },
                  { title: '5-537 ledge binding post', page: 'equipment/swimming/accessories/srsmith-bss-5-537.md' },
                  { title: '03-650 replacement ledge', page: 'equipment/swimming/accessories/srsmith-bss-03-650.md' },
                  { title: '8-654-VW ledge cover plate', page: 'equipment/swimming/accessories/srsmith-bss-8-654-vw.md' },
                  { title: '5-536 ledge cover screw', page: 'equipment/swimming/accessories/srsmith-bss-5-536.md' },
                  { title: '03-701 left housing side', page: 'equipment/swimming/accessories/srsmith-bss-03-701.md' },
                  { title: '03-702 right housing side', page: 'equipment/swimming/accessories/srsmith-bss-03-702.md' },
                  { title: '03-703 housing base', page: 'equipment/swimming/accessories/srsmith-bss-03-703.md' },
                  { title: '03-704 housing back', page: 'equipment/swimming/accessories/srsmith-bss-03-704.md' },
                  { title: '5-535 short housing screw', page: 'equipment/swimming/accessories/srsmith-bss-5-535.md' },
                  { title: '5-530 long housing screw', page: 'equipment/swimming/accessories/srsmith-bss-5-530.md' },
                  { title: '4-179-VW ledge holding clip', page: 'equipment/swimming/accessories/srsmith-bss-4-179-vw.md' },
                  { title: '5-533 housing cap screw', page: 'equipment/swimming/accessories/srsmith-bss-5-533.md' },
                  { title: '09-239-2 spool shaft', page: 'equipment/swimming/accessories/srsmith-bss-09-239-2.md' },
                  { title: '05-14-118 housing flat-head screw', page: 'equipment/swimming/accessories/srsmith-bss-05-14-118.md' },
                  { title: '05-14-120 spool spring pin', page: 'equipment/swimming/accessories/srsmith-bss-05-14-120.md' },
                  { title: '8-123 housing spring', page: 'equipment/swimming/accessories/srsmith-bss-8-123.md' },
                  { title: '6-135 spool shaft cover', page: 'equipment/swimming/accessories/srsmith-bss-6-135.md' },
                  { title: '4-182 strap slide', page: 'equipment/swimming/accessories/srsmith-bss-4-182.md' },
                  { title: '8-549 ledge suspension strap', page: 'equipment/swimming/accessories/srsmith-bss-8-549.md' },
                  { title: '05-700L left spool', page: 'equipment/swimming/accessories/srsmith-bss-05-700l.md' },
                  { title: '05-700R right spool', page: 'equipment/swimming/accessories/srsmith-bss-05-700r.md' },
                  { title: '05-14-134 ledge strap pin', page: 'equipment/swimming/accessories/srsmith-bss-05-14-134.md' },
                ],
              },
              {
                title: 'Printers',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'P6 Printer', page: 'equipment/swimming/accessories/alge-p6.md' },
                      { title: 'P6-8 Printer', page: 'equipment/swimming/accessories/alge-p6-8.md' },
                      { title: 'P6-USB Printer', page: 'equipment/swimming/accessories/alge-p6-usb.md' },
                      { title: 'P5 Printer', page: 'equipment/swimming/accessories/alge-p5.md' },
                      { title: 'P4 Printer', page: 'equipment/swimming/accessories/alge-p4.md' },
                      { title: 'P3 Printer', page: 'equipment/swimming/accessories/alge-p3.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: 'ARES Online Printer', page: 'equipment/swimming/accessories/ares-online-printer.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Power and Charging',
                children: [
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: '9051.6084 USB Charger', page: 'equipment/swimming/accessories/swiss-timing-9051-6084-usb-charger.md' },
                      { title: 'PowerTime Cables and Supplies', page: 'equipment/swimming/accessories/powertime-cables-and-supplies.md' },
                      { title: '3418.753 Charger', page: 'equipment/swimming/accessories/swiss-timing-3418-753-charger.md' },
                    ],
                  },
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'PS12 Charger', page: 'equipment/swimming/accessories/alge-ps12.md' },
                      { title: 'PS12A Power Supply', page: 'equipment/swimming/accessories/alge-ps12a.md' },
                      { title: 'NLG4 Charging Set', page: 'equipment/swimming/accessories/alge-nlg4.md' },
                      { title: 'NLG8 Charger', page: 'equipment/swimming/accessories/alge-nlg8.md' },
                      { title: 'NG13 Charger', page: 'equipment/swimming/accessories/alge-ng13.md' },
                      { title: 'NGL13 Charger', page: 'equipment/swimming/accessories/alge-ngl13.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Headsets and Audio',
                children: [
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'SP-UND Transformer', page: 'equipment/swimming/accessories/cts-sp-und-transformer.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: '9051.8155 Headset', page: 'equipment/swimming/accessories/swiss-timing-9051-8155-headset.md' },
                      { title: '9051.8162 Headset', page: 'equipment/swimming/accessories/swiss-timing-9051-8162-headset.md' },
                      { title: 'StartTime IV Starter Headsets', page: 'equipment/swimming/accessories/swiss-timing-starter-headsets.md' },
                    ],
                  },
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'HS4 Headsets', page: 'equipment/swimming/accessories/alge-hs4-1.md' },
                      { title: 'HS3-2 Headset', page: 'equipment/swimming/accessories/alge-hs3-2.md' },
                      { title: 'BANG-HS Radio Headset', page: 'equipment/swimming/accessories/alge-bang-hs.md' },
                      { title: 'Q34 Headset', page: 'equipment/swimming/accessories/alge-q34.md' },
                      { title: 'K158 Headset', page: 'equipment/swimming/accessories/alge-k158.md' },
                      { title: 'SV4 Speech Amplifier', page: 'equipment/swimming/accessories/alge-sv4.md' },
                      { title: 'SV5-BT Speech Amplifier', page: 'equipment/swimming/accessories/alge-sv5-bt.md' },
                      { title: 'HS-BT1 Bluetooth Headset', page: 'equipment/swimming/accessories/alge-hs-bt1.md' },
                      { title: 'SV3 Speech Amplifier', page: 'equipment/swimming/accessories/alge-sv3.md' },
                      { title: 'HS2 Headsets', page: 'equipment/swimming/accessories/alge-hs2.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Start Microphones and Lights',
                children: [
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: 'OMEGA Flash Start', page: 'equipment/swimming/accessories/omega-flash-start.md' },
                      { title: 'StartTime Auxiliary Flash', page: 'equipment/swimming/accessories/omega-2850-710-auxiliary-flash.md' },
                      { title: 'E-gun', page: 'equipment/swimming/accessories/swiss-timing-e-gun.md' },
                      { title: 'Start and Microphone Unit', page: 'equipment/swimming/accessories/swiss-timing-start-microphone-unit.md' },
                      { title: 'Wireless Recaller', page: 'equipment/swimming/accessories/swiss-timing-wireless-recaller.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'Gun Transducer', page: 'equipment/swimming/accessories/daktronics-gun-transducer.md' },
                    ],
                  },
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'SM9 Start Microphone', page: 'equipment/swimming/accessories/alge-sm9.md' },
                      { title: 'SM8 Start Microphone', page: 'equipment/swimming/accessories/alge-sm8.md' },
                      { title: 'SM7 Start Microphone', page: 'equipment/swimming/accessories/alge-sm7.md' },
                      { title: 'SM6 Start Microphone', page: 'equipment/swimming/accessories/alge-sm6.md' },
                      { title: 'OCD1', page: 'equipment/swimming/accessories/alge-ocd1.md' },
                      { title: 'IU Impulse Converter', page: 'equipment/swimming/accessories/alge-iu.md' },
                      { title: 'FLASH XL', page: 'equipment/swimming/accessories/alge-flash-xl.md' },
                      { title: 'ASC3-RCU Remote Control', page: 'equipment/swimming/accessories/alge-asc3-rcu.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Wireless Links',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'WTN Wireless Timing Network', page: 'equipment/swimming/accessories/alge-wtn.md' },
                      { title: 'TED2 Radio System', page: 'equipment/swimming/accessories/alge-ted2.md' },
                      { title: 'TED Radio System', page: 'equipment/swimming/accessories/alge-ted.md' },
                      { title: 'BNC-ANT Antenna', page: 'equipment/swimming/accessories/alge-bnc-ant.md' },
                      { title: 'WTN-WS Anemometer Radio Link', page: 'equipment/swimming/accessories/alge-wtn-ws.md' },
                      { title: 'PR1aW Photocell', page: 'equipment/swimming/accessories/alge-pr1aw.md' },
                    ],
                  },
                  {
                    title: 'Microgate',
                    children: [
                      { title: 'Linkpod', page: 'equipment/swimming/accessories/microgate-linkpod.md' },
                      { title: 'LinkGate', page: 'equipment/swimming/accessories/microgate-linkgate.md' },
                      { title: 'HiLink', page: 'equipment/swimming/accessories/microgate-hilink.md' },
                      { title: 'Racetime2 Connection Box', page: 'equipment/swimming/accessories/microgate-racetime2-connection-box.md' },
                    ],
                  },
                  { title: 'Swimmingly Router and Access Point', page: 'equipment/swimming/accessories/swimmingly-router.md' },
                ],
              },
              {
                title: 'Photocells and Start Gates',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'RLS1 Photocell', page: 'equipment/swimming/accessories/alge-rls1.md' },
                      { title: 'STS3 Start Gate', page: 'equipment/swimming/accessories/alge-sts3.md' },
                      { title: 'STSc Start Gate', page: 'equipment/swimming/accessories/alge-stsc.md' },
                      { title: 'STSn Start Gate', page: 'equipment/swimming/accessories/alge-stsn.md' },
                      { title: 'LA3 Photocell Adapter', page: 'equipment/swimming/accessories/alge-la3.md' },
                      { title: 'PR1a Photocell', page: 'equipment/swimming/accessories/alge-pr1a.md' },
                      { title: 'RLS3c Photocell', page: 'equipment/swimming/accessories/alge-rls3c.md' },
                      { title: 'REF-C Reflector', page: 'equipment/swimming/accessories/alge-ref-c.md' },
                      { title: 'TRI128 Tripod', page: 'equipment/swimming/accessories/alge-tri128.md' },
                      { title: 'B-S1 Holder', page: 'equipment/swimming/accessories/alge-b-s1.md' },
                      { title: 'Photocell Mounts and Reflectors', page: 'equipment/swimming/accessories/alge-photocell-mounts.md' },
                    ],
                  },
                  {
                    title: 'Microgate',
                    children: [
                      { title: 'Polifemo Photocells', page: 'equipment/swimming/accessories/microgate-polifemo.md' },
                      { title: 'HiSens Photocells', page: 'equipment/swimming/accessories/microgate-hisens.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Interface Units',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'TIDO Docking Station', page: 'equipment/swimming/accessories/alge-tido.md' },
                      { title: 'GPS-A Receiver', page: 'equipment/swimming/accessories/alge-gps-a.md' },
                      { title: 'MC9 Multichannel', page: 'equipment/swimming/accessories/alge-mc9.md' },
                      { title: 'MC18 Multichannel', page: 'equipment/swimming/accessories/alge-mc18.md' },
                      { title: 'OC18 Opto Channel', page: 'equipment/swimming/accessories/alge-oc18.md' },
                      { title: 'MC2-S Training Adapter', page: 'equipment/swimming/accessories/alge-mc2-s.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: 'ARES Data Switcher', page: 'equipment/swimming/accessories/ares-data-switcher.md' },
                      { title: 'DH-1 Data Handling Module', page: 'equipment/swimming/accessories/dh-1.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Cables',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'KT Cable Reels', page: 'equipment/swimming/accessories/alge-kt-cable-reels.md' },
                      { title: 'KT199Z10 Start-Cable Reel', page: 'equipment/swimming/accessories/alge-kt199z10.md' },
                      { title: 'KT201Z10 Speaker-Cable Reel', page: 'equipment/swimming/accessories/alge-kt201z10.md' },
                      { title: '201 Speaker Cables', page: 'equipment/swimming/accessories/alge-cable-201.md' },
                      { title: '199-20 Start Cable', page: 'equipment/swimming/accessories/alge-cable-199-20.md' },
                      { title: '199-30 Start Cable', page: 'equipment/swimming/accessories/alge-cable-199-30.md' },
                      { title: 'LTW Timing Connections', page: 'equipment/swimming/accessories/alge-ltw-connections.md' },
                      { title: 'Cable 309-2.5', page: 'equipment/swimming/accessories/alge-cable-309.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'Timer-to-Wallplate Cable', page: 'equipment/swimming/accessories/cts-timer-wallplate-cable.md' },
                      { title: 'CMP-WP Cable', page: 'equipment/swimming/accessories/cts-cmp-wp-cable.md' },
                      { title: 'CMP-RX Receiver Cable', page: 'equipment/swimming/accessories/cts-cmp-rx-cable.md' },
                      { title: 'R-015-027 Cable', page: 'equipment/swimming/accessories/cts-r-015-027-cable.md' },
                      { title: 'R-015-367 Power Cords', page: 'equipment/swimming/accessories/cts-r-015-367-power-cord.md' },
                      { title: 'R-015-810 Power Cord', page: 'equipment/swimming/accessories/cts-r-015-810-power-cord.md' },
                      { title: 'R-INF-SJ Start Jumper Cable', page: 'equipment/swimming/accessories/cts-r-inf-sj-start-jumper-cable.md' },
                      { title: 'R-SJ Start Jumper Cable', page: 'equipment/swimming/accessories/cts-r-sj-start-jumper-cable.md' },
                      { title: 'BP-3 Battery Pack', page: 'equipment/swimming/accessories/cts-bp-3.md' },
                      { title: 'BP-1 Battery Pack', page: 'equipment/swimming/accessories/cts-bp-1.md' },
                      { title: 'CES External Strobe Cable', page: 'equipment/swimming/accessories/cts-ces-strobe-cable.md' },
                      { title: 'CMP-ES External Strobe', page: 'equipment/swimming/accessories/cts-cmp-es-strobe.md' },
                      { title: 'CMP-ES-4 Strobe Adapter', page: 'equipment/swimming/accessories/cts-cmp-es-4.md' },
                      { title: 'CMPSS-K Wireless Microphone Kit', page: 'equipment/swimming/accessories/cts-cmpss-k.md' },
                      { title: 'CMP-IO I/O Box', page: 'equipment/swimming/accessories/cts-cmp-io.md' },
                      { title: 'DC3 Cable', page: 'equipment/swimming/accessories/cts-dc3-cable.md' },
                      { title: 'EVI External Visual Indicator', page: 'equipment/swimming/accessories/cts-evi.md' },
                      { title: 'EVI-FPM Pole Mount', page: 'equipment/swimming/accessories/cts-evi-fpm.md' },
                      { title: 'EXTSTROBE External Strobe', page: 'equipment/swimming/accessories/cts-extstrobe.md' },
                      { title: 'EXTSTROBE+ External Strobe', page: 'equipment/swimming/accessories/cts-extstrobe-plus.md' },
                      { title: 'INF-TR Tripod', page: 'equipment/swimming/accessories/cts-inf-tr-tripod.md' },
                      { title: 'M-Series Microphone', page: 'equipment/swimming/accessories/cts-m-microphone.md' },
                      { title: 'M2-Series Microphone', page: 'equipment/swimming/accessories/cts-m2-microphone.md' },
                      { title: 'PC-WMK Wall Mount Kit', page: 'equipment/swimming/accessories/cts-pc-wmk.md' },
                      { title: 'R-015-706 Starter Cable', page: 'equipment/swimming/accessories/cts-r-015-706-cable.md' },
                      { title: 'R-015-715 Timer Cable', page: 'equipment/swimming/accessories/cts-r-015-715-cable.md' },
                      { title: 'R-015-747 EVI Cable', page: 'equipment/swimming/accessories/cts-r-015-747-cable.md' },
                      { title: 'R-015-752 Y-Splitter', page: 'equipment/swimming/accessories/cts-r-015-752-splitter.md' },
                      { title: 'R-015-755 Speedlight Adapter', page: 'equipment/swimming/accessories/cts-r-015-755-adapter.md' },
                      { title: 'R-420-003 Battery', page: 'equipment/swimming/accessories/cts-r-420-003-battery.md' },
                      { title: 'R-920-004 Power Supply', page: 'equipment/swimming/accessories/cts-r-920-004-power-supply.md' },
                      { title: 'R-920-018 Power Supply', page: 'equipment/swimming/accessories/cts-r-920-018-power-supply.md' },
                      { title: 'R-920-055 Power Supply', page: 'equipment/swimming/accessories/cts-r-920-055-power-supply.md' },
                      { title: 'R-920-059 Power Supply', page: 'equipment/swimming/accessories/cts-r-920-059-power-supply.md' },
                      { title: 'R-920-061 Power Supply', page: 'equipment/swimming/accessories/cts-r-920-061-power-supply.md' },
                      { title: 'R-LSI Speaker Cable', page: 'equipment/swimming/accessories/cts-r-lsi-speaker-cable.md' },
                      { title: 'SL Speedlight Cable', page: 'equipment/swimming/accessories/cts-sl-speedlight-cable.md' },
                      { title: 'SMK-1 Speaker Mounting Kit', page: 'equipment/swimming/accessories/cts-smk-1.md' },
                      { title: 'SS-01 to SS-02 Upgrade Kit', page: 'equipment/swimming/accessories/cts-ss-01-upgrade-kit.md' },
                      { title: 'ST-15 Pistol Transducer', page: 'equipment/swimming/accessories/cts-st-15-transducer.md' },
                      { title: 'START-FPM-2 Flagpole Mount', page: 'equipment/swimming/accessories/cts-start-fpm-2.md' },
                      { title: 'TR-1 Tripod', page: 'equipment/swimming/accessories/cts-tr-1-tripod.md' },
                      { title: 'TR-2 Tripod', page: 'equipment/swimming/accessories/cts-tr-2-tripod.md' },
                      { title: 'TR-3 Tripod', page: 'equipment/swimming/accessories/cts-tr-3-tripod.md' },
                      { title: 'R-085-040 Tripod Head', page: 'equipment/swimming/accessories/cts-r-085-040-tripod-head.md' },
                    ],
                  },
                  {
                    title: 'Superior Swim Timing',
                    children: [
                      { title: 'Atlantis External Strobe', page: 'equipment/swimming/accessories/sst-atlantis-external-strobe.md' },
                      { title: 'Atlantis Pole and Wall Mount', page: 'equipment/swimming/accessories/sst-atlantis-pole-wall-mount.md' },
                      { title: 'Starter Microphones', page: 'equipment/swimming/accessories/sst-starter-microphones.md' },
                      { title: 'Daktronics Deck Cable Power Supply', page: 'equipment/swimming/accessories/sst-daktronics-deck-power-supply.md' },
                      { title: 'Start Cables', page: 'equipment/swimming/accessories/sst-start-cables.md' },
                      { title: 'Waterproof Timer Case', page: 'equipment/swimming/accessories/sst-timer-case.md' },
                      { title: 'Waterproof-to-Banana Adapter', page: 'equipment/swimming/accessories/sst-waterproof-banana-adapter.md' },
                      { title: 'USB-NMC-2.5m', page: 'equipment/swimming/accessories/usb-nmc-2-5m.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: '1865 Start Cable', page: 'equipment/swimming/accessories/quantum-start-cable.md' },
                      { title: '9051.3569 Mains Cables', page: 'equipment/swimming/accessories/swiss-timing-9051-3569-mains-cable.md' },
                      { title: '9051.1344 USB Cable', page: 'equipment/swimming/accessories/swiss-timing-9051-1344-usb-cable.md' },
                      { title: '3481.751 Ball Head', page: 'equipment/swimming/accessories/swiss-timing-3481-751-ball-head.md' },
                      { title: '9051.6336 Tripod', page: 'equipment/swimming/accessories/swiss-timing-9051-6336-tripod.md' },
                      { title: '9051.6339 Tripod', page: 'equipment/swimming/accessories/swiss-timing-9051-6339-tripod.md' },
                      { title: '1893.020 E-gun Extension Cable', page: 'equipment/swimming/accessories/swiss-timing-1893-020-extension-cable.md' },
                      { title: '1929.020 E-gun Extension Cable', page: 'equipment/swimming/accessories/swiss-timing-1929-020-extension-cable.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Service Tools',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'SWIM-SIM10', page: 'equipment/swimming/accessories/alge-swim-sim10.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'TPM-D Test Meter', page: 'equipment/swimming/accessories/cts-tpm-d-test-meter.md' },
                      { title: 'VP-2 Vacuum Pump', page: 'equipment/swimming/accessories/cts-vp-2-vacuum-pump.md' },
                      { title: 'VP-1 Vacuum Pump', page: 'equipment/swimming/accessories/cts-vp-1-vacuum-pump.md' },
                      { title: 'TP-SYS-6 Package', page: 'equipment/swimming/accessories/cts-tp-sys-6.md' },
                    ],
                  },
                  {
                    title: 'Hyperform',
                    children: [
                      { title: 'Dek Magic', page: 'equipment/swimming/accessories/dek-magic.md' },
                    ],
                  },
                  {
                    title: 'International Sports Timing',
                    children: [
                      { title: 'IST Replacement Banana Plug', page: 'equipment/swimming/accessories/ist-replacement-banana-plug.md' },
                      { title: 'Rid-Ox Contact Protector', page: 'equipment/swimming/accessories/ist-rid-ox.md' },
                    ],
                  },
                  {
                    title: 'Spectrum Aquatics',
                    children: [
                      { title: '152155 Maintenance Kit', page: 'equipment/swimming/accessories/spectrum-152155-maintenance-kit.md' },
                      { title: '152153 Touch-Up Kit', page: 'equipment/swimming/accessories/spectrum-152153-touch-up-kit.md' },
                      { title: 'Spectra Clean', page: 'equipment/swimming/accessories/spectrum-spectra-clean.md' },
                      { title: 'Spectra Shield', page: 'equipment/swimming/accessories/spectrum-spectra-shield.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: 'Programmer AQ', page: 'equipment/swimming/accessories/programmer-aq.md' },
                      { title: '9038.7047 Silicone Paste', page: 'equipment/swimming/accessories/swiss-timing-9038-7047-silicone-paste.md' },
                      { title: '9038.7083 Silicone Glue', page: 'equipment/swimming/accessories/swiss-timing-9038-7083-silicone-glue.md' },
                      { title: '3274.511 Potting Resin', page: 'equipment/swimming/accessories/swiss-timing-3274-511-polyester-resin.md' },
                      { title: '9038.7034 C255GR Resin', page: 'equipment/swimming/accessories/swiss-timing-9038-7034-c255gr-resin.md' },
                      { title: '9038.7085 Biothan Resin', page: 'equipment/swimming/accessories/swiss-timing-9038-7085-biothan-resin.md' },
                      { title: '9038.7030 Cartridge Gun', page: 'equipment/swimming/accessories/swiss-timing-9038-7030-cartridge-gun.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Mounting Hardware',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'Touchpad Holders', page: 'equipment/swimming/accessories/alge-touchpad-holders.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: '4000-0040 Touchpad Bracket', page: 'equipment/swimming/accessories/cts-4000-0040-bracket.md' },
                    ],
                  },
                  {
                    title: 'International Sports Timing',
                    children: [
                      { title: 'IST Touchpad Bracket', page: 'equipment/swimming/accessories/ist-touchpad-bracket.md' },
                      { title: 'IST Touchpad Spacer', page: 'equipment/swimming/accessories/ist-touchpad-spacer.md' },
                    ],
                  },
                  {
                    title: 'S.R. Smith',
                    children: [
                      { title: 'Safe-T-Cap', page: 'equipment/swimming/accessories/srsmith-safe-t-cap.md' },
                      { title: 'Universal Plastic Anchor', page: 'equipment/swimming/accessories/srsmith-universal-plastic-anchor.md' },
                    ],
                  },
                  {
                    title: 'Spectrum Aquatics',
                    children: [
                      { title: '1710181 Attachment Loop', page: 'equipment/swimming/accessories/spectrum-1710181-attachment-loop.md' },
                      { title: 'Replacement Footboards', page: 'equipment/swimming/accessories/spectrum-replacement-footboards.md' },
                      { title: 'Spring Plungers', page: 'equipment/swimming/accessories/spectrum-spring-plungers.md' },
                      { title: 'Anchor Cap and Removal Key', page: 'equipment/swimming/accessories/spectrum-anchor-cap-and-key.md' },
                      { title: 'Stanchion Anchor', page: 'equipment/swimming/accessories/spectrum-stanchion-anchor.md' },
                      { title: 'Starting Block Tube Caps', page: 'equipment/swimming/accessories/spectrum-tube-caps.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Coatings',
                children: [
                  {
                    title: 'Hyperform',
                    children: [
                      { title: 'SwimDek', page: 'equipment/swimming/accessories/swimdek.md' },
                    ],
                  },
                  {
                    title: 'Inter-Fab',
                    children: [
                      { title: 'Thermo Plastic Coating', page: 'equipment/swimming/accessories/inter-fab-thermo-plastic-coating.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Transport and Storage',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'TN-SWIM Transport Box', page: 'equipment/swimming/accessories/alge-tn-swim.md' },
                      { title: 'CADDY BSA Stand', page: 'equipment/swimming/accessories/alge-caddy-bsa.md' },
                      { title: 'CADDY X', page: 'equipment/swimming/accessories/alge-caddy-x.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'CAD-TP/P Touchpad Caddy', page: 'equipment/swimming/accessories/cts-cad-tp-p-caddy.md' },
                    ],
                  },
                  { title: 'IST Touchpad Cart', page: 'equipment/swimming/accessories/ist-touchpad-cart.md' },
                  {
                    title: 'Microgate',
                    children: [
                      { title: 'Panel Transporter Trolley', page: 'equipment/swimming/accessories/microgate-panel-transporter-trolley.md' },
                    ],
                  },
                  {
                    title: 'Seiko',
                    children: [
                      { title: 'Starting Block Cart', page: 'equipment/swimming/accessories/seiko-starting-block-cart.md' },
                      { title: 'Backstroke Ledge Cart', page: 'equipment/swimming/accessories/seiko-backstroke-ledge-cart.md' },
                      { title: 'Touch Plate Storage Cart', page: 'equipment/swimming/accessories/seiko-touch-plate-storage-cart.md' },
                      { title: 'Seiko Underwater Lap Display', page: 'equipment/swimming/accessories/seiko-underwater-lap-display.md' },
                      { title: 'BA-75 Timer Battery', page: 'equipment/swimming/accessories/seiko-ba-75.md' },
                      { title: 'BC-07S Charger', page: 'equipment/swimming/accessories/seiko-bc-07s.md' },
                      { title: 'AT-7000 Accessory Unit', page: 'equipment/swimming/accessories/seiko-at-7000.md' },
                      { title: 'Light Start Signal System', page: 'equipment/swimming/accessories/seiko-light-start-signal-system.md' },
                      { title: 'PT-800C Cable', page: 'equipment/swimming/accessories/seiko-pt-800c.md' },
                      { title: 'Grip Switch Stand', page: 'equipment/swimming/accessories/seiko-grip-switch-stand.md' },
                      { title: 'Backup System Trunk Case', page: 'equipment/swimming/accessories/seiko-backup-system-trunk-case.md' },
                    ],
                  },
                  {
                    title: 'Swim Training Supply',
                    children: [
                      { title: 'Finish Pad Storage Cart', page: 'equipment/swimming/accessories/sts-finish-pad-storage-cart.md' },
                    ],
                  },
                  {
                    title: 'Spectrum Aquatics',
                    children: [
                      { title: '193404 Transport Cart', page: 'equipment/swimming/accessories/spectrum-193404-transport-cart.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Timing Boards and Lap Counters',
                children: [
                  {
                    title: 'Feldmar Watch Co.',
                    children: [
                      { title: 'Tri-Timer Board', page: 'equipment/swimming/accessories/tri-timer-board.md' },
                    ],
                  },
                  {
                    title: 'Heuer',
                    children: [
                      { title: 'Multi-Sequence Timing Board', page: 'equipment/swimming/accessories/heuer-multi-sequence-timing-board.md' },
                    ],
                  },
                  {
                    title: 'Stark\'s Aquatics',
                    children: [
                      { title: 'San-Dell Diving Computer', page: 'equipment/swimming/accessories/san-dell-swim-computer.md' },
                      { title: 'Video Counter', page: 'equipment/swimming/accessories/stark-video-counter.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Training Devices',
                children: [
                  {
                    title: 'Aquatic Advantage',
                    children: [
                      { title: 'Swimulator (1995)', page: 'equipment/swimming/accessories/aquatic-advantage-swimulator.md' },
                    ],
                  },
                  {
                    title: 'FINIS',
                    children: [
                      { title: 'Tempo Trainer', page: 'equipment/swimming/accessories/finis-tempo-trainer.md' },
                      { title: 'Swimsense', page: 'equipment/swimming/accessories/finis-swimsense.md' },
                      { title: 'Smart Goggle', page: 'equipment/swimming/accessories/finis-smart-goggle.md' },
                    ],
                  },
                  {
                    title: 'Isokinetics, Inc.',
                    children: [
                      { title: 'Biokinetic Swim Bench', page: 'equipment/swimming/accessories/biokinetic-swim-bench.md' },
                      { title: 'Circuitimer', page: 'equipment/swimming/accessories/isokinetics-circuitimer.md' },
                      { title: 'Pacer', page: 'equipment/swimming/accessories/isokinetics-pacer.md' },
                    ],
                  },
                  {
                    title: 'Mini-Gym',
                    children: [
                      { title: 'Super Mini-Gym', page: 'equipment/swimming/accessories/super-mini-gym.md' },
                      { title: 'Swim Bench', page: 'equipment/swimming/accessories/mini-gym-swim-bench.md' },
                    ],
                  },
                  {
                    title: 'Optimal Control Corporation',
                    children: [
                      { title: 'Swim-Pacer (1971)', page: 'equipment/swimming/accessories/optimal-control-swim-pacer.md' },
                    ],
                  },
                  {
                    title: 'Irv Simone',
                    children: [
                      { title: 'El Conejito', page: 'equipment/swimming/accessories/el-conejito.md' },
                      { title: 'Simone Sled', page: 'equipment/swimming/accessories/simone-sled.md' },
                    ],
                  },
                  {
                    title: 'Swim Training Supply',
                    children: [
                      { title: 'Swim-Pacer', page: 'equipment/swimming/accessories/sts-swim-pacer.md' },
                      { title: 'Swimulator', page: 'equipment/swimming/accessories/sts-swimulator.md' },
                    ],
                  },
                  { title: 'Sakamoto Swimming Sled', page: 'equipment/swimming/accessories/sakamoto-swimming-sled.md' },
                  { title: 'Industrial Timer Tandem Recycling Timer', page: 'equipment/swimming/accessories/industrial-timer-tandem-recycling-timer.md' },
                  {
                    title: 'Scott Products',
                    children: [
                      { title: 'Scott Pacer', page: 'equipment/swimming/accessories/scott-pacer.md' },
                      { title: 'Workout Minder', page: 'equipment/swimming/accessories/scott-workout-minder.md' },
                      { title: 'Wireless Microphone System', page: 'equipment/swimming/accessories/scott-wireless-microphone-system.md' },
                    ],
                  },
                  { title: 'Swim-Sled', page: 'equipment/swimming/accessories/swim-sled.md' },
                ],
              },
            ],
          },
        ],
      },
      {
        title: 'Diving',
        index: 'equipment/diving/index.md',
        indexTitle: 'Diving Equipment Overview',
        children: [
          {
            title: 'Judging Systems and Terminals',
            children: [
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'Gen7 Wired Judging', page: 'equipment/diving/gen7-wired-judging.md' },
                  { title: 'Wireless Judging', page: 'equipment/diving/wireless-judging.md' },
                  { title: 'Judging Terminals', page: 'equipment/diving/judging-terminals.md' },
                ],
              },
              {
                title: 'Daktronics',
                children: [
                  { title: 'JC-100', page: 'equipment/diving/jc-100.md' },
                  { title: 'RC-100', page: 'equipment/diving/rc-100.md' },
                  { title: 'RC-200', page: 'equipment/diving/rc-200.md' },
                ],
              },
              {
                title: 'International Sports Timing',
                children: [
                  { title: 'SWIMWARE Diving Judges Console', page: 'equipment/diving/ist-diving-judge-console.md' },
                ],
              },
              {
                title: 'Seiko',
                children: [
                  { title: 'SYD Judging System', page: 'equipment/diving/seiko-syd-judging-system.md' },
                ],
              },
              {
                title: 'MazingTree',
                children: [
                  { title: 'JPad', page: 'equipment/diving/jpad.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'Omega MTE Keypad', page: 'equipment/diving/omega-mte-keypads.md' },
                ],
              },
              {
                title: 'Verifone',
                children: [
                  { title: 'Verifone Key Pad', page: 'equipment/diving/verifone-key-pad.md' },
                ],
              },
            ],
          },
          {
            title: 'Base Stations and Interface Boxes',
            children: [
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'Judging Interface Box', page: 'equipment/diving/judging-interface-box.md' },
                ],
              },
              {
                title: 'Daktronics',
                children: [
                  { title: 'RC-100 Base Station', page: 'equipment/diving/rc-100-base-station.md' },
                  { title: 'RC-200 Base Station', page: 'equipment/diving/rc-200-base-station.md' },
                ],
              },
            ],
          },
          {
            title: 'Diving Boards',
            index: 'equipment/diving/diving-boards/index.md',
            indexTitle: 'Diving Boards Overview',
            children: [
              {
                title: 'American Playground Device',
                children: [
                  { title: 'Lifetime Diving Board', page: 'equipment/diving/diving-boards/lifetime-diving-board.md' },
                ],
              },
              {
                title: 'Duraflex International',
                children: [
                  { title: 'Maxiflex Model B', page: 'equipment/diving/diving-boards/maxiflex-model-b.md' },
                  { title: 'Dura-Maxi-Flex', page: 'equipment/diving/diving-boards/dura-maxi-flex.md' },
                  { title: 'Duraflex Springboard', page: 'equipment/diving/diving-boards/duraflex-springboard.md' },
                  { title: 'Duraflex Composite Springboard', page: 'equipment/diving/diving-boards/duraflex-composite-springboard.md' },
                  { title: 'Durafirm Fulcrum', page: 'equipment/diving/diving-boards/durafirm-fulcrum.md' },
                  { title: 'Duraflex Short Stand', page: 'equipment/diving/accessories/duraflex-short-stand.md' },
                  { title: 'Duraflex One-Meter Stand', page: 'equipment/diving/accessories/duraflex-one-meter-stand.md' },
                  { title: 'Duraflex Three-Meter Stand', page: 'equipment/diving/accessories/duraflex-three-meter-stand.md' },
                  { title: 'Duraflex MP112 Rubber Channel Set', page: 'equipment/diving/accessories/duraflex-mp112-rubber-channel-set.md' },
                  { title: 'Duraflex SF122 Board Bolt Kit', page: 'equipment/diving/accessories/duraflex-sf122-board-bolt-kit.md' },
                  { title: 'Duraflex SS550 Anchor Fitting', page: 'equipment/diving/accessories/duraflex-ss550-anchor-fitting.md' },
                  { title: 'Duraflex C202 Hinge Assembly', page: 'equipment/diving/accessories/duraflex-c202-hinge-assembly.md' },
                  { title: 'Duraflex 905 Deck Anchors', page: 'equipment/diving/accessories/duraflex-905-deck-anchors.md' },
                  { title: 'Duraflex 906 Threaded Inserts', page: 'equipment/diving/accessories/duraflex-906-threaded-inserts.md' },
                  { title: 'Duraflex Board Cover', page: 'equipment/diving/accessories/duraflex-board-cover.md' },
                ],
              },
              { title: 'Champion Diving Board', page: 'equipment/diving/diving-boards/champion-diving-board.md' },
            ],
          },
          {
            title: 'Dryland Training',
            index: 'equipment/diving/dryland-training/index.md',
            indexTitle: 'Dryland Training Overview',
            children: [
              {
                title: 'Dryboards',
                children: [
                  {
                    title: 'Dura-Fiber',
                    children: [
                      { title: 'Miniboard', page: 'equipment/diving/dryland-training/miniboard.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Landing Pits',
                children: [
                  {
                    title: 'Gordon & Roth',
                    children: [
                      { title: 'Port-A-Pit', page: 'equipment/diving/dryland-training/port-a-pit.md' },
                    ],
                  },
                  { title: 'Penn Dry Diving Bed', page: 'equipment/diving/dryland-training/penn-dry-diving-bed.md' },
                ],
              },
              {
                title: 'Spotting Rigs',
                children: [
                  { title: 'Hartman Training Rig', page: 'equipment/diving/dryland-training/hartman-training-rig.md' },
                ],
              },
            ],
          },
          {
            title: 'Cables and Accessories',
            index: 'equipment/diving/accessories/index.md',
            indexTitle: 'Diving Cables and Accessories Overview',
            children: [
              {
                title: 'Daktronics',
                children: [
                  { title: 'RC-200 Charging Station', page: 'equipment/diving/accessories/rc-200-charging-station.md' },
                  { title: 'JC-100 Junction Box', page: 'equipment/diving/accessories/jc-100-junction-box.md' },
                  { title: 'Judging Control J-Box Cover', page: 'equipment/diving/accessories/daktronics-judging-jbox-cover.md' },
                  { title: 'W-1823 Cable', page: 'equipment/diving/accessories/w-1823-cable.md' },
                ],
              },
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'R-015-693 USB-485 Cable', page: 'equipment/diving/accessories/cts-r-015-693-usb-485-cable.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'MTE Master Unit', page: 'equipment/diving/accessories/swiss-timing-mte-master-unit.md' },
                  { title: '3474.600 RS232 Cable', page: 'equipment/diving/accessories/swiss-timing-3474-600-rs232-cable.md' },
                ],
              },
            ],
          },
        ],
      },
      {
        title: 'Water Polo',
        index: 'equipment/water-polo/index.md',
        indexTitle: 'Water Polo Equipment Overview',
        children: [
          {
            title: 'Consoles',
            index: 'equipment/water-polo/console/index.md',
            indexTitle: 'Water Polo Consoles Overview',
            children: [
              {
                title: 'Seiko',
                children: [
                  { title: 'WP Water Polo System', page: 'equipment/water-polo/console/seiko-wp-water-polo-system.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'Calypso WPO Console', page: 'equipment/water-polo/console/calypso-wpo-console.md' },
                ],
              },
            ],
          },
          {
            title: 'Shot Clocks',
            index: 'equipment/water-polo/shot-clock/index.md',
            indexTitle: 'Water Polo Shot Clocks Overview',
            children: [
              { title: 'Sportsclox II Possession Timer', page: 'equipment/water-polo/shot-clock/maric-sportsclox-ii.md' },
              {
                title: 'International Sports Timing',
                children: [
                  { title: 'SHOTCLOCK', page: 'equipment/water-polo/shot-clock/ist-shotclock.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'Water Polo Shot Clocks', page: 'equipment/water-polo/shot-clock/swiss-timing-shot-clocks.md' },
                  { title: 'Montreal Shot Clocks', page: 'equipment/water-polo/shot-clock/montreal-shot-clocks.md' },
                  { title: 'CTS SC Shot Clocks', page: 'equipment/water-polo/shot-clock/cts-shot-clocks.md' },
                ],
              },
            ],
          },
          {
            title: 'Scoreboards',
            index: 'equipment/water-polo/scoreboard/index.md',
            indexTitle: 'Water Polo Scoreboards Overview',
            children: [
              { title: 'Sportsclox I Period Timer', page: 'equipment/water-polo/scoreboard/maric-sportsclox-i.md' },
              {
                title: 'Daktronics',
                children: [
                  { title: 'WP-2101 Water Polo Scoreboard', page: 'equipment/water-polo/scoreboard/wp-2101.md' },
                  { title: 'WP-2102 Penalty Module', page: 'equipment/water-polo/scoreboard/wp-2102.md' },
                  { title: 'WP-2103 Portable Game and Shot Clock', page: 'equipment/water-polo/scoreboard/wp-2103.md' },
                ],
              },
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'P-2 Portable Scoreboard', page: 'equipment/water-polo/scoreboard/cts-p-2.md' },
                ],
              },
            ],
          },
          {
            title: 'Cables and Accessories',
            index: 'equipment/water-polo/accessories/index.md',
            indexTitle: 'Water Polo Cables and Accessories Overview',
            children: [
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: '015-383 Y-Adaptor', page: 'equipment/water-polo/accessories/cts-015-383-y-adaptor.md' },
                  { title: '012-415 keyboard insert', page: 'equipment/water-polo/accessories/cts-012-415-keyboard-insert.md' },
                  { title: 'Water Polo Horn', page: 'equipment/water-polo/accessories/cts-water-polo-horn.md' },
                  { title: 'Wireless Water Polo Horn', page: 'equipment/water-polo/accessories/cts-wireless-water-polo-horn.md' },
                  { title: 'WP-RS2R Water Polo Interface Box', page: 'equipment/water-polo/accessories/cts-wp-rs2r.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'Calypso Team-Name Module (3400.740)', page: 'equipment/water-polo/accessories/calypso-team-name-module.md' },
                  { title: 'Coyote Horn', page: 'equipment/water-polo/accessories/coyote-horn.md' },
                ],
              },
            ],
          },
        ],
      },
      {
        title: 'Common',
        index: 'equipment/common/index.md',
        indexTitle: 'Common Equipment Overview',
        children: [
          {
            title: 'Scoreboards',
            index: 'equipment/common/scoreboard/index.md',
            indexTitle: 'Scoreboards Overview',
            children: [
              {
                title: 'ALGE-Timing',
                children: [
                  { title: 'D-SW Display Boards', page: 'equipment/common/scoreboard/alge-d-sw.md' },
                  { title: 'D-RTNM Display Boards', page: 'equipment/common/scoreboard/alge-d-rtnm.md' },
                  { title: 'GAZ5 Display Board', page: 'equipment/common/scoreboard/alge-gaz5.md' },
                  { title: 'GAZ4 Display Board', page: 'equipment/common/scoreboard/alge-gaz4.md' },
                  { title: 'GAZc Display Board', page: 'equipment/common/scoreboard/alge-gazc.md' },
                  { title: 'D-LINE Display Board', page: 'equipment/common/scoreboard/alge-d-line.md' },
                  { title: 'D-SAT Display Board', page: 'equipment/common/scoreboard/alge-d-sat.md' },
                ],
              },
              {
                title: 'Microgate',
                children: [
                  { title: 'MicroTab Display Boards', page: 'equipment/common/scoreboard/microgate-microtab.md' },
                  { title: 'MicroGraph Display Board', page: 'equipment/common/scoreboard/microgate-micrograph.md' },
                ],
              },
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'Otter Scoreboards', page: 'equipment/common/scoreboard/otter.md' },
                  { title: 'Mini LED Scoreboard', page: 'equipment/common/scoreboard/mini-scoreboard.md' },
                  { title: 'LED-R Numeric Scoreboard', page: 'equipment/common/scoreboard/led-r.md' },
                  { title: 'LED-REX Retrofit', page: 'equipment/common/scoreboard/led-rex.md' },
                  { title: 'Myriad', page: 'equipment/common/scoreboard/myriad.md' },
                  { title: 'Mercury16', page: 'equipment/common/scoreboard/mercury16.md' },
                  { title: '4009 Scoreboard', page: 'equipment/common/scoreboard/4009.md' },
                  { title: '3009 Scoreboard', page: 'equipment/common/scoreboard/3009.md' },
                  { title: 'System 300', page: 'equipment/common/scoreboard/cts-system-300.md' },
                  { title: 'HWPM 110 and HWPM 220', page: 'equipment/common/scoreboard/hwpm.md' },
                  { title: 'Multisport Portable Scoreboard', page: 'equipment/common/scoreboard/multisport-portable-scoreboard.md' },
                  { title: 'P-1 Portable Scoreboard', page: 'equipment/common/scoreboard/cts-p-1.md' },
                  { title: 'P-3 Portable Scoreboard', page: 'equipment/common/scoreboard/cts-p-3.md' },
                  { title: 'P-4 Portable Scoreboard', page: 'equipment/common/scoreboard/cts-p-4.md' },
                  { title: 'MS-9 and MS-12 Scoreboards', page: 'equipment/common/scoreboard/cts-ms-9.md' },
                  { title: 'BA-1 Baseball Scoreboard', page: 'equipment/common/scoreboard/cts-ba-1.md' },
                  { title: 'BA-2 Baseball Scoreboard', page: 'equipment/common/scoreboard/cts-ba-2.md' },
                  { title: 'BA-3 Baseball Scoreboard', page: 'equipment/common/scoreboard/cts-ba-3.md' },
                  { title: 'BA-4 Baseball Scoreboard', page: 'equipment/common/scoreboard/cts-ba-4.md' },
                  { title: 'FS-1 Football and Soccer Scoreboard', page: 'equipment/common/scoreboard/cts-fs-1.md' },
                  { title: 'BB-1 to BB-3 Basketball Scoreboard', page: 'equipment/common/scoreboard/cts-bb-1.md' },
                  { title: 'FB-1 and FB-2 Football Scoreboard', page: 'equipment/common/scoreboard/cts-fb-1.md' },
                  { title: 'TN-1 and TN-2 Tennis Scoreboards', page: 'equipment/common/scoreboard/cts-tn-1.md' },
                  { title: 'RaceTimer Clocks', page: 'equipment/common/scoreboard/cts-racetimer.md' },
                  { title: '9200 Portable Scoreboard', page: 'equipment/common/scoreboard/cts-9200.md' },
                  { title: '9210 Portable Scoreboard', page: 'equipment/common/scoreboard/cts-9210.md' },
                  { title: 'TC-1 and TC-2 Clocks', page: 'equipment/common/scoreboard/cts-tc-clocks.md' },
                  { title: '1200 Series Clocks', page: 'equipment/common/scoreboard/cts-1200-clocks.md' },
                  { title: '4000 Series Soccer Scoreboards', page: 'equipment/common/scoreboard/cts-4200-soccer.md' },
                  { title: '5000 Series Basketball Scoreboards', page: 'equipment/common/scoreboard/cts-5200-basketball.md' },
                  { title: '6000 Series Hockey Scoreboards', page: 'equipment/common/scoreboard/cts-6200-hockey.md' },
                  { title: '7000 Series Baseball Scoreboards', page: 'equipment/common/scoreboard/cts-7200-baseball.md' },
                  { title: '8000 Series Football Scoreboards', page: 'equipment/common/scoreboard/cts-8200-football.md' },
                  { title: 'Countdown Clock', page: 'equipment/common/scoreboard/cts-countdown-clock.md' },
                  { title: 'Shot on Goal Counter Clock', page: 'equipment/common/scoreboard/cts-shot-on-goal-clock.md' },
                ],
              },
              {
                title: 'American Sign and Indicator',
                children: [
                  { title: 'Data-Time Scoreboards', page: 'equipment/common/scoreboard/data-time-scoreboards.md' },
                ],
              },
              {
                title: 'Daktronics',
                children: [
                  { title: 'SW-2000 Series', page: 'equipment/common/scoreboard/daktronics-sw-2000.md' },
                  { title: 'SW-2001 Timing Module', page: 'equipment/common/scoreboard/daktronics-sw-2001.md' },
                  { title: 'SW-2002 Two-row Timing Module', page: 'equipment/common/scoreboard/daktronics-sw-2002.md' },
                  { title: 'SW-2003 Multisport Module', page: 'equipment/common/scoreboard/daktronics-sw-2003.md' },
                  { title: 'SW-2004 Score Module', page: 'equipment/common/scoreboard/daktronics-sw-2004.md' },
                  { title: 'SW-2005 Two-row Score Module', page: 'equipment/common/scoreboard/daktronics-sw-2005.md' },
                  { title: 'SW-2006 Event and Heat Module', page: 'equipment/common/scoreboard/daktronics-sw-2006.md' },
                  { title: 'SW-2007 Record-time Module', page: 'equipment/common/scoreboard/daktronics-sw-2007.md' },
                  { title: 'SW-2008 Lengths and Record-time Module', page: 'equipment/common/scoreboard/daktronics-sw-2008.md' },
                  { title: 'SW-2009 Added Score Module', page: 'equipment/common/scoreboard/daktronics-sw-2009.md' },
                  { title: 'SW-2101 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2101.md' },
                  { title: 'SW-2106 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2106.md' },
                  { title: 'SW-2108 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2108.md' },
                  { title: 'SW-2110 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2110.md' },
                  { title: 'SW-2116 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2116.md' },
                  { title: 'SW-2118 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2118.md' },
                  { title: 'SW-2120 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2120.md' },
                  { title: 'SW-2206 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2206.md' },
                  { title: 'SW-2208 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2208.md' },
                  { title: 'SW-2210 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2210.md' },
                  { title: 'SW-2216 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2216.md' },
                  { title: 'SW-2218 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2218.md' },
                  { title: 'SW-2220 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-2220.md' },
                  { title: 'SW-31xx Compact Scoreboards', page: 'equipment/common/scoreboard/daktronics-sw-31xx.md' },
                  { title: 'SW-3104 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-3104.md' },
                  { title: 'SW-3108 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-3108.md' },
                  { title: 'SW-3118 Scoreboard', page: 'equipment/common/scoreboard/daktronics-sw-3118.md' },
                  { title: 'Tuff Sport', page: 'equipment/common/scoreboard/daktronics-tuff-sport.md' },
                  { title: 'PanaView digits', page: 'equipment/common/scoreboard/daktronics-panaview.md' },
                  { title: 'UniView digits', page: 'equipment/common/scoreboard/daktronics-uniview.md' },
                  { title: 'ColorSmart digits', page: 'equipment/common/scoreboard/daktronics-colorsmart.md' },
                  { title: 'SW-88', page: 'equipment/common/scoreboard/daktronics-sw-88.md' },
                ],
              },
              {
                title: 'International Sports Timing',
                children: [
                  { title: 'SWIMWARE Scoreboards', page: 'equipment/common/scoreboard/ist-swimware-scoreboard.md' },
                  { title: 'IST SWIMSIGN', page: 'equipment/common/scoreboard/ist-swimsign.md' },
                ],
              },
              {
                title: 'Kyrotech',
                children: [
                  { title: 'Databoard', page: 'equipment/common/scoreboard/kyrotech-databoard.md' },
                ],
              },
              {
                title: 'Dutch Made',
                children: [
                  { title: 'Lane Time Board', page: 'equipment/common/scoreboard/dutch-made-lane-time-board.md' },
                ],
              },
              {
                title: 'Taroda Industries',
                children: [
                  { title: 'Kyroscope Digital Scoreboard', page: 'equipment/common/scoreboard/kyroscope-digital-scoreboard.md' },
                ],
              },
              {
                title: 'Seiko',
                children: [
                  { title: 'LPS-100 Scoreboard', page: 'equipment/common/scoreboard/seiko-lps-100.md' },
                  { title: 'ST-306 Sports Timer', page: 'equipment/common/scoreboard/seiko-st-306.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: 'Calypso', page: 'equipment/common/scoreboard/calypso.md' },
                  { title: 'Piccolo', page: 'equipment/common/scoreboard/piccolo.md' },
                  { title: 'Swiss Timing Nova', page: 'equipment/common/scoreboard/swiss-timing-nova.md' },
                  { title: 'Swiss Timing Sirius', page: 'equipment/common/scoreboard/swiss-timing-sirius.md' },
                  { title: 'Galactica', page: 'equipment/common/scoreboard/galactica.md' },
                  { title: 'Adaptive Micro Systems StreetSmart', page: 'equipment/common/scoreboard/adaptive-streetsmart.md' },
                  { title: 'UNT4', page: 'equipment/common/scoreboard/unt4.md' },
                  { title: 'UNT6', page: 'equipment/common/scoreboard/unt6.md' },
                  { title: 'UNT7', page: 'equipment/common/scoreboard/unt7.md' },
                  { title: 'RollerTime', page: 'equipment/common/scoreboard/rollertime.md' },
                  { title: 'GEMINI', page: 'equipment/common/scoreboard/gemini.md' },
                  { title: 'Saturn 2', page: 'equipment/common/scoreboard/saturn-2.md' },
                ],
              },
            ],
          },
          {
            title: 'Photo Finish',
            index: 'equipment/common/photo-finish/index.md',
            indexTitle: 'Photo Finish Overview',
            children: [
              {
                title: 'ALGE-Timing',
                children: [
                  { title: 'OPTIc3', page: 'equipment/common/photo-finish/alge-optic3.md' },
                  { title: 'OPTIc', page: 'equipment/common/photo-finish/alge-optic.md' },
                  { title: 'IDCam', page: 'equipment/common/photo-finish/alge-idcam.md' },
                ],
              },
              {
                title: 'Lynx System Developers',
                children: [
                  { title: 'EtherLynx Vision', page: 'equipment/common/photo-finish/etherlynx-vision.md' },
                ],
              },
              {
                title: 'Seiko',
                children: [
                  { title: 'High-Speed Video System', page: 'equipment/common/photo-finish/seiko-high-speed-video-system.md' },
                ],
              },
              {
                title: 'Swiss Timing',
                children: [
                  { title: "Scan'O'Vision", page: 'equipment/common/photo-finish/scan-o-vision.md' },
                  { title: 'High-Speed Video', page: 'equipment/common/photo-finish/swiss-timing-high-speed-video.md' },
                ],
              },
            ],
          },
          {
            title: 'Pace Clocks',
            index: 'equipment/common/pace-clock/index.md',
            indexTitle: 'Pace Clocks Overview',
            children: [
              {
                title: 'Colorado Time Systems',
                children: [
                  { title: 'Pace Clock Controller', page: 'equipment/common/pace-clock/upc-c.md' },
                  { title: 'Ultimate Pace Clock', page: 'equipment/common/pace-clock/ultimate-pace-clock.md' },
                  { title: 'QuickStart', page: 'equipment/common/pace-clock/quickstart.md' },
                  { title: 'QuickStart Pro', page: 'equipment/common/pace-clock/quickstart-pro.md' },
                  { title: 'Handheld Segment Timer', page: 'equipment/common/pace-clock/whc-2.md' },
                  { title: 'Slim Pace Clock', page: 'equipment/common/pace-clock/slim-pace-clock.md' },
                  { title: 'Deck Clock', page: 'equipment/common/pace-clock/deck-clock.md' },
                  { title: 'Pace Clock/Shot Clock', page: 'equipment/common/pace-clock/pace-clock-shot-clock.md' },
                  { title: 'SASC9', page: 'equipment/common/pace-clock/sasc9.md' },
                  { title: 'Pace Clock IV', page: 'equipment/common/pace-clock/cts-pace-clock-iv.md' },
                ],
              },
              {
                title: 'Counsilman',
                children: [
                  { title: 'Counsilman Pace Clock', page: 'equipment/common/pace-clock/counsilman-pace-clock.md' },
                ],
              },
              {
                title: 'Daktronics',
                children: [
                  { title: 'LED Timer', page: 'equipment/common/pace-clock/daktronics-led-timer.md' },
                  { title: 'PC-2001', page: 'equipment/common/pace-clock/pc-2001.md' },
                  { title: 'PC-2002', page: 'equipment/common/pace-clock/pc-2002.md' },
                  { title: 'TI-2022', page: 'equipment/common/pace-clock/ti-2022.md' },
                  { title: 'TI-2101', page: 'equipment/common/pace-clock/ti-2101.md' },
                  { title: 'TI-2102', page: 'equipment/common/pace-clock/ti-2102.md' },
                  { title: 'TI-2030', page: 'equipment/common/pace-clock/ti-2030.md' },
                  { title: 'TI-2200', page: 'equipment/common/pace-clock/ti-2200.md' },
                ],
              },
              {
                title: 'FINIS',
                children: [
                  { title: 'FINIS Pace Clocks', page: 'equipment/common/pace-clock/finis-pace-clocks.md' },
                ],
              },
              {
                title: 'International Sports Timing',
                children: [
                  { title: 'SWIMCLOCK', page: 'equipment/common/pace-clock/ist-swimclock.md' },
                  { title: 'SWIMCOUNT', page: 'equipment/common/pace-clock/ist-swimcount.md' },
                ],
              },
              {
                title: 'Kiefer',
                children: [
                  { title: 'Kiefer Pace Clocks', page: 'equipment/common/pace-clock/kiefer-pace-clocks.md' },
                ],
              },
              {
                title: 'Kiefer McNeil',
                children: [
                  { title: 'Competitor Pace Clocks', page: 'equipment/common/pace-clock/kiefer-competitor-pace-clock.md' },
                ],
              },
              {
                title: 'Kyrotech',
                children: [
                  { title: 'AutoCoach', page: 'equipment/common/pace-clock/kyrotech-autocoach.md' },
                ],
              },
              {
                title: 'Maric',
                children: [
                  { title: 'Paceclox', page: 'equipment/common/pace-clock/maric-paceclox.md' },
                ],
              },
              {
                title: 'Recreonics',
                children: [
                  { title: 'Recreonics Pace Clock', page: 'equipment/common/pace-clock/recreonics-pace-clock.md' },
                ],
              },
              {
                title: 'Scott Products',
                children: [
                  { title: 'Scott Repeater', page: 'equipment/common/pace-clock/scott-products-training-clock.md' },
                ],
              },
              {
                title: 'Small-Craft Industries',
                children: [
                  { title: 'Threlfall Swimming Timer', page: 'equipment/common/pace-clock/threlfall-swimming-timer.md' },
                ],
              },
              {
                title: 'Swim Training Supply',
                children: [
                  { title: 'Giant Pace Clock', page: 'equipment/common/pace-clock/sts-giant-pace-clock.md' },
                ],
              },
              {
                title: 'Sycom',
                children: [
                  { title: 'Pacedyne', page: 'equipment/common/pace-clock/pacedyne.md' },
                ],
              },
              {
                title: 'Taroda Industries',
                children: [
                  { title: 'Kyroscope Pace Clock', page: 'equipment/common/pace-clock/kyroscope-pace-clock.md' },
                ],
              },
              { title: 'PM-300 Pace Clock', page: 'equipment/common/pace-clock/pm-300.md' },
            ],
          },
          {
            title: 'Lane Lines',
            index: 'equipment/common/lane-lines/index.md',
            indexTitle: 'Lane Lines Overview',
            children: [
              {
                title: 'AntiWave',
                children: [
                  { title: 'Maximum and ForeRunner', page: 'equipment/common/lane-lines/antiwave-maximum-forerunner.md' },
                  { title: 'Anti Wave Lane', page: 'equipment/common/lane-lines/anti-wave-lane.md' },
                ],
              },
              {
                title: 'Kiefer',
                children: [
                  { title: 'Wave Eater II and Advantage I', page: 'equipment/common/lane-lines/kiefer-wave-eater-ii.md' },
                  { title: 'Competitor Racing Lanes', page: 'equipment/common/lane-lines/kiefer-competitor-racing-lanes.md' },
                  { title: 'Non-Turbulence Racing Lanes', page: 'equipment/common/lane-lines/kiefer-non-turbulence-racing-lanes.md' },
                ],
              },
              {
                title: 'Malmsten',
                children: [
                  { title: 'Gold PRO', page: 'equipment/common/lane-lines/malmsten-gold-pro.md' },
                  { title: 'Gold', page: 'equipment/common/lane-lines/malmsten-gold.md' },
                ],
              },
              {
                title: 'Stark\'s Aquatics',
                children: [
                  { title: 'Racing Lane', page: 'equipment/common/lane-lines/stark-racing-lane.md' },
                ],
              },
              {
                title: 'Swimquip',
                children: [
                  { title: 'Lane-Master', page: 'equipment/common/lane-lines/swimquip-lane-master.md' },
                ],
              },
            ],
          },
          {
            title: 'Scoreboard Control',
            index: 'equipment/common/scoreboard-control/index.md',
            indexTitle: 'Scoreboard Control Overview',
            children: [
              {
                title: 'Serial Adapters',
                children: [
                  {
                    title: 'Superior Swim Timing',
                    children: [
                      { title: 'SST scoreboard adapter', page: 'equipment/common/scoreboard-control/sst-scoreboard-adapter.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Wireless Adapters',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'WTN-DB Display-Board Receiver', page: 'equipment/common/scoreboard-control/alge-wtn-db.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'Sky-Fi WA-1', page: 'equipment/common/scoreboard-control/wa-1.md' },
                      { title: 'WA-2', page: 'equipment/common/scoreboard-control/wa-2.md' },
                      { title: 'WA-3', page: 'equipment/common/scoreboard-control/wa-3.md' },
                      { title: 'Dolphin Scoreboard Adapter', page: 'equipment/common/scoreboard-control/dolphin-scoreboard-adapter.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'Gen VI Radio', page: 'equipment/common/scoreboard-control/gen-vi-radio.md' },
                      { title: 'All Sport MX-1', page: 'equipment/common/scoreboard-control/daktronics-mx-1.md' },
                    ],
                  },
                  {
                    title: 'Superior Swim Timing',
                    children: [
                      { title: 'SST wireless adapter', page: 'equipment/common/scoreboard-control/sst-wireless-adapter.md' },
                    ],
                  },
                  {
                    title: 'Time Drops',
                    children: [
                      { title: 'SBA-1 Scoreboard Adapter', page: 'equipment/common/scoreboard-control/time-drops-sba-1.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Controllers',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'D-CKN Terminal', page: 'equipment/common/scoreboard-control/alge-d-ckn.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'WTTC-1 Tabletop Controller', page: 'equipment/common/scoreboard-control/wttc-1.md' },
                      { title: 'WHC-1 Handheld Controller', page: 'equipment/common/scoreboard-control/whc-1.md' },
                      { title: 'GameLink Console', page: 'equipment/common/scoreboard-control/gamelink-console.md' },
                      { title: 'ISC850 Controller', page: 'equipment/common/scoreboard-control/cts-isc850.md' },
                      { title: 'ISC85X Controller', page: 'equipment/common/scoreboard-control/cts-isc85x.md' },
                      { title: 'ISC-HH Handheld Controller', page: 'equipment/common/scoreboard-control/cts-isc-hh.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'All Sport 1600', page: 'equipment/common/scoreboard-control/all-sport-1600.md' },
                      { title: 'All Sport 3000', page: 'equipment/common/scoreboard-control/all-sport-3000.md' },
                      { title: 'All Sport 4000', page: 'equipment/common/scoreboard-control/all-sport-4000.md' },
                      { title: 'All Sport 5000', page: 'equipment/common/scoreboard-control/all-sport-5000.md' },
                      { title: 'All Sport 5500', page: 'equipment/common/scoreboard-control/all-sport-5500.md' },
                    ],
                  },
                  {
                    title: 'OES',
                    children: [
                      { title: 'ISC-9000 Controller', page: 'equipment/common/scoreboard-control/oes-isc-9000.md' },
                      { title: 'ISC-HHX Handheld Controller', page: 'equipment/common/scoreboard-control/oes-isc-hhx.md' },
                      { title: 'ISC Edge Controller', page: 'equipment/common/scoreboard-control/oes-isc-edge.md' },
                      { title: 'ISC-Mobile Control Box', page: 'equipment/common/scoreboard-control/oes-isc-mobile.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Video Board Controllers',
                children: [
                  {
                    title: 'NovaStar',
                    children: [
                      { title: 'MCTRL-300', page: 'equipment/common/scoreboard-control/mctrl-300.md' },
                      { title: 'MCTRL-600', page: 'equipment/common/scoreboard-control/mctrl-600.md' },
                      { title: 'MCTRL-660', page: 'equipment/common/scoreboard-control/mctrl-660.md' },
                      { title: 'VX4', page: 'equipment/common/scoreboard-control/vx4.md' },
                    ],
                  },
                  {
                    title: 'Maker not established',
                    children: [
                      { title: 'MIC-VPU-01', page: 'equipment/common/scoreboard-control/mic-vpu-01.md' },
                    ],
                  },
                ],
              },
            ],
          },
          {
            title: 'Cables and Accessories',
            index: 'equipment/common/accessories/index.md',
            indexTitle: 'Common Cables and Accessories Overview',
            children: [
              { title: 'Loctite 243', page: 'equipment/common/accessories/loctite-243.md' },
              {
                title: 'Pace Clock Accessories',
                children: [
                  { title: 'IST SWIMCLOCK Programming Pendant', page: 'equipment/common/accessories/ist-swimclock-pendant.md' },
                  { title: 'IST Wireless Programming Adapter', page: 'equipment/common/accessories/ist-swimclock-wireless-adapter.md' },
                  { title: 'IST SWIMCLOCK Shot/Game Switch', page: 'equipment/common/accessories/ist-swimclock-shot-game-switch.md' },
                  { title: 'IST L24V2KMAWALL wall transformer', page: 'equipment/common/accessories/ist-l24v2kmawall.md' },
                  { title: 'IST HW2112-6S contact spray', page: 'equipment/common/accessories/ist-hw2112-6s.md' },
                ],
              },
              {
                title: 'Clock and Horn Switches',
                children: [
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'Run-Stop-Reset Units', page: 'equipment/common/accessories/rsr.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'Main Clock Start/Stop/Horn Switch', page: 'equipment/common/accessories/daktronics-main-clock-switch.md' },
                      { title: 'Shot Clock Control', page: 'equipment/common/accessories/daktronics-shot-clock-control.md' },
                      { title: 'RC-200 Remote Start/Stop Kit', page: 'equipment/common/accessories/rc-200-remote-start-stop-kit.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Display Accessories',
                children: [
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'Indoor protective screen', page: 'equipment/common/accessories/daktronics-protective-screen.md' },
                      { title: 'Daktronics 0P-1192-6285 amber digit', page: 'equipment/common/accessories/daktronics-0p-1192-6285.md' },
                      { title: 'Daktronics 0P-1192-6279 amber colon', page: 'equipment/common/accessories/daktronics-0p-1192-6279.md' },
                      { title: 'Daktronics 0P-1192-1242 red digit', page: 'equipment/common/accessories/daktronics-0p-1192-1242.md' },
                      { title: 'Daktronics 0A-1072-0023 horn assembly', page: 'equipment/common/accessories/daktronics-0a-1072-0023.md' },
                      { title: 'Daktronics DS-1389 horn', page: 'equipment/common/accessories/daktronics-ds-1389.md' },
                      { title: 'Daktronics 0P-1192-0097 battery-monitor board', page: 'equipment/common/accessories/daktronics-0p-1192-0097.md' },
                      { title: 'Advertising and ID panels', page: 'equipment/common/accessories/daktronics-id-panels.md' },
                      { title: 'A-3812218 MX-1 power supply', page: 'equipment/common/accessories/daktronics-a-3812218.md' },
                      { title: '0A-2026-0004 MX-1 enclosure', page: 'equipment/common/accessories/daktronics-0a-2026-0004.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Lane Line Fittings',
                children: [
                  {
                    title: 'Kiefer',
                    children: [
                      { title: 'Stor-Lane Reel', page: 'equipment/common/accessories/kiefer-stor-lane-reel.md' },
                    ],
                  },
                  {
                    title: 'Lyle and Vicki Draves, Inc.',
                    children: [
                      { title: 'Mr. Tensioner', page: 'equipment/common/accessories/mr-tensioner.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Junction Boxes',
                children: [
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'Phone-Jack Junction Box', page: 'equipment/common/accessories/daktronics-phone-jack-junction-box.md' },
                      { title: '0A-1009-0038 Junction Box', page: 'equipment/common/accessories/daktronics-0a-1009-0038.md' },
                      { title: '0A-1010-0026 Junction Box', page: 'equipment/common/accessories/daktronics-0a-1010-0026.md' },
                      { title: 'Dual Phone-Jack Junction Box', page: 'equipment/common/accessories/daktronics-dual-phone-jack-junction-box.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'WB-1 Wall Box', page: 'equipment/common/accessories/cts-wb-1.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Cables',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'Cable 010-10', page: 'equipment/common/accessories/alge-cable-010.md' },
                      { title: 'Cable 033', page: 'equipment/common/accessories/alge-cable-033.md' },
                      { title: 'Cable 005-02', page: 'equipment/common/accessories/alge-cable-005.md' },
                      { title: 'Cable 000', page: 'equipment/common/accessories/alge-cable-000.md' },
                      { title: 'Cable 001-10', page: 'equipment/common/accessories/alge-cable-001.md' },
                      { title: 'Cable 002', page: 'equipment/common/accessories/alge-cable-002.md' },
                      { title: 'Cable 003-10', page: 'equipment/common/accessories/alge-cable-003.md' },
                      { title: 'Cable 004', page: 'equipment/common/accessories/alge-cable-004.md' },
                      { title: 'Cable 030-10', page: 'equipment/common/accessories/alge-cable-030.md' },
                      { title: 'Cable 037-10', page: 'equipment/common/accessories/alge-cable-037.md' },
                      { title: 'Cable 058-02', page: 'equipment/common/accessories/alge-cable-058.md' },
                      { title: 'Cable 060-10', page: 'equipment/common/accessories/alge-cable-060.md' },
                      { title: 'Cable 066-03', page: 'equipment/common/accessories/alge-cable-066.md' },
                      { title: 'Cable 067-02', page: 'equipment/common/accessories/alge-cable-067.md' },
                      { title: 'Cable 068-02', page: 'equipment/common/accessories/alge-cable-068.md' },
                      { title: 'Cable 075-10', page: 'equipment/common/accessories/alge-cable-075.md' },
                      { title: 'Cable 076-10', page: 'equipment/common/accessories/alge-cable-076.md' },
                      { title: 'Cable 145-05', page: 'equipment/common/accessories/alge-cable-145.md' },
                      { title: 'Cable 166-10', page: 'equipment/common/accessories/alge-cable-166.md' },
                      { title: 'Cable 205-02', page: 'equipment/common/accessories/alge-cable-205.md' },
                      { title: 'USB-AB Cable', page: 'equipment/common/accessories/alge-usb-ab.md' },
                      { title: 'USB-AC Cable', page: 'equipment/common/accessories/alge-usb-ac.md' },
                      { title: 'USB-CC Cable', page: 'equipment/common/accessories/alge-usb-cc.md' },
                      { title: 'Cable 328-2', page: 'equipment/common/accessories/alge-cable-328.md' },
                      { title: 'Cable 319-03', page: 'equipment/common/accessories/alge-cable-319.md' },
                      { title: 'Cable 327-02', page: 'equipment/common/accessories/alge-cable-327.md' },
                      { title: 'Cable 104-10', page: 'equipment/common/accessories/alge-cable-104.md' },
                      { title: 'Cable 105-10', page: 'equipment/common/accessories/alge-cable-105.md' },
                      { title: 'BNC-V5 Extension Cable', page: 'equipment/common/accessories/alge-bnc-v5.md' },
                      { title: 'Adapter 069-02', page: 'equipment/common/accessories/alge-adapter-069.md' },
                      { title: 'Cable 280', page: 'equipment/common/accessories/alge-cable-280.md' },
                      { title: 'Cable 283-02', page: 'equipment/common/accessories/alge-cable-283.md' },
                      { title: 'Cable 292-05', page: 'equipment/common/accessories/alge-cable-292.md' },
                      { title: 'Cable 302-02', page: 'equipment/common/accessories/alge-cable-302.md' },
                      { title: 'Cable 324-1.5', page: 'equipment/common/accessories/alge-cable-324.md' },
                      { title: 'USB-MINI Cable', page: 'equipment/common/accessories/alge-usb-mini.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: 'RTD Cable 0A-1240-0032', page: 'equipment/common/accessories/daktronics-rtd-cable.md' },
                      { title: '0A-1240-0038 CTS Signal Cable', page: 'equipment/common/accessories/daktronics-0a-1240-0038.md' },
                      { title: 'W-1077 Signal Cable', page: 'equipment/common/accessories/daktronics-w-1077.md' },
                      { title: 'W-3790038 MX-1 signal cable', page: 'equipment/common/accessories/daktronics-w-3790038.md' },
                      { title: 'W-3790030 MX-1 USB power cable', page: 'equipment/common/accessories/daktronics-w-3790030.md' },
                      { title: 'W-1234 Signal Cable', page: 'equipment/common/accessories/daktronics-w-1234.md' },
                      { title: 'W-1267 Serial Cable', page: 'equipment/common/accessories/daktronics-w-1267.md' },
                      { title: 'W-2913 Radio Adapter Harness', page: 'equipment/common/accessories/daktronics-w-2913.md' },
                      { title: 'Signal Cords', page: 'equipment/common/accessories/daktronics-signal-cords.md' },
                      { title: 'Daktronics W-1181 power cord', page: 'equipment/common/accessories/daktronics-w-1181.md' },
                      { title: 'Daktronics J-1003 signal jack', page: 'equipment/common/accessories/daktronics-j-1003.md' },
                      { title: 'Daktronics W-2909 radio lead', page: 'equipment/common/accessories/daktronics-w-2909.md' },
                      { title: 'Daktronics E-1184 connector', page: 'equipment/common/accessories/daktronics-e-1184.md' },
                      { title: 'Daktronics E-1044 butt connector', page: 'equipment/common/accessories/daktronics-e-1044.md' },
                      { title: '0A-1065-0026 Signal Cord', page: 'equipment/common/accessories/daktronics-0a-1065-0026.md' },
                      { title: '0L-40683 Phone-Plug Cable', page: 'equipment/common/accessories/daktronics-0l-40683.md' },
                      { title: 'Hy-Tek Data Cable', page: 'equipment/common/accessories/hy-tek-data-cable.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'SC-3 Pony-Tail Cable', page: 'equipment/common/accessories/cts-sc-3-cable.md' },
                      { title: 'R-DC Data Cable', page: 'equipment/common/accessories/cts-r-dc-data-cable.md' },
                      { title: 'R-DC4 Data Cable', page: 'equipment/common/accessories/cts-r-dc4-data-cable.md' },
                      { title: '0002-0437 Adapter Cable', page: 'equipment/common/accessories/cts-0002-0437-adapter-cable.md' },
                      { title: '015-342 RJ45 Cable', page: 'equipment/common/accessories/cts-015-342-rj45-cable.md' },
                      { title: 'R-0002-0428 Serial Cable', page: 'equipment/common/accessories/cts-r-0002-0428-cable.md' },
                    ],
                  },
                  {
                    title: 'OES',
                    children: [
                      { title: '8001005 Data Cable', page: 'equipment/common/accessories/oes-8001005-data-cable.md' },
                    ],
                  },
                  {
                    title: 'Neutrik',
                    children: [
                      { title: 'NC4FX and NC4MX Connectors', page: 'equipment/common/accessories/neutrik-nc4fx-nc4mx.md' },
                      { title: 'NC4FXX and NC4MXX Connectors', page: 'equipment/common/accessories/neutrik-nc4fxx-nc4mxx.md' },
                    ],
                  },
                  {
                    title: 'Belden',
                    children: [
                      { title: '9502 Cable', page: 'equipment/common/accessories/belden-9502-cable.md' },
                      { title: '9502NH and 9502LS Cables', page: 'equipment/common/accessories/belden-9502nh-9502ls.md' },
                    ],
                  },
                  {
                    title: 'Microgate',
                    children: [
                      { title: 'ACC050 Interface', page: 'equipment/common/accessories/microgate-acc050.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Scoreboard Drivers',
                children: [
                  {
                    title: 'Daktronics',
                    children: [
                      { title: '0A-1782-0100 LED Driver', page: 'equipment/common/accessories/daktronics-0a-1782-0100.md' },
                      { title: '0P-1150-0127 LED Driver', page: 'equipment/common/accessories/daktronics-0p-1150-0127.md' },
                      { title: '0A-1153-0187 Plug Set', page: 'equipment/common/accessories/daktronics-0a-1153-0187.md' },
                      { title: '0A-1153-0032 Address Plug', page: 'equipment/common/accessories/daktronics-0a-1153-0032.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Power',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'NGAZ/R Power Supply', page: 'equipment/common/accessories/alge-ngaz-r.md' },
                      { title: 'PS-KP Battery Pack', page: 'equipment/common/accessories/alge-ps-kp.md' },
                      { title: 'PS-USB Power Supply', page: 'equipment/common/accessories/alge-ps-usb.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'CA-1 Lighter Power Cord', page: 'equipment/common/accessories/cts-ca-1.md' },
                      { title: '015-555 AC Power Adapter', page: 'equipment/common/accessories/cts-015-555-ac-adapter.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: '0A-1153-0177 Load Center', page: 'equipment/common/accessories/daktronics-0a-1153-0177.md' },
                      { title: 'Daktronics BT-1023 battery', page: 'equipment/common/accessories/daktronics-bt-1023.md' },
                      { title: 'Daktronics BT-1053 charger', page: 'equipment/common/accessories/daktronics-bt-1053.md' },
                      { title: 'Daktronics 0A-1192-5517 charger assembly', page: 'equipment/common/accessories/daktronics-0a-1192-5517.md' },
                      { title: 'Daktronics J-1458 power inlet', page: 'equipment/common/accessories/daktronics-j-1458.md' },
                      { title: 'Daktronics J-1115 power inlet', page: 'equipment/common/accessories/daktronics-j-1115.md' },
                      { title: 'Daktronics F-1006 charger fuse', page: 'equipment/common/accessories/daktronics-f-1006.md' },
                      { title: 'Daktronics F-1031 fuse', page: 'equipment/common/accessories/daktronics-f-1031.md' },
                      { title: 'Daktronics F-1077 mains fuse', page: 'equipment/common/accessories/daktronics-f-1077.md' },
                      { title: 'Daktronics X-1287 fuse holder', page: 'equipment/common/accessories/daktronics-x-1287.md' },
                      { title: 'Daktronics T-1043 transformer', page: 'equipment/common/accessories/daktronics-t-1043.md' },
                      { title: 'Daktronics S-1125 power switch', page: 'equipment/common/accessories/daktronics-s-1125.md' },
                      { title: 'Power/Signal Plates', page: 'equipment/common/accessories/daktronics-0a-1153-0105.md' },
                    ],
                  },
                  {
                    title: 'Marinco',
                    children: [
                      { title: 'Marinco ChargePro 28210 charger', page: 'equipment/common/accessories/marinco-chargepro-28210.md' },
                    ],
                  },
                  {
                    title: 'Power-Sonic',
                    children: [
                      { title: 'Power-Sonic PS-12280 battery', page: 'equipment/common/accessories/power-sonic-ps-12280.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: '3418.910 DC Adapter', page: 'equipment/common/accessories/swiss-timing-3418-910-adapter.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Converters and USB Links',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'USB-WTN Adapter', page: 'equipment/common/accessories/alge-usb-wtn.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'USB Connect', page: 'equipment/common/accessories/cts-usb-connect.md' },
                      { title: '1004-0388 DB9 to RJ45 Converter', page: 'equipment/common/accessories/cts-1004-0388-converter.md' },
                      { title: '015-467 USB-to-Serial Adapter', page: 'equipment/common/accessories/cts-015-467-usb-serial-adapter.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: '0A-1065-0173 Signal Converter', page: 'equipment/common/accessories/daktronics-0a-1065-0173.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: 'INT131 Converter', page: 'equipment/common/accessories/swiss-timing-int131.md' },
                      { title: 'TransTime Photocell', page: 'equipment/common/accessories/omega-transtime.md' },
                      { title: 'FlashTime', page: 'equipment/common/accessories/omega-flashtime.md' },
                      { title: 'MTS Micro-Terminal', page: 'equipment/common/accessories/omega-mts-terminal.md' },
                      { title: 'UNT7 Supports and Cables', page: 'equipment/common/accessories/omega-unt7-accessories.md' },
                      { title: 'INT004 Converter', page: 'equipment/common/accessories/swiss-timing-int004.md' },
                    ],
                  },
                  {
                    title: 'Trycom Technology',
                    children: [
                      { title: 'TRP-C08H Converter', page: 'equipment/common/accessories/trycom-trp-c08h.md' },
                      { title: 'TRP-C08E Converter', page: 'equipment/common/accessories/trycom-trp-c08e.md' },
                      { title: 'TRP-C08D Converter', page: 'equipment/common/accessories/trycom-trp-c08d.md' },
                      { title: 'TRP-C08 Converter', page: 'equipment/common/accessories/trycom-trp-c08.md' },
                    ],
                  },
                  {
                    title: 'Digi International',
                    children: [
                      { title: 'Edgeport', page: 'equipment/common/accessories/digi-edgeport.md' },
                      { title: 'XBee', page: 'equipment/common/accessories/digi-xbee.md' },
                    ],
                  },
                  {
                    title: 'Radio Shack',
                    children: [
                      { title: 'USB Serial Cable', page: 'equipment/common/accessories/radio-shack-usb-serial-cable.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Sports Printers and Stopwatches',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'RTP Thermal Printer Paper', page: 'equipment/common/accessories/alge-rtp.md' },
                    ],
                  },
                  {
                    title: 'Seiko',
                    children: [
                      { title: 'CT-1000 Sports Printer', page: 'equipment/common/accessories/seiko-ct-1000.md' },
                      { title: 'CT-2000 Sports Printer', page: 'equipment/common/accessories/seiko-ct-2000.md' },
                      { title: 'EX-916 Expansion Unit', page: 'equipment/common/accessories/seiko-ex-916.md' },
                      { title: 'S129 Printing Stopwatch', page: 'equipment/common/accessories/seiko-s129.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Movement Measurement',
                children: [
                  {
                    title: 'Microgate',
                    children: [
                      { title: 'OptoJump', page: 'equipment/common/accessories/microgate-optojump.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Transport and Storage',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'GTT Carrying Bags', page: 'equipment/common/accessories/alge-gtt-carrying-bags.md' },
                      { title: 'KL-TED2 Case', page: 'equipment/common/accessories/alge-kl-ted2.md' },
                      { title: 'KL-ASC3 Case', page: 'equipment/common/accessories/alge-kl-asc3.md' },
                      { title: 'KL-IDCAM Case', page: 'equipment/common/accessories/alge-kl-idcam.md' },
                      { title: 'WP-IDCam Weather Cover', page: 'equipment/common/accessories/alge-wp-idcam.md' },
                    ],
                  },
                  {
                    title: 'Swiss Timing',
                    children: [
                      { title: '9072.6001 Transportation Case', page: 'equipment/common/accessories/swiss-timing-9072-6001-case.md' },
                      { title: '9072.6005 Transport Case', page: 'equipment/common/accessories/swiss-timing-9072-6005-case.md' },
                      { title: '9072.6012 Transportation Case', page: 'equipment/common/accessories/swiss-timing-9072-6012-case.md' },
                    ],
                  },
                  {
                    title: 'Time Drops',
                    children: [
                      { title: 'CA-1 Carrying Case', page: 'equipment/common/accessories/time-drops-ca-1.md' },
                    ],
                  },
                  {
                    title: 'OES',
                    children: [
                      { title: 'Controller Case-HHX', page: 'equipment/common/accessories/oes-controller-case-hhx.md' },
                    ],
                  },
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'Scoreboard Caddy', page: 'equipment/common/accessories/scoreboard-caddy.md' },
                      { title: 'Mini Scoreboard Caddy', page: 'equipment/common/accessories/cad-mini.md' },
                      { title: 'WM-4/WM-5 Wall Mount Kit', page: 'equipment/common/accessories/cts-wm-4.md' },
                      { title: 'PM-4 Pole Mount', page: 'equipment/common/accessories/cts-pm-4.md' },
                      { title: 'BP-2 Internal Scoreboard Battery', page: 'equipment/common/accessories/cts-bp-2.md' },
                      { title: 'SP-2 Scoreboard Speaker', page: 'equipment/common/accessories/cts-sp-2.md' },
                      { title: 'CAD-P Portable Scoreboard Caddy', page: 'equipment/common/accessories/cts-cad-p.md' },
                      { title: 'SP-A to SP-E Sponsor Panels', page: 'equipment/common/accessories/cts-sp-sponsor-panel.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Audio',
                children: [
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: 'MIC-LC Microphone', page: 'equipment/common/accessories/cts-mic-lc.md' },
                      { title: 'MA-1 Music Adapter', page: 'equipment/common/accessories/cts-ma-1.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Replacement Parts',
                children: [
                  {
                    title: 'Colorado Time Systems',
                    children: [
                      { title: '2860 Control Board', page: 'equipment/common/accessories/cts-2860-control-board.md' },
                      { title: '0066-4290 Control Board', page: 'equipment/common/accessories/cts-0066-4290-control-board.md' },
                      { title: '025-105 Phone Plug', page: 'equipment/common/accessories/cts-025-105-phone-plug.md' },
                      { title: '580-022 Teflon Tubing', page: 'equipment/common/accessories/cts-580-022-teflon-tubing.md' },
                    ],
                  },
                  {
                    title: 'Daktronics',
                    children: [
                      { title: '10 in LED Digits', page: 'equipment/common/accessories/daktronics-10-in-digits.md' },
                      { title: '5 in LED Digits', page: 'equipment/common/accessories/daktronics-5-in-digits.md' },
                      { title: '0A-1152-0332 Horn', page: 'equipment/common/accessories/daktronics-0a-1152-0332.md' },
                      { title: 'T-1066 Transformer', page: 'equipment/common/accessories/daktronics-t-1066.md' },
                      { title: '0P-1110-0011 Signal Surge Card', page: 'equipment/common/accessories/daktronics-0p-1110-0011.md' },
                      { title: 'A-1489 Surge Protector', page: 'equipment/common/accessories/daktronics-a-1489.md' },
                      { title: 'S-1035 Circuit Breaker', page: 'equipment/common/accessories/daktronics-s-1035.md' },
                    ],
                  },
                ],
              },
              {
                title: 'Tools',
                children: [
                  {
                    title: 'ALGE-Timing',
                    children: [
                      { title: 'F-WERKZ. 1 Screwdriver', page: 'equipment/common/accessories/alge-f-werkz-1.md' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Software',
    index: 'software/index.md',
    indexTitle: 'Software Overview',
    children: [
      {
        title: 'Meet Management',
        index: 'software/meet-management/index.md',
        indexTitle: 'Meet Management Overview',
        children: [
          {
            title: 'Hy-Tek and The Active Network',
            children: [
              { title: 'Hy-Tek Meet Manager', page: 'software/meet-management/hy-tek-meet-manager.md' },
              { title: 'Hy-Tek Track & Field Meet Manager', page: 'software/meet-management/hy-tek-track-meet-manager.md' },
              { title: 'Computerized Swim League', page: 'software/meet-management/computerized-swim-league.md' },
              { title: 'ACTIVEWorks Swim Manager', page: 'software/meet-management/activeworks-swim-manager.md' },
            ],
          },
          {
            title: 'Colorado Time Systems',
            children: [
              { title: 'CTS 3000 Swim Management', page: 'software/meet-management/cts-3000-swim-management.md' },
            ],
          },
          {
            title: 'ALGE-Timing',
            children: [
              { title: 'SwimTime', page: 'software/meet-management/swimtime.md' },
              { title: 'ALGE SWIM-Manager', page: 'software/meet-management/alge-swim-manager.md' },
              { title: 'Time.NET', page: 'software/meet-management/alge-time-net.md' },
              { title: 'Time.NET 2 Infomonitor', page: 'software/meet-management/alge-time-net-infomonitor.md' },
              { title: 'ALGE-Results', page: 'software/meet-management/alge-results.md' },
              { title: 'Timing Points', page: 'software/meet-management/alge-timing-points.md' },
            ],
          },
          {
            title: 'Other Programs',
            children: [
              { title: 'Aquabec', page: 'software/meet-management/aquabec.md' },
              { title: 'Lynx LynxPad', page: 'software/meet-management/lynx-lynxpad.md' },
              { title: 'Championship Meet Management', page: 'software/meet-management/championship-meet-management.md' },
              { title: 'CPS-Schwimm', page: 'software/meet-management/cps-schwimm.md' },
              { title: 'Easy Meet', page: 'software/meet-management/easy-meet.md' },
              { title: 'EasyWk', page: 'software/meet-management/easywk.md' },
              { title: 'MEETWARE3', page: 'software/meet-management/meetware3.md' },
              { title: 'myIHSAA', page: 'software/meet-management/myihsaa.md' },
              { title: 'LSA SwimMeet and SwimTeam', page: 'software/meet-management/lsa-swimmeet.md' },
              { title: 'Orpheus', page: 'software/meet-management/orpheus.md' },
              { title: 'S.A.M.M.S.', page: 'software/meet-management/samms.md' },
              { title: 'Seiko Results System', page: 'software/meet-management/seiko-result-system.md' },
              { title: 'Speed-Seed', page: 'software/meet-management/speed-seed.md' },
              { title: 'Splash Meet Manager', page: 'software/meet-management/splash-meet-manager.md' },
              { title: 'SPORTSYSTEMS', page: 'software/meet-management/sportsystems.md' },
              { title: 'Swimcloud Meet', page: 'software/meet-management/swimcloud-meet.md' },
              { title: 'Swimify', page: 'software/meet-management/swimify.md' },
              { title: 'SwimMeet Manager', page: 'software/meet-management/swimmeet-manager.md' },
              { title: 'Swim-Team.US Meet Manager', page: 'software/meet-management/swim-team-us-meet-manager.md' },
              { title: 'Swimtopia Meet', page: 'software/meet-management/meet-maestro.md' },
              { title: 'Swimmingly', page: 'software/meet-management/swimmingly.md' },
              { title: 'SWIMWARE (software)', page: 'software/meet-management/swimware-software.md' },
              { title: 'TeamUnify TouchPad', page: 'software/meet-management/teamunify-touchpad.md' },
              { title: 'WinSwim', page: 'software/meet-management/winswim.md' },
            ],
          },
        ],
      },
      {
        title: 'Diving and Artistic Swimming',
        index: 'software/diving-artistic-swimming/index.md',
        indexTitle: 'Diving and Artistic Swimming Overview',
        children: [
          {
            title: 'Daktronics',
            children: [
              { title: 'OmniSport Pro Diving', page: 'software/diving-artistic-swimming/omnisport-pro-diving.md' },
              { title: 'OmniSport Pro Synchro', page: 'software/diving-artistic-swimming/omnisport-pro-synchro.md' },
            ],
          },
          {
            title: 'Integrated Sports Systems',
            children: [
              { title: 'DIV Scoring Manager', page: 'software/diving-artistic-swimming/div-scoring-manager.md' },
              { title: 'SWA Scoring Manager', page: 'software/diving-artistic-swimming/swa-scoring-manager.md' },
              { title: 'ISS MMS Artistic Swimming', page: 'software/diving-artistic-swimming/iss-mms-artistic-swimming.md' },
              { title: 'Coach Card', page: 'software/diving-artistic-swimming/coach-card.md' },
              { title: 'i-Judge', page: 'software/diving-artistic-swimming/i-judge.md' },
              { title: 'Display Results', page: 'software/diving-artistic-swimming/display-results.md' },
              { title: 'Run Event', page: 'software/diving-artistic-swimming/run-event.md' },
              { title: 'Rezman', page: 'software/diving-artistic-swimming/rezman.md' },
            ],
          },
          {
            title: 'Swiss Timing',
            children: [
              { title: 'ARES Diving', page: 'software/diving-artistic-swimming/ares-diving.md' },
              { title: 'ARES Synchronized Swimming', page: 'software/diving-artistic-swimming/ares-synchronized-swimming.md' },
            ],
          },
          {
            title: 'Other Programs',
            children: [
              { title: 'Divecalc', page: 'software/diving-artistic-swimming/divecalc.md' },
              { title: 'Dive Live', page: 'software/diving-artistic-swimming/dive-live.md' },
              { title: 'DiveMeets', page: 'software/diving-artistic-swimming/divemeets.md' },
              { title: 'DiveRecorder', page: 'software/diving-artistic-swimming/diverecorder.md' },
              { title: 'DiveSheets', page: 'software/diving-artistic-swimming/divesheets.md' },
              { title: 'DiveRecorder Online Divesheets', page: 'software/diving-artistic-swimming/diverecorder-online-divesheets.md' },
              { title: 'ADiveSheets', page: 'software/diving-artistic-swimming/adivesheets.md' },
              { title: 'DiveRecorder APad', page: 'software/diving-artistic-swimming/diverecorder-apad.md' },
              { title: 'DiveRecorder ARef', page: 'software/diving-artistic-swimming/diverecorder-aref.md' },
              { title: 'DiveRecorder JPad Utility', page: 'software/diving-artistic-swimming/diverecorder-jpad-utility.md' },
              { title: 'DiveRecorder MTETest', page: 'software/diving-artistic-swimming/diverecorder-mtetest.md' },
              { title: 'DiveRecorder XBeeConfig', page: 'software/diving-artistic-swimming/diverecorder-xbeeconfig.md' },
              { title: 'DiveRecorder Utilities', page: 'software/diving-artistic-swimming/diverecorder-utilities.md' },
              { title: 'DiveRecorder WPad', page: 'software/diving-artistic-swimming/diverecorder-wpad.md' },
              { title: 'DiveAtHome', page: 'software/diving-artistic-swimming/diveathome.md' },
              { title: 'eDive', page: 'software/diving-artistic-swimming/edive.md' },
              { title: 'eJudge', page: 'software/diving-artistic-swimming/ejudge.md' },
              { title: 'CleanEntries.com', page: 'software/diving-artistic-swimming/cleanentries-online.md' },
              { title: 'Gen7 Artistic Swimming', page: 'software/diving-artistic-swimming/gen7-artistic-swimming.md' },
              { title: 'Gen7 Diving', page: 'software/diving-artistic-swimming/gen7-diving.md' },
              { title: 'ieDive', page: 'software/diving-artistic-swimming/iedive.md' },
              { title: 'OmadaTrak', page: 'software/diving-artistic-swimming/omadatrak.md' },
              { title: 'SynchroMM', page: 'software/diving-artistic-swimming/synchromm.md' },
            ],
          },
        ],
      },
      {
        title: 'Team Management',
        index: 'software/team-management/index.md',
        indexTitle: 'Team Management Overview',
        children: [
          {
            title: 'Hy-Tek',
            children: [
              { title: 'Hy-Tek Team Manager', page: 'software/team-management/hy-tek-team-manager.md' },
              { title: 'Hy-Tek Team Manager Online', page: 'software/team-management/hy-tek-team-manager-online.md' },
              { title: 'Hy-Tek Team Connect Online', page: 'software/team-management/hy-tek-team-connect-online.md' },
              { title: 'Hy-Tek Business Manager', page: 'software/team-management/hy-tek-business-manager.md' },
              { title: 'Hy-Tek Team Registration', page: 'software/team-management/hy-tek-team-registration.md' },
              { title: 'Hy-Tek Team Websites', page: 'software/team-management/hy-tek-team-websites.md' },
            ],
          },
          {
            title: 'Other Programs',
            children: [
              { title: 'EasyClub', page: 'software/team-management/easyclub.md' },
              { title: 'Splash Entry Editor', page: 'software/team-management/splash-entry-editor.md' },
              { title: 'Splash Team Manager', page: 'software/team-management/splash-team-manager.md' },
              { title: 'Lane4 HQ', page: 'software/team-management/lane4-hq.md' },
              { title: 'Swimtopia', page: 'software/team-management/swimtopia.md' },
              { title: 'Swimmingly Clubhouse', page: 'software/team-management/swimmingly-clubhouse.md' },
              { title: 'Swim-Team.US', page: 'software/team-management/swim-team-us.md' },
              { title: 'TeamUnify', page: 'software/team-management/teamunify.md' },
            ],
          },
        ],
      },
      {
        title: 'Training',
        index: 'software/training/index.md',
        indexTitle: 'Training Overview',
        children: [
          {
            title: 'Hy-Tek',
            children: [
              { title: 'Hy-Tek Workout Manager', page: 'software/training/hy-tek-workout-manager.md' },
              { title: 'Hy-Tek Pro SWIMMER', page: 'software/training/hy-tek-pro-swimmer.md' },
              { title: 'Hy-Tek Personal Swim Manager', page: 'software/training/hy-tek-personal-swim-manager.md' },
            ],
          },
          {
            title: 'Other Programs',
            children: [
              { title: 'IST Swim Clock App', page: 'software/training/ist-swim-clock-app.md' },
              { title: 'QSTART', page: 'software/training/qstart.md' },
              { title: 'Gen7 Pace Clock Program', page: 'software/training/gen7-pace-clock-program.md' },
              { title: 'Swim Training', page: 'software/training/powertime-swim-training.md' },
              { title: 'WORKWARE3', page: 'software/training/workware3.md' },
              { title: 'SWIMWORKS', page: 'software/training/swimworks.md' },
            ],
          },
        ],
      },
      {
        title: 'Timing',
        index: 'software/timing/index.md',
        indexTitle: 'Timing Overview',
        children: [
          {
            title: 'ALGE-Timing',
            children: [
              { title: 'HY-TEK Interface', page: 'software/timing/alge-hy-tek-interface.md' },
              { title: 'TrackTimer', page: 'software/timing/alge-tracktimer.md' },
              { title: 'Com to File', page: 'software/timing/alge-com-to-file.md' },
              { title: 'Install Manager', page: 'software/timing/alge-install-manager.md' },
              { title: 'Excel Writer', page: 'software/timing/alge-excel-writer.md' },
              { title: 'Start Clock', page: 'software/timing/alge-start-clock.md' },
              { title: 'Time.NET Connector', page: 'software/timing/alge-time-net-connector.md' },
              { title: 'ALGE-Timy-USB.NET', page: 'software/timing/alge-timy-usb-net.md' },
              { title: 'Timy USB for Linux', page: 'software/timing/alge-timy-usb-linux.md' },
              { title: 'Timy Channel Backup', page: 'software/timing/alge-timy-channel-backup.md' },
              { title: 'OPTIc3.NET', page: 'software/timing/alge-optic3-net.md' },
              { title: 'DogNow Connector', page: 'software/timing/alge-dognow-connector.md' },
              { title: 'Timy USB', page: 'software/timing/alge-timy-usb.md' },
              { title: 'Firmware Updater', page: 'software/timing/alge-firmware-updater.md' },
              { title: 'MT1 USB Driver', page: 'software/timing/alge-mt1-usb-driver.md' },
            ],
          },
          {
            title: 'Colorado Time Systems',
            children: [
              { title: 'Gen7 Swimming', page: 'software/timing/gen7-swimming.md' },
              { title: 'Gen7 NetworkConfig', page: 'software/timing/gen7-networkconfig.md' },
              { title: 'USB Drivers', page: 'software/timing/cts-usb-drivers.md' },
            ],
          },
          {
            title: 'Superior Swim Timing',
            children: [
              { title: 'SST timing software', page: 'software/timing/sst-timing-software.md' },
              { title: 'SST Gateway', page: 'software/timing/sst-gateway.md' },
              { title: 'SST App Server', page: 'software/timing/sst-app-server.md' },
              { title: 'SST Cloud Relay', page: 'software/timing/sst-cloud-relay.md' },
              { title: 'SST Stopwatch', page: 'software/timing/sst-stopwatch.md' },
            ],
          },
          {
            title: 'Swiss Timing',
            children: [
              { title: 'TOP-8', page: 'software/timing/top-8.md' },
              { title: 'PowerTime Standard, Ski and Dual', page: 'software/timing/powertime-programs.md' },
              { title: 'ARES-Print', page: 'software/timing/ares-print.md' },
              { title: 'ARES Water Polo', page: 'software/timing/ares-water-polo.md' },
            ],
          },
          {
            title: 'Time Drops',
            children: [
              { title: 'Time Drops Console App', page: 'software/timing/time-drops-console.md' },
              { title: 'MM-Link', page: 'software/timing/time-drops-mm-link.md' },
            ],
          },
          {
            title: 'Other Programs',
            children: [
              { title: 'com0com', page: 'software/timing/com0com.md' },
              { title: 'CTS System 6 Water Polo', page: 'software/timing/cts-system-6-water-polo.md' },
              { title: 'CTS System 6 Sport Loader', page: 'software/timing/cts-system-6-sport-loader.md' },
              { title: 'PoloBase', page: 'software/timing/polobase.md' },
              { title: 'dbnetsoft IDCamPro', page: 'software/timing/dbnetsoft-idcampro.md' },
              { title: 'dbnetsoft MT1 Exchange', page: 'software/timing/dbnetsoft-mt1-exchange.md' },
              { title: 'dbnetsoft Photofinish.NET', page: 'software/timing/dbnetsoft-photofinish-net.md' },
              { title: 'Microgate HiTiming', page: 'software/timing/microgate-hitiming.md' },
              { title: 'Microgate MiSpeaker', page: 'software/timing/microgate-mispeaker.md' },
              { title: 'Microgate Racetime2 Programs', page: 'software/timing/microgate-racetime2-programs.md' },
              { title: 'POLOWARE', page: 'software/timing/poloware.md' },
              { title: 'Swimmingly Timer', page: 'software/timing/swimmingly-timer.md' },
              { title: 'Thesycon USBIO', page: 'software/timing/thesycon-usbio.md' },
              { title: 'EasyFW', page: 'software/timing/easyfw.md' },
              { title: 'HW VSP3', page: 'software/timing/hw-vsp3.md' },
              { title: 'OmniSport Pro Swimming', page: 'software/timing/omnisport-pro-swimming.md' },
              { title: 'TIMEWARE3', page: 'software/timing/timeware3.md' },
              { title: 'SWIMWARE LITE', page: 'software/timing/swimware-lite.md' },
            ],
          },
        ],
      },
      {
        title: 'Display',
        index: 'software/display/index.md',
        indexTitle: 'Display Overview',
        children: [
          {
            title: 'ALGE-Timing',
            children: [
              { title: 'ALGE DisplayStudio', page: 'software/display/alge-displaystudio.md' },
              { title: 'ALGE GAZ4Test', page: 'software/display/alge-gaz4test.md' },
              { title: 'PC Display Multisport', page: 'software/display/pc-display-multisport.md' },
            ],
          },
          {
            title: 'Björn Stickan',
            children: [
              { title: 'EasyAnzeige', page: 'software/display/easyanzeige.md' },
              { title: 'EasyVis', page: 'software/display/easyvis.md' },
            ],
          },
          {
            title: 'Colorado Time Systems',
            children: [
              { title: 'DisplayLink Plus', page: 'software/display/displaylink-plus.md' },
              { title: 'DisplayLink', page: 'software/display/displaylink.md' },
              { title: 'Standalone Template Editor', page: 'software/display/standalone-template-editor.md' },
              { title: 'CTS AquaSync', page: 'software/display/cts-aquasync.md' },
              { title: 'CTStream', page: 'software/display/ctstream.md' },
              { title: 'ScheduleLink', page: 'software/display/schedulelink.md' },
              { title: 'MultiSport Reprogrammer', page: 'software/display/multisport-reprogrammer.md' },
              { title: 'Wireless Polo Scoreboard Mapper', page: 'software/display/wireless-polo-scoreboard-mapper.md' },
            ],
          },
          {
            title: 'Daktronics',
            children: [
              { title: 'All Sport Pro', page: 'software/display/all-sport-pro.md' },
              { title: 'All Sport Lite', page: 'software/display/all-sport-lite.md' },
              { title: 'Venus', page: 'software/display/venus.md' },
              { title: 'Daktronics Content Server', page: 'software/display/daktronics-content-server.md' },
              { title: 'SwimDive Request II', page: 'software/display/swimdive-request-ii.md' },
              { title: 'Timer Interface 2000', page: 'software/display/timer-interface-2000.md' },
            ],
          },
          {
            title: 'Swiss Timing',
            children: [
              { title: 'FlashSimple', page: 'software/display/flashsimple.md' },
              { title: 'Swiss Timing DHI', page: 'software/display/swiss-timing-dhi.md' },
              { title: 'Swiss Timing Display Director', page: 'software/display/swiss-timing-display-director.md' },
            ],
          },
          {
            title: 'OES',
            children: [
              { title: 'Bolt', page: 'software/display/oes-bolt.md' },
            ],
          },
          {
            title: 'Other Programs',
            children: [
              { title: 'BOARDWARE', page: 'software/display/boardware.md' },
              { title: 'DiveRecorder ScoreBoard', page: 'software/display/diverecorder-scoreboard.md' },
              { title: 'DiveRecorder DR2Referee', page: 'software/display/dr2referee.md' },
              { title: 'DiveRecorder DR2Omega', page: 'software/display/dr2omega.md' },
              { title: 'DiveRecorder DR2Calypso', page: 'software/display/dr2calypso.md' },
              { title: 'DiveRecorder TickerTape', page: 'software/display/diverecorder-tickertape.md' },
              { title: 'DiveRecorder SBControl', page: 'software/display/diverecorder-sbcontrol.md' },
              { title: 'DiveRecorder DR2Video', page: 'software/display/dr2video.md' },
              { title: 'DiveRecorder DR2Overlay', page: 'software/display/dr2overlay.md' },
              { title: 'DiveRecorder AlphaPro', page: 'software/display/diverecorder-alphapro.md' },
              { title: 'Streamline', page: 'software/display/streamline.md' },
              { title: 'dbnetsoft ScreensPro', page: 'software/display/dbnetsoft-screenspro.md' },
              { title: 'Lynx ResulTV', page: 'software/display/lynx-resultv.md' },
              { title: 'Time Drops Scoreboard', page: 'software/display/time-drops-scoreboard.md' },
              { title: 'Wahoo! Results', page: 'software/display/wahoo-results.md' },
              { title: 'TriCaster', page: 'software/display/tricaster.md' },
            ],
          },
        ],
      },
      {
        title: 'Live Results and Rankings',
        index: 'software/live-results/index.md',
        indexTitle: 'Live Results and Rankings Overview',
        children: [
          { title: 'HY-WIRE', page: 'software/live-results/hy-wire.md' },
          { title: 'DiveRecorder DR2Web', page: 'software/live-results/dr2web.md' },
          { title: 'DiveRecorder Live Results', page: 'software/live-results/diverecorder-live-results.md' },
          { title: 'DiveRecorder Meet Explorer', page: 'software/live-results/diverecorder-meet-explorer.md' },
          { title: 'DiveRecorder DR2ASA', page: 'software/live-results/dr2asa.md' },
          { title: 'MaxPreps', page: 'software/live-results/maxpreps.md' },
          { title: 'Meet Mobile', page: 'software/live-results/meet-mobile.md' },
          { title: 'SplashMe', page: 'software/live-results/splashme.md' },
          { title: 'SST Scoreboard App', page: 'software/live-results/sst-scoreboard-app.md' },
          { title: 'Swimcloud', page: 'software/live-results/swimcloud.md' },
          { title: 'SwimminglyFan', page: 'software/live-results/swimminglyfan.md' },
          { title: 'Swimnerd Live', page: 'software/live-results/swimnerd-live.md' },
          { title: 'Swimrankings', page: 'software/live-results/swimrankings.md' },
          { title: 'USA Swimming SWIMS', page: 'software/live-results/swims.md' },
          { title: 'Time Drops Live!', page: 'software/live-results/time-drops-live.md' },
          { title: 'Time.NET 2 LiveResults', page: 'software/live-results/time-net-2-liveresults.md' },
        ],
      },
      {
        title: 'File Formats',
        index: 'software/file-formats/index.md',
        indexTitle: 'File Formats Overview',
        children: [
          {
            title: 'Open Formats',
            children: [
              { title: 'SDIF', page: 'software/file-formats/sdif.md' },
              { title: 'XSDIF', page: 'software/file-formats/xsdif.md' },
              { title: 'Lenex', page: 'software/file-formats/lenex.md' },
              { title: 'DSV-Standard', page: 'software/file-formats/dsv-standard.md' },
              { title: 'W.A.S.', page: 'software/file-formats/was.md' },
            ],
          },
          {
            title: 'Hy-Tek',
            children: [
              { title: 'HY3', page: 'software/file-formats/hy3.md' },
              { title: 'TCL', page: 'software/file-formats/tcl.md' },
              { title: 'CL2', page: 'software/file-formats/cl2.md' },
              { title: 'HYV', page: 'software/file-formats/hyv.md' },
              { title: 'EV3', page: 'software/file-formats/ev3.md' },
              { title: 'REC', page: 'software/file-formats/rec.md' },
              { title: 'STD', page: 'software/file-formats/std.md' },
              { title: 'Masters record files', page: 'software/file-formats/masters-record-files.md' },
              { title: 'Hy-Tek Commlink', page: 'software/file-formats/commlink.md' },
              { title: 'Generic network file sharing', page: 'software/file-formats/generic-network-file-sharing.md' },
              { title: 'GEN', page: 'software/file-formats/gen.md' },
              { title: 'SCH', page: 'software/file-formats/sch.md' },
            ],
          },
          {
            title: 'Diving Meet Data',
            children: [
              { title: 'eDive Data', page: 'software/file-formats/edive-data.md' },
              { title: 'DiveRecorder meet file', page: 'software/file-formats/diverecorder-meet-file.md' },
              { title: 'ElevateDB', page: 'software/file-formats/elevatedb.md' },
            ],
          },
          {
            title: 'Scoreboard Data',
            children: [
              { title: 'ERTD', page: 'software/file-formats/ertd.md' },
              { title: 'Alpha Sign Communications Protocol', page: 'software/file-formats/alpha-sign-communications-protocol.md' },
            ],
          },
          { title: 'International Swimming League results', page: 'software/file-formats/isl-results.md' },
        ],
      },
      {
        title: 'Data Tools',
        index: 'software/data-tools/index.md',
        indexTitle: 'Data Tools Overview',
        children: [
          { title: 'libreDSV6.reader', page: 'software/data-tools/libredsv6-reader.md' },
          { title: 'SDIFCheck', page: 'software/data-tools/sdifcheck.md' },
          { title: 'Splash Result Viewer', page: 'software/data-tools/splash-result-viewer.md' },
          { title: 'swimlib', page: 'software/data-tools/swimlib.md' },
          { title: 'flipturn', page: 'software/data-tools/flipturn.md' },
          { title: 'hyparse', page: 'software/data-tools/hyparse.md' },
          { title: 'hytek-parser', page: 'software/data-tools/hytek-parser.md' },
          { title: 'SwimmeR', page: 'software/data-tools/swimmer-r.md' },
          { title: 'swimparse', page: 'software/data-tools/swimparse.md' },
          { title: 'tunas', page: 'software/data-tools/tunas.md' },
        ],
      },
    ],
  },
  {
    title: 'Tools',
    index: 'tools/index.md',
    indexTitle: 'Tools Overview',
    children: [
      { title: 'Maintenance Checklists', page: 'tools/maintenance-checklists.md' },
      { title: 'SDIF File Reader', page: 'tools/sdif-reader.md' },
      { title: 'CL2 File Reader', page: 'tools/cl2-reader.md' },
      { title: 'HY3 File Reader', page: 'tools/hy3-reader.md' },
      { title: 'EV3 File Reader', page: 'tools/ev3-reader.md' },
      { title: 'HYV File Reader', page: 'tools/hyv-reader.md' },
      { title: 'REC File Reader', page: 'tools/rec-reader.md' },
      { title: 'STD File Reader', page: 'tools/std-reader.md' },
      { title: 'GEN File Reader', page: 'tools/gen-reader.md' },
    ],
  },
  {
    title: 'Vendors',
    index: 'vendors/index.md',
    indexTitle: 'Vendors Overview',
    children: [
      {
        title: 'Timing and Scoring Manufacturers',
        children: [
          { title: 'ALGE-Timing', page: 'vendors/alge-timing.md' },
          { title: 'American Sign and Indicator', page: 'vendors/american-sign-and-indicator.md' },
          { title: 'BestBet', page: 'vendors/bestbet.md' },
          { title: 'Chronomix', page: 'vendors/chronomix.md' },
          { title: 'Colorado Time Systems', page: 'vendors/colorado-time-systems.md' },
          { title: 'Cox Electronic Systems', page: 'vendors/cox-electronic-systems.md' },
          { title: 'Daktronics', page: 'vendors/daktronics.md' },
          { title: 'Ideal Aerosmith', page: 'vendors/ideal-aerosmith.md' },
          { title: 'Incomar', page: 'vendors/incomar.md' },
          { title: 'International Sports Timing', page: 'vendors/international-sports-timing.md' },
          { title: 'Kyrotech', page: 'vendors/kyrotech.md' },
          { title: 'Longines', page: 'vendors/longines.md' },
          { title: 'M.C.T.', page: 'vendors/mct.md' },
          { title: 'Macsha', page: 'vendors/macsha.md' },
          { title: 'Lynx System Developers', page: 'vendors/lynx-system-developers.md' },
          { title: 'Microgate', page: 'vendors/microgate.md' },
          { title: 'Microplus', page: 'vendors/microplus.md' },
          { title: 'Nevco', page: 'vendors/nevco.md' },
          { title: 'OES', page: 'vendors/oes.md' },
          { title: 'Dutch Made', page: 'vendors/dutch-made.md' },
          { title: 'Omega Electronics', page: 'vendors/omega-electronics.md' },
          { title: 'Seiko', page: 'vendors/seiko.md' },
          { title: 'Sportronic', page: 'vendors/sportronic.md' },
          { title: 'Stramatel', page: 'vendors/stramatel.md' },
          { title: 'Superior Swim Timing', page: 'vendors/superior-swim-timing.md' },
          { title: 'Swim Training Supply', page: 'vendors/swim-training-supply.md' },
          { title: 'Avionic Products Engineering Corporation', page: 'vendors/avionic-products-engineering.md' },
          { title: 'Swiss Timing', page: 'vendors/swiss-timing.md' },
          { title: 'Take Your Mark', page: 'vendors/take-your-mark.md' },
          { title: 'Taroda Industries', page: 'vendors/taroda-industries.md' },
          { title: 'Time Drops', page: 'vendors/time-drops.md' },
          { title: 'United Sports Services', page: 'vendors/united-sports-services.md' },
          { title: 'Wylas Timing', page: 'vendors/wylas-timing.md' },
        ],
      },
      {
        title: 'Pool and Training Equipment',
        children: [
          { title: 'Adolph Kiefer & Associates', page: 'vendors/kiefer.md' },
          { title: 'Competitor Swim Products', page: 'vendors/competitor-swim-products.md' },
          { title: 'American Playground Device Co.', page: 'vendors/american-playground-device.md' },
          { title: 'AntiWave', page: 'vendors/antiwave.md' },
          { title: 'Aquatic Advantage', page: 'vendors/aquatic-advantage.md' },
          { title: 'Counsilman Company', page: 'vendors/counsilman-company.md' },
          { title: 'Dura-Fiber', page: 'vendors/dura-fiber.md' },
          { title: 'Duraflex International', page: 'vendors/duraflex-international.md' },
          { title: 'FINIS', page: 'vendors/finis.md' },
          { title: 'Goodyear Aircraft Corporation', page: 'vendors/goodyear-aircraft.md' },
          { title: 'Gordon & Roth', page: 'vendors/gordon-and-roth.md' },
          { title: 'Henkel', page: 'vendors/henkel.md' },
          { title: 'Inter-Fab', page: 'vendors/inter-fab.md' },
          { title: 'Isokinetics, Inc.', page: 'vendors/isokinetics-inc.md' },
          { title: 'L.A. Steelcraft Products', page: 'vendors/la-steelcraft.md' },
          { title: 'The Lifeguard Store', page: 'vendors/lifeguard-store.md' },
          { title: 'Lockheed Aircraft', page: 'vendors/lockheed-aircraft.md' },
          { title: 'Malmsten', page: 'vendors/malmsten.md' },
          { title: 'Mini-Gym', page: 'vendors/mini-gym.md' },
          { title: 'Myrtha Pools', page: 'vendors/myrtha-pools.md' },
          { title: 'Optimal Control Corporation', page: 'vendors/optimal-control-corporation.md' },
          { title: 'Paragon Aquatics', page: 'vendors/paragon-aquatics.md' },
          { title: 'Productioneering', page: 'vendors/productioneering.md' },
          { title: 'Quikblox Inc.', page: 'vendors/quikblox-inc.md' },
          { title: 'S.R. Smith', page: 'vendors/s-r-smith.md' },
          { title: 'Spectrum Aquatics', page: 'vendors/spectrum-aquatics.md' },
          { title: 'Stark Bulkheads', page: 'vendors/stark-bulkheads.md' },
          { title: 'Swimquip', page: 'vendors/swimquip.md' },
        ],
      },
      {
        title: 'Stopwatch and Clock Makers',
        children: [
          { title: 'Accusplit', page: 'vendors/accusplit.md' },
          { title: 'Aristo', page: 'vendors/aristo.md' },
          { title: 'Cronus', page: 'vendors/cronus.md' },
          { title: 'Feldmar Watch Co.', page: 'vendors/feldmar.md' },
          { title: 'C. L. Guinand', page: 'vendors/guinand.md' },
          { title: 'Galco', page: 'vendors/galco.md' },
          { title: 'Harper Time & Electronics', page: 'vendors/harper-time-electronics.md' },
          { title: 'Heuer', page: 'vendors/heuer.md' },
          { title: 'Intersil', page: 'vendors/intersil.md' },
          { title: 'Microsel', page: 'vendors/microsel.md' },
          { title: 'Minerva', page: 'vendors/minerva.md' },
          { title: 'Small-Craft Industries', page: 'vendors/small-craft-industries.md' },
          { title: 'Maric, Inc.', page: 'vendors/maric.md' },
          { title: 'Scott Products', page: 'vendors/scott-products.md' },
          { title: 'Siliconix', page: 'vendors/siliconix.md' },
          { title: 'Sycom', page: 'vendors/sycom.md' },
          { title: 'Wakmann', page: 'vendors/wakmann.md' },
        ],
      },
      {
        title: 'Software Publishers',
        children: [
          { title: 'The Active Network', page: 'vendors/active-network.md' },
          { title: 'CleanEntries', page: 'vendors/cleanentries.md' },
          { title: 'dbnetsoft', page: 'vendors/dbnetsoft.md' },
          { title: 'Eventlink', page: 'vendors/eventlink.md' },
          { title: 'GeoLogix', page: 'vendors/geologix.md' },
          { title: 'Hy-Point Software', page: 'vendors/hy-point-software.md' },
          { title: 'Hy-Tek Sports Software', page: 'vendors/hy-tek.md' },
          { title: 'Integrated Sports Systems', page: 'vendors/integrated-sports-systems.md' },
          { title: 'Lab Software Associates', page: 'vendors/lab-software-associates.md' },
          { title: 'Meet Control', page: 'vendors/meet-control.md' },
          { title: 'Splash Software', page: 'vendors/splash-software.md' },
          { title: 'Split Second Sports Timing', page: 'vendors/split-second-sports-timing.md' },
          { title: 'Swimmingly Inc.', page: 'vendors/swimmingly.md' },
        ],
      },
      {
        title: 'Distributors and Service',
        children: [
          { title: 'ALGE-Swim USA', page: 'vendors/alge-swim-usa.md' },
          { title: 'AVK Group', page: 'vendors/avk.md' },
          { title: 'CNX Swimming', page: 'vendors/cnx-swimming.md' },
          { title: 'Competitive Aquatic Supply', page: 'vendors/competitive-aquatic-supply.md' },
          { title: 'Dexstar Communications', page: 'vendors/dexstar-communications.md' },
          { title: 'JS PROdisplays', page: 'vendors/js-prodisplays.md' },
          { title: 'Mod International', page: 'vendors/mod-international.md' },
          { title: 'Phoenix Sports Technology', page: 'vendors/phoenix-sports-technology.md' },
          { title: 'Poolweb', page: 'vendors/poolweb.md' },
          { title: 'Recreonics', page: 'vendors/recreonics.md' },
          { title: 'Seagull Enterprises', page: 'vendors/seagull.md' },
          { title: 'Spectronics', page: 'vendors/spectronics.md' },
          { title: 'Split Second Timing', page: 'vendors/split-second-timing.md' },
          { title: 'SportsTek', page: 'vendors/sportstek.md' },
          { title: 'Sportyme', page: 'vendors/sportyme.md' },
          { title: 'Stark\'s Aquatics', page: 'vendors/starks-aquatics.md' },
          { title: 'Swimnerd', page: 'vendors/swimnerd.md' },
          { title: 'Thrifty Timing', page: 'vendors/thrifty-timing.md' },
          { title: 'Timing Products', page: 'vendors/timing-products.md' },
          { title: 'Toyo Denshi', page: 'vendors/toyo-denshi.md' },
          { title: 'Waterline Technologies', page: 'vendors/waterline-technologies.md' },
          { title: 'Wolverine School Supply', page: 'vendors/wolverine-school-supply.md' },
          { title: 'The Woodchester Company', page: 'vendors/woodchester-company.md' },
        ],
      },
      {
        title: 'Component and Tool Makers',
        children: [
          { title: 'Belden', page: 'vendors/belden.md' },
          { title: 'Brady', page: 'vendors/brady.md' },
          { title: 'EnGenius', page: 'vendors/engenius.md' },
          { title: 'Cantex', page: 'vendors/cantex.md' },
          { title: 'Carlon', page: 'vendors/carlon.md' },
          { title: 'Digi International', page: 'vendors/digi-international.md' },
          { title: 'FTDI', page: 'vendors/ftdi.md' },
          { title: 'Hangzhou Roombanker Technology', page: 'vendors/roombanker.md' },
          { title: 'Hyperform', page: 'vendors/hyperform.md' },
          { title: 'Industrial Timer Corporation', page: 'vendors/industrial-timer-corporation.md' },
          { title: 'IPEX', page: 'vendors/ipex.md' },
          { title: 'Lapp', page: 'vendors/lapp.md' },
          { title: 'MaxStream', page: 'vendors/maxstream.md' },
          { title: 'MazingTree', page: 'vendors/mazingtree.md' },
          { title: 'Elevate Software', page: 'vendors/elevatesoft.md' },
          { title: 'DiveRecorder Next Generation', page: 'vendors/diverecorder-next-generation.md' },
          { title: 'Adaptive Micro Systems', page: 'vendors/adaptive-micro-systems.md' },
          { title: 'Mityvac', page: 'vendors/mityvac.md' },
          { title: 'MosChip Semiconductor', page: 'vendors/moschip.md' },
          { title: 'Neutrik', page: 'vendors/neutrik.md' },
          { title: 'NovaStar', page: 'vendors/novastar.md' },
          { title: 'Power-Sonic', page: 'vendors/power-sonic.md' },
          { title: 'Marinco', page: 'vendors/marinco.md' },
          { title: 'WAGO', page: 'vendors/wago.md' },
          { title: 'Prolific Technology', page: 'vendors/prolific.md' },
          { title: 'Quectel', page: 'vendors/quectel.md' },
          { title: 'Radio Shack', page: 'vendors/radio-shack.md' },
          { title: 'Techspray', page: 'vendors/techspray.md' },
          { title: 'Trycom Technology', page: 'vendors/trycom.md' },
          { title: 'Verifone', page: 'vendors/verifone.md' },
        ],
      },
      {
        title: 'Parent Companies',
        children: [
          { title: 'Essef', page: 'vendors/essef.md' },
          { title: 'SDI Innovations', page: 'vendors/sdi-innovations.md' },
          { title: 'Action Agendas', page: 'vendors/action-agendas.md' },
          { title: 'Ag Printers', page: 'vendors/ag-printers.md' },
          { title: 'Axis Communications', page: 'vendors/axis-communications.md' },
          { title: 'Premier Agendas', page: 'vendors/premier-agendas.md' },
          { title: 'Fluidra', page: 'vendors/fluidra.md' },
          { title: 'General Aquatics', page: 'vendors/general-aquatics.md' },
          { title: 'KDI Corporation', page: 'vendors/kdi-corporation.md' },
          { title: 'Patrick Industries', page: 'vendors/patrick-industries.md' },
          { title: 'Pentair', page: 'vendors/pentair.md' },
          { title: 'PlayCore', page: 'vendors/playcore.md' },
        ],
      },
      {
        title: 'Federations',
        children: [
          { title: 'Deutscher Schwimm-Verband', page: 'vendors/deutscher-schwimm-verband.md' },
          { title: 'Diving Plongeon Canada', page: 'vendors/diving-plongeon-canada.md' },
          { title: 'Indiana High School Athletic Association', page: 'vendors/indiana-high-school-athletic-association.md' },
          { title: 'National Federation of State High School Associations', page: 'vendors/nfhs.md' },
          { title: 'Royal Dutch Swimming Federation', page: 'vendors/knzb.md' },
          { title: 'Schwimmverband NRW', page: 'vendors/schwimmverband-nrw.md' },
          { title: 'Swimming Federation of Kaluga Oblast', page: 'vendors/kaluga-swimming-federation.md' },
          { title: 'USA Diving', page: 'vendors/usa-diving.md' },
          { title: 'World Aquatics', page: 'vendors/world-aquatics.md' },
        ],
      },
      {
        title: 'Aquatics History Organizations',
        children: [
          { title: 'International Swimming Hall of Fame', page: 'vendors/international-swimming-hall-of-fame.md' },
        ],
      },
    ],
  },
  { title: 'Categories', page: 'categories.md' },
];
