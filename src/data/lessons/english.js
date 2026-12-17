// English lessons, grades 7-9. Same format as math.js.
export default [
  {
    id: 'english-essay-structure',
    subject: 'english',
    band: 'teen',
    title: 'Essay structure',
    minutes: 12,
    summary: 'Introductions, body paragraphs and conclusions.',
    cards: [
      {
        title: 'Three parts of an essay',
        body: 'Most essays have three parts:\n• **Introduction**: says what the essay will argue.\n• **Body paragraphs**: prove it, one main idea per paragraph.\n• **Conclusion**: wraps it up.'
      },
      {
        title: 'The introduction',
        body: 'Start with a **hook** to grab the reader (a question, a surprising fact, a short story). Give a little **background**. End with your **thesis statement**: one clear sentence that states your main argument.',
        example: 'Thesis: "Schools should start later because teenagers need more sleep to learn well."',
        tip: 'A good thesis is something a person could disagree with. "Dogs are animals" is a fact, not a thesis.'
      },
      {
        title: 'Body paragraphs: PEEL',
        body: 'Build each body paragraph with **PEEL**:\n• **P**oint: a topic sentence with the paragraph\'s main idea\n• **E**vidence: facts, quotes or examples\n• **E**xplain: how the evidence supports your point\n• **L**ink: connect back to the thesis or lead into the next paragraph'
      },
      {
        title: 'The conclusion',
        body: '**Restate** your thesis in new words, **sum up** your main points, and end with a final thought: why it matters, or what should happen next. Don\'t bring in **new evidence** here.',
        tip: 'Transitions such as "Furthermore", "However" and "In conclusion" help the reader follow along.'
      }
    ],
    practice: [
      { q: 'Which sentence is the best thesis statement?', choices: ['Dogs are animals.', 'Schools should ban phones in class because they distract students from learning.', 'Have you ever been tired?', 'In this essay I will write about phones.'], answer: 1, hint: 'A thesis makes a clear argument that someone could disagree with.', explain: 'It takes a clear position and gives a reason. The others are a fact, a hook, or an announcement.' },
      { q: 'Where does the thesis statement usually go?', choices: ['At the end of the introduction', 'In the middle of the conclusion', 'Only in the title', 'After the last body paragraph'], answer: 0, hint: 'The reader should know your argument before the body paragraphs start.', explain: 'The thesis usually closes the introduction, right before the body begins.' },
      { q: 'In PEEL, what do the two E\'s stand for?', choices: ['Example and End', 'Evidence and Explain', 'Essay and Edit', 'Evaluate and Enjoy'], answer: 1, hint: 'First you show proof, then you…', explain: 'Point, Evidence, Explain, Link.' }
    ],
    quiz: [
      { q: 'What is the purpose of a hook?', choices: ['To list your sources', 'To grab the reader\'s attention', 'To restate the thesis', 'To give the final piece of evidence'], answer: 1, explain: 'The hook opens the introduction and makes the reader want to keep reading.' },
      { q: 'A topic sentence is…', choices: ['the last sentence of the essay', 'a quote from a source', 'the main idea of a paragraph', 'the title of the essay'], answer: 2, explain: 'The topic sentence states what a body paragraph is about.' },
      { q: 'What should a conclusion NOT do?', choices: ['Introduce brand-new evidence', 'Restate the thesis', 'Summarize the main points', 'End with a final thought'], answer: 0, explain: 'New evidence belongs in the body paragraphs, not the conclusion.' },
      { q: 'Which transition best introduces an additional, similar point?', choices: ['However', 'In contrast', 'Although', 'Furthermore'], answer: 3, explain: '"Furthermore" adds to what came before. The others signal a contrast.' },
      { q: 'Which of these is evidence?', choices: ['"In my opinion, it is unfair."', '"According to the school survey, 72% of students skip breakfast."', '"This essay is about breakfast."', '"Breakfast is a meal."'], answer: 1, explain: 'A statistic from a source is evidence. The others are an opinion, an announcement and a basic fact.' }
    ],
    flashcards: [
      { front: 'Thesis statement', back: 'One sentence stating the essay\'s main argument, usually at the end of the intro.' },
      { front: 'Hook', back: 'An opening line that grabs the reader\'s attention.' },
      { front: 'Topic sentence', back: 'The first sentence of a body paragraph, stating its main idea.' },
      { front: 'PEEL', back: 'Point, Evidence, Explain, Link: a structure for body paragraphs.' },
      { front: 'Transition', back: 'A word or phrase that connects ideas: furthermore, however, as a result.' },
      { front: 'Conclusion', back: 'Restates the thesis, sums up the points, ends with a final thought. No new evidence.' }
    ]
  },

  {
    id: 'english-grammar-punctuation',
    subject: 'english',
    band: 'teen',
    title: 'Grammar & punctuation',
    minutes: 12,
    summary: 'Complete sentences, commas and apostrophes.',
    cards: [
      {
        title: 'Complete sentences',
        body: 'A sentence needs a **subject**, a **verb** and a complete thought.\n• A **fragment** is missing something: "Because I was late."\n• A **run-on** jams two sentences together: "I was late I missed the bus."',
        example: 'Fix a run-on with a period, a semicolon, or a comma + conjunction:\nI was late, **so** I missed the bus.',
        tip: 'The joining conjunctions spell FANBOYS: for, and, nor, but, or, yet, so.'
      },
      {
        title: 'Commas',
        body: 'Use commas:\n• between items in a **list**: red, blue, and green\n• after an **introductory phrase**: After school, we went home.\n• before a **FANBOYS** word that joins two full sentences: It rained, but we played anyway.'
      },
      {
        title: 'Apostrophes',
        body: 'Apostrophes do two jobs:\n• **Possession**: the dog\'s bowl (one dog), the dogs\' bowls (many dogs)\n• **Contractions**: it\'s = it is, don\'t = do not',
        example: '**It\'s** raining. (it is)\nThe cat licked **its** paw. (belongs to it, no apostrophe!)'
      },
      {
        title: 'Tricky words & agreement',
        body: '• **their** (belongs to them), **there** (a place), **they\'re** (they are)\n• **your** (belongs to you), **you\'re** (you are)\n• **then** (time), **than** (comparing)\n**Subject–verb agreement:** a singular subject takes a singular verb.',
        example: 'The **box** of crayons **is** on the desk. (the subject is "box", not "crayons")'
      }
    ],
    practice: [
      { q: 'Which sentence is correct?', choices: ['Its raining outside.', 'It\'s raining outside.', 'Its\' raining outside.', 'It is\' raining outside.'], answer: 1, hint: 'Does the sentence mean "it is raining"?', explain: '"It\'s" is short for "it is".' },
      { q: 'Which of these is a fragment?', choices: ['Because I was late.', 'I was late.', 'The bus left early.', 'She ran.'], answer: 0, hint: 'Which one leaves you waiting for the rest of the thought?', explain: '"Because I was late" doesn\'t finish the thought: because you were late, what happened?' },
      { q: 'Fill in the blank: "___ going to the park after school."', choices: ['Their', 'There', 'They\'re', 'Thier'], answer: 2, hint: 'Try saying "they are" in the blank.', explain: '"They\'re" = "they are": They are going to the park.' }
    ],
    quiz: [
      { q: 'Which sentence uses commas correctly?', choices: ['I like apples bananas and pears.', 'I like apples, bananas, and pears.', 'I like, apples bananas and pears.', 'I, like apples, bananas and pears.'], answer: 1, explain: 'Commas separate the items in a list.' },
      { q: 'Which correctly fixes the run-on "I studied hard I passed the test"?', choices: ['I studied hard, I passed the test.', 'I studied hard I, passed the test.', 'I studied hard, so I passed the test.', 'I studied, hard I passed the test.'], answer: 2, explain: 'A comma plus a FANBOYS conjunction ("so") correctly joins two sentences. A comma alone makes a comma splice.' },
      { q: 'Fill in the blank: "The cat licked ___ paw."', choices: ['it\'s', 'its', 'its\'', 'it is'], answer: 1, explain: 'Possessive "its" has no apostrophe. "It\'s" means "it is".' },
      { q: 'Which sentence has correct subject–verb agreement?', choices: ['The box of crayons is on the desk.', 'The box of crayons are on the desk.', 'The box of crayons were on the desk.', 'The box of crayons be on the desk.'], answer: 0, explain: 'The subject is "box" (singular), so the verb is "is".' },
      { q: 'How do you show the books belonging to many students?', choices: ['the student\'s books', 'the students books', 'the students\' books', 'the students\'s books'], answer: 2, explain: 'For a plural noun ending in s, put the apostrophe after the s: students\'.' }
    ],
    flashcards: [
      { front: 'Fragment', back: 'An incomplete sentence missing a subject, a verb, or a complete thought.' },
      { front: 'Run-on sentence', back: 'Two sentences joined without correct punctuation.' },
      { front: 'FANBOYS', back: 'Conjunctions that join sentences: for, and, nor, but, or, yet, so.' },
      { front: 'Its vs. it\'s', back: 'its = belongs to it. it\'s = it is.' },
      { front: 'Possessive apostrophe', back: 'One owner: dog\'s. Plural owners ending in s: dogs\'.' },
      { front: 'Subject–verb agreement', back: 'Singular subject → singular verb; plural subject → plural verb.' }
    ]
  },

  {
    id: 'english-poetry',
    subject: 'english',
    band: 'teen',
    title: 'Poetry',
    minutes: 12,
    summary: 'Sound, imagery and figurative language.',
    cards: [
      {
        title: 'How poems are built',
        body: 'Poems are written in **lines**, and lines are grouped into **stanzas** (like paragraphs). Poets choose words carefully for their **sound**, **rhythm** and the **pictures** they create in your mind (imagery).'
      },
      {
        title: 'Sound devices',
        body: '• **Rhyme**: words that end with the same sound (light / night).\n• **Alliteration**: repeating the first consonant sound: "**s**illy **s**nakes **s**lither".\n• **Onomatopoeia**: words that sound like what they mean: buzz, crash, sizzle.',
        tip: 'Rhyme scheme uses letters. Lines ending cat, hat, sun, fun = AABB.'
      },
      {
        title: 'Figurative language',
        body: '• **Simile**: compares using "like" or "as": "as brave as a lion".\n• **Metaphor**: says one thing IS another: "The classroom was a zoo."\n• **Personification**: gives human traits to something that isn\'t human: "The wind whispered."'
      },
      {
        title: 'Reading a poem',
        body: 'Read it aloud twice. Then ask:\n• Who is the **speaker** (the voice of the poem)?\n• What **mood** (feeling) does it create?\n• What is the **theme**, the big message or idea?',
        tip: 'The speaker isn\'t always the poet, just like a narrator isn\'t always the author.'
      }
    ],
    practice: [
      { q: '"Her smile was like sunshine" is an example of…', choices: ['a metaphor', 'a simile', 'alliteration', 'onomatopoeia'], answer: 1, hint: 'Look for the word "like" or "as".', explain: 'It compares using "like", so it\'s a simile.' },
      { q: '"Peter picked purple peppers" is an example of…', choices: ['alliteration', 'personification', 'rhyme', 'a simile'], answer: 0, hint: 'Listen to how each word begins.', explain: 'The repeated "p" sound at the start of words is alliteration.' },
      { q: 'A group of lines in a poem is called a…', choices: ['paragraph', 'stanza', 'chapter', 'thesis'], answer: 1, hint: 'It\'s a poem\'s version of a paragraph.', explain: 'Lines in a poem are grouped into stanzas.' }
    ],
    quiz: [
      { q: '"The stars danced in the night sky" is an example of…', choices: ['simile', 'onomatopoeia', 'personification', 'alliteration'], answer: 2, explain: 'Stars can\'t really dance; giving them a human action is personification.' },
      { q: '"Time is a thief" is an example of…', choices: ['metaphor', 'simile', 'onomatopoeia', 'rhyme'], answer: 0, explain: 'It says time IS a thief, without "like" or "as", so it\'s a metaphor.' },
      { q: 'Which word is an example of onomatopoeia?', choices: ['Quiet', 'Sizzle', 'Lovely', 'Ocean'], answer: 1, explain: '"Sizzle" sounds like the noise it describes.' },
      { q: 'Four lines end with the words cat, hat, sun, fun. What is the rhyme scheme?', choices: ['ABAB', 'ABBA', 'AABB', 'ABCD'], answer: 2, explain: 'Cat/hat rhyme (A, A) and sun/fun rhyme (B, B): AABB.' },
      { q: 'The theme of a poem is…', choices: ['the rhythm of the lines', 'the number of stanzas', 'the poet\'s name', 'its central message or idea'], answer: 3, explain: 'The theme is the big idea the poem expresses, such as love, loss or growing up.' }
    ],
    flashcards: [
      { front: 'Stanza', back: 'A group of lines in a poem, like a paragraph.' },
      { front: 'Simile', back: 'A comparison using "like" or "as": as cold as ice.' },
      { front: 'Metaphor', back: 'A comparison saying one thing IS another: life is a journey.' },
      { front: 'Personification', back: 'Giving human qualities to non-human things: the sun smiled.' },
      { front: 'Alliteration', back: 'Repeating the first consonant sound: big brown bear.' },
      { front: 'Theme', back: 'The central message or big idea of a poem or story.' }
    ]
  },

  {
    id: 'english-vocabulary',
    subject: 'english',
    band: 'teen',
    title: 'Vocabulary',
    minutes: 12,
    summary: 'Context clues and word parts to crack new words.',
    cards: [
      {
        title: 'Context clues',
        body: 'When you meet a new word, look at the words around it for **context clues**: a definition, a synonym, an opposite, or an example.',
        example: '"The **arid** desert was dry and cracked."\n"dry and cracked" tells you arid means **very dry**.'
      },
      {
        title: 'Prefixes',
        body: 'A **prefix** goes at the start of a word and changes its meaning.\n• **un-, dis-**: not (unhappy, dislike)\n• **re-**: again (redo)\n• **pre-**: before (preview)\n• **sub-**: under (submarine)'
      },
      {
        title: 'Roots and suffixes',
        body: 'A **root** carries the core meaning: **bio** (life), **graph** (write), **port** (carry), **dict** (say).\nA **suffix** goes at the end: **-ology** (study of), **-less** (without), **-able** (can be).',
        example: 'bio + logy = **biology**, the study of life\nport + able = **portable**, able to be carried'
      },
      {
        title: 'Synonyms and connotation',
        body: '**Synonyms** mean nearly the same thing; **antonyms** mean the opposite. But synonyms can have different **connotations**: the feeling a word carries.',
        example: '"Thrifty" sounds positive (good with money).\n"Cheap" sounds negative.',
        tip: 'Make a word card for each new word: the word, its meaning, and your own sentence.'
      }
    ],
    practice: [
      { q: '"The benevolent king gave food and shelter to everyone in need." Benevolent means…', choices: ['cruel', 'kind and generous', 'tired', 'rich'], answer: 1, hint: 'What kind of person gives food and shelter to everyone?', explain: 'The clue "gave food and shelter to everyone" shows he was kind and generous.' },
      { q: 'The prefix "pre-" means…', choices: ['after', 'before', 'again', 'not'], answer: 1, hint: 'Think of "preview" or "prehistoric".', explain: '"Pre-" means before: preview = view before.' },
      { q: 'What is an antonym (opposite) of "ancient"?', choices: ['old', 'huge', 'modern', 'famous'], answer: 2, hint: 'Ancient means very old.', explain: 'The opposite of very old is modern.' }
    ],
    quiz: [
      { q: 'Using word parts, "biology" means…', choices: ['the study of life', 'the fear of life', 'writing about Earth', 'a type of plant'], answer: 0, explain: 'bio = life, -ology = study of.' },
      { q: '"Portable" means…', choices: ['very heavy', 'able to be carried', 'made of metal', 'related to the sea'], answer: 1, explain: 'port = carry, -able = can be. So portable means able to be carried.' },
      { q: 'Which word has a negative connotation?', choices: ['slender', 'slim', 'scrawny', 'lean'], answer: 2, explain: 'All four mean thin, but "scrawny" suggests weak or unhealthy.' },
      { q: 'The root "dict" (as in dictionary, predict) means…', choices: ['carry', 'see', 'write', 'say or speak'], answer: 3, explain: '"Dict" means say: predict = say before it happens.' },
      { q: '"The room was frigid; we could see our breath." Frigid means…', choices: ['very hot', 'very cold', 'crowded', 'dark'], answer: 1, explain: 'Seeing your breath is the clue: frigid means very cold.' }
    ],
    flashcards: [
      { front: 'Context clues', back: 'Hints in the surrounding words that help you work out an unknown word.' },
      { front: 'Prefix', back: 'Word part added to the start: un-, re-, pre-, sub-.' },
      { front: 'Root', back: 'The core part of a word: bio (life), port (carry), dict (say).' },
      { front: 'Suffix', back: 'Word part added to the end: -less, -able, -ology.' },
      { front: 'Synonym / antonym', back: 'Synonym = similar meaning. Antonym = opposite meaning.' },
      { front: 'Connotation', back: 'The feeling a word carries (positive or negative), beyond its dictionary meaning.' }
    ]
  }
]
