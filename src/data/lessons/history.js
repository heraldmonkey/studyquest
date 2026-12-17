// History lessons, grades 7-9. Same format as math.js.
export default [
  {
    id: 'history-middle-ages',
    subject: 'history',
    band: 'teen',
    title: 'The Middle Ages',
    minutes: 12,
    summary: 'Knights, castles, the Church and the Black Death.',
    cards: [
      {
        title: 'A thousand years',
        body: 'In Europe, the **Middle Ages** (or medieval period) lasted roughly from **500 to 1500 CE**: from the fall of the Western Roman Empire (476 CE) to the start of the Renaissance.'
      },
      {
        title: 'Feudalism',
        body: '**Feudalism** was a system of land for loyalty:\n• The **king** gave land to **lords** (nobles).\n• Lords promised loyalty and soldiers in return.\n• **Knights** fought for their lords.\n• **Serfs** (peasants) worked the land and got protection, but couldn\'t leave it.',
        tip: 'Picture a pyramid: king at the top, a huge base of peasants at the bottom.'
      },
      {
        title: 'The power of the Church',
        body: 'The **Catholic Church** was the most powerful institution in medieval Europe. It shaped daily life, owned lots of land, and its **monasteries** kept learning alive: monks copied books by hand before printing existed.'
      },
      {
        title: 'Big events',
        body: '• **The Crusades** (1096–1291): a series of religious wars over control of the Holy Land.\n• **Magna Carta** (1215): English nobles forced King John to accept limits on his power.\n• **The Black Death** (1347–1351): a plague that killed roughly a third of Europe\'s people or more.',
        example: 'After the Black Death, so many workers had died that surviving peasants could demand better pay. This helped weaken feudalism.'
      }
    ],
    practice: [
      { q: 'Roughly when were the Middle Ages in Europe?', choices: ['500–1500 CE', '1500–1800 CE', '100 BCE–400 CE', '1800–1900 CE'], answer: 0, hint: 'It started after the Western Roman Empire fell in 476.', explain: 'About 500 to 1500 CE, between ancient Rome and the Renaissance.' },
      { q: 'Who worked the land in exchange for protection?', choices: ['Kings', 'Serfs (peasants)', 'Bishops', 'Knights'], answer: 1, hint: 'They were at the bottom of the feudal pyramid.', explain: 'Serfs farmed the lord\'s land and received protection in return.' },
      { q: 'Who copied books by hand in monasteries?', choices: ['Monks', 'Knights', 'Kings', 'Merchants'], answer: 0, hint: 'They lived in monasteries.', explain: 'Monks copied manuscripts, preserving knowledge before the printing press.' }
    ],
    quiz: [
      { q: 'What did the Magna Carta (1215) do?', choices: ['Created the Catholic Church', 'Limited the king\'s power', 'Started the Crusades', 'Ended feudalism overnight'], answer: 1, explain: 'It forced King John of England to accept that even the king had to follow certain laws.' },
      { q: 'What was the Black Death?', choices: ['A long war', 'A famous king', 'A deadly plague', 'A famine caused by drought'], answer: 2, explain: 'It was a plague that killed roughly a third or more of Europe\'s population.' },
      { q: 'Feudalism was based on exchanging…', choices: ['land for loyalty and military service', 'gold for votes', 'books for food', 'ships for spices'], answer: 0, explain: 'Lords received land from the king in return for loyalty and soldiers.' },
      { q: 'Which event is usually seen as the start of the Middle Ages?', choices: ['The discovery of the Americas', 'The fall of the Western Roman Empire', 'The French Revolution', 'The invention of the printing press'], answer: 1, explain: 'The Western Roman Empire fell in 476 CE, which marks the start of the medieval period.' },
      { q: 'The Crusades were…', choices: ['trade fairs in France', 'schools for peasants', 'religious wars over the Holy Land', 'new farming tools'], answer: 2, explain: 'They were a series of religious wars (1096–1291) over control of Jerusalem and the Holy Land.' }
    ],
    flashcards: [
      { front: 'Middle Ages', back: 'European period from about 500 to 1500 CE.' },
      { front: 'Feudalism', back: 'System where land was exchanged for loyalty and military service.' },
      { front: 'Serf', back: 'A peasant who worked a lord\'s land and could not leave it.' },
      { front: 'Magna Carta', back: '1215 document that limited the English king\'s power.' },
      { front: 'Black Death', back: 'Plague (1347–1351) that killed roughly a third or more of Europe\'s people.' },
      { front: 'Crusades', back: 'Religious wars (1096–1291) over control of the Holy Land.' }
    ]
  },

  {
    id: 'history-revolutions',
    subject: 'history',
    band: 'teen',
    title: 'Revolutions',
    minutes: 12,
    summary: 'The American, French and Haitian revolutions.',
    cards: [
      {
        title: 'What is a revolution?',
        body: 'A **revolution** is a big, often fast change in who holds power, usually when people overthrow their rulers. In the late 1700s, new ideas from the **Enlightenment** inspired several revolutions.'
      },
      {
        title: 'Enlightenment ideas',
        body: 'Enlightenment thinkers questioned kings\' power:\n• **John Locke**: people have **natural rights** to life, liberty and property.\n• **Montesquieu**: **separation of powers**, so no single part of government has all the power.\n• **Rousseau**: government should reflect the will of the people.'
      },
      {
        title: 'The American Revolution (1775–1783)',
        body: 'Thirteen British colonies protested taxes they had no vote on: "**No taxation without representation!**" The **Declaration of Independence** was adopted on **July 4, 1776**, and the colonies won independence as the United States.'
      },
      {
        title: 'The French and Haitian revolutions',
        body: '**France (1789–1799):** began with the **storming of the Bastille** on 14 July 1789. Its motto: **Liberty, Equality, Fraternity**. The monarchy was ended, a violent "Reign of Terror" followed, and Napoleon rose to power.\n**Haiti (1791–1804):** enslaved people rose up against French rule and founded the **first nation created after a successful revolt by enslaved people**.',
        tip: 'Common causes: unfair taxes, inequality, money problems, and new ideas about rights.'
      }
    ],
    practice: [
      { q: '"No taxation without representation" was a slogan of which revolution?', choices: ['American', 'French', 'Haitian', 'Industrial'], answer: 0, hint: 'Colonists were taxed by a Parliament they couldn\'t vote for.', explain: 'American colonists objected to being taxed by the British Parliament without having representatives in it.' },
      { q: 'When did the French Revolution begin?', choices: ['1776', '1914', '1789', '1066'], answer: 2, hint: 'Thirteen years after the Declaration of Independence.', explain: 'It began in 1789 with the storming of the Bastille.' },
      { q: 'John Locke said people have natural rights to…', choices: ['life, liberty and property', 'land, gold and power', 'a king, a church and an army', 'peace, bread and land'], answer: 0, hint: 'These ideas later echoed in the Declaration of Independence.', explain: 'Locke\'s natural rights were life, liberty and property.' }
    ],
    quiz: [
      { q: 'In what year was the Declaration of Independence adopted?', choices: ['1789', '1776', '1812', '1492'], answer: 1, explain: 'It was adopted on July 4, 1776.' },
      { q: 'What was the motto of the French Revolution?', choices: ['Life, liberty, property', 'Peace, land, bread', 'In God we trust', 'Liberty, equality, fraternity'], answer: 3, explain: '"Liberté, égalité, fraternité": liberty, equality, fraternity (brotherhood).' },
      { q: 'Which thinker argued for separation of powers?', choices: ['Montesquieu', 'Napoleon', 'Louis XVI', 'George III'], answer: 0, explain: 'Montesquieu argued that power should be split between branches of government.' },
      { q: 'Why is the Haitian Revolution especially important?', choices: ['It started World War I', 'It created the United Nations', 'It founded the first nation created after a successful revolt by enslaved people', 'It ended the Middle Ages'], answer: 2, explain: 'Haiti became independent in 1804 after enslaved people defeated French rule.' },
      { q: 'The storming of the Bastille in 1789…', choices: ['ended the American Revolution', 'is seen as the start of the French Revolution', 'crowned Napoleon emperor', 'was a battle in England'], answer: 1, explain: 'Parisians stormed the Bastille prison on 14 July 1789, now France\'s national day.' }
    ],
    flashcards: [
      { front: 'Revolution', back: 'A major, often rapid change in who holds power, usually by overthrowing rulers.' },
      { front: 'Enlightenment', back: '1700s movement that valued reason, rights and questioning authority.' },
      { front: 'Natural rights (Locke)', back: 'Life, liberty and property: rights everyone has from birth.' },
      { front: 'Separation of powers', back: 'Montesquieu\'s idea of dividing government into branches.' },
      { front: 'Declaration of Independence', back: 'Adopted July 4, 1776; the American colonies declared independence from Britain.' },
      { front: 'Storming of the Bastille', back: '14 July 1789, the start of the French Revolution.' }
    ]
  },

  {
    id: 'history-industrial-revolution',
    subject: 'history',
    band: 'teen',
    title: 'Industrial Revolution',
    minutes: 12,
    summary: 'Machines, factories and how life changed.',
    cards: [
      {
        title: 'From hands to machines',
        body: 'The **Industrial Revolution** began in **Britain** around **1760** and spread to Europe and the United States in the 1800s. Goods that had been made by hand at home began to be made by **machines in factories**.',
        tip: 'Britain had lots of coal, iron, rivers, money to invest, and a growing population. That\'s why it started there.'
      },
      {
        title: 'Key inventions',
        body: '• **Spinning jenny** (James Hargreaves, about 1764): spun many threads at once for **textiles** (cloth).\n• **Steam engine**: improved by **James Watt** in the 1760s–1770s. Steam power, fueled by **coal**, ran factories, ships and trains.\n• **Railways**: Stephenson\'s Rocket locomotive (1829) helped launch the railway age.'
      },
      {
        title: 'Factories and cities',
        body: 'People moved from farms to cities to find factory work. This is called **urbanization**. Life was hard: 12–16 hour days, dangerous machines, **child labor**, crowded housing and polluted air.'
      },
      {
        title: 'Changes that followed',
        body: 'Workers formed **labor unions** to fight for better pay and safer conditions. Laws such as Britain\'s **Factory Act of 1833** began limiting child labor. **Mass production** made goods cheaper, and a new **middle class** grew.'
      }
    ],
    practice: [
      { q: 'Where did the Industrial Revolution begin?', choices: ['Britain', 'China', 'Brazil', 'Egypt'], answer: 0, hint: 'An island nation with lots of coal and iron.', explain: 'It began in Britain around 1760.' },
      { q: 'What do we call people moving from the countryside to cities?', choices: ['Feudalism', 'Urbanization', 'Colonization', 'Democracy'], answer: 1, hint: '"Urban" means related to cities.', explain: 'Urbanization is the growth of cities as people move there for work.' },
      { q: 'James Watt is famous for improving…', choices: ['the printing press', 'the telephone', 'the steam engine', 'the airplane'], answer: 2, hint: 'It was powered by burning coal to boil water.', explain: 'Watt\'s improvements made the steam engine far more efficient.' }
    ],
    quiz: [
      { q: 'What was the main change of the Industrial Revolution?', choices: ['From hand production to machine production', 'From cities to farms', 'From trains to horses', 'From factories to castles'], answer: 0, explain: 'Goods shifted from being handmade to being made by machines in factories.' },
      { q: 'What did workers form to fight for better pay and conditions?', choices: ['Guilds of knights', 'Labor unions', 'Monasteries', 'Royal courts'], answer: 1, explain: 'Labor unions let workers bargain together.' },
      { q: 'Which was a common problem in early factories?', choices: ['Clean air everywhere', 'Short work days', 'Widespread child labor', 'Too few people in cities'], answer: 2, explain: 'Many children worked long hours in dangerous conditions.' },
      { q: 'Which fuel powered most steam engines?', choices: ['Solar power', 'Wind', 'Uranium', 'Coal'], answer: 3, explain: 'Coal was burned to boil water and make steam.' },
      { q: 'The spinning jenny transformed which industry?', choices: ['Textiles (cloth)', 'Steel', 'Farming', 'Shipbuilding'], answer: 0, explain: 'It spun many threads at once, speeding up cloth making.' }
    ],
    flashcards: [
      { front: 'Industrial Revolution', back: 'Shift from handmade to machine-made goods, starting in Britain around 1760.' },
      { front: 'Steam engine', back: 'Coal-powered engine improved by James Watt; ran factories, trains and ships.' },
      { front: 'Spinning jenny', back: 'Hargreaves\' machine (about 1764) that spun many threads at once.' },
      { front: 'Urbanization', back: 'The movement of people from the countryside into cities.' },
      { front: 'Labor union', back: 'A group of workers who join together to win better pay and conditions.' },
      { front: 'Mass production', back: 'Making large numbers of identical goods quickly and cheaply.' }
    ]
  },

  {
    id: 'history-world-war-1',
    subject: 'history',
    band: 'teen',
    title: 'World War I',
    minutes: 12,
    summary: 'Causes, sides, trenches and the peace that followed.',
    cards: [
      {
        title: 'The Great War',
        body: '**World War I** lasted from **1914 to 1918**. At the time it was called "the Great War". It was fought mainly in Europe, and around **10 million soldiers** died, along with millions of civilians.'
      },
      {
        title: 'Causes: MAIN',
        body: 'Remember the long-term causes with **MAIN**:\n• **M**ilitarism: countries built huge armies and navies\n• **A**lliances: countries promised to defend each other\n• **I**mperialism: competition for colonies\n• **N**ationalism: intense pride and rivalry between nations\n**The spark:** Archduke **Franz Ferdinand** of Austria-Hungary was assassinated in Sarajevo on **28 June 1914**.',
        tip: 'Alliances turned one local conflict into a world war, like a chain of dominoes.'
      },
      {
        title: 'Two sides',
        body: '**Allies:** France, Britain, Russia, later Italy and the **United States (joined 1917)**.\n**Central Powers:** Germany, Austria-Hungary, the Ottoman Empire and Bulgaria.\nOn the **Western Front** in France and Belgium, soldiers fought from long **trenches**. New weapons included machine guns, poison gas, tanks and airplanes.'
      },
      {
        title: 'How it ended',
        body: 'Fighting stopped with an **armistice** on **11 November 1918**. The **Treaty of Versailles** (1919) blamed Germany for the war, took away land, and made it pay huge **reparations**. The **League of Nations** was created to keep peace. Anger over the treaty helped lead to World War II.'
      }
    ],
    practice: [
      { q: 'When was World War I fought?', choices: ['1914–1918', '1939–1945', '1861–1865', '1800–1804'], answer: 0, hint: 'It began in the summer of 1914.', explain: 'From 1914 to 1918.' },
      { q: 'What event sparked the war?', choices: ['The sinking of the Titanic', 'The assassination of Archduke Franz Ferdinand', 'The fall of Rome', 'The storming of the Bastille'], answer: 1, hint: 'It happened in Sarajevo in June 1914.', explain: 'Franz Ferdinand of Austria-Hungary was assassinated on 28 June 1914.' },
      { q: 'Germany fought on the side of the…', choices: ['Allies', 'Central Powers', 'United Nations', 'NATO'], answer: 1, hint: 'Germany and Austria-Hungary were in the middle of Europe.', explain: 'Germany led the Central Powers with Austria-Hungary, the Ottoman Empire and Bulgaria.' }
    ],
    quiz: [
      { q: 'What does MAIN stand for?', choices: ['Militarism, Alliances, Imperialism, Nationalism', 'Money, Army, Industry, Navy', 'Monarchy, Aristocracy, Independence, Nations', 'Maps, Armies, Islands, Neighbors'], answer: 0, explain: 'The four long-term causes: Militarism, Alliances, Imperialism, Nationalism.' },
      { q: 'When did the United States join the war?', choices: ['1914', '1917', '1918', '1941'], answer: 1, explain: 'The US joined the Allies in 1917.' },
      { q: 'Where was most trench warfare fought?', choices: ['The Pacific Ocean', 'South America', 'The Western Front in France and Belgium', 'Antarctica'], answer: 2, explain: 'Trenches stretched across the Western Front in France and Belgium.' },
      { q: 'Which treaty ended the war with Germany?', choices: ['Magna Carta', 'Treaty of Paris (1783)', 'Declaration of Independence', 'Treaty of Versailles'], answer: 3, explain: 'The Treaty of Versailles was signed in 1919.' },
      { q: 'On what date did the armistice end the fighting?', choices: ['11 November 1918', '4 July 1776', '28 June 1914', '1 September 1939'], answer: 0, explain: 'The fighting stopped at 11 a.m. on 11 November 1918, which many countries still mark as Remembrance or Veterans Day.' }
    ],
    flashcards: [
      { front: 'MAIN causes', back: 'Militarism, Alliances, Imperialism, Nationalism.' },
      { front: 'Franz Ferdinand', back: 'Austro-Hungarian archduke whose assassination (28 June 1914) sparked the war.' },
      { front: 'Allies', back: 'France, Britain, Russia, later Italy and the US (1917).' },
      { front: 'Central Powers', back: 'Germany, Austria-Hungary, the Ottoman Empire, Bulgaria.' },
      { front: 'Trench warfare', back: 'Fighting from long dug-out ditches, mainly on the Western Front.' },
      { front: 'Treaty of Versailles', back: '1919 treaty that blamed Germany and made it pay reparations.' }
    ]
  }
]
