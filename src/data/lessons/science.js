// Science lessons, grades 7-9. Same format as math.js.
export default [
  {
    id: 'science-cells',
    subject: 'science',
    band: 'teen',
    title: 'Cells',
    minutes: 12,
    summary: 'The building blocks of every living thing.',
    cards: [
      {
        title: 'The basic unit of life',
        body: 'Every living thing is made of **cells**, from a single bacterium to a blue whale. **Cell theory** says:\n• All living things are made of one or more cells.\n• The cell is the basic unit of life.\n• New cells come only from existing cells.'
      },
      {
        title: 'Two kinds of cells',
        body: '**Prokaryotic** cells (like bacteria) are small and simple, with **no nucleus**. Their DNA floats in the cell.\n**Eukaryotic** cells (plants, animals, fungi) have a **nucleus** and other parts wrapped in membranes, called **organelles**.',
        tip: 'Pro = "before", karyon = "nucleus". Prokaryotes are "before a nucleus".'
      },
      {
        title: 'Key organelles',
        body: '• **Nucleus**: holds the DNA and controls the cell.\n• **Mitochondria**: release energy from food (cellular respiration).\n• **Ribosomes**: make proteins.\n• **Cell membrane**: controls what goes in and out.\n• **Cytoplasm**: the jelly-like fluid everything sits in.',
        tip: 'Mitochondria are often called the "powerhouse of the cell".'
      },
      {
        title: 'Plant cells vs animal cells',
        body: 'Plant cells have everything animal cells have, plus:\n• a stiff **cell wall** made of cellulose for support\n• **chloroplasts**, where photosynthesis turns sunlight into food\n• a large **central vacuole** that stores water',
        example: 'Why are plants green? Chloroplasts contain chlorophyll, a green pigment.'
      }
    ],
    practice: [
      { q: 'Which organelle holds the cell\'s DNA?', choices: ['Ribosome', 'Nucleus', 'Cell membrane', 'Vacuole'], answer: 1, hint: 'It is the cell\'s control center.', explain: 'The nucleus stores the DNA and controls the cell\'s activities.' },
      { q: 'Which part is found in plant cells but NOT in animal cells?', choices: ['Mitochondria', 'Ribosome', 'Chloroplast', 'Nucleus'], answer: 2, hint: 'Think about what plants do with sunlight.', explain: 'Chloroplasts carry out photosynthesis, which animals cannot do.' },
      { q: 'Bacteria are…', choices: ['eukaryotic', 'prokaryotic', 'not made of cells', 'plants'], answer: 1, hint: 'Do bacteria have a nucleus?', explain: 'Bacteria have no nucleus, so they are prokaryotes.' }
    ],
    quiz: [
      { q: 'What is the main job of the mitochondria?', choices: ['Make proteins', 'Release energy from food', 'Store water', 'Carry out photosynthesis'], answer: 1, explain: 'Mitochondria release energy from food through cellular respiration.' },
      { q: 'Which part controls what enters and leaves the cell?', choices: ['Cell membrane', 'Cell wall', 'Nucleus', 'Chloroplast'], answer: 0, explain: 'The cell membrane is selectively permeable: it lets some things through and blocks others.' },
      { q: 'Ribosomes make…', choices: ['sugar', 'DNA', 'proteins', 'fat'], answer: 2, explain: 'Ribosomes build proteins.' },
      { q: 'Which statement is NOT part of cell theory?', choices: ['All living things are made of cells', 'Cells come from existing cells', 'The cell is the basic unit of life', 'All cells have a nucleus'], answer: 3, explain: 'Prokaryotic cells like bacteria have no nucleus, so this is not part of cell theory.' },
      { q: 'What gives plant cells their stiff support?', choices: ['Cell wall', 'Cytoplasm', 'Ribosomes', 'Mitochondria'], answer: 0, explain: 'The cell wall, made of cellulose, surrounds the membrane and keeps the cell rigid.' }
    ],
    flashcards: [
      { front: 'Cell theory', back: 'All living things are made of cells; the cell is the basic unit of life; cells come from existing cells.' },
      { front: 'Nucleus', back: 'Organelle that holds DNA and controls the cell.' },
      { front: 'Mitochondria', back: 'Release energy from food (cellular respiration).' },
      { front: 'Chloroplast', back: 'Plant organelle where photosynthesis happens.' },
      { front: 'Prokaryote', back: 'A simple cell with no nucleus, like a bacterium.' },
      { front: 'Eukaryote', back: 'A cell with a nucleus and membrane-bound organelles (plants, animals, fungi).' }
    ]
  },

  {
    id: 'science-forces-motion',
    subject: 'science',
    band: 'teen',
    title: 'Forces & motion',
    minutes: 12,
    summary: 'Pushes, pulls and Newton\'s three laws.',
    cards: [
      {
        title: 'What is a force?',
        body: 'A **force** is a push or a pull. Forces have a **size** and a **direction**, and they are measured in **newtons (N)**. Gravity, friction and magnetism are all forces.'
      },
      {
        title: 'Balanced and unbalanced forces',
        body: 'Add up all the forces to get the **net force**.\n• **Balanced** (net force = 0): motion does not change.\n• **Unbalanced**: the object speeds up, slows down or changes direction.',
        example: 'Tug of war: 50 N left and 50 N right → balanced, nobody moves.\n60 N left and 50 N right → net force 10 N left.'
      },
      {
        title: 'Newton\'s three laws',
        body: '**1st (inertia):** an object keeps doing what it\'s doing (staying still or moving steadily) unless a net force acts on it.\n**2nd:** **F = m × a**. More force means more acceleration; more mass means less.\n**3rd:** every action has an **equal and opposite reaction**.',
        tip: 'When you push off a wall in a pool, the wall pushes you back. That\'s the 3rd law.'
      },
      {
        title: 'Speed and friction',
        body: '**Speed = distance ÷ time.** **Friction** is a force that opposes motion between surfaces that touch. It slows things down and turns movement energy into heat.',
        example: 'A runner covers 100 m in 20 s:\n100 ÷ 20 = **5 m/s**'
      }
    ],
    practice: [
      { q: 'What unit is force measured in?', choices: ['Joules', 'Newtons', 'Watts', 'Meters'], answer: 1, hint: 'It is named after the scientist who wrote the three laws of motion.', explain: 'Force is measured in newtons (N), named after Isaac Newton.' },
      { q: 'A car travels 150 km in 3 hours. What is its average speed?', choices: ['50 km/h', '450 km/h', '153 km/h', '30 km/h'], answer: 0, hint: 'Speed = distance ÷ time.', explain: '150 ÷ 3 = 50 km/h.' },
      { q: 'A box is pushed with 10 N to the right and 10 N to the left. The forces are…', choices: ['unbalanced', 'balanced', 'zero newtons each', 'friction'], answer: 1, hint: 'Find the net force.', explain: 'The forces cancel out (net force 0 N), so they are balanced.' }
    ],
    quiz: [
      { q: 'Using F = m × a: a 2 kg ball accelerates at 3 m/s². What force acted on it?', choices: ['5 N', '6 N', '1.5 N', '0.67 N'], answer: 1, explain: 'F = 2 × 3 = 6 N.' },
      { q: 'A passenger lurches forward when a bus suddenly stops. Which law explains this?', choices: ['1st law (inertia)', '2nd law', '3rd law', 'Law of gravity'], answer: 0, explain: 'The passenger\'s body keeps moving forward because of inertia, even though the bus stopped.' },
      { q: 'A rocket pushes gas down and the gas pushes the rocket up. Which law is this?', choices: ['1st law', '2nd law', '3rd law', 'Friction'], answer: 2, explain: 'Action and reaction: equal and opposite forces. That\'s the 3rd law.' },
      { q: 'Which force opposes an object sliding across a surface?', choices: ['Gravity', 'Magnetism', 'Inertia', 'Friction'], answer: 3, explain: 'Friction acts against motion between surfaces in contact.' },
      { q: 'A box has 8 N pushing right and 3 N pushing left. What is the net force?', choices: ['11 N right', '5 N left', '5 N right', '8 N right'], answer: 2, explain: 'Opposite directions subtract: 8 − 3 = 5 N, toward the bigger force (right).' }
    ],
    flashcards: [
      { front: 'Force', back: 'A push or pull with size and direction, measured in newtons (N).' },
      { front: 'Net force', back: 'The total of all forces on an object. If it is zero, forces are balanced.' },
      { front: 'Inertia (1st law)', back: 'Objects keep their motion unless a net force acts on them.' },
      { front: 'Newton\'s 2nd law', back: 'F = m × a (force = mass × acceleration).' },
      { front: 'Newton\'s 3rd law', back: 'Every action has an equal and opposite reaction.' },
      { front: 'Friction', back: 'A force that opposes motion between touching surfaces.' }
    ]
  },

  {
    id: 'science-periodic-table',
    subject: 'science',
    band: 'teen',
    title: 'The periodic table',
    minutes: 12,
    summary: 'Elements, atoms and how the table is organized.',
    cards: [
      {
        title: 'Elements',
        body: 'An **element** is a pure substance made of only one kind of atom. There are **118** known elements. Each has a symbol of one or two letters.',
        example: 'O = oxygen, C = carbon, Na = sodium, Fe = iron, Au = gold',
        tip: 'Some symbols come from Latin names: Na is from natrium, Fe from ferrum, Au from aurum.'
      },
      {
        title: 'Inside an atom',
        body: 'The **nucleus** in the center holds **protons** (positive charge) and **neutrons** (no charge). **Electrons** (negative charge) move around the nucleus.\nThe **atomic number** is the number of protons, and it decides which element an atom is.',
        example: 'Carbon has atomic number 6 → every carbon atom has 6 protons.'
      },
      {
        title: 'Periods and groups',
        body: 'The table is arranged by atomic number.\n• **Rows** are called **periods**.\n• **Columns** are called **groups** (or families). Elements in the same group have **similar properties**.',
        example: 'Group 1 (alkali metals, like sodium) react strongly with water.\nGroup 18 (noble gases, like neon and helium) hardly react at all.'
      },
      {
        title: 'Metals, nonmetals, metalloids',
        body: '• **Metals** (left and middle): shiny, bendable, good **conductors** of heat and electricity.\n• **Nonmetals** (upper right): often gases or brittle solids, poor conductors.\n• **Metalloids** sit along the zig-zag "staircase" line and have some properties of both.'
      }
    ],
    practice: [
      { q: 'What is the symbol for sodium?', choices: ['So', 'S', 'Na', 'Sd'], answer: 2, hint: 'It comes from the Latin name "natrium".', explain: 'Sodium\'s symbol is Na. (S is sulfur.)' },
      { q: 'The atomic number tells you the number of…', choices: ['neutrons', 'protons', 'atoms in a molecule', 'electron shells'], answer: 1, hint: 'It\'s the particle that decides which element an atom is.', explain: 'The atomic number is the number of protons in the nucleus.' },
      { q: 'The columns of the periodic table are called…', choices: ['periods', 'groups', 'rows', 'shells'], answer: 1, hint: 'Rows are periods. Columns are…?', explain: 'Columns are groups (families); rows are periods.' }
    ],
    quiz: [
      { q: 'Which of these is a noble gas?', choices: ['Neon', 'Sodium', 'Oxygen', 'Iron'], answer: 0, explain: 'Neon is in group 18, the noble gases, which are very unreactive.' },
      { q: 'Which element has the symbol Fe?', choices: ['Fluorine', 'Iron', 'Francium', 'Fermium'], answer: 1, explain: 'Fe comes from the Latin "ferrum", meaning iron.' },
      { q: 'Elements in the same group…', choices: ['have similar properties', 'have the same mass', 'are all gases', 'have the same number of neutrons'], answer: 0, explain: 'Elements in a group have similar chemical properties.' },
      { q: 'Carbon\'s atomic number is 6. How many protons does a carbon atom have?', choices: ['12', '3', '6', '14'], answer: 2, explain: 'The atomic number equals the number of protons: 6.' },
      { q: 'Metals are usually…', choices: ['brittle and dull', 'gases at room temperature', 'found on the far right', 'good conductors of electricity'], answer: 3, explain: 'Metals conduct heat and electricity well; that\'s why wires are made of copper.' }
    ],
    flashcards: [
      { front: 'Element', back: 'A pure substance made of one kind of atom. 118 are known.' },
      { front: 'Atomic number', back: 'The number of protons in an atom. It identifies the element.' },
      { front: 'Group', back: 'A column of the periodic table. Members have similar properties.' },
      { front: 'Period', back: 'A row of the periodic table.' },
      { front: 'Noble gases', back: 'Group 18 (helium, neon, argon…). Very unreactive.' },
      { front: 'Alkali metals', back: 'Group 1 (lithium, sodium, potassium…). Very reactive, especially with water.' }
    ]
  },

  {
    id: 'science-earths-layers',
    subject: 'science',
    band: 'teen',
    title: 'Earth\u2019s layers',
    minutes: 12,
    summary: 'From the crust to the inner core.',
    cards: [
      {
        title: 'Four main layers',
        body: 'From the outside in, Earth has four main layers: the **crust**, the **mantle**, the **outer core** and the **inner core**.',
        tip: 'Picture a peach: thin skin (crust), juicy flesh (mantle), hard pit (core).'
      },
      {
        title: 'The crust',
        body: 'The **crust** is the thin, rocky outer layer we live on. **Oceanic crust** under the seas is thinner (about 5–10 km). **Continental crust** is thicker (about 30–70 km).'
      },
      {
        title: 'The mantle',
        body: 'The **mantle** is the **thickest layer**, about 2,900 km deep. It is solid rock, but it is so hot that parts of it flow very slowly, like thick putty. Heat makes the rock rise and sink in slow loops called **convection currents**.'
      },
      {
        title: 'The core and moving plates',
        body: 'The core is mostly **iron and nickel**.\n• The **outer core** is **liquid**. Its moving metal creates Earth\'s **magnetic field**.\n• The **inner core** is about as hot as the Sun\'s surface, yet it is **solid** because of the enormous pressure.\nThe crust and top of the mantle form the **lithosphere**, which is broken into **tectonic plates** that move a few centimeters a year.',
        example: 'Plates move at roughly the speed your fingernails grow.'
      }
    ],
    practice: [
      { q: 'Which is the outermost layer of Earth?', choices: ['Mantle', 'Crust', 'Outer core', 'Inner core'], answer: 1, hint: 'It\'s the layer you are standing on.', explain: 'The crust is the thin outer layer.' },
      { q: 'Which layer is the thickest?', choices: ['Crust', 'Inner core', 'Mantle', 'Outer core'], answer: 2, hint: 'It\'s about 2,900 km deep.', explain: 'The mantle is the thickest layer.' },
      { q: 'Earth\'s core is made mostly of…', choices: ['iron and nickel', 'granite', 'water', 'oxygen'], answer: 0, hint: 'Two metals.', explain: 'The core is mostly iron and nickel.' }
    ],
    quiz: [
      { q: 'Which layer is liquid?', choices: ['Inner core', 'Outer core', 'Crust', 'Lithosphere'], answer: 1, explain: 'The outer core is liquid metal.' },
      { q: 'Why is the inner core solid even though it is extremely hot?', choices: ['It is actually cold', 'It is made of ice', 'The enormous pressure', 'It spins very fast'], answer: 2, explain: 'The pressure from all the layers above squeezes the metal into a solid.' },
      { q: 'What creates Earth\'s magnetic field?', choices: ['Moving liquid metal in the outer core', 'The crust', 'Ocean currents', 'The Moon'], answer: 0, explain: 'Flowing liquid iron in the outer core generates the magnetic field.' },
      { q: 'About how fast do tectonic plates move?', choices: ['1 meter per second', 'A few km per day', 'A few cm per year', 'They never move'], answer: 2, explain: 'Plates move slowly, a few centimeters per year.' },
      { q: 'Which type of crust is thicker?', choices: ['Oceanic', 'Continental', 'They are the same', 'Neither: crust has no thickness'], answer: 1, explain: 'Continental crust (about 30–70 km) is thicker than oceanic crust (about 5–10 km).' }
    ],
    flashcards: [
      { front: 'Crust', back: 'Thin, rocky outer layer. Oceanic crust is thinner than continental crust.' },
      { front: 'Mantle', back: 'Thickest layer: hot rock that flows very slowly.' },
      { front: 'Outer core', back: 'Liquid iron and nickel. Creates Earth\'s magnetic field.' },
      { front: 'Inner core', back: 'Solid iron and nickel, kept solid by huge pressure.' },
      { front: 'Lithosphere', back: 'The crust plus the top of the mantle, broken into tectonic plates.' },
      { front: 'Convection current', back: 'A loop where hot material rises and cooler material sinks, as in the mantle.' }
    ]
  }
]
