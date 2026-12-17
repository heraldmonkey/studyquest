// All the "personalization" content lives here, so it's easy to edit.

export const SUBJECTS = {
  math: { name: 'Math', color: 'var(--sq-pink)', deep: '#F27A9B' },
  science: { name: 'Science', color: 'var(--sq-lavender)', deep: '#A98BE0' },
  english: { name: 'English', color: 'var(--sq-yellow)', deep: '#E8B53A' },
  history: { name: 'History', color: 'var(--sq-mint)', deep: '#5CC49A' }
}

export const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]

// Grade bands drive session length, topics and which mini-games unlock.
export const BANDS = {
  little: { grades: [1, 2, 3], lengths: [5, 10, 15], defaultLength: 10, games: 'learning' },
  middle: { grades: [4, 5, 6], lengths: [10, 15, 20], defaultLength: 15, games: 'learning' },
  teen: { grades: [7, 8, 9], lengths: [15, 25, 35], defaultLength: 25, games: 'asmr' },
  senior: { grades: [10, 11, 12], lengths: [25, 30, 45], defaultLength: 30, games: 'asmr' }
}

export function bandFor(grade) {
  return Object.keys(BANDS).find((k) => BANDS[k].grades.includes(Number(grade))) || 'teen'
}

export const TOPICS = {
  math: {
    little: ['Counting to 100', 'Adding & subtracting', 'Shapes', 'Telling time'],
    middle: ['Times tables', 'Fractions', 'Long division', 'Word problems'],
    teen: ['Linear equations', 'Ratios & percents', 'Geometry & angles', 'Exponents'],
    senior: ['Functions & graphs', 'Trigonometry', 'Quadratics', 'Probability']
  },
  science: {
    little: ['Plants & seeds', 'Animals & habitats', 'Weather', 'Our senses'],
    middle: ['States of matter', 'The solar system', 'Food chains', 'Simple machines'],
    teen: ['Cells', 'Forces & motion', 'The periodic table', 'Earth\u2019s layers'],
    senior: ['Chemical reactions', 'Genetics', 'Energy & waves', 'Ecology']
  },
  english: {
    little: ['Phonics & sounds', 'Sight words', 'Story time', 'Writing sentences'],
    middle: ['Reading comprehension', 'Spelling', 'Parts of speech', 'Paragraph writing'],
    teen: ['Essay structure', 'Grammar & punctuation', 'Poetry', 'Vocabulary'],
    senior: ['Literary analysis', 'Argument writing', 'Research skills', 'Shakespeare']
  },
  history: {
    little: ['My family history', 'Holidays & traditions', 'Community helpers', 'Long ago vs today'],
    middle: ['Ancient Egypt', 'Explorers', 'Maps & geography', 'Ancient Greece & Rome'],
    teen: ['The Middle Ages', 'Revolutions', 'Industrial Revolution', 'World War I'],
    senior: ['World War II', 'The Cold War', 'Civil rights', 'Modern world']
  }
}

// Mini-game catalogue. `pool` decides which age group gets it.
export const GAMES = {
  'bubble-math': { name: 'Bubble Pop', pool: 'learning', blurb: 'Pop the bubble with the right answer!' },
  'memory-match': { name: 'Mochi Memory', pool: 'learning', blurb: 'Flip the cards and find the pairs!' },
  'label-peeler': { name: 'Label Peeler', pool: 'asmr', blurb: 'Peel cozy labels and collect cute stickers!' },
  'window-wipe': { name: 'Window Wipe', pool: 'asmr', blurb: 'Squeegee a foggy window until it sparkles.' },
  'coin-restore': { name: 'Coin Restore', pool: 'asmr', blurb: 'Polish a tarnished old coin back to gold.' }
}

export const STICKERS = [
  '🍓', '🍒', '🍋', '🍑', '🌸', '🌷', '🌈', '⭐', '🌙', '☁️', '🍪', '🧁',
  '🍩', '🍭', '🎀', '💖', '🐱', '🐾', '🦋', '🐰', '🍄', '🌻', '🫧', '🎈'
]

export const BONUS_PLAY_COST = 50

// Rewards per minute studied (25 min -> +45 XP, +30 coins)
export const XP_PER_MIN = 1.8
export const COINS_PER_MIN = 1.2
