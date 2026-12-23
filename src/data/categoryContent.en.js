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
  'ipa:human-body': {
    materials: [
      {
        title: 'Digestive System',
        content: `Digestive system order:
1. Mouth → teeth chew, saliva digests
2. Esophagus → carries food
3. Stomach → digests with acid
4. Small intestine → absorbs nutrients
5. Large intestine → absorbs water
6. Anus → removes waste

Enzyme in the mouth: amylase (breaks down carbohydrates).`,
        tip: 'Order: Mouth → Esophagus → Stomach → Small intestine → Large intestine.',
      },
      {
        title: 'Respiratory System',
        content: `Respiratory system order:
1. Nose → filters air
2. Throat (trachea)
3. Bronchus → branches into the lungs
4. Lungs → exchange oxygen & carbon dioxide
5. Alveolus → site of gas exchange

We inhale O₂ and exhale CO₂.`,
        tip: 'Alveolus = gas exchange site in the lungs.',
      },
    ],
    quiz: [
      { q: 'The organ that absorbs nutrients is...', options: ['Stomach', 'Small intestine', 'Large intestine', 'Esophagus'], answer: 1, explain: 'The small intestine absorbs nutrients.' },
      { q: 'Gas exchange in the lungs happens in...', options: ['Bronchus', 'Trachea', 'Alveolus', 'Nose'], answer: 2, explain: 'The alveolus handles O₂/CO₂ exchange.' },
      { q: 'The amylase enzyme in the mouth breaks down...', options: ['Protein', 'Fat', 'Carbohydrates', 'Water'], answer: 2, explain: 'Amylase breaks down carbohydrates.' },
      { q: 'The correct digestion order is...', options: ['Mouth → Stomach → Esophagus', 'Mouth → Esophagus → Stomach', 'Stomach → Mouth → Intestine', 'Intestine → Stomach → Mouth'], answer: 1, explain: 'Food passes the esophagus before the stomach.' },
      { q: 'The gas we inhale when breathing is...', options: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'], answer: 1, explain: 'We inhale oxygen (O₂).' },
      { q: 'The gas we exhale when breathing is...', options: ['Oxygen', 'Carbon dioxide', 'Helium', 'Hydrogen'], answer: 1, explain: 'We exhale CO₂.' },
      { q: 'The first organ in the respiratory system is...', options: ['Nose', 'Lungs', 'Stomach', 'Heart'], answer: 0, explain: 'Air enters through the nose.' },
      { q: 'The function of teeth is...', options: ['Chewing food', 'Absorbing water', 'Producing oxygen', 'Pumping blood'], answer: 0, explain: 'Teeth grind food into smaller pieces.' },
      { q: 'The stomach digests food with the help of...', options: ['Acid', 'Salt water', 'Oxygen', 'Light'], answer: 0, explain: 'The stomach uses stomach acid.' },
      { q: 'The organ that absorbs water during digestion is...', options: ['Large intestine', 'Small intestine', 'Stomach', 'Mouth'], answer: 0, explain: 'The large intestine absorbs water.' },
      { q: 'The trachea is...', options: ['The throat', 'The lungs', 'The stomach', 'The kidney'], answer: 0, explain: 'Trachea = windpipe/throat.' },
      { q: 'O₂ and CO₂ are exchanged in...', options: ['Alveolus', 'Esophagus', 'Stomach', 'Mouth'], answer: 0, explain: 'The alveolus is the gas exchange site.' },
      { q: 'The organ that pumps blood around the body is...', options: ['Heart', 'Lungs', 'Stomach', 'Kidney'], answer: 0, explain: 'The heart pumps blood.' },
      { q: 'The kidneys work to...', options: ['Filter blood & form urine', 'Digest food', 'Inhale air', 'Pump blood'], answer: 0, explain: 'Kidneys filter waste into urine.' },
      { q: 'The stomach enzyme that digests protein is...', options: ['Pepsin', 'Amylase', 'Lipase', 'Ptialin'], answer: 0, explain: 'Pepsin breaks down protein.' },
      { q: 'The main respiratory organ is...', options: ['Lungs', 'Heart', 'Stomach', 'Kidney'], answer: 0, explain: 'The lungs handle gas exchange.' },
      { q: 'The liver produces...', options: ['Bile', 'Oxygen', 'Urine', 'Saliva'], answer: 0, explain: 'Bile helps digest fat.' },
      { q: 'Digestion starts in...', options: ['Mouth', 'Stomach', 'Small intestine', 'Esophagus'], answer: 0, explain: 'The mouth chews and starts digestion.' },
      { q: 'The skin works as...', options: ['Body protection', 'A blood pump', 'A food digester', 'An oxygen producer'], answer: 0, explain: 'The skin protects from the outside.' },
      { q: 'The muscles that let us move are called...', options: ['Skeletal muscles', 'Heart muscle', 'Smooth muscles', 'Eye muscles'], answer: 0, explain: 'Skeletal muscles attach to bones.' },
    ],
  },
  'ipa:energy-force': {
    materials: [
      {
        title: 'Sources of Energy',
        content: `Renewable energy sources (never run out):
• Sun → solar energy
• Wind → electricity generation
• Water → hydropower
• Biomass → from plants

Non-renewable energy sources (can run out):
• Petroleum
• Coal
• Natural gas

Saving energy = protecting the environment.`,
        tip: 'Renewable = always available; non-renewable = can run out.',
      },
    ],
    quiz: [
      { q: 'Which is renewable energy?', options: ['Coal', 'Petroleum', 'Sun', 'Natural gas'], answer: 2, explain: 'The Sun is always available.' },
      { q: 'Hydropower uses... energy', options: ['Wind', 'Water', 'Solar', 'Biomass'], answer: 1, explain: 'PLTA = hydropower plant.' },
      { q: 'An example of non-renewable energy is...', options: ['Wind', 'Sun', 'Coal', 'Water'], answer: 2, explain: 'Coal can run out.' },
      { q: 'Saving energy aims to...', options: ['Speed up damage', 'Protect the environment', 'Increase pollution', 'Waste electricity'], answer: 1, explain: 'Saving energy protects the environment.' },
      { q: 'Solar panels turn sunlight into...', options: ['Chemical energy', 'Electrical energy', 'Sound energy', 'Nuclear energy'], answer: 1, explain: 'Solar panels produce electricity.' },
      { q: 'An example of renewable energy is...', options: ['Wind', 'Coal', 'Petroleum', 'Natural gas'], answer: 0, explain: 'Wind is always available.' },
      { q: 'A wind power plant is called...', options: ['PLTB', 'PLTA', 'PLTS', 'PLTU'], answer: 0, explain: 'PLTB = wind power plant.' },
      { q: 'PLTS uses... energy', options: ['Solar', 'Water', 'Wind', 'Coal'], answer: 0, explain: 'PLTS = solar power plant.' },
      { q: 'Non-renewable energy will...', options: ['Run out', 'Increase', 'Last forever', 'Become renewable'], answer: 0, explain: 'Its sources are limited.' },
      { q: 'Biomass comes from...', options: ['Plants', 'Stone', 'Metal', 'Wind'], answer: 0, explain: 'Biomass = organic/plant material.' },
      { q: 'An example of renewable water energy is...', options: ['PLTA', 'PLTU', 'PLTG', 'PLTN'], answer: 0, explain: 'PLTA = hydropower.' },
      { q: 'Leaving lights on when unused is...', options: ['Wasting energy', 'Saving', 'Renewable', 'Efficient'], answer: 0, explain: 'That wastes electricity.' },
      { q: 'Heat from inside the Earth is called...', options: ['Geothermal', 'Solar', 'Wind', 'Biomass'], answer: 0, explain: 'Geothermal = Earth heat.' },
      { q: 'Gasoline comes from...', options: ['Petroleum', 'Wind', 'Sun', 'Water'], answer: 0, explain: 'Gasoline is refined from petroleum.' },
      { q: 'The biggest energy source for Earth is...', options: ['The Sun', 'The Moon', 'Coal', 'Wind'], answer: 0, explain: 'The Sun is the main source.' },
      { q: 'PLTA stands for...', options: ['Hydropower plant', 'Wind lamp plant', 'Water power saver', 'Water electrical center'], answer: 0, explain: 'PLTA = Pembangkit Listrik Tenaga Air.' },
      { q: 'Unused lights should be...', options: ['Turned off', 'Turned on', 'Left on', 'Added'], answer: 0, explain: 'Turning lights off saves energy.' },
      { q: 'Wind energy is used by...', options: ['Wind turbines', 'Solar panels', 'Dams', 'Furnaces'], answer: 0, explain: 'Wind turbines convert wind into energy.' },
      { q: 'Natural gas is a... energy source', options: ['Non-renewable', 'Renewable', 'Eternal', 'Free'], answer: 0, explain: 'Natural gas can run out.' },
      { q: 'Solar panels are placed on roofs to...', options: ['Capture sunlight', 'Hold rain', 'Store water', 'Reflect wind'], answer: 0, explain: 'Solar panels capture sunlight.' },
    ],
  },
  'sains:experiments': {
    materials: [
      {
        title: 'Volcano Experiment',
        content: `Tools & materials:
• Baking soda
• Vinegar
• Food coloring
• Small container

Steps:
1. Put baking soda in the container
2. Add coloring
3. Slowly pour vinegar
4. Foam erupts like a volcano!

Explanation: vinegar (acid) + baking soda (base) produces CO₂ gas that forms the foam.`,
        tip: 'Do it somewhere easy to clean.',
      },
      {
        title: 'Floating Egg Experiment',
        content: `Tools & materials:
• Egg
• Water
• Salt
• Clear glass

Steps:
1. Fill the glass with water, add the egg → it sinks
2. Add salt while stirring
3. The egg floats!

Explanation: salt makes water denser (higher density), pushing the egg up.`,
        tip: 'The more salt, the easier the egg floats.',
      },
    ],
    quiz: [
      { q: 'The gas produced by vinegar + baking soda is...', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Hydrogen'], answer: 1, explain: 'Acid-base reactions produce CO₂.' },
      { q: 'The egg floats in salt water because...', options: ['The egg is lighter', 'Salt water is denser', 'Salt absorbs the egg', 'The water gets hot'], answer: 1, explain: 'Salt water has higher density.' },
      { q: 'Vinegar is...', options: ['A base', 'An acid', 'Neutral', 'A salt'], answer: 1, explain: 'Vinegar contains acetic acid.' },
      { q: 'Baking soda is...', options: ['Acidic', 'Basic', 'Neutral', 'Metal'], answer: 1, explain: 'Baking soda is a base.' },
      { q: 'Experiments should be done...', options: ['Without supervision', 'In a safe place', 'In bed', 'With dangerous materials'], answer: 1, explain: 'Safety first.' },
      { q: 'Vinegar + baking soda produces...', options: ['Foam/gas', 'Fire', 'Ice', 'Metal'], answer: 0, explain: 'CO₂ gas forms the foam.' },
      { q: 'The food coloring in the volcano experiment...', options: ['Makes it look nicer', 'Adds gas', 'Makes heat', 'Reduces foam'], answer: 0, explain: 'It is only for visual effect.' },
      { q: 'Salt water is... than plain water', options: ['Denser', 'Less dense', 'The same', 'Zero'], answer: 0, explain: 'Salt increases density.' },
      { q: 'The egg sinks in plain water because...', options: ['It is denser than water', 'Water is denser', 'The egg is hollow', 'The water is too warm'], answer: 0, explain: 'The egg is denser than plain water.' },
      { q: 'Water becomes denser if...', options: ['Salt is added', 'An egg is added', 'It is heated', 'Air is added'], answer: 0, explain: 'Salt raises density.' },
      { q: 'Experiments should be done in a place that is...', options: ['Easy to clean', 'Messy', 'Dark', "The neighbor's house"], answer: 0, explain: 'Safe and easy to clean.' },
      { q: 'Acid + base produces...', options: ['Salt & water (neutralization)', 'Fire', 'Ice', 'Iron'], answer: 0, explain: 'Neutralization yields salt and water.' },
      { q: 'The acid + base reaction is called...', options: ['Neutralization', 'Oxidation', 'Freezing', 'Evaporation'], answer: 0, explain: 'Acid and base neutralize each other.' },
      { q: 'A natural food-coloring alternative is...', options: ['Turmeric', 'Stone', 'Sand', 'Glass'], answer: 0, explain: 'Turmeric gives a natural yellow.' },
      { q: 'After the experiment, tools and materials should be...', options: ['Cleaned & stored', 'Left messy', 'Thrown anywhere', 'Hidden'], answer: 0, explain: 'Tidy up after the experiment.' },
      { q: 'Experiments should be repeated to...', options: ['Ensure consistent results', 'Waste time', 'Add dirt', 'Change the goal'], answer: 0, explain: 'Repetition increases confidence.' },
      { q: 'The variable intentionally changed is called...', options: ['The independent variable', 'The dependent variable', 'The control variable', 'A constant'], answer: 0, explain: 'Independent variable = what the researcher changes.' },
      { q: 'Observations should be...', options: ['Recorded', 'Forgotten', 'Guessed', 'Discarded'], answer: 0, explain: 'Recording makes data analyzable.' },
      { q: 'The more salt, the egg...', options: ['Easier to float', 'Faster to sink', 'Heavier', 'Disappears'], answer: 0, explain: 'Denser water pushes the egg up.' },
    ],
  },
  'sains:discoveries': {
    materials: [
      {
        title: 'Inventions That Changed the World',
        content: `• The wheel → transportation
• Electricity (Michael Faraday) → lighting & technology
• Telephone (Alexander Graham Bell) → long-distance communication
• Light bulb (Thomas Edison) → light at night
• Penicillin (Alexander Fleming) → the first antibiotic
• Internet → global connection

Every invention is born from curiosity and repeated experiments.`,
        tip: 'Big discoveries need many failures.',
      },
    ],
    quiz: [
      { q: 'The inventor of the light bulb is...', options: ['Faraday', 'Edison', 'Bell', 'Fleming'], answer: 1, explain: 'Thomas Edison perfected the light bulb.' },
      { q: 'Penicillin was discovered by...', options: ['Alexander Fleming', 'Isaac Newton', 'Albert Einstein', 'Nikola Tesla'], answer: 0, explain: 'Fleming discovered penicillin (an antibiotic).' },
      { q: 'The telephone was invented by...', options: ['Edison', 'Bell', 'Faraday', 'Newton'], answer: 1, explain: 'Alexander Graham Bell.' },
      { q: 'The invention of the wheel helps with...', options: ['Communication', 'Transportation', 'Lighting', 'Medicine'], answer: 1, explain: 'The wheel revolutionized transport.' },
      { q: 'Big inventions usually come from...', options: ['Luck alone', 'Curiosity & experiments', 'Sleep', 'Memorizing'], answer: 1, explain: 'They need curiosity and experiments.' },
      { q: 'Modern electricity is linked to...', options: ['Michael Faraday', 'Thomas Edison', 'Bell', 'Fleming'], answer: 0, explain: 'Faraday contributed greatly to electricity.' },
      { q: 'Penicillin is a kind of...', options: ['Antibiotic', 'Vitamin', 'Vaccine', 'Drink'], answer: 0, explain: 'Penicillin was the first antibiotic.' },
      { q: 'The internet is useful for...', options: ['Global connection', 'Cooking', 'Lighting', 'Planting'], answer: 0, explain: 'The internet connects the world.' },
      { q: 'The wheel first helped the field of...', options: ['Transportation', 'Medicine', 'Computers', 'Communication'], answer: 0, explain: 'The wheel made movement easier.' },
      { q: 'The impact of the light bulb on life...', options: ['Night activities', 'Flight', 'Voice communication', 'Medicine'], answer: 0, explain: 'Lamps allow activity at night.' },
      { q: 'The telephone changed...', options: ['Long-distance communication', 'Transportation', 'Lighting', 'Agriculture'], answer: 0, explain: 'The telephone revolutionized communication.' },
      { q: 'An important attitude for an inventor is...', options: ['Persistence', 'Boredom', 'Fear of failure', 'Laziness'], answer: 0, explain: 'Invention needs persistence.' },
      { q: 'The discoverer of gravity theory was...', options: ['Isaac Newton', 'Edison', 'Bell', 'Fleming'], answer: 0, explain: 'Newton formulated the law of gravity.' },
      { q: 'Albert Einstein is known for...', options: ['The theory of relativity', 'The light bulb', 'The telephone', 'Penicillin'], answer: 0, explain: 'Relativity is Einstein\'s main contribution.' },
      { q: 'Nikola Tesla contributed a lot to...', options: ['Electricity', 'The telephone', 'Antibiotics', 'The wheel'], answer: 0, explain: 'Tesla developed alternating current.' },
      { q: 'Isaac Newton formulated...', options: ['The law of gravity', 'The light bulb', 'The telephone', 'Penicillin'], answer: 0, explain: 'Newton is known for the law of gravity.' },
      { q: 'Albert Einstein is known for...', options: ['The theory of relativity', 'The light bulb', 'The telephone', 'Penicillin'], answer: 0, explain: 'Relativity is Einstein\'s main contribution.' },
      { q: 'Penicillin is useful for...', options: ['Treating bacterial infections', 'Lighting a house', 'Connecting to the internet', 'Turning a wheel'], answer: 0, explain: 'Penicillin is the first antibiotic.' },
      { q: 'The internet connects...', options: ['The whole world', 'One computer', 'Only one school', 'Only phones'], answer: 0, explain: 'The internet is a global network.' },
    ],
  },
  'sains:technology': {
    materials: [
      {
        title: 'Technology Revolution',
        content: `Technology development:
1. Steam engine → industrial revolution
2. Electricity → modern era
3. Computers → digital era
4. Internet → global connection era
5. AI (artificial intelligence) → automation era

AI is a program that can learn from data, like voice assistants and video recommendations.`,
        tip: 'Technology evolves from simple to smart.',
      },
    ],
    quiz: [
      { q: 'AI stands for...', options: ['Automatic Internet', 'Artificial Intelligence', 'Advanced Input', 'Auto Information'], answer: 1, explain: 'AI = Artificial Intelligence.' },
      { q: 'The industrial revolution began with...', options: ['Computers', 'The steam engine', 'The internet', 'AI'], answer: 1, explain: 'The steam engine triggered the industrial revolution.' },
      { q: 'An example of AI use is...', options: ['Voice assistants', 'A regular door lock', 'A candle', 'A bicycle'], answer: 0, explain: 'Voice assistants use AI.' },
      { q: 'The internet connects...', options: ['Only one computer', 'Computers worldwide', 'Only phones', 'Only printers'], answer: 1, explain: 'The internet is a global network.' },
      { q: 'Technology is evolving toward...', options: ['Simpler', 'Smarter & automatic', 'Slower', 'Bigger'], answer: 1, explain: 'The trend is smart & automated.' },
      { q: 'The era after the internet is called the era of...', options: ['Global connection', 'Steam engines', 'Electricity', 'Stone'], answer: 0, explain: 'The internet is the global connection era.' },
      { q: 'AI learns from...', options: ['Data', 'Water', 'Wind', 'Soil'], answer: 0, explain: 'AI learns from data.' },
      { q: 'Computers bring us to the... era', options: ['Digital', 'Industrial', 'Stone', 'Steam'], answer: 0, explain: 'Computers = the digital era.' },
      { q: 'An example of modern communication technology is...', options: ['Smartphones', 'Candles', 'Wooden wheels', 'Hoes'], answer: 0, explain: 'Phones enable modern communication.' },
      { q: 'Automation means...', options: ['Done by automatic machines', 'Done manually', 'Not done', 'Done by animals'], answer: 0, explain: 'Automation = automatic processes.' },
      { q: 'Electricity opened the way to the... era', options: ['Modern', 'Stone', 'Steam', 'Early farming'], answer: 0, explain: 'Electricity drove the modern era.' },
      { q: 'YouTube video recommendations use...', options: ['AI', 'Steam engines', 'Wheels', 'Magnets'], answer: 0, explain: 'Recommendations use AI.' },
      { q: 'Smartphones combine the functions of...', options: ['Communication, camera, computer', 'Only a phone', 'Only a camera', 'Only a calculator'], answer: 0, explain: 'Smartphones are multifunctional.' },
      { q: 'The internet enables communication...', options: ['Fast, worldwide', 'Only locally', 'Only by letter', 'Without devices'], answer: 0, explain: 'The internet is fast global communication.' },
      { q: 'Robots in factories are an application of...', options: ['Automation', 'Manual work', 'Tradition', 'Nature'], answer: 0, explain: 'Robots automate work.' },
      { q: 'Artificial intelligence is also called...', options: ['AI', 'HTML', 'CSS', 'SQL'], answer: 0, explain: 'AI = Artificial Intelligence.' },
      { q: 'An example of communication technology is...', options: ['Phones', 'Hoes', 'Candles', 'Chairs'], answer: 0, explain: 'Phones enable communication.' },
      { q: 'The steam engine triggered...', options: ['The industrial revolution', 'The internet revolution', 'The AI era', 'The electricity era'], answer: 0, explain: 'Steam started the industrial revolution.' },
      { q: 'AI can learn from...', options: ['Data', 'Water', 'Soil', 'Wind'], answer: 0, explain: 'AI is trained with data.' },
    ],
  },
  'sains:astronomy': {
    materials: [
      {
        title: 'Getting to Know the Universe',
        content: `• Star → a giant ball of gas that emits light (the Sun)
• Galaxy → a collection of billions of stars (the Milky Way)
• Nebula → a cloud of gas & dust where stars are born
• Black hole → extremely strong gravity
• Light year → the distance light travels in 1 year (±9.46 trillion km)

The universe is estimated to be ±13.8 billion years old.`,
        tip: 'A light year measures DISTANCE, not time.',
      },
    ],
    quiz: [
      { q: 'The galaxy where Earth is located is...', options: ['Andromeda', 'The Milky Way', 'Sombrero', 'Triangulum'], answer: 1, explain: 'Earth is in the Milky Way galaxy.' },
      { q: 'A light year measures...', options: ['Time', 'Distance', 'Temperature', 'Mass'], answer: 1, explain: 'A light year is a unit of distance.' },
      { q: 'The nearest star to Earth is...', options: ['Sirius', 'The Sun', 'Polaris', 'Alpha Centauri'], answer: 1, explain: 'The Sun is the nearest star.' },
      { q: 'The gas cloud where stars are born is called...', options: ['Nebula', 'Galaxy', 'Comet', 'Asteroid'], answer: 0, explain: 'Nebula = cloud of gas & dust.' },
      { q: 'The age of the universe is estimated at...', options: ['4.5 billion years', '13.8 billion years', '1 billion years', '100 billion years'], answer: 1, explain: '±13.8 billion years.' },
      { q: 'A star is...', options: ['A ball of gas that emits light', 'A spinning rock', 'A small planet', 'An artificial satellite'], answer: 0, explain: 'Stars are glowing balls of gas.' },
      { q: 'The Milky Way is...', options: ['A galaxy', 'A planet', 'A star', 'A comet'], answer: 0, explain: 'The Milky Way is our galaxy.' },
      { q: 'A black hole has...', options: ['Extremely strong gravity', 'Bright light', 'Water', 'Life'], answer: 0, explain: 'Its gravity is extremely strong.' },
      { q: '1 light year is about...', options: ['9.46 trillion km', '1 km', '300 km', '1 million km'], answer: 0, explain: '±9.46 trillion km.' },
      { q: 'A galaxy is a collection of...', options: ['Billions of stars', 'Several houses', 'Only planets', 'Table dust'], answer: 0, explain: 'Galaxies contain billions of stars.' },
      { q: 'The Sun is a type of celestial body called...', options: ['Star', 'Planet', 'Comet', 'Asteroid'], answer: 0, explain: 'The Sun is a star.' },
      { q: 'Distances between stars are often measured in...', options: ['Light years', 'Meters', 'Kilograms', 'Seconds'], answer: 0, explain: 'Light years suit huge distances.' },
      { q: 'Planets in our solar system orbit...', options: ['The Sun', 'The Moon', 'Earth', 'Mars'], answer: 0, explain: 'The Sun is the center of the solar system.' },
      { q: 'A nebula is...', options: ['A cloud of gas & dust', 'A planet', 'A dense star', 'A satellite'], answer: 0, explain: 'Nebula = cloud of gas and dust.' },
      { q: 'A black hole can form from...', options: ['A collapsing star', 'A small planet', 'A comet', 'Table dust'], answer: 0, explain: 'A massive collapsing star can form a black hole.' },
      { q: 'The Sun is a celestial body of type...', options: ['Star', 'Planet', 'Comet', 'Asteroid'], answer: 0, explain: 'The Sun is a star.' },
      { q: 'The Milky Way is a...', options: ['Galaxy', 'Planet', 'Star', 'Comet'], answer: 0, explain: 'The Milky Way is a galaxy.' },
      { q: 'The nearest galaxy to the Milky Way is...', options: ['Andromeda', 'Sombrero', 'Triangulum', 'The Sun'], answer: 0, explain: 'Andromeda is the nearest large galaxy.' },
      { q: 'Star color indicates...', options: ['Its temperature', 'Its name', 'Its exact age', 'Its weight'], answer: 0, explain: 'Star color relates to temperature.' },
    ],
  },
  'sains:environment': {
    materials: [
      {
        title: 'Protecting the Environment',
        content: `Environmental problems:
• Air pollution → vehicle & factory smoke
• Water pollution → waste into rivers
• Plastic waste → hard to decompose

How to help:
1. Throw trash in the bin
2. Reduce single-use plastic
3. Plant trees (reforestation)
4. Save electricity & water
5. Use public transport

3R: Reduce, Reuse, Recycle.`,
        tip: '3R = Reduce, Reuse, Recycle.',
      },
    ],
    quiz: [
      { q: '3R is...', options: ['Reduce, Reuse, Recycle', 'Read, Run, Rest', 'Red, Run, Race', 'Rain, River, Rock'], answer: 0, explain: 'Reduce, Reuse, Recycle.' },
      { q: 'Plastic waste is hard to decompose because...', options: ['It is too small', 'It takes a very long time', 'It is colored', 'It is light'], answer: 1, explain: 'Plastic takes hundreds of years.' },
      { q: 'Reforestation means...', options: ['Cutting trees', 'Planting trees again', 'Burning forests', 'Paving roads'], answer: 1, explain: 'Reforestation = replanting trees.' },
      { q: 'An example of water pollution is...', options: ['Factory smoke', 'Waste into a river', 'Loud noise', 'Trash on the street'], answer: 1, explain: 'River waste pollutes water.' },
      { q: 'Saving electricity is an effort to...', options: ['Damage the environment', 'Protect the environment', 'Increase pollution', 'Waste energy'], answer: 1, explain: 'Saving power cuts emissions.' },
      { q: 'Reduce means...', options: ['Using less', 'Reusing', 'Recycling', 'Throwing away'], answer: 0, explain: 'Reduce = use less.' },
      { q: 'Reuse means...', options: ['Using again', 'Using less', 'Recycling', 'Burning'], answer: 0, explain: 'Reuse = use again.' },
      { q: 'Recycle means...', options: ['Reprocessing', 'Using less', 'Reusing', 'Burying'], answer: 0, explain: 'Recycle = process into new items.' },
      { q: 'Vehicle smoke causes... pollution', options: ['Air', 'Water', 'Soil', 'Noise'], answer: 0, explain: 'Smoke = air pollution.' },
      { q: 'Planting trees helps...', options: ['Absorb CO₂', 'Increase pollution', 'Reduce oxygen', 'Heat the Earth'], answer: 0, explain: 'Trees absorb carbon dioxide.' },
      { q: 'Public transport helps...', options: ['Reduce emissions', 'Add smoke', 'Waste energy', 'Damage roads'], answer: 0, explain: 'Fewer private cars → lower emissions.' },
      { q: 'Plastic waste should be...', options: ['Recycled', 'Dumped in rivers', 'Burned carelessly', 'Thrown into the sea'], answer: 0, explain: 'Recycling is more eco-friendly.' },
      { q: 'Cutting forests carelessly can cause...', options: ['Floods & erosion', 'Clean air', 'Fertile soil', 'Regular rain'], answer: 0, explain: 'Bare forests → floods and erosion.' },
      { q: 'Dumping trash into rivers causes...', options: ['Floods & pollution', 'Clean water', 'More fish', 'Clear rivers'], answer: 0, explain: 'Trash clogs the flow and pollutes water.' },
      { q: 'Noise pollution comes from...', options: ['Vehicle & machine noise', 'Shady trees', 'Clear water', 'Fresh air'], answer: 0, explain: 'Loud vehicle/machine noise = noise pollution.' },
      { q: 'Organic waste can become...', options: ['Compost', 'Iron', 'Plastic', 'Glass'], answer: 0, explain: 'Organic waste becomes compost.' },
      { q: 'Reducing single-use plastic is part of...', options: ['Reduce', 'Reuse', 'Recycle', 'Replace'], answer: 0, explain: 'Reduce = use less.' },
      { q: 'Trees produce...', options: ['Oxygen', 'Plastic', 'Gasoline', 'Iron'], answer: 0, explain: 'Trees produce oxygen.' },
      { q: 'Air pollution can cause...', options: ['Breathing problems', 'Sharper sight', 'A stronger body', 'Clean water'], answer: 0, explain: 'Dirty air harms breathing.' },
    ],
  },
  'sains:science-facts': {
    materials: [
      {
        title: 'Amazing Science Facts',
        content: `• Honey never spoils — it can last thousands of years.
• Octopuses have 3 hearts and blue blood.
• Lightning is hotter than the surface of the Sun.
• Human fingerprints are unique, even in identical twins.
• Water is the only natural substance that exists in 3 states on Earth.
• Human bones are stronger than concrete (for the same weight).`,
        tip: 'Science is full of surprises — always ask "why?".',
      },
    ],
    quiz: [
      { q: 'The creature with 3 hearts is...', options: ['Octopus', 'Cat', 'Fish', 'Bird'], answer: 0, explain: 'Octopuses have 3 hearts.' },
      { q: 'The color of octopus blood is...', options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 1, explain: 'Octopus blood is blue (hemocyanin).' },
      { q: 'The substance that naturally exists in 3 states on Earth is...', options: ['Iron', 'Water', 'Gold', 'Oxygen'], answer: 1, explain: 'Water: solid, liquid, gas.' },
      { q: 'Lightning is hotter than...', options: ['Ice', 'The surface of the Sun', 'Boiling water', 'A candle flame'], answer: 1, explain: 'Lightning can exceed the Sun\'s surface.' },
      { q: 'Honey can last...', options: ['1 day', '1 year', 'Thousands of years', '1 hour'], answer: 2, explain: 'Honey can last thousands of years.' },
      { q: 'The number of octopus hearts is...', options: ['1', '2', '3', '4'], answer: 2, explain: 'Octopuses have 3 hearts.' },
      { q: 'Human fingerprints...', options: ['Are unique to each person', 'Are all the same', 'Do not exist', 'Are only on feet'], answer: 0, explain: 'Fingerprints are unique, even in identical twins.' },
      { q: 'Human bone, for the same weight, is stronger than...', options: ['Concrete', 'Wood', 'Glass', 'Paper'], answer: 0, explain: 'Bone is stronger than concrete per weight.' },
      { q: 'Water can be solid, liquid and gas. Its gas form is called...', options: ['Ice', 'Vapor', 'Dew', 'Snow'], answer: 1, explain: 'Gaseous water = vapor.' },
      { q: 'The blood color of vertebrates is generally...', options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 0, explain: 'Vertebrate blood is red from hemoglobin.' },
      { q: 'Lightning can be hotter than...', options: ['The surface of the Sun', 'Ice', 'Water', 'Wind'], answer: 0, explain: 'Lightning temperature can exceed the Sun\'s surface.' },
      { q: 'Honey does not spoil because...', options: ['Low moisture & antibacterial properties', 'It comes from plants', 'It is yellow', 'It is sweet'], answer: 0, explain: 'Its composition inhibits microbes.' },
      { q: 'The fastest land animal is...', options: ['Cheetah', 'Horse', 'Cat', 'Elephant'], answer: 0, explain: 'Cheetahs run extremely fast.' },
      { q: 'The number of bones in an adult human is...', options: ['206', '100', '300', '500'], answer: 0, explain: 'Adults have 206 bones.' },
      { q: 'The largest planet in the solar system is...', options: ['Jupiter', 'Earth', 'Mars', 'Venus'], answer: 0, explain: 'Jupiter is the largest planet.' },
      { q: 'The speed of light is about...', options: ['300,000 km/s', '300 km/h', '3,000 km/min', '30 km/s'], answer: 0, explain: 'Light is ±300,000 km per second.' },
      { q: 'The largest animal on Earth is...', options: ['Blue whale', 'Elephant', 'Orca', 'Shark'], answer: 0, explain: 'The blue whale is the largest animal.' },
      { q: 'The highest mountain in the world is...', options: ['Everest', 'Semeru', 'Fuji', 'Kilimanjaro'], answer: 0, explain: 'Everest is ±8,848 m.' },
      { q: 'Humans need oxygen to...', options: ['Breathe', 'See colors', 'Hear', 'Touch'], answer: 0, explain: 'Oxygen is used for respiration.' },
    ],
  },
  'informatika:computer-basics': {
    materials: [
      {
        title: 'What Is a Computer?',
        content: `A computer is a machine that takes input, processes data, produces output, and stores information.

The computer work cycle:
1. Input → keyboard, mouse, camera
2. Process → the CPU handles data
3. Output → monitor, speaker, printer
4. Storage → HDD, SSD, flash drive

A computer only runs the instructions (programs) humans give it.`,
        tip: 'Remember: Input → Process → Output → Store.',
      },
      {
        title: 'Hardware and Software',
        content: `Hardware = the physical parts you can touch.
• CPU (the computer's brain)
• RAM (temporary memory)
• Motherboard (main board)
• Monitor, keyboard, mouse

Software = programs that run the hardware.
• Operating systems (Windows, Linux, macOS, Android)
• Applications (browser, editor, games)

Hardware cannot be used without software.`,
        tip: 'Hardware = things, Software = instructions.',
      },
    ],
    quiz: [
      { q: 'The part called the computer "brain" is...', options: ['RAM', 'CPU', 'Monitor', 'Keyboard'], answer: 1, explain: 'The CPU processes all instructions.' },
      { q: 'Which is hardware?', options: ['Windows', 'Microsoft Word', 'RAM', 'Google Chrome'], answer: 2, explain: 'RAM is a physical component.' },
      { q: 'The correct computer work order is...', options: ['Output → Input → Process', 'Input → Process → Output', 'Process → Output → Input', 'Store → Process → Input'], answer: 1, explain: 'Input is processed, then output is produced.' },
      { q: 'Software that manages hardware is called...', options: ['An application', 'An operating system', 'Firmware', 'A driver'], answer: 1, explain: 'The OS manages hardware and apps.' },
      { q: 'An example of an operating system is...', options: ['Photoshop', 'Linux', 'Chrome', 'Excel'], answer: 1, explain: 'Linux is an operating system.' },
      { q: 'RAM is...', options: ['Software', 'Hardware', 'An operating system', 'An application'], answer: 1, explain: 'RAM is a physical component.' },
      { q: 'The main function of the CPU is...', options: ['Displaying images', 'Processing instructions', 'Storing files permanently', 'Printing documents'], answer: 1, explain: 'The CPU executes program instructions.' },
      { q: 'Temporary memory that disappears when the computer turns off is...', options: ['SSD', 'HDD', 'RAM', 'Flash drive'], answer: 2, explain: 'RAM is volatile.' },
      { q: 'An input device is...', options: ['Monitor', 'Printer', 'Keyboard', 'Speaker'], answer: 2, explain: 'The keyboard enters data.' },
      { q: 'An output device is...', options: ['Mouse', 'Monitor', 'Keyboard', 'Scanner'], answer: 1, explain: 'The monitor shows output.' },
      { q: 'An example of permanent storage is...', options: ['RAM', 'SSD', 'CPU', 'Cache'], answer: 1, explain: 'SSD stores data permanently.' },
      { q: 'Hardware without software...', options: ['Works normally', 'Cannot be used', 'Is faster', 'Becomes software'], answer: 1, explain: 'Hardware needs software to run.' },
      { q: 'Microsoft Word is...', options: ['Hardware', 'An operating system', 'An application', 'A network'], answer: 2, explain: 'Word is a word processor app.' },
      { q: 'An example of a mobile device with an OS is...', options: ['Android', 'Motherboard', 'RAM', 'Monitor'], answer: 0, explain: 'Android is a phone operating system.' },
      { q: 'The device that stores data temporarily while a program runs is...', options: ['RAM', 'Monitor', 'Keyboard', 'Printer'], answer: 0, explain: 'RAM holds temporary data.' },
      { q: 'A bit is...', options: ['The smallest data unit', 'An app name', 'A monitor type', 'A keyboard part'], answer: 0, explain: 'A bit is 0 or 1.' },
      { q: '1 byte = ... bits', options: ['8', '4', '16', '2'], answer: 0, explain: 'One byte is 8 bits.' },
      { q: 'CPU stands for...', options: ['Central Processing Unit', 'Computer Power Unit', 'Central Program User', 'Control Panel Unit'], answer: 0, explain: 'CPU = Central Processing Unit.' },
      { q: 'A mouse is a... device', options: ['Input', 'Output', 'Storage', 'Network'], answer: 0, explain: 'The mouse sends commands to the computer.' },
      { q: 'Software is divided into...', options: ['Operating systems & applications', 'Hardware & RAM', 'Monitors & CPUs', 'Input & output'], answer: 0, explain: 'Software = OS + applications.' },
    ],
  },
  'informatika:networking': {
    materials: [
      {
        title: 'Networking Basics',
        content: `A computer network connects devices so they can communicate and share data.

Types of networks:
• LAN (Local Area Network) → a small network, e.g. school/home
• WAN (Wide Area Network) → a wide network, e.g. the internet
• WLAN → wireless network (Wi-Fi)

An IP address is a device's "house number" on a network. Example: 192.168.1.1`,
        tip: 'LAN = local, WAN = wide. The internet is the biggest WAN.',
      },
    ],
    quiz: [
      { q: 'LAN stands for...', options: ['Large Area Network', 'Local Area Network', 'Long Access Network', 'Link Area Node'], answer: 1, explain: 'LAN = Local Area Network.' },
      { q: 'The internet is a... network', options: ['LAN', 'WAN', 'PAN', 'MAN'], answer: 1, explain: 'The internet is a WAN.' },
      { q: 'An IP address works as...', options: ['A username', 'A device identity number on a network', 'A Wi-Fi password', 'A cable type'], answer: 1, explain: 'IP identifies devices on a network.' },
      { q: 'Wi-Fi is a... network', options: ['Wired', 'Wireless', 'Satellite', 'Fiber optic'], answer: 1, explain: 'Wi-Fi = WLAN = wireless.' },
      { q: 'An example of an IP address is...', options: ['www.google.com', '192.168.1.1', 'user@mail.com', 'C:/folder'], answer: 1, explain: 'IP addresses are dotted numbers.' },
      { q: 'WAN stands for...', options: ['Wireless Area Network', 'Wide Area Network', 'Web Area Node', 'Wired Access Network'], answer: 1, explain: 'WAN = Wide Area Network.' },
      { q: 'The device that connects a network to the internet is called...', options: ['Router', 'Printer', 'Monitor', 'Keyboard'], answer: 0, explain: 'A router directs data between networks.' },
      { q: 'Wi-Fi uses... as its medium', options: ['Copper cable', 'Radio waves', 'Fiber optic', 'Water'], answer: 1, explain: 'Wi-Fi is wireless via radio waves.' },
      { q: 'Internet speed is usually measured in...', options: ['Mbps', 'Kg', 'Lux', 'Hz'], answer: 0, explain: 'Mbps = megabits per second.' },
      { q: '"www.example.com" is a...', options: ['IP address', 'Domain name', 'MAC address', 'Phone number'], answer: 1, explain: 'It is a domain name, resolved by DNS to an IP.' },
      { q: 'DNS works to...', options: ['Translate domain names to IP', 'Delete files', 'Add RAM', 'Print documents'], answer: 0, explain: 'DNS = the internet phone book.' },
      { q: 'An example of a local network at home/school is...', options: ['LAN', 'WAN', 'Internet', 'Satellite'], answer: 0, explain: 'LAN covers a small area.' },
      { q: 'A device that sends data on a network is called...', options: ['Network device', 'Monitor', 'Speaker', 'Mouse'], answer: 0, explain: 'Routers, switches and access points are network devices.' },
      { q: 'A computer network is used to...', options: ['Communicate & share data', 'Print colors', 'Add battery', 'Cool the computer'], answer: 0, explain: 'Its main purpose is communication and sharing.' },
      { q: 'The cable connecting a computer to a network is called...', options: ['Network cable', 'Charger cable', 'HDMI cable', 'Audio cable'], answer: 0, explain: 'LAN cables connect devices.' },
      { q: 'IP stands for...', options: ['Internet Protocol', 'Internal Program', 'Input Process', 'Internet Page'], answer: 0, explain: 'IP = Internet Protocol.' },
      { q: 'A server is...', options: ['A computer providing services', 'A network cable', 'A monitor screen', 'A printer'], answer: 0, explain: 'Servers answer client requests.' },
      { q: 'A client is...', options: ['A device requesting services', 'An internet provider', 'A power cable', 'A data storage place'], answer: 0, explain: 'The client asks, the server serves.' },
      { q: 'HTTP is used to...', options: ['Access web pages', 'Print documents', 'Add RAM', 'Calculate numbers'], answer: 0, explain: 'HTTP transfers web pages.' },
      { q: 'A modem works to...', options: ['Connect to the internet', 'Show images', 'Store files', 'Print'], answer: 0, explain: 'A modem connects devices to the internet.' },
    ],
  },
  'informatika:programming': {
    materials: [
      {
        title: 'Variables and Data Types',
        content: `A variable is a container for storing values.

JavaScript example:
let name = "Budi";      // string (text)
let age = 15;           // number
let passed = true;      // boolean (true/false)

Rule: variable names cannot start with a digit or contain spaces.`,
        tip: 'Use clear variable names: "studentAge" is better than "x".',
      },
      {
        title: 'Branches and Loops',
        content: `Branching (if/else) → choose a path based on a condition.
if (score >= 75) {
  console.log("Passed");
} else {
  console.log("Not passed");
}

Loop (for) → repeat commands.
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
Output: 1 2 3 4 5`,
        tip: 'if = choice, for = repetition.',
      },
    ],
    quiz: [
      { q: 'A variable is...', options: ['A container for values', 'A print command', 'A network type', 'An input device'], answer: 0, explain: 'Variables store values/data.' },
      { q: 'The data type "true" or "false" is called...', options: ['String', 'Number', 'Boolean', 'Array'], answer: 2, explain: 'Boolean is only true/false.' },
      { q: 'The if command is used to...', options: ['Repeat', 'Choose based on a condition', 'Store data', 'Delete files'], answer: 1, explain: 'if creates conditional branches.' },
      { q: 'The result of for (let i = 1; i <= 3; i++) console.log(i) is...', options: ['1 2 3', '0 1 2', '1 2', '3 2 1'], answer: 0, explain: 'The loop runs from 1 to 3.' },
      { q: 'The correct variable name is...', options: ['1name', 'name student', 'studentName', 'name-student'], answer: 2, explain: 'No spaces/hyphens and it does not start with a digit.' },
      { q: 'The data type for text is...', options: ['Number', 'String', 'Boolean', 'Array'], answer: 1, explain: 'String stores text.' },
      { q: 'The value 42 is of type...', options: ['String', 'Number', 'Boolean', 'Object'], answer: 1, explain: '42 is a number.' },
      { q: 'The result of if (5 > 3) { "A" } else { "B" } is...', options: ['A', 'B', 'AB', 'error'], answer: 0, explain: '5 > 3 is true, so "A".' },
      { q: 'A for loop is used to...', options: ['Repeat commands', 'Choose a condition', 'Store data', 'Delete a variable'], answer: 0, explain: 'for repeats a block of code.' },
      { q: 'The operator to compare equality is...', options: ['=', '==', '+', '!'], answer: 1, explain: '== compares values.' },
      { q: 'let age = 15; age is...', options: ['A variable name', 'A string value', 'A boolean value', 'A function'], answer: 0, explain: 'age is the variable name.' },
      { q: 'console.log("Hello") will...', options: ['Show Hello', 'Delete Hello', 'Store Hello', 'Error'], answer: 0, explain: 'console.log prints to the console.' },
      { q: 'Boolean only has the values...', options: ['0 and 1', 'true and false', 'text', 'random numbers'], answer: 1, explain: 'Boolean = true/false.' },
      { q: 'Functions in programming are useful to...', options: ['Group reusable code', 'Add color', 'Enlarge the screen', 'Delete the internet'], answer: 0, explain: 'Functions = reusable code.' },
      { q: 'The value sent to a function is called...', options: ['Parameter/argument', 'Global variable', 'Loop', 'Condition'], answer: 0, explain: 'Arguments are passed when calling a function.' },
      { q: 'Strings are usually wrapped in...', options: ['Quotes', 'Curly braces', 'Colons', 'Hyphens'], answer: 0, explain: 'Strings are written between quotes.' },
      { q: 'The + operator on numbers means...', options: ['Addition', 'Text join', 'Subtraction', 'Division'], answer: 0, explain: 'On numbers, + adds.' },
      { q: 'A loop runs while the condition is...', options: ['True', 'False', 'Empty', 'Stopped'], answer: 0, explain: 'The loop continues while true.' },
      { q: 'if/else chooses based on...', options: ['A condition', 'Color', 'File size', 'Variable name'], answer: 0, explain: 'Branching depends on a condition.' },
      { q: 'Arrays are used to store...', options: ['Many values', 'A single number', 'Images', 'Internet connections'], answer: 0, explain: 'Arrays hold a collection of values.' },
    ],
  },
  'informatika:web-basics': {
    materials: [
      {
        title: 'HTML Structure',
        content: `HTML is the skeleton of a web page.

<!DOCTYPE html>
<html>
  <head>
    <title>My First Web</title>
  </head>
  <body>
    <h1>Hello World</h1>
    <p>This is my first paragraph.</p>
  </body>
</html>

Important tags: <h1> heading, <p> paragraph, <img> image, <a> link.`,
        tip: 'Every opening tag needs a closing tag: <p> ... </p>.',
      },
      {
        title: 'CSS Basics',
        content: `CSS controls how a page looks.

p {
  color: blue;
  font-size: 18px;
}

• color → text color
• font-size → font size
• background → background
• margin → outer spacing
• padding → inner spacing

CSS can be written inside <style> or a separate file.`,
        tip: 'CSS selects elements then applies rules: selector { property: value; }.',
      },
    ],
    quiz: [
      { q: 'HTML is...', options: ['A programming language', 'The skeleton of a web page', 'An operating system', 'A database'], answer: 1, explain: 'HTML forms the page structure.' },
      { q: 'The tag for the main heading is...', options: ['<p>', '<h1>', '<a>', '<img>'], answer: 1, explain: '<h1> is the main heading.' },
      { q: 'CSS is used to...', options: ['Control appearance', 'Store data', 'Calculate', 'Send email'], answer: 0, explain: 'CSS controls style/appearance.' },
      { q: 'The CSS property for text color is...', options: ['background', 'color', 'margin', 'padding'], answer: 1, explain: 'color sets text color.' },
      { q: 'The tag to create a link is...', options: ['<link>', '<a>', '<p>', '<h1>'], answer: 1, explain: '<a href="..."> creates a link.' },
      { q: 'The tag to show an image is...', options: ['<img>', '<image>', '<pic>', '<photo>'], answer: 0, explain: '<img src="..."> shows an image.' },
      { q: 'The tag for a paragraph is...', options: ['<p>', '<h1>', '<a>', '<div>'], answer: 0, explain: '<p> = paragraph.' },
      { q: 'CSS is written in the format...', options: ['selector { property: value; }', 'property = selector', '<css>value</css>', 'value: selector'], answer: 0, explain: 'Format: selector { property: value; }.' },
      { q: 'The CSS property for inner spacing is...', options: ['margin', 'padding', 'border', 'display'], answer: 1, explain: 'Padding = inner spacing; margin = outer.' },
      { q: 'The CSS property for outer spacing is...', options: ['margin', 'padding', 'color', 'font'], answer: 0, explain: 'Margin = outer spacing.' },
      { q: 'HTML files usually have the extension...', options: ['.html', '.css', '.js', '.txt'], answer: 0, explain: 'HTML pages use .html.' },
      { q: 'CSS files usually have the extension...', options: ['.html', '.css', '.js', '.png'], answer: 1, explain: 'Styles live in .css files.' },
      { q: 'The purpose of <head> in HTML is...', options: ['Page display content', 'Page information (title, meta)', 'Storing images', 'Showing paragraphs'], answer: 1, explain: 'head holds page info like <title>.' },
      { q: 'The element that needs no closing tag is...', options: ['<p>', '<h1>', '<img>', '<div>'], answer: 2, explain: '<img> is a void (self-closing) tag.' },
      { q: 'The src attribute on <img> contains...', options: ['The image address', 'The text color', 'The font size', 'The page title'], answer: 0, explain: 'src points to the image location.' },
      { q: 'HTML stands for...', options: ['HyperText Markup Language', 'High Text Machine Language', 'Hyper Tool Multi Language', 'Home Text Markup Layout'], answer: 0, explain: 'HTML = HyperText Markup Language.' },
      { q: 'CSS stands for...', options: ['Cascading Style Sheets', 'Computer Style System', 'Creative Style Source', 'Color Style Sheet'], answer: 0, explain: 'CSS = Cascading Style Sheets.' },
      { q: 'The href attribute belongs to the tag...', options: ['<a>', '<p>', '<h1>', '<img>'], answer: 0, explain: 'href is used on links <a>.' },
      { q: 'The CSS property for background is...', options: ['background', 'color', 'margin', 'padding'], answer: 0, explain: 'background sets the background.' },
      { q: 'CSS files are linked with the tag...', options: ['<link>', '<a>', '<img>', '<p>'], answer: 0, explain: '<link rel="stylesheet"> connects CSS.' },
    ],
  },
  'informatika:algorithms': {
    materials: [
      {
        title: 'What Is an Algorithm?',
        content: `An algorithm is a logical sequence of steps to solve a problem.

Example: making tea:
1. Prepare a glass and tea
2. Boil water
3. Put tea in the glass
4. Pour hot water
5. Wait 3 minutes
6. Tea is ready

Algorithm traits: clear, ordered, finite, and produces a solution.`,
        tip: 'A good algorithm can be followed by others without confusion.',
      },
      {
        title: 'Boolean Logic',
        content: `Boolean logic uses true and false values.

• AND → true if ALL are true. (true AND true = true)
• OR → true if ANY is true. (true OR false = true)
• NOT → flips the value. (NOT true = false)

Example: "I pass if score ≥ 75 AND attendance ≥ 90%."`,
        tip: 'AND = strict (all must be true), OR = loose (one is enough).',
      },
    ],
    quiz: [
      { q: 'An algorithm is...', options: ['A sequence of steps to solve a problem', 'A computer type', 'A programming language', 'An input device'], answer: 0, explain: 'An algorithm is a logical solution sequence.' },
      { q: 'true AND false = ...', options: ['true', 'false', 'sometimes', 'error'], answer: 1, explain: 'AND needs all true.' },
      { q: 'true OR false = ...', options: ['true', 'false', 'sometimes', 'error'], answer: 0, explain: 'OR needs one true.' },
      { q: 'NOT true = ...', options: ['true', 'false', 'true and false', 'nothing'], answer: 1, explain: 'NOT flips the value.' },
      { q: 'A good algorithm trait is...', options: ['Messy', 'Clear and ordered', 'Infinite', 'Without steps'], answer: 1, explain: 'It must be clear and ordered.' },
      { q: 'false AND true = ...', options: ['true', 'false', 'sometimes', 'error'], answer: 1, explain: 'AND needs all true.' },
      { q: 'false OR true = ...', options: ['true', 'false', 'sometimes', 'error'], answer: 0, explain: 'OR needs one true.' },
      { q: 'NOT false = ...', options: ['true', 'false', 'error', 'sometimes'], answer: 0, explain: 'NOT flips the value.' },
      { q: 'true AND true = ...', options: ['true', 'false', 'error', 'sometimes'], answer: 0, explain: 'Both true → true.' },
      { q: 'false OR false = ...', options: ['true', 'false', 'error', 'sometimes'], answer: 1, explain: 'None true → false.' },
      { q: 'An algorithm must be finite, meaning...', options: ['It has an end', 'It never finishes', 'It is very long', 'It is messy'], answer: 0, explain: 'Finite = limited steps and an end.' },
      { q: 'Algorithm steps should be...', options: ['Random', 'Ordered', 'Removed', 'Secret'], answer: 1, explain: 'Steps must be in logical order.' },
      { q: 'A flowchart is...', options: ['A diagram of an algorithm flow', 'A computer type', 'A programming language', 'A database'], answer: 0, explain: 'Flowcharts show logic flow.' },
      { q: '"I pass if score ≥ 75 AND attendance ≥ 90%". With score 80 and attendance 80%, I...', options: ['Pass', 'Do not pass', 'Might pass', 'Error'], answer: 1, explain: 'Attendance 80% < 90% → AND fails.' },
      { q: '"I pass if score ≥ 75 AND attendance ≥ 90%". With score 80 and attendance 95%, I...', options: ['Pass', 'Do not pass', 'Might pass', 'Error'], answer: 0, explain: 'Both conditions met → pass.' },
      { q: 'An everyday algorithm example is...', options: ['A cooking recipe', 'Paint color', 'A street name', 'A song title'], answer: 0, explain: 'A recipe is an ordered sequence.' },
      { q: 'Sorting numbers is called...', options: ['Sorting', 'Searching', 'Looping', 'Coding'], answer: 0, explain: 'Sorting = ordering.' },
      { q: 'Finding data in a list is called...', options: ['Searching', 'Sorting', 'Printing', 'Saving'], answer: 0, explain: 'Searching = lookup.' },
      { q: 'The sequence 3, 1, 2 sorted ascending becomes...', options: ['1, 2, 3', '3, 2, 1', '2, 1, 3', '1, 3, 2'], answer: 0, explain: 'Ascending from smallest.' },
      { q: 'The diamond symbol in a flowchart means...', options: ['Decision', 'Process', 'Input', 'End'], answer: 0, explain: 'Diamond = branch/decision.' },
    ],
  },
  'informatika:database': {
    materials: [
      {
        title: 'Introduction to Databases',
        content: `A database is an organized collection of data that can be accessed quickly.

Key terms:
• Table → data in rows & columns
• Row → one data item/record
• Column → one kind of information
• Primary Key → unique identifier column

Student table example:
| id | name | class |
| 1  | Budi | 7A    |
| 2  | Sari | 7B    |`,
        tip: 'Imagine a table like a spreadsheet: rows = data, columns = attributes.',
      },
    ],
    quiz: [
      { q: 'A database is...', options: ['An organized collection of data', 'A monitor type', 'A programming language', 'An operating system'], answer: 0, explain: 'A database stores structured data.' },
      { q: 'One data item in a table is called...', options: ['Column', 'Row/record', 'File', 'Folder'], answer: 1, explain: 'One item = one row/record.' },
      { q: 'A Primary Key works as...', options: ['Table color', 'A unique identifier for each data item', 'Database name', 'Table size'], answer: 1, explain: 'Primary keys are unique per row.' },
      { q: 'A column in a table represents...', options: ['One kind of information', 'One user', 'One file', 'One computer'], answer: 0, explain: 'Columns are attributes.' },
      { q: 'An example of a database is...', options: ['MySQL', 'Photoshop', 'Windows', 'Chrome'], answer: 0, explain: 'MySQL is a database system.' },
      { q: 'Rows and columns together in a database are called...', options: ['Table', 'File', 'Folder', 'Application'], answer: 0, explain: 'Data lives in tables.' },
      { q: 'The SQL command to retrieve data is...', options: ['SELECT', 'DELETE', 'UPDATE', 'DROP'], answer: 0, explain: 'SELECT retrieves data.' },
      { q: 'The SQL command to add data is...', options: ['INSERT', 'SELECT', 'DELETE', 'ALTER'], answer: 0, explain: 'INSERT adds rows.' },
      { q: 'The SQL command to modify data is...', options: ['UPDATE', 'SELECT', 'INSERT', 'CREATE'], answer: 0, explain: 'UPDATE changes data.' },
      { q: 'The SQL command to delete data is...', options: ['DELETE', 'SELECT', 'INSERT', 'UPDATE'], answer: 0, explain: 'DELETE removes data.' },
      { q: 'A primary key must be...', options: ['Unique', 'Repeatable', 'Empty', 'Colored'], answer: 0, explain: 'Primary keys are unique per row.' },
      { q: 'A spreadsheet is similar to...', options: ['A database table', 'A monitor', 'A keyboard', 'A router'], answer: 0, explain: 'Rows and columns resemble a DB table.' },
      { q: 'An example of data in a student table is...', options: ['Budi, 7A', 'Column', 'Primary key', 'Database'], answer: 0, explain: 'One row holds one student\'s data.' },
      { q: 'Relations between tables usually use...', options: ['Foreign key', 'Color', 'Font size', 'Image'], answer: 0, explain: 'Foreign keys link tables.' },
      { q: 'The SQL command to create a table is...', options: ['CREATE', 'SELECT', 'DELETE', 'INSERT'], answer: 0, explain: 'CREATE TABLE makes a table.' },
      { q: 'SQL is used to...', options: ['Manage databases', 'Draw', 'Print', 'Play video'], answer: 0, explain: 'SQL is a database query language.' },
      { q: 'A relational database stores data in...', options: ['Tables', 'Images', 'Videos', 'Songs'], answer: 0, explain: 'Relational data lives in tables.' },
      { q: 'A primary key cannot be...', options: ['Duplicated', 'Numeric', 'Text', 'Short'], answer: 0, explain: 'Primary keys must be unique.' },
      { q: 'SELECT * retrieves...', options: ['All columns', 'One column', 'Nothing', 'Only the first row'], answer: 0, explain: '* means all columns.' },
      { q: 'The SQL command to drop a table is...', options: ['DROP TABLE', 'SELECT', 'INSERT', 'UPDATE'], answer: 0, explain: 'DROP TABLE removes a table.' },
    ],
  },
  'bahasa-inggris:vocabulary': {
    quiz: [
      { q: 'What does "read" mean?', options: ['Write', 'Read', 'Run', 'Drink'], answer: 1, explain: '"Read" means to look at and understand text.' },
      { q: 'The right greeting for the morning is...', options: ['Good night', 'Good afternoon', 'Good morning', 'Good evening'], answer: 2, explain: 'Good morning is used in the morning.' },
      { q: 'The word "friend" means...', options: ['Teacher', 'Friend', 'Family', 'Neighbor'], answer: 1, explain: 'Friend = a person you like and know well.' },
      { q: 'Which is a verb?', options: ['Chair', 'Happy', 'Study', 'Water'], answer: 2, explain: 'Study is a verb (an action).' },
      { q: 'The opposite of "hot" is...', options: ['Big', 'Cold', 'Fast', 'New'], answer: 1, explain: 'Hot (warm) is the opposite of cold.' },
      { q: '"Thank you" means...', options: ['Excuse me', 'Sorry', 'Thanks', 'You are welcome'], answer: 2, explain: 'Thank you expresses gratitude.' },
      { q: 'The word "difficult" means...', options: ['Easy', 'Fast', 'Hard', 'New'], answer: 2, explain: 'Difficult = hard, the opposite of easy.' },
      { q: 'Choose the correct meaning of "buy".', options: ['Sell', 'Purchase', 'Make', 'Carry'], answer: 1, explain: 'Buy = purchase (sell is the opposite).' },
      { q: 'The word "expensive" means...', options: ['Cheap', 'Costly', 'Fast', 'Heavy'], answer: 1, explain: 'Expensive = costly, the opposite of cheap.' },
      { q: 'Choose the noun.', options: ['Run', 'Beautiful', 'Table', 'Quickly'], answer: 2, explain: 'Table is a noun (a thing).' },
      { q: 'The opposite of "open" is...', options: ['Close', 'Start', 'Push', 'Lift'], answer: 0, explain: 'Open is the opposite of close.' },
      { q: '"Goodbye" is used when...', options: ['Meeting', 'Parting', 'Eating', 'Sleeping'], answer: 1, explain: 'Goodbye is said when leaving.' },
      { q: 'The word "always" means...', options: ['Never', 'Sometimes', 'Always', 'Often'], answer: 2, explain: 'Always = every time.' },
      { q: 'Which is an adjective?', options: ['Happy', 'Sing', 'Book', 'Slowly'], answer: 0, explain: 'Happy describes something (adjective).' },
      { q: '"I am hungry" means...', options: ['I am thirsty', 'I am hungry', 'I am tired', 'I am angry'], answer: 1, explain: 'Hungry = wanting food (thirsty = wanting drink).' },
      { q: 'The word "teacher" means...', options: ['Student', 'Doctor', 'Teacher', 'Farmer'], answer: 2, explain: 'A teacher teaches.' },
      { q: 'Choose the meaning of "borrow".', options: ['Borrow', 'Lend', 'Buy', 'Throw'], answer: 0, explain: 'Borrow = take and use temporarily (lend = give).' },
      { q: 'The opposite of "before" is...', options: ['After', 'Again', 'Already', 'Around'], answer: 0, explain: 'Before is the opposite of after.' },
      { q: 'The word "cheap" means...', options: ['Expensive', 'Inexpensive', 'Fast', 'Heavy'], answer: 1, explain: 'Cheap = low price, the opposite of expensive.' },
      { q: 'The word "fast" means...', options: ['Slow', 'Quick', 'Strong', 'Long'], answer: 1, explain: 'Fast = quick, the opposite of slow.' },
      { q: 'Choose the pronoun.', options: ['They', 'Run', 'Happy', 'Table'], answer: 0, explain: 'They is a pronoun (replaces a noun).' },
      { q: 'The opposite of "big" is...', options: ['Small', 'Tall', 'Cold', 'Old'], answer: 0, explain: 'Big is the opposite of small.' },
      { q: 'The word "listen" means...', options: ['See', 'Hear', 'Speak', 'Write'], answer: 1, explain: 'Listen = pay attention to sound.' },
    ],
  },
  'bahasa-inggris:grammar': {
    quiz: [
      { q: 'The correct sentence is...', options: ['She eat rice', 'She eats rice', 'She eating rice', 'She ate rice every day'], answer: 1, explain: 'The subject She takes verb+s: eats.' },
      { q: 'Choose the correct article: ___ apple', options: ['a', 'an', 'the', '—'], answer: 1, explain: '"Apple" starts with a vowel sound, so use "an".' },
      { q: '___ sun rises in the east.', options: ['A', 'An', 'The', 'Some'], answer: 2, explain: 'A unique/one-of-a-kind thing takes "the".' },
      { q: 'I ___ to school every day.', options: ['go', 'goes', 'going', 'gone'], answer: 0, explain: 'The subject I takes the base form "go".' },
      { q: 'The basic English sentence structure is...', options: ['V-S-O', 'S-V-O', 'O-V-S', 'S-O-V'], answer: 1, explain: 'Basic pattern: Subject - Verb - Object.' },
      { q: 'Choose the correct article: ___ hour', options: ['a', 'an', 'the', 'some'], answer: 1, explain: '"Hour" starts with a vowel sound (silent h), so "an".' },
      { q: 'She ___ football every Sunday.', options: ['play', 'plays', 'playing', 'played'], answer: 1, explain: 'The subject She → verb+s: plays.' },
      { q: 'They ___ students.', options: ['is', 'am', 'are', 'be'], answer: 2, explain: 'The subject They takes "are".' },
      { q: 'I have ___ cat. ___ cat is white.', options: ['a / The', 'an / A', 'the / A', 'a / An'], answer: 0, explain: 'First "a" (new), then "the" (already specific).' },
      { q: 'Choose the correct sentence for the subject "He".', options: ['He go to school', 'He goes to school', 'He going to school', 'He gone school'], answer: 1, explain: 'He → goes (verb+s).' },
      { q: '___ book on the table is mine.', options: ['A', 'An', 'The', 'Some'], answer: 2, explain: 'Something already specific takes "the".' },
      { q: 'We ___ English now.', options: ['study', 'studies', 'are studying', 'studied'], answer: 2, explain: '"Now" → present continuous: are studying.' },
      { q: 'In "I eat rice", the object is...', options: ['I', 'eat', 'rice', 'none'], answer: 2, explain: 'The object receives the action: rice.' },
      { q: 'He ___ not like coffee.', options: ['do', 'does', 'is', 'are'], answer: 1, explain: 'The subject He takes "does" in negatives.' },
      { q: 'The article "an" is used before words starting with...', options: ['A consonant sound', 'A vowel sound', 'A capital letter', 'A number'], answer: 1, explain: '"an" for vowel sounds: an apple, an hour.' },
      { q: 'Choose the correct article: ___ umbrella', options: ['a', 'an', 'the', 'some'], answer: 1, explain: '"Umbrella" starts with a vowel sound → an.' },
      { q: 'My sister ___ to music every night.', options: ['listen', 'listens', 'listening', 'listened'], answer: 1, explain: 'My sister (she) → listens.' },
      { q: 'We ___ happy today.', options: ['is', 'am', 'are', 'be'], answer: 2, explain: 'The subject We takes "are".' },
      { q: '___ students in the class are smart.', options: ['A', 'An', 'The', 'Some'], answer: 2, explain: 'A specific group takes "the".' },
      { q: 'I ___ a student.', options: ['is', 'am', 'are', 'be'], answer: 1, explain: 'The subject I takes "am".' },
    ],
  },
  'bahasa-inggris:tenses': {
    quiz: [
      { q: 'She ___ a book right now.', options: ['reads', 'is reading', 'read', 'reading'], answer: 1, explain: '"Right now" signals present continuous.' },
      { q: 'I ___ to Bali last year.', options: ['go', 'goes', 'went', 'will go'], answer: 2, explain: '"Last year" → simple past (went).' },
      { q: 'They ___ travel next week.', options: ['will', 'are', 'was', 'were'], answer: 0, explain: 'Future: will + V1.' },
      { q: 'Water ___ at 100°C.', options: ['boil', 'boils', 'boiling', 'boiled'], answer: 1, explain: 'General fact → simple present; Water → boils.' },
      { q: 'The V2 form of "eat" is...', options: ['eated', 'eaten', 'ate', 'eating'], answer: 2, explain: 'eat → ate → eaten.' },
      { q: 'I ___ TV when you called.', options: ['watch', 'watched', 'was watching', 'am watching'], answer: 2, explain: 'An ongoing event in the past → past continuous.' },
      { q: 'She has ___ her homework.', options: ['finish', 'finished', 'finishing', 'finishes'], answer: 1, explain: 'Present perfect: has + V3 (finished).' },
      { q: 'They ___ to the beach last weekend.', options: ['go', 'goes', 'went', 'will go'], answer: 2, explain: '"Last weekend" → simple past (went).' },
      { q: 'Look! It ___ outside.', options: ['rains', 'rained', 'is raining', 'will rain'], answer: 2, explain: '"Look!" signals something happening now → is raining.' },
      { q: 'He ___ in Jakarta since 2020.', options: ['lives', 'lived', 'has lived', 'will live'], answer: 2, explain: '"Since" → present perfect: has lived.' },
      { q: 'Tomorrow we ___ a test.', options: ['have', 'had', 'will have', 'having'], answer: 2, explain: '"Tomorrow" → future: will have.' },
      { q: 'My father ___ coffee every morning.', options: ['drink', 'drinks', 'drinking', 'drank'], answer: 1, explain: 'Habit → simple present; My father → drinks.' },
      { q: 'They were playing when it ___ to rain.', options: ['start', 'starts', 'started', 'starting'], answer: 2, explain: 'A sudden past event → simple past (started).' },
      { q: 'I have ___ this movie twice.', options: ['see', 'saw', 'seen', 'seeing'], answer: 2, explain: 'Present perfect: have + V3 (seen).' },
      { q: 'She ___ dinner right now.', options: ['cooks', 'cooked', 'is cooking', 'will cook'], answer: 2, explain: '"Right now" → present continuous: is cooking.' },
      { q: 'She ___ TV when I arrived.', options: ['watches', 'was watching', 'is watching', 'will watch'], answer: 1, explain: 'An ongoing past event → was watching.' },
      { q: 'I have ___ my homework.', options: ['do', 'did', 'done', 'doing'], answer: 2, explain: 'Present perfect: have + V3 (done).' },
      { q: 'We ___ to the museum last week.', options: ['go', 'goes', 'went', 'will go'], answer: 2, explain: '"Last week" → simple past (went).' },
      { q: 'Listen! The baby ___ .', options: ['cries', 'cried', 'is crying', 'will cry'], answer: 2, explain: '"Listen!" signals something now → is crying.' },
      { q: 'Next year, I ___ 15 years old.', options: ['am', 'was', 'will be', 'have been'], answer: 2, explain: '"Next year" → future: will be.' },
    ],
  },
  'bahasa-inggris:reading': {
    quiz: [
      { q: 'What time does Andi wake up?', options: ['4 a.m.', '5 a.m.', '6 a.m.', '7 a.m.'], answer: 1, explain: 'Text: "wakes up at 5 a.m."' },
      { q: 'How does Andi go to school?', options: ['By bus', 'By car', 'By bicycle', 'On foot'], answer: 2, explain: 'Text: "goes to school by bicycle".' },
      { q: 'What does Andi do after school?', options: ['Sleeps', 'Helps his mother', 'Plays games', 'Watches TV'], answer: 1, explain: 'Text: "he helps his mother".' },
      { q: 'When does Andi sleep?', options: ['8 p.m.', '9 p.m.', '10 p.m.', '11 p.m.'], answer: 1, explain: 'Text: "sleeping at 9 p.m."' },
      { q: 'The text is about...', options: ["Andi's hobby", "Andi's daily routine", "Andi's school", "Andi's family"], answer: 1, explain: "The text describes Andi's daily routine." },
      { q: 'What does Andi do at 6:30?', options: ['Wakes up', 'Has breakfast', 'Goes to school', 'Sleeps'], answer: 2, explain: 'Text: "At 6:30, he goes to school".' },
      { q: 'How long does Andi study at school?', options: ['Until 1 p.m.', 'Until 3 p.m.', 'Until noon', 'Until 5 p.m.'], answer: 0, explain: 'Text: "He studies until 1 p.m."' },
      { q: 'What does Andi have before going to school?', options: ['Dinner', 'Breakfast', 'Lunch', 'Nothing'], answer: 1, explain: 'Text: "has breakfast" in the morning.' },
      { q: 'Before going to school, Andi...', options: ['Takes a shower', 'Watches TV', 'Cleans his room', 'Cooks breakfast'], answer: 0, explain: 'Text: "He takes a shower and has breakfast."' },
      { q: 'What does Andi do in the evening?', options: ['Plays football', 'Reads a book', 'Studies at school', 'Goes to bed at 7'], answer: 1, explain: 'Text: "In the evening, he reads a book".' },
      { q: 'Which statement is TRUE according to the text?', options: ['Andi goes to school by bus', 'Andi wakes up at 6 a.m.', 'Andi goes to school by bicycle', 'Andi sleeps at 10 p.m.'], answer: 2, explain: 'Text: "goes to school by bicycle".' },
      { q: 'Which activity is NOT mentioned in the text?', options: ['Taking a shower', 'Having breakfast', 'Doing homework', 'Watching TV'], answer: 3, explain: 'Watching TV is not mentioned.' },
      { q: 'The word "homework" means...', options: ['Homework', 'School house', 'Office work', 'Group task'], answer: 0, explain: 'Homework = school assignments done at home.' },
      { q: '"He studies until 1 p.m." means Andi studies...', options: ['Starting at 1', 'Until 1 p.m.', 'For 1 hour', 'At 1 a.m.'], answer: 1, explain: 'Until 1 p.m. = up to 13.00.' },
      { q: 'Andi wakes up at 5 a.m. and sleeps at...', options: ['8 p.m.', '9 p.m.', '10 p.m.', '11 p.m.'], answer: 1, explain: 'Text: "sleeping at 9 p.m."' },
      { q: 'When did Sari go to the park?', options: ['Last Sunday', 'Yesterday', 'Last Monday', 'This morning'], answer: 0, explain: 'Text: "Last Sunday, Sari went to the park".' },
      { q: 'What color was the kite?', options: ['Blue', 'Red', 'Green', 'Yellow'], answer: 1, explain: 'Text: "They flew a red kite."' },
      { q: 'What happened to the kite?', options: ['It flew away', 'It got stuck in a tree', 'It broke', 'It fell in water'], answer: 1, explain: 'Text: "the wind blew it into a tree".' },
      { q: 'Who climbed the tree?', options: ['Sari', 'Her brother', 'Her father', 'A stranger'], answer: 1, explain: 'Text: "Sari\'s brother climbed the tree".' },
      { q: 'How long did they fly the kite?', options: ['Until sunset', 'One hour', 'Until noon', 'All night'], answer: 0, explain: 'Text: "until sunset".' },
    ],
  },
  'bahasa-inggris:listening': {
    quiz: [
      { q: '"Raise your hand" means...', options: ['Lower your hand', 'Lift your hand', 'Clap your hands', 'Wash your hands'], answer: 1, explain: 'Raise = lift.' },
      { q: '"Submit your assignment" means...', options: ['Read the assignment', 'Turn in the assignment', 'Write the assignment', 'Delete the assignment'], answer: 1, explain: 'Submit = turn in.' },
      { q: '"Work in pairs" means working...', options: ['Alone', 'In pairs', 'In a big group', 'At home'], answer: 1, explain: 'Pairs = two people.' },
      { q: '"Listen carefully" means...', options: ['Speak loudly', 'Listen attentively', 'Write quickly', 'Read slowly'], answer: 1, explain: 'Carefully = attentively.' },
      { q: '"Open your book" means...', options: ['Close the book', 'Open the book', 'Put the book away', 'Buy the book'], answer: 1, explain: 'Open = not closed.' },
      { q: '"Take out your notebook" means...', options: ['Take out your notebook', 'Put away your notebook', 'Buy a notebook', 'Burn the notebook'], answer: 0, explain: 'Take out = bring out.' },
      { q: '"Repeat after me" means...', options: ['Repeat after me', 'Leave me', 'Listen to music', 'Write your name'], answer: 0, explain: 'Repeat = say again.' },
      { q: '"Turn to page five" means...', options: ['Open page five', 'Close the book', 'Flip the page', 'Count to five'], answer: 0, explain: 'Turn to page five = go to page five.' },
      { q: '"Pay attention" means...', options: ['Pay money', 'Focus', 'Sleep', 'Play'], answer: 1, explain: 'Pay attention = focus.' },
      { q: '"See you tomorrow" means...', options: ['See you tomorrow', 'See you yesterday', 'Good morning', 'Thank you'], answer: 0, explain: 'A goodbye until tomorrow.' },
      { q: '"How are you?" means...', options: ['How old are you?', 'How are you?', 'Where are you?', 'What is your name?'], answer: 1, explain: 'Asking about someone\'s condition.' },
      { q: '"Excuse me" is usually said when...', options: ['Asking to pass', 'Thanking', 'Being angry', 'Sleeping'], answer: 0, explain: 'Excuse me = pardon me.' },
      { q: '"Speak louder, please" means...', options: ['Speak more slowly', 'Speak louder', 'Stop speaking', 'Just write'], answer: 1, explain: 'Louder = more volume.' },
      { q: '"I don\'t understand" means...', options: ['I understand', 'I do not understand', 'I agree', 'I am hungry'], answer: 1, explain: 'Don\'t understand = no comprehension.' },
      { q: '"Could you repeat that?" means...', options: ['Can you say it again?', 'Can you pay?', 'Can you delete it?', 'Can you show it?'], answer: 0, explain: 'Repeat = say again.' },
      { q: '"Open the window, please" means...', options: ['Please open the window', 'Please close the window', 'Please turn on the light', 'Please clean the table'], answer: 0, explain: 'Open = unclose; window = pane.' },
      { q: '"Close the door" means...', options: ['Open the door', 'Close the door', 'Lock the door', 'Knock on the door'], answer: 1, explain: 'Close = shut; door = entrance.' },
      { q: '"May I come in?" means...', options: ['May I enter?', 'May I leave?', 'I want to go home', 'I have arrived'], answer: 0, explain: 'Come in = enter.' },
      { q: '"Good luck!" is said when...', options: ['Wishing success', 'Parting forever', 'Angry', 'Sleeping'], answer: 0, explain: 'Good luck = wishing success.' },
      { q: '"I am fine, thank you" means...', options: ['I am well, thank you', 'I am sick', 'I am hungry', 'I am busy'], answer: 0, explain: 'Fine = well.' },
    ],
  },
};
