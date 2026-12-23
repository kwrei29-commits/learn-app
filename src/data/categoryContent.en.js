// English overlays for lesson content, keyed by "<categoryId>:<moduleId>".
// Only modules listed here are translated; every other module falls back to
// the Indonesian source in categoryContent.js.
export const MODULE_CONTENT_EN = {
  'ipa:biology': {
    materials: [
      {
        title: 'Characteristics of Living Things',
        content: `Living things share these traits:
1. Breathing (respiration)
2. Need food (nutrition)
3. Move
4. Grow and develop
5. Reproduce
6. Respond to stimuli (irritability)
7. Remove waste (excretion)

Non-living things do not have these traits.`,
        tip: 'Remember the 7 traits: B-M-B-T-B-P-M (Indonesian initials).',
      },
      {
        title: 'The Cell: Smallest Unit of Life',
        content: `The cell is the smallest unit that makes up living things.

Cell parts:
• Cell membrane → protection
• Cytoplasm → fluid holding the organelles
• Nucleus → control center
• Mitochondria → produce energy

Plant cells have a cell wall and chloroplasts (for photosynthesis); animal cells do not.`,
        tip: 'Mitochondria = the powerhouse of the cell.',
      },
    ],
    quiz: [
      { q: 'The smallest unit that makes up living things is...', options: ['Tissue', 'Cell', 'Organ', 'Organ system'], answer: 1, explain: 'The cell is the smallest unit of life.' },
      { q: 'The part of the cell that produces energy is...', options: ['Nucleus', 'Mitochondria', 'Membrane', 'Cytoplasm'], answer: 1, explain: 'Mitochondria are the powerhouse of the cell.' },
      { q: 'Which is found in plant cells but not animal cells?', options: ['Nucleus', 'Chloroplast', 'Cytoplasm', 'Membrane'], answer: 1, explain: 'Chloroplasts for photosynthesis exist only in plants.' },
      { q: 'Which is NOT a characteristic of living things?', options: ['Breathing', 'Growing', 'Being box-shaped', 'Reproducing'], answer: 2, explain: 'Shape is not a characteristic of life.' },
      { q: 'The control center of the cell is...', options: ['Nucleus', 'Mitochondria', 'Cell wall', 'Vacuole'], answer: 0, explain: 'The nucleus regulates cell activity.' },
      { q: 'The cell membrane works as...', options: ['A protector & regulator of what enters and leaves', 'An energy producer', 'A control center', 'A water store'], answer: 0, explain: 'The membrane protects and regulates transport.' },
      { q: 'Photosynthesis happens in...', options: ['Chloroplast', 'Nucleus', 'Mitochondria', 'Membrane'], answer: 0, explain: 'Chloroplasts contain chlorophyll.' },
      { q: 'The life characteristic meaning responsive to stimuli is...', options: ['Irritability', 'Respiration', 'Excretion', 'Reproduction'], answer: 0, explain: 'Irritability = sensitivity to stimuli.' },
      { q: 'The process of removing waste is called...', options: ['Excretion', 'Respiration', 'Reproduction', 'Nutrition'], answer: 0, explain: 'Excretion = waste removal.' },
      { q: 'Reproducing is part of...', options: ['Reproduction', 'Respiration', 'Irritability', 'Excretion'], answer: 0, explain: 'Reproduction = making offspring.' },
      { q: 'A group of similar cells forms...', options: ['Tissue', 'Organ', 'Organ system', 'Organism'], answer: 0, explain: 'Cell → tissue → organ → organ system.' },
      { q: 'Cell walls are found in... cells', options: ['Plant', 'Animal', 'Human', 'All'], answer: 0, explain: 'Plant cells have cell walls.' },
      { q: 'The organelle holding cell fluid is...', options: ['Cytoplasm', 'Nucleus', 'Mitochondria', 'Cell wall'], answer: 0, explain: 'Cytoplasm = fluid around organelles.' },
      { q: 'The correct order of life organization is...', options: ['Cell → tissue → organ', 'Organ → cell → tissue', 'Tissue → cell → organ', 'Organ → tissue → cell'], answer: 0, explain: 'Smallest first: cell, tissue, organ.' },
      { q: 'A large vacuole is usually found in... cells', options: ['Plant', 'Animal', 'Human', 'Bacterial'], answer: 0, explain: 'Plant cells have a large vacuole.' },
      { q: 'Chlorophyll works to...', options: ['Absorb light', 'Store water', 'Produce blood', 'Regulate temperature'], answer: 0, explain: 'Chlorophyll absorbs light for photosynthesis.' },
      { q: 'An example of a single-celled organism is...', options: ['Bacteria', 'Human', 'Mango tree', 'Fish'], answer: 0, explain: 'Bacteria are single-celled.' },
      { q: 'The heart is at the level of...', options: ['Organ', 'Cell', 'Tissue', 'Organ system'], answer: 0, explain: 'The heart is an organ.' },
      { q: 'Breathing in living things is called...', options: ['Respiration', 'Excretion', 'Reproduction', 'Irritability'], answer: 0, explain: 'Respiration = breathing process.' },
      { q: 'Plants make food through...', options: ['Photosynthesis', 'Respiration', 'Excretion', 'Reproduction'], answer: 0, explain: 'Photosynthesis uses light, water and CO₂.' },
    ],
  },
};
