// Math lessons, grades 7-9.
// Format: cards [{title, body, example?, tip?}], practice/quiz [{q, choices, answer (index), hint?, explain}], flashcards [{front, back}]
// **bold** is supported in text.
export default [
  {
    id: 'math-linear-equations',
    subject: 'math',
    band: 'teen',
    title: 'Linear equations',
    minutes: 12,
    summary: 'Solve for x by keeping the equation balanced.',
    cards: [
      {
        title: 'An equation is a balance',
        body: 'An equation says two things are **equal**, like a balanced scale. In **3x + 4 = 19**, the letter x is a **variable**: a number we don\'t know yet. Solving means finding the value of x that makes both sides equal.',
        tip: 'Whatever you do to one side, do to the other side too, so the scale stays balanced.'
      },
      {
        title: 'Undo with inverse operations',
        body: 'To get x alone, undo what is being done to it with the **inverse operation**: addition ↔ subtraction, multiplication ↔ division.',
        example: 'x + 7 = 12\nSubtract 7 from both sides → **x = 5**\n\n4x = 20\nDivide both sides by 4 → **x = 5**'
      },
      {
        title: 'Two-step equations',
        body: 'When there are two operations, undo them in reverse order: first undo the **+ or −**, then undo the **× or ÷**.',
        example: '3x + 4 = 19\nSubtract 4 → 3x = 15\nDivide by 3 → **x = 5**',
        tip: 'Think of unwrapping a present: the last thing wrapped comes off first.'
      },
      {
        title: 'Variables on both sides & checking',
        body: 'If x appears on both sides, move all the x terms to one side first. Then **check** your answer by putting it back into the original equation.',
        example: '5x − 2 = 2x + 10\nSubtract 2x → 3x − 2 = 10\nAdd 2 → 3x = 12\nDivide by 3 → **x = 4**\nCheck: 5(4) − 2 = 18 and 2(4) + 10 = 18 ✓'
      }
    ],
    practice: [
      { q: 'Solve: x − 9 = 4', choices: ['13', '5', '−5', '36'], answer: 0, hint: 'Add 9 to both sides.', explain: 'x − 9 + 9 = 4 + 9, so x = 13.' },
      { q: 'Solve: 4x = 28', choices: ['24', '32', '7', '112'], answer: 2, hint: 'x is being multiplied by 4. What undoes multiplying?', explain: 'Divide both sides by 4: x = 28 ÷ 4 = 7.' },
      { q: 'Solve: 2x + 5 = 17', choices: ['11', '6', '8.5', '12'], answer: 1, hint: 'Undo the + 5 first, then the × 2.', explain: '2x + 5 − 5 = 17 − 5 gives 2x = 12, then x = 6.' }
    ],
    quiz: [
      { q: 'Solve: 5x = 45', choices: ['9', '40', '50', '225'], answer: 0, explain: 'Divide both sides by 5: x = 9.' },
      { q: 'Solve: x ÷ 3 = 6', choices: ['2', '9', '18', '3'], answer: 2, explain: 'Multiply both sides by 3: x = 18.' },
      { q: 'Solve: 3x − 7 = 11', choices: ['4', '6', '18', '−6'], answer: 1, explain: 'Add 7: 3x = 18. Divide by 3: x = 6.' },
      { q: 'Solve: 7x + 2 = 3x + 18', choices: ['5', '2', '16', '4'], answer: 3, explain: 'Subtract 3x: 4x + 2 = 18. Subtract 2: 4x = 16. Divide by 4: x = 4.' },
      { q: 'What is the best first step to solve 4x + 9 = 25?', choices: ['Divide both sides by 4', 'Subtract 9 from both sides', 'Add 9 to both sides', 'Multiply both sides by 4'], answer: 1, explain: 'Undo the + 9 first by subtracting 9 from both sides (4x = 16), then divide by 4.' }
    ],
    flashcards: [
      { front: 'Equation', back: 'A math sentence saying two expressions are equal, e.g. 3x + 4 = 19.' },
      { front: 'Variable', back: 'A letter (like x) that stands for an unknown number.' },
      { front: 'Coefficient', back: 'The number multiplying a variable. In 3x, the coefficient is 3.' },
      { front: 'Inverse operation', back: 'The operation that undoes another: + and −, × and ÷.' },
      { front: 'Solution', back: 'The value of the variable that makes the equation true.' }
    ]
  },

  {
    id: 'math-ratios-percents',
    subject: 'math',
    band: 'teen',
    title: 'Ratios & percents',
    minutes: 12,
    summary: 'Compare amounts and work with percentages.',
    cards: [
      {
        title: 'Ratios compare amounts',
        body: 'A **ratio** compares two quantities. If a class has 12 girls and 18 boys, the ratio of girls to boys is **12 : 18**. Simplify a ratio like a fraction by dividing both parts by the same number.',
        example: '12 : 18 → divide both by 6 → **2 : 3**'
      },
      {
        title: 'Percent means "per hundred"',
        body: 'A **percent** is a ratio out of 100. 45% means 45 out of 100. You can write it as a fraction or a decimal.',
        example: '45% = 45/100 = **0.45**\n3/4 = 75/100 = **75%**'
      },
      {
        title: 'Finding a percent of a number',
        body: 'Change the percent to a decimal and multiply.',
        example: '20% of 60 → 0.20 × 60 = **12**',
        tip: 'Mental-math trick: 10% means move the decimal point one place left. 10% of 60 is 6, so 20% is 12.'
      },
      {
        title: 'Discounts and percent change',
        body: '**Percent change** = (new − old) ÷ old × 100. For a discount, find what\'s taken off, or find what you still pay.',
        example: 'Price goes from $40 to $50:\n(50 − 40) ÷ 40 = 0.25 → **25% increase**\n\n30% off $80 → you pay 70%:\n0.70 × 80 = **$56**'
      }
    ],
    practice: [
      { q: 'Simplify the ratio 8 : 12', choices: ['4 : 6', '2 : 3', '3 : 2', '1 : 4'], answer: 1, hint: 'What is the biggest number that divides both 8 and 12?', explain: 'Divide both parts by 4: 8 ÷ 4 = 2 and 12 ÷ 4 = 3, so 2 : 3.' },
      { q: 'Write 0.35 as a percent', choices: ['3.5%', '0.35%', '35%', '350%'], answer: 2, hint: 'Multiply the decimal by 100.', explain: '0.35 × 100 = 35, so 0.35 = 35%.' },
      { q: 'What is 10% of 250?', choices: ['25', '2.5', '250', '0.25'], answer: 0, hint: 'Move the decimal point one place to the left.', explain: '10% of 250 = 25.0 = 25.' }
    ],
    quiz: [
      { q: 'What is 25% of 80?', choices: ['8', '40', '20', '32'], answer: 2, explain: '25% = 0.25 (or one quarter). 80 ÷ 4 = 20.' },
      { q: 'A recipe uses flour and milk in the ratio 2 : 3. How much flour goes with 6 cups of milk?', choices: ['4 cups', '3 cups', '9 cups', '5 cups'], answer: 0, explain: 'The milk doubled (3 → 6), so the flour doubles too: 2 × 2 = 4 cups.' },
      { q: 'A $60 jacket is 25% off. What is the sale price?', choices: ['$15', '$35', '$45', '$75'], answer: 2, explain: '25% of 60 is 15. 60 − 15 = $45.' },
      { q: 'A plant grows from 30 cm to 36 cm. What is the percent increase?', choices: ['6%', '20%', '36%', '16.7%'], answer: 1, explain: '(36 − 30) ÷ 30 = 6 ÷ 30 = 0.2 = 20%.' },
      { q: 'Write 3/4 as a percent', choices: ['75%', '34%', '0.75%', '43%'], answer: 0, explain: '3/4 = 0.75 = 75%.' }
    ],
    flashcards: [
      { front: 'Ratio', back: 'A comparison of two quantities, written a : b or a/b.' },
      { front: 'Percent', back: 'A number out of 100. 30% = 30/100 = 0.30.' },
      { front: 'Percent of a number', back: 'Change the percent to a decimal and multiply. 15% of 40 = 0.15 × 40 = 6.' },
      { front: 'Percent change', back: '(new − old) ÷ old × 100. Positive = increase, negative = decrease.' },
      { front: 'Proportion', back: 'Two equal ratios, e.g. 2 : 3 = 4 : 6.' }
    ]
  },

  {
    id: 'math-geometry-angles',
    subject: 'math',
    band: 'teen',
    title: 'Geometry & angles',
    minutes: 12,
    summary: 'Angle types, angle pairs and angles in shapes.',
    cards: [
      {
        title: 'Types of angles',
        body: 'Angles are measured in **degrees (°)**.\n• **Acute**: less than 90°\n• **Right**: exactly 90° (the square corner)\n• **Obtuse**: between 90° and 180°\n• **Straight**: exactly 180°'
      },
      {
        title: 'Angle pairs',
        body: '• **Complementary** angles add up to **90°**.\n• **Supplementary** angles add up to **180°**.\n• When two lines cross, the opposite angles are **vertical angles**, and they are always equal.',
        example: 'The complement of 30° is 60°.\nThe supplement of 30° is 150°.',
        tip: 'C comes before S in the alphabet, and 90 comes before 180.'
      },
      {
        title: 'Triangles add up to 180°',
        body: 'The three angles inside any triangle always add up to **180°**. In an **isosceles** triangle, the two base angles are equal.',
        example: 'Angles 50° and 60° → third angle = 180 − 50 − 60 = **70°**'
      },
      {
        title: 'Angles in polygons',
        body: 'For a polygon with n sides, the interior angles add up to **(n − 2) × 180°**. The angles all the way around a point add up to **360°**.',
        example: 'Quadrilateral (4 sides): 2 × 180 = **360°**\nPentagon (5 sides): 3 × 180 = **540°**'
      }
    ],
    practice: [
      { q: 'An angle of 120° is…', choices: ['acute', 'right', 'obtuse', 'straight'], answer: 2, hint: 'Is it more or less than 90°? More or less than 180°?', explain: '120° is between 90° and 180°, so it is obtuse.' },
      { q: 'What is the complement of 35°?', choices: ['55°', '145°', '65°', '35°'], answer: 0, hint: 'Complementary angles add up to 90°.', explain: '90 − 35 = 55°.' },
      { q: 'A triangle has angles of 90° and 40°. What is the third angle?', choices: ['130°', '50°', '90°', '40°'], answer: 1, hint: 'The three angles of a triangle add up to 180°.', explain: '180 − 90 − 40 = 50°.' }
    ],
    quiz: [
      { q: 'What is the supplement of 110°?', choices: ['20°', '250°', '70°', '90°'], answer: 2, explain: 'Supplementary angles add up to 180°: 180 − 110 = 70°.' },
      { q: 'Two lines cross. One angle is 65°. What is the angle vertically opposite it?', choices: ['115°', '65°', '25°', '130°'], answer: 1, explain: 'Vertical (opposite) angles are always equal, so it is 65°.' },
      { q: 'What do the interior angles of a hexagon (6 sides) add up to?', choices: ['540°', '1080°', '720°', '360°'], answer: 2, explain: '(6 − 2) × 180 = 4 × 180 = 720°.' },
      { q: 'An isosceles triangle has a top angle of 40°. What is each base angle?', choices: ['70°', '40°', '140°', '50°'], answer: 0, explain: '180 − 40 = 140, and the two equal base angles share it: 140 ÷ 2 = 70°.' },
      { q: 'Two angles on a straight line are x and 3x. What is x?', choices: ['60°', '30°', '90°', '45°'], answer: 3, explain: 'Angles on a straight line add to 180°: x + 3x = 4x = 180, so x = 45°.' }
    ],
    flashcards: [
      { front: 'Acute angle', back: 'An angle less than 90°.' },
      { front: 'Obtuse angle', back: 'An angle between 90° and 180°.' },
      { front: 'Complementary angles', back: 'Two angles that add up to 90°.' },
      { front: 'Supplementary angles', back: 'Two angles that add up to 180°.' },
      { front: 'Vertical angles', back: 'Opposite angles formed when two lines cross. They are equal.' },
      { front: 'Angle sum of a triangle', back: '180°. For any polygon: (n − 2) × 180°.' }
    ]
  },

  {
    id: 'math-exponents',
    subject: 'math',
    band: 'teen',
    title: 'Exponents',
    minutes: 12,
    summary: 'Powers, exponent rules and scientific notation.',
    cards: [
      {
        title: 'Repeated multiplication',
        body: 'An **exponent** tells you how many times to multiply the **base** by itself.',
        example: '2⁴ = 2 × 2 × 2 × 2 = **16**\nbase = 2, exponent = 4',
        tip: '2⁴ is NOT 2 × 4. It means four 2s multiplied together.'
      },
      {
        title: 'Multiplying and dividing powers',
        body: 'With the **same base**:\n• Multiplying → **add** the exponents\n• Dividing → **subtract** the exponents',
        example: 'x² · x³ = x²⁺³ = **x⁵**\nx⁷ ÷ x³ = x⁷⁻³ = **x⁴**'
      },
      {
        title: 'Power of a power, and zero',
        body: '• A power raised to a power → **multiply** the exponents.\n• Any nonzero number to the power **0** equals **1**.',
        example: '(x²)³ = x²ˣ³ = **x⁶**\n5⁰ = **1**, 1,000,000⁰ = **1**'
      },
      {
        title: 'Negative exponents & scientific notation',
        body: 'A **negative exponent** means "one over": 2⁻³ = 1/2³ = 1/8.\n**Scientific notation** writes big or tiny numbers as (a number from 1 up to 10) × a power of 10.',
        example: '4,500,000 = **4.5 × 10⁶**\n0.0003 = **3 × 10⁻⁴**'
      }
    ],
    practice: [
      { q: 'What is 3⁴?', choices: ['12', '81', '64', '7'], answer: 1, hint: 'Multiply four 3s together.', explain: '3 × 3 × 3 × 3 = 81.' },
      { q: 'Simplify: a³ · a⁵', choices: ['a⁸', 'a¹⁵', 'a²', '2a⁸'], answer: 0, hint: 'Same base, multiplying: do something to the exponents.', explain: 'Add the exponents: 3 + 5 = 8, so a⁸.' },
      { q: 'What is 7⁰?', choices: ['0', '7', '1', '70'], answer: 2, hint: 'There is a special rule for the exponent 0.', explain: 'Any nonzero number to the power 0 equals 1.' }
    ],
    quiz: [
      { q: 'Simplify: (y³)⁴', choices: ['y⁷', 'y¹²', 'y⁸¹', '4y³'], answer: 1, explain: 'Power of a power: multiply the exponents. 3 × 4 = 12.' },
      { q: 'What is 10⁹ ÷ 10⁶?', choices: ['1,000', '10¹⁵', '100', '10⁵⁴'], answer: 0, explain: 'Subtract exponents: 10⁹⁻⁶ = 10³ = 1,000.' },
      { q: 'What is 5⁻²?', choices: ['−25', '−10', '1/25', '1/10'], answer: 2, explain: 'A negative exponent means one over: 5⁻² = 1/5² = 1/25.' },
      { q: 'Write 0.00062 in scientific notation', choices: ['6.2 × 10⁴', '6.2 × 10⁻⁴', '62 × 10⁻⁵', '6.2 × 10⁻³'], answer: 1, explain: 'Move the decimal 4 places right to get 6.2, so it is 6.2 × 10⁻⁴. (62 × 10⁻⁵ has the right value but 62 is not between 1 and 10.)' },
      { q: 'What is 2⁵?', choices: ['32', '10', '25', '16'], answer: 0, explain: '2 × 2 × 2 × 2 × 2 = 32.' }
    ],
    flashcards: [
      { front: 'Base and exponent', back: 'In 2⁴, the base is 2 and the exponent is 4: 2 × 2 × 2 × 2.' },
      { front: 'Product rule', back: 'Same base, multiply → add exponents. xᵃ · xᵇ = xᵃ⁺ᵇ' },
      { front: 'Quotient rule', back: 'Same base, divide → subtract exponents. xᵃ ÷ xᵇ = xᵃ⁻ᵇ' },
      { front: 'Zero exponent', back: 'Any nonzero number to the power 0 is 1.' },
      { front: 'Negative exponent', back: 'x⁻ⁿ = 1/xⁿ. Example: 2⁻³ = 1/8.' },
      { front: 'Scientific notation', back: 'A number from 1 up to 10, times a power of 10. 3,200 = 3.2 × 10³.' }
    ]
  }
]
