// Things maintenance tasks use up or need to hand, in the order they are listed. A
// task names one only when its cited source does. `page` links an item to its article
// (checked by scripts/check-links.mjs); `covers` folds a weaker requirement into a
// stricter one, so a list does not ask for two grades of the same thing.
export const SUPPLIES = [
  { id: 'isopropyl-alcohol-90', label: 'Isopropyl alcohol, 90% or stronger', covers: 'isopropyl-alcohol' },
  { id: 'isopropyl-alcohol', label: 'Isopropyl alcohol' },
  { id: 'cotton-pipe-cleaners', label: 'Cotton pipe cleaners' },
  { id: 'cotton-swabs', label: 'Cotton swabs' },
  { id: 'soft-toothbrush', label: 'Soft toothbrush' },
  { id: 'soft-brush', label: 'Soft brush' },
  { id: 'soft-cloth', label: 'Soft cloth' },
  { id: 'clean-cloth', label: 'Clean cloth' },
  { id: 'glass-cleaner', label: 'Glass cleaner' },
  { id: 'pace-clock-power-cord', label: 'Power cord supplied with the pace clock' },
  {
    id: 'ist-contact-spray',
    label: 'Ridox Protective Spray (IST HW2112-6S) or equivalent contact spray',
    page: 'equipment/common/accessories/ist-hw2112-6s.md',
  },
  { id: 'dielectric-grease', label: 'Dielectric grease (Dow Corning #111 or similar)' },
  { id: 'strikehold', label: 'Strikehold spray' },
  { id: 'lime-a-way', label: 'Lime-A-Way' },
  { id: 'neutral-detergent', label: 'Neutral or mild detergent' },
  { id: 'detergent-or-chlorine', label: 'Detergent or chlorine' },
  { id: 'aa-batteries', label: 'New AA alkaline batteries' },
  { id: '9v-batteries', label: 'New 9 V batteries' },
  { id: 'd-batteries', label: 'New D alkaline batteries' },
  { id: 'heat-gun', label: 'Heat gun or hair dryer' },
  { id: 'compressed-air-or-fan', label: 'Compressed air or fan' },
  { id: 'st-silicone-b431', label: 'Swiss Timing B 431 silicone paste' },
  { id: 'daktronics-silicone', label: 'Daktronics silicone lubricant (LU-1002)' },
  { id: 'daktronics-brush', label: 'Brass brush for connectors (Daktronics TH-1024 or TH-1025)' },
  { id: 'stainless-tools', label: 'Tools kept for stainless steel' },
  { id: 'paste-car-wax', label: 'Soft paste car wax' },
  { id: 'plastic-scrub-brush', label: 'Plastic-bristle scrub brush' },
  { id: 'spectra-clean', label: 'Spectra Clean stainless cleaner (Spectrum Aquatics)' },
  { id: 'scratch-pad-3m', label: '3M scratch pad' },
  { id: 'spectra-shield', label: 'Spectra Shield coating (Spectrum Aquatics)' },
  { id: 'edge-sealer-3m', label: '3M Edge Sealer' },
  { id: 'wd-40', label: 'WD-40' },
  { id: 'alge-torque-wrench', label: 'Torque wrench' },
  { id: 'voltmeter', label: 'Voltmeter' },
  { id: 'st-buzzer', label: 'Swiss Timing test buzzer' },
  { id: 'st-dynamometer', label: 'Swiss Timing dynamometer' },
  {
    id: 'cts-test-meter',
    label: 'Colorado Time Systems test meter',
    page: 'equipment/swimming/accessories/cts-tpm-d-test-meter.md',
  },
  { id: 'cts-cover-plugs', label: 'QuickConnect cover plugs' },
  { id: 'cts-terminator-plugs', label: 'QuickConnect terminator plugs' },
];

export const SUPPLY_IDS = SUPPLIES.map((s) => s.id);

/** Whether any of these tasks needs anything on the list. */
export function hasSupplies(tasks) {
  return tasks.some((t) => (t.supplies ?? []).length > 0);
}
