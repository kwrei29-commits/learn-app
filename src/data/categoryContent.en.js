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
  'ipa:physics': {
    materials: [
      {
        title: 'Force and Motion',
        content: `Force is a push or pull that affects an object's motion.

Types of force:
• Muscle force → from human muscles
• Friction → between two surfaces
• Magnetic force → attraction/repulsion of magnets
• Gravity → Earth's downward pull

Newton's First Law: an object at rest stays at rest, and a moving object keeps moving, unless a force acts on it.`,
        tip: 'The bigger the force, the faster the change in motion.',
      },
      {
        title: 'Energy and Its Changes',
        content: `Energy is the ability to do work. Energy cannot be created or destroyed, only transformed (Law of Conservation of Energy).

Forms of energy:
• Kinetic energy → energy of motion
• Potential energy → energy due to position
• Heat energy → from friction/fire
• Electrical energy → from electron flow

Example: a falling ball → potential energy turns into kinetic energy.`,
        tip: 'Remember: energy changes form, it never disappears.',
      },
    ],
    quiz: [
      { q: 'The force that pulls objects downward is...', options: ['Muscle force', 'Friction', 'Gravity', 'Magnetic force'], answer: 2, explain: "Gravity pulls toward Earth's center." },
      { q: 'The energy of a moving object is called...', options: ['Potential energy', 'Kinetic energy', 'Heat energy', 'Electrical energy'], answer: 1, explain: 'Kinetic = energy of motion.' },
      { q: 'The Law of Conservation of Energy states energy...', options: ['Can be destroyed', 'Only changes form', 'Can be created', 'Always disappears'], answer: 1, explain: 'Energy changes form, it is not lost.' },
      { q: 'The force that appears when two surfaces touch is...', options: ['Gravity', 'Magnet', 'Friction', 'Electric'], answer: 2, explain: 'Friction happens between surfaces.' },
      { q: 'A ball falls from a height: potential energy turns into...', options: ['Kinetic energy', 'Chemical energy', 'Sound energy', 'Light energy'], answer: 0, explain: 'Potential → kinetic as it falls.' },
      { q: "Newton's First Law says an object at rest will...", options: ['Stay at rest without a force', 'Move immediately', 'Change mass', 'Disappear'], answer: 0, explain: 'Without a force, it stays at rest.' },
      { q: 'Magnetic force is produced by...', options: ['Magnets', 'Water', 'Light', 'Wind'], answer: 0, explain: 'Magnets attract/repel certain metals.' },
      { q: 'An example of muscle force is...', options: ['Pushing a table', 'Rusting iron', 'Boiling water', 'A lit lamp'], answer: 0, explain: 'Pushing uses muscle force.' },
      { q: 'The SI unit of force is...', options: ['Newton', 'Meter', 'Kilogram', 'Second'], answer: 0, explain: 'Force is measured in Newtons (N).' },
      { q: 'Heat energy is also called...', options: ['Thermal energy', 'Kinetic energy', 'Electrical energy', 'Potential energy'], answer: 0, explain: 'Heat = thermal energy.' },
      { q: 'Electrical energy comes from...', options: ['Electron flow', 'Object motion', 'Object position', 'Friction'], answer: 0, explain: 'Electricity = electron flow.' },
      { q: 'The bigger the force on an object, the change in motion is...', options: ['Bigger', 'Smaller', 'Unchanged', 'Lost'], answer: 0, explain: 'Big force → big change in motion.' },
      { q: 'Friction on a rough surface is...', options: ['Bigger', 'Smaller', 'The same', 'None'], answer: 0, explain: 'Rough surface → more friction.' },
      { q: 'Energy cannot be created or destroyed is the core of...', options: ['The Law of Conservation of Energy', "Newton's First Law", 'The Law of Gravity', "Ohm's Law"], answer: 0, explain: 'Energy only changes form.' },
      { q: 'The SI unit of energy is...', options: ['Joule', 'Newton', 'Meter', 'Kilogram'], answer: 0, explain: 'Energy is measured in Joules (J).' },
      { q: 'Speed is...', options: ['Distance per time', 'Mass per volume', 'Force per area', 'Time per distance'], answer: 0, explain: 'Speed = distance ÷ time.' },
      { q: 'The SI unit of time is...', options: ['Second', 'Meter', 'Newton', 'Joule'], answer: 0, explain: 'Time is measured in seconds.' },
      { q: 'Mass is measured with...', options: ['A balance', 'A thermometer', 'A ruler', 'A stopwatch'], answer: 0, explain: 'A balance measures mass.' },
      { q: "Newton's Second Law is F = ...", options: ['m × a', 'm / a', 'a / m', 'm + a'], answer: 0, explain: 'Force = mass × acceleration.' },
      { q: 'A ball resting on a table has... energy', options: ['Potential', 'Kinetic', 'Electrical', 'Sound'], answer: 0, explain: 'Energy due to position = potential.' },
    ],
  },
  'ipa:chemistry': {
    materials: [
      {
        title: 'Matter and Its Changes',
        content: `Matter is anything that has mass and occupies space.

States of matter: solid, liquid, gas.

Changes in matter:
• Physical change → does not change the substance (ice melting, water boiling)
• Chemical change → produces a new substance (burning paper, rusting iron)

Signs of a chemical change: color change, gas bubbles, precipitate, or heat.`,
        tip: 'If a new substance appears → chemical change.',
      },
      {
        title: 'Atoms and Elements',
        content: `An atom is the smallest part of matter.

Parts of an atom:
• Proton → positive charge (+)
• Electron → negative charge (−)
• Neutron → no charge

An element is a pure substance that cannot be broken down further. Examples: oxygen (O), iron (Fe), gold (Au).`,
        tip: 'Proton (+), Electron (−), Neutron (0).',
      },
    ],
    quiz: [
      { q: 'The part of the atom with a positive charge is...', options: ['Electron', 'Neutron', 'Proton', 'Molecule'], answer: 2, explain: 'Protons are positive.' },
      { q: 'Ice melting is a... change', options: ['Chemical', 'Physical', 'Biological', 'Nuclear'], answer: 1, explain: 'Only the state changes, no new substance.' },
      { q: 'A sign of chemical change is...', options: ['Only shape changes', 'A new substance forms', 'No change', 'Always freezing'], answer: 1, explain: 'Chemical change produces a new substance.' },
      { q: 'The part of the atom with no charge is...', options: ['Proton', 'Electron', 'Neutron', 'Ion'], answer: 2, explain: 'Neutrons are neutral.' },
      { q: 'An example of an element is...', options: ['Water', 'Oxygen', 'Salt', 'Air'], answer: 1, explain: 'Oxygen (O) is an element.' },
      { q: 'The part of the atom with a negative charge is...', options: ['Proton', 'Neutron', 'Electron', 'Molecule'], answer: 2, explain: 'Electrons are negative.' },
      { q: 'Rusting iron is a... change', options: ['Physical', 'Chemical', 'Biological', 'Nuclear'], answer: 1, explain: 'It forms a new substance (rust).' },
      { q: 'Boiling water is a... change', options: ['Physical', 'Chemical', 'Biological', 'Nuclear'], answer: 0, explain: 'Only the state changes, no new substance.' },
      { q: 'The three states of matter are...', options: ['Solid, liquid, gas', 'Hot, cold, warm', 'Hard, soft, liquid', 'Big, small, medium'], answer: 0, explain: 'Solid, liquid and gas.' },
      { q: 'Matter is anything that...', options: ['Has mass & occupies space', 'Shines', 'Moves', 'Has color'], answer: 0, explain: 'Matter has mass and volume.' },
      { q: 'Burning paper is a... change', options: ['Physical', 'Chemical', 'Biological', 'Nuclear'], answer: 1, explain: 'It forms new substances (ash, gas).' },
      { q: 'The atomic nucleus consists of...', options: ['Protons & neutrons', 'Electrons only', 'Protons & electrons', 'Neutrons only'], answer: 0, explain: 'Nucleus = protons + neutrons.' },
      { q: 'An example of a compound is...', options: ['Water (H₂O)', 'Oxygen (O)', 'Iron (Fe)', 'Gold (Au)'], answer: 0, explain: 'Water is made of H and O.' },
      { q: 'A precipitate in a chemical reaction indicates...', options: ['Chemical change', 'Physical change', 'No change', 'Freezing'], answer: 0, explain: 'Precipitate = sign of chemical change.' },
      { q: 'The smallest particle of an element that keeps its properties is...', options: ['Atom', 'Molecule', 'Cell', 'Electron'], answer: 0, explain: 'An atom is the smallest part of an element.' },
      { q: 'A chemical change always produces...', options: ['A new substance', 'White color', 'Water', 'Oxygen gas'], answer: 0, explain: 'Its main sign is a new substance.' },
      { q: 'Ice is the... state of water', options: ['Solid', 'Liquid', 'Gas', 'Plasma'], answer: 0, explain: 'Ice = solid water.' },
      { q: 'Water vapor is the... state', options: ['Gas', 'Solid', 'Liquid', 'Frozen'], answer: 0, explain: 'Vapor = gaseous water.' },
      { q: 'An example of a physical change is...', options: ['Ice melting', 'Burning paper', 'Rusting iron', 'Wood turning to ash'], answer: 0, explain: 'Melting ice creates no new substance.' },
      { q: 'The number of protons determines...', options: ['The element type', 'The color', 'The table weight', 'The room temperature'], answer: 0, explain: 'Proton count defines the element.' },
    ],
  },
  'ipa:solar-system': {
    materials: [
      {
        title: 'Planets of the Solar System',
        content: `The solar system has the Sun at its center and 8 planets:
1. Mercury → closest to the Sun
2. Venus → hottest
3. Earth → the only inhabited one
4. Mars → the red planet
5. Jupiter → largest
6. Saturn → beautiful rings
7. Uranus → blue-green
8. Neptune → farthest

The Sun is a star, the main source of energy.`,
        tip: 'Order from the Sun: Me-Ve-Ea-Ma-Ju-Sa-Ur-Ne.',
      },
    ],
    quiz: [
      { q: 'The planet closest to the Sun is...', options: ['Venus', 'Earth', 'Mercury', 'Mars'], answer: 2, explain: 'Mercury is the closest.' },
      { q: 'The largest planet in the solar system is...', options: ['Saturn', 'Jupiter', 'Earth', 'Neptune'], answer: 1, explain: 'Jupiter is the largest planet.' },
      { q: 'The planet known as the red planet is...', options: ['Venus', 'Mars', 'Mercury', 'Uranus'], answer: 1, explain: 'Mars looks red.' },
      { q: 'The center of the solar system is...', options: ['Earth', 'Moon', 'Sun', 'Jupiter'], answer: 2, explain: 'The Sun is the center.' },
      { q: 'The planet with beautiful rings is...', options: ['Saturn', 'Mars', 'Venus', 'Earth'], answer: 0, explain: 'Saturn is famous for its rings.' },
      { q: 'The hottest planet is...', options: ['Mercury', 'Venus', 'Mars', 'Earth'], answer: 1, explain: 'Venus is hottest due to the greenhouse effect.' },
      { q: 'The farthest planet from the Sun is...', options: ['Neptune', 'Uranus', 'Saturn', 'Jupiter'], answer: 0, explain: 'Neptune is the outermost planet.' },
      { q: 'The Sun is a...', options: ['Planet', 'Star', 'Satellite', 'Comet'], answer: 1, explain: 'The Sun is a star.' },
      { q: 'The only planet inhabited by living things is...', options: ['Mars', 'Venus', 'Earth', 'Jupiter'], answer: 2, explain: 'Earth is the only inhabited one.' },
      { q: "Earth's natural satellite is...", options: ['The Moon', 'The Sun', 'Mars', 'Venus'], answer: 0, explain: 'The Moon orbits Earth.' },
      { q: 'The correct planet order from the Sun is...', options: ['Mercury, Venus, Earth', 'Venus, Mercury, Earth', 'Earth, Venus, Mercury', 'Mercury, Earth, Venus'], answer: 0, explain: 'Me-Ve-Ea...' },
      { q: 'The blue-green planet is...', options: ['Uranus', 'Mars', 'Venus', 'Jupiter'], answer: 0, explain: 'Uranus looks blue-green.' },
      { q: 'The number of planets in the solar system is...', options: ['7', '8', '9', '10'], answer: 1, explain: 'There are 8 planets.' },
      { q: 'A celestial body orbiting a planet is called...', options: ['Satellite', 'Star', 'Galaxy', 'Nebula'], answer: 0, explain: 'Satellites orbit planets.' },
      { q: 'The planet known as the "blue planet" is...', options: ['Earth', 'Mars', 'Venus', 'Mercury'], answer: 0, explain: 'Earth looks blue because of its oceans.' },
      { q: 'The Sun is the main energy source because...', options: ['It emits light & heat', 'It is yellow', 'It is the biggest', 'It is close to Earth'], answer: 0, explain: 'The Sun emits light and heat.' },
      { q: 'Earth moves around...', options: ['The Sun', 'The Moon', 'Mars', 'Jupiter'], answer: 0, explain: 'Earth orbits the Sun.' },
      { q: 'Comets are made of...', options: ['Ice and dust', 'Iron and water', 'Gold', 'Only oxygen gas'], answer: 0, explain: 'Comets are balls of ice and dust.' },
      { q: 'Asteroids are mostly between the orbits of...', options: ['Mars and Jupiter', 'Earth and Mars', 'Venus and Earth', 'Saturn and Uranus'], answer: 0, explain: 'The asteroid belt lies between Mars and Jupiter.' },
      { q: 'Venus is the hottest planet because...', options: ['The greenhouse effect', 'It is closer to the Sun than Mercury', 'It has fire', 'It has many mountains'], answer: 0, explain: 'A thick atmosphere traps heat.' },
    ],
  },
  'ipa:ecosystem': {
    materials: [
      {
        title: 'Ecosystem Components',
        content: `Ecosystem = the relationship between living things and their environment.

Components:
• Biotic (living) → plants, animals, humans
• Abiotic (non-living) → water, soil, air, light

Roles in an ecosystem:
• Producer → plants (make food)
• Consumer → animals (eat)
• Decomposer → bacteria/fungi (break down remains)`,
        tip: 'Producer = plants, Consumer = animals, Decomposer = fungi/bacteria.',
      },
      {
        title: 'Food Chain',
        content: `A food chain shows the flow of energy from producers to consumers.

Example: Rice → Mouse → Snake → Eagle

• Rice = producer
• Mouse = consumer I
• Snake = consumer II
• Eagle = top consumer

If snakes disappear, mice explode in number and rice decreases. This shows ecosystem balance.`,
        tip: 'The arrow means "is eaten by".',
      },
    ],
    quiz: [
      { q: 'Plants in an ecosystem act as...', options: ['Consumer', 'Producer', 'Decomposer', 'Predator'], answer: 1, explain: 'Plants make their own food = producers.' },
      { q: 'An example of a decomposer is...', options: ['Rice', 'Fungus', 'Snake', 'Eagle'], answer: 1, explain: 'Fungi break down remains.' },
      { q: 'Non-living components are called...', options: ['Biotic', 'Abiotic', 'Producer', 'Consumer'], answer: 1, explain: 'Abiotic = non-living (water, soil, air).' },
      { q: 'In "Rice → Mouse → Snake", the mouse is...', options: ['Producer', 'Consumer I', 'Consumer II', 'Decomposer'], answer: 1, explain: 'The mouse eats the producer = consumer I.' },
      { q: 'If snakes disappear from the food chain...', options: ['Rice increases', 'Mice decrease', 'Mice increase', 'No effect'], answer: 2, explain: 'Predator gone → mice increase.' },
      { q: 'Living components of an ecosystem are called...', options: ['Biotic', 'Abiotic', 'Producer', 'Decomposer'], answer: 0, explain: 'Biotic = living components.' },
      { q: 'In "Rice → Mouse → Snake → Eagle", the eagle is...', options: ['Producer', 'Consumer I', 'Consumer II', 'Top consumer'], answer: 3, explain: 'The eagle is at the end of the chain.' },
      { q: 'An example of an abiotic component is...', options: ['Water', 'Fungus', 'Snake', 'Rice'], answer: 0, explain: 'Water is a non-living component.' },
      { q: 'Energy flow in a food chain starts from...', options: ['Producer', 'Consumer', 'Decomposer', 'Eagle'], answer: 0, explain: 'Energy enters through producers.' },
      { q: 'The arrow in a food chain means...', options: ['Eaten by', 'Eats', 'Lives with', 'Friends with'], answer: 0, explain: 'The arrow shows "eaten by".' },
      { q: 'Bacteria and fungi act as...', options: ['Producer', 'Consumer', 'Decomposer', 'Predator'], answer: 2, explain: 'They break down remains.' },
      { q: 'An ecosystem can become unbalanced if...', options: ['One component disappears', 'All components exist', 'Water is enough', 'Plants grow'], answer: 0, explain: 'Losing a component disrupts balance.' },
      { q: 'An ecosystem is the relationship between living things and...', options: ['Their environment', 'Their computer', 'Their teacher', 'Their book'], answer: 0, explain: 'Ecosystem = living things + environment.' },
      { q: 'In "Rice → Mouse → Snake", the mouse eats...', options: ['Rice', 'Snake', 'Eagle', 'Fungus'], answer: 0, explain: 'The mouse eats rice (producer).' },
      { q: 'In "Rice → Mouse → Snake", the snake is...', options: ['Producer', 'Consumer I', 'Consumer II', 'Decomposer'], answer: 2, explain: 'The snake eats the mouse = consumer II.' },
      { q: 'An example of a biotic component is...', options: ['Plants', 'Water', 'Soil', 'Light'], answer: 0, explain: 'Plants are living components.' },
      { q: 'Energy in a food chain comes from...', options: ['The Sun', 'The Moon', 'Wind', 'Soil'], answer: 0, explain: 'The Sun is the main energy source.' },
      { q: 'The top predator in "Rice → Mouse → Snake → Eagle" is...', options: ['Eagle', 'Mouse', 'Rice', 'Snake'], answer: 0, explain: 'The eagle is at the end of the chain.' },
      { q: 'If mice eat all the rice, then snakes...', options: ['Lack food', 'Increase', 'Are unaffected', 'Become producers'], answer: 0, explain: 'Snakes eat mice, which depend on rice.' },
      { q: 'An ecosystem is balanced if...', options: ['All components support each other', 'Only animals exist', 'Only plants exist', 'There are no decomposers'], answer: 0, explain: 'Balance needs all components.' },
    ],
  },
};
