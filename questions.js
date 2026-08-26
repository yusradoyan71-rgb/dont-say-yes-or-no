/**
 * KEEP OR PASS 🎲 - Question Bank
 * Specifically curated for 7th & 8th Grade English Learners (CEFR A2 - B1 Level / Ages 12-14)
 * Contains 165+ diverse, high-engagement, multiple-choice questions with 4 options and educational explanations.
 */

const QUESTION_BANK = [
  // ==========================================
  // 1. SIMPLE PAST TENSE (Regular & Irregular) (⏳)
  // ==========================================
  {
    id: 1,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "What is the past form of the verb 'GO'?",
    options: ["A) goed", "B) went", "C) goes", "D) going"],
    correctIndex: 1,
    explanation: "'Go' is an irregular verb. Its simple past form is 'went'."
  },
  {
    id: 2,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "Yesterday, Sarah _______ a delicious chocolate cake for her mother's birthday.",
    options: ["A) baked", "B) bakes", "C) baking", "D) bake"],
    correctIndex: 0,
    explanation: "'Yesterday' indicates the past tense, so we add '-ed' to make 'baked'."
  },
  {
    id: 3,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "What is the past form of the verb 'BUY'?",
    options: ["A) buyed", "B) bought", "C) brought", "D) buying"],
    correctIndex: 1,
    explanation: "The past form of 'buy' is 'bought'. (Don't confuse with 'brought', which is from 'bring')."
  },
  {
    id: 4,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "They _______ at school last Monday because it was a national holiday.",
    options: ["A) wasn't", "B) weren't", "C) aren't", "D) didn't be"],
    correctIndex: 1,
    explanation: "With plural subject 'They' in the past tense of 'to be', we use 'weren't'."
  },
  {
    id: 5,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "What is the past form of the verb 'CATCH'?",
    options: ["A) catched", "B) caught", "C) caugh", "D) catcht"],
    correctIndex: 1,
    explanation: "The irregular past tense of 'catch' is 'caught'."
  },
  {
    id: 6,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "Did you _______ your homework last night?",
    options: ["A) finished", "B) finish", "C) finishing", "D) finishes"],
    correctIndex: 1,
    explanation: "After the auxiliary 'Did', we must use the base form of the main verb: 'finish'."
  },
  {
    id: 7,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "What is the past form of 'WRITE'?",
    options: ["A) writed", "B) wrote", "C) written", "D) writting"],
    correctIndex: 1,
    explanation: "The simple past of 'write' is 'wrote'. ('Written' is the past participle)."
  },
  {
    id: 8,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "We _______ a movie at the cinema two days ago.",
    options: ["A) watch", "B) watched", "C) watching", "D) watches"],
    correctIndex: 1,
    explanation: "'Two days ago' is a past time expression, so we use 'watched'."
  },
  {
    id: 9,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "What is the past form of the verb 'SEE'?",
    options: ["A) saw", "B) seen", "C) seed", "D) seeing"],
    correctIndex: 0,
    explanation: "The simple past form of 'see' is 'saw'."
  },
  {
    id: 10,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "Tom _______ his keys on the bus this morning.",
    options: ["A) loses", "B) lost", "C) losed", "D) losing"],
    correctIndex: 1,
    explanation: "The past form of the irregular verb 'lose' is 'lost'."
  },
  {
    id: 11,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "What is the past form of 'TEACH'?",
    options: ["A) teached", "B) taught", "C) thought", "D) taugt"],
    correctIndex: 1,
    explanation: "The irregular past tense of 'teach' is 'taught'."
  },
  {
    id: 12,
    category: "Simple Past Tense",
    categoryIcon: "⏳",
    question: "I _______ not go to soccer practice yesterday because I felt sick.",
    options: ["A) do", "B) does", "C) did", "D) have"],
    correctIndex: 2,
    explanation: "In simple past negative sentences, we use 'did not' (didn't)."
  },

  // ==========================================
  // 2. SIMPLE PRESENT & HABITS (🔄)
  // ==========================================
  {
    id: 13,
    category: "Simple Present",
    categoryIcon: "🔄",
    question: "She _______ TV every evening after dinner.",
    options: ["A) watch", "B) watches", "C) watching", "D) watched"],
    correctIndex: 1,
    explanation: "With third-person singular (He/She/It), verbs ending in -ch add '-es': 'watches'."
  },
  {
    id: 14,
    category: "Simple Present",
    categoryIcon: "🔄",
    question: "Which sentence is grammatically correct?",
    options: [
      "A) He don't like pizza.",
      "B) He doesn't like pizza.",
      "C) He doesn't likes pizza.",
      "D) He not like pizza."
    ],
    correctIndex: 1,
    explanation: "With 'He', use 'doesn't' followed by the base verb 'like' (no extra -s)."
  },
  {
    id: 15,
    category: "Simple Present",
    categoryIcon: "🔄",
    question: "My father _______ the bus to work every morning.",
    options: ["A) catch", "B) catches", "C) is catching", "D) caughts"],
    correctIndex: 1,
    explanation: "For 'My father' (he) and habitual action ('every morning'), we use 'catches'."
  },
  {
    id: 16,
    category: "Simple Present",
    categoryIcon: "🔄",
    question: "_______ your best friend live near your house?",
    options: ["A) Do", "B) Does", "C) Is", "D) Are"],
    correctIndex: 1,
    explanation: "'Your best friend' is singular (he/she), so we start the question with 'Does'."
  },
  {
    id: 17,
    category: "Simple Present",
    categoryIcon: "🔄",
    question: "Water _______ at 100 degrees Celsius.",
    options: ["A) boils", "B) boil", "C) is boiling", "D) boiled"],
    correctIndex: 0,
    explanation: "For scientific facts and general truths, we use the simple present: 'boils'."
  },
  {
    id: 18,
    category: "Simple Present",
    categoryIcon: "🔄",
    question: "They _______ play football on rainy days.",
    options: ["A) doesn't", "B) don't", "C) aren't", "D) not"],
    correctIndex: 1,
    explanation: "With plural subject 'They', we use 'don't' in simple present."
  },
  {
    id: 19,
    category: "Simple Present",
    categoryIcon: "🔄",
    question: "How often _______ your brother wash his bike?",
    options: ["A) do", "B) does", "C) is", "D) has"],
    correctIndex: 1,
    explanation: "'Your brother' is singular (he), requiring the auxiliary 'does'."
  },

  // ==========================================
  // 3. PRESENT CONTINUOUS & ACTIONS NOW (⚡)
  // ==========================================
  {
    id: 20,
    category: "Present Continuous",
    categoryIcon: "⚡",
    question: "Listen! Somebody _______ the piano in the music room.",
    options: ["A) plays", "B) is playing", "C) are playing", "D) played"],
    correctIndex: 1,
    explanation: "'Listen!' signals an action happening right now. 'Somebody' takes singular 'is playing'."
  },
  {
    id: 21,
    category: "Present Continuous",
    categoryIcon: "⚡",
    question: "Look outside! It _______ heavily right now.",
    options: ["A) rains", "B) is raining", "C) rained", "D) rain"],
    correctIndex: 1,
    explanation: "'Right now' and 'Look outside!' indicate present continuous: 'is raining'."
  },
  {
    id: 22,
    category: "Present Continuous",
    categoryIcon: "⚡",
    question: "Where are the boys? They _______ soccer in the garden.",
    options: ["A) are playing", "B) is playing", "C) play", "D) plays"],
    correctIndex: 0,
    explanation: "'The boys' is plural, so we use 'are playing'."
  },
  {
    id: 23,
    category: "Present Continuous",
    categoryIcon: "⚡",
    question: "Be quiet, please! The baby _______ in the bedroom.",
    options: ["A) sleeps", "B) is sleeping", "C) sleep", "D) was slept"],
    correctIndex: 1,
    explanation: "An action happening at this exact moment uses 'is sleeping'."
  },
  {
    id: 24,
    category: "Present Continuous",
    categoryIcon: "⚡",
    question: "I can't answer the phone because I _______ a shower.",
    options: ["A) take", "B) am taking", "C) takes", "D) took"],
    correctIndex: 1,
    explanation: "With 'I' happening at the moment, use 'am taking'."
  },

  // ==========================================
  // 4. FUTURE TENSE (Will vs. Going to) (🚀)
  // ==========================================
  {
    id: 25,
    category: "Future Tense",
    categoryIcon: "🚀",
    question: "Look at those dark black clouds! It _______ rain soon.",
    options: ["A) will", "B) is going to", "C) goes to", "D) rains"],
    correctIndex: 1,
    explanation: "When there is clear present evidence (dark clouds), we use 'is going to'."
  },
  {
    id: 26,
    category: "Future Tense",
    categoryIcon: "🚀",
    question: "Don't worry! I _______ help you carry those heavy bags.",
    options: ["A) will", "B) am going to", "C) helps", "D) helped"],
    correctIndex: 0,
    explanation: "For spontaneous decisions and offers made at the moment of speaking, we use 'will'."
  },
  {
    id: 27,
    category: "Future Tense",
    categoryIcon: "🚀",
    question: "We have already bought our plane tickets. We _______ to London next Friday.",
    options: ["A) are going to fly", "B) flies", "C) flew", "D) will flying"],
    correctIndex: 0,
    explanation: "For planned arrangements and prior intentions, use 'are going to fly'."
  },
  {
    id: 28,
    category: "Future Tense",
    categoryIcon: "🚀",
    question: "I think robots _______ do most household chores in 2050.",
    options: ["A) are going", "B) will", "C) did", "D) were"],
    correctIndex: 1,
    explanation: "With expressions of opinion like 'I think / I believe', we use 'will' for predictions."
  },
  {
    id: 29,
    category: "Future Tense",
    categoryIcon: "🚀",
    question: "What _______ you do if you find a lost puppy?",
    options: ["A) will", "B) are", "C) did", "D) have"],
    correctIndex: 0,
    explanation: "In a first conditional question ('What will you do if...'), we use 'will'."
  },

  // ==========================================
  // 5. VOCABULARY & DEFINITIONS (📚)
  // ==========================================
  {
    id: 30,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "What tool do you use to cut paper or cardboard?",
    options: ["A) scissors", "B) pillow", "C) spoon", "D) blanket"],
    correctIndex: 0,
    explanation: "'Scissors' is the tool used for cutting paper, cloth, and cardboard."
  },
  {
    id: 31,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "Which of the following is a PLACE?",
    options: ["A) hospital", "B) hungry", "C) beautiful", "D) run"],
    correctIndex: 0,
    explanation: "'Hospital' is a noun indicating a place where sick people receive medical care."
  },
  {
    id: 32,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "What do you call the sister of your mother or father?",
    options: ["A) cousin", "B) aunt", "C) niece", "D) grandmother"],
    correctIndex: 1,
    explanation: "Your mother's or father's sister is your 'aunt'."
  },
  {
    id: 33,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "A person who designs buildings and houses is called an _______.",
    options: ["A) architect", "B) astronaut", "C) author", "D) athlete"],
    correctIndex: 0,
    explanation: "An 'architect' plans, designs, and oversees the construction of buildings."
  },
  {
    id: 34,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "Which word means the OPPOSITE of 'DANGEROUS'?",
    options: ["A) noisy", "B) safe", "C) scary", "D) crowded"],
    correctIndex: 1,
    explanation: "The antonym (opposite) of 'dangerous' is 'safe'."
  },
  {
    id: 35,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "Which item is an appliance found in a kitchen used to keep food cold?",
    options: ["A) refrigerator", "B) wardrobe", "C) bookshelf", "D) carpet"],
    correctIndex: 0,
    explanation: "A 'refrigerator' (fridge) preserves food and drinks at cold temperatures."
  },
  {
    id: 36,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "Which word means the OPPOSITE of 'CHEAP'?",
    options: ["A) modern", "B) expensive", "C) tiny", "D) heavy"],
    correctIndex: 1,
    explanation: "The opposite of 'cheap' is 'expensive'."
  },
  {
    id: 37,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "What do you call a book where you write your daily personal thoughts?",
    options: ["A) dictionary", "B) diary", "C) textbook", "D) magazine"],
    correctIndex: 1,
    explanation: "A 'diary' (or journal) is used for recording personal thoughts and memories."
  },
  {
    id: 38,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "Which animal is known as a reptile?",
    options: ["A) crocodile", "B) dolphin", "C) penguin", "D) rabbit"],
    correctIndex: 0,
    explanation: "A 'crocodile' is a reptile; dolphins are mammals, and penguins are birds."
  },
  {
    id: 39,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "What is the SYNONYM of the word 'FAST'?",
    options: ["A) quick", "B) slow", "C) calm", "D) quiet"],
    correctIndex: 0,
    explanation: "'Quick' and 'fast' both mean moving with high speed."
  },
  {
    id: 40,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "What do you wear on your hands when it is very cold outside?",
    options: ["A) gloves", "B) socks", "C) belt", "D) scarf"],
    correctIndex: 0,
    explanation: "'Gloves' (or mittens) protect and warm your hands in cold weather."
  },
  {
    id: 41,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "A doctor who specializes in treating teeth is a _______.",
    options: ["A) dentist", "B) surgeon", "C) pilot", "D) pharmacist"],
    correctIndex: 0,
    explanation: "A 'dentist' takes care of oral health, teeth, and gums."
  },
  {
    id: 42,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "Which vehicle flies in the sky without wings, using spinning blades on top?",
    options: ["A) airplane", "B) helicopter", "C) submarine", "D) hot air balloon"],
    correctIndex: 1,
    explanation: "A 'helicopter' lifts and flies using rotating rotor blades."
  },
  {
    id: 43,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "Which word does NOT belong to the group?",
    options: ["A) apple", "B) banana", "C) carrot", "D) strawberry"],
    correctIndex: 2,
    explanation: "'Carrot' is a vegetable, whereas apple, banana, and strawberry are fruits."
  },
  {
    id: 44,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "Which word means having very high intelligence or skill?",
    options: ["A) clumsy", "B) brilliant", "C) lazy", "D) nervous"],
    correctIndex: 1,
    explanation: "'Brilliant' means exceptionally clever, talented, or intelligent."
  },

  // ==========================================
  // 6. COMPARATIVES & SUPERLATIVES (📏)
  // ==========================================
  {
    id: 45,
    category: "Comparatives & Superlatives",
    categoryIcon: "📏",
    question: "Mount Everest is the _______ mountain in the world.",
    options: ["A) higher", "B) highest", "C) more high", "D) most high"],
    correctIndex: 1,
    explanation: "For short adjectives in the superlative with 'the', add '-est': 'the highest'."
  },
  {
    id: 46,
    category: "Comparatives & Superlatives",
    categoryIcon: "📏",
    question: "An elephant is _______ than a cheetah.",
    options: ["A) heavier", "B) heaviest", "C) more heavy", "D) as heavy"],
    correctIndex: 0,
    explanation: "Adjectives ending in consonant + y change 'y' to 'i' and add '-er': 'heavier than'."
  },
  {
    id: 47,
    category: "Comparatives & Superlatives",
    categoryIcon: "📏",
    question: "This science project is _______ than our previous one.",
    options: ["A) difficult", "B) more difficult", "C) most difficult", "D) difficulter"],
    correctIndex: 1,
    explanation: "Multi-syllable adjectives take 'more' in comparative: 'more difficult than'."
  },
  {
    id: 48,
    category: "Comparatives & Superlatives",
    categoryIcon: "📏",
    question: "What is the comparative form of 'GOOD'?",
    options: ["A) gooder", "B) better", "C) best", "D) more good"],
    correctIndex: 1,
    explanation: "'Good' is irregular: comparative is 'better', superlative is 'best'."
  },
  {
    id: 49,
    category: "Comparatives & Superlatives",
    categoryIcon: "📏",
    question: "What is the superlative form of 'BAD'?",
    options: ["A) worst", "B) baddest", "C) worse", "D) most bad"],
    correctIndex: 0,
    explanation: "'Bad' is irregular: comparative is 'worse', superlative is 'the worst'."
  },
  {
    id: 50,
    category: "Comparatives & Superlatives",
    categoryIcon: "📏",
    question: "Russia is the _______ country on Earth by total land area.",
    options: ["A) larger", "B) largest", "C) more large", "D) most large"],
    correctIndex: 1,
    explanation: "Superlative of 'large' with 'the' is 'the largest'."
  },
  {
    id: 51,
    category: "Comparatives & Superlatives",
    categoryIcon: "📏",
    question: "Travelling by airplane is usually _______ than travelling by bicycle.",
    options: ["A) faster", "B) fastest", "C) more fast", "D) fast"],
    correctIndex: 0,
    explanation: "Comparing two items with short adjective 'fast' gives 'faster than'."
  },

  // ==========================================
  // 7. PREPOSITIONS OF PLACE & TIME (📍)
  // ==========================================
  {
    id: 52,
    category: "Prepositions",
    categoryIcon: "📍",
    question: "We have our English exam _______ Monday morning.",
    options: ["A) in", "B) on", "C) at", "D) under"],
    correctIndex: 1,
    explanation: "We use 'on' for specific days of the week and dates: 'on Monday morning'."
  },
  {
    id: 53,
    category: "Prepositions",
    categoryIcon: "📍",
    question: "The school library opens _______ 8:30 AM.",
    options: ["A) on", "B) at", "C) in", "D) by"],
    correctIndex: 1,
    explanation: "We use 'at' for specific times of the clock: 'at 8:30 AM'."
  },
  {
    id: 54,
    category: "Prepositions",
    categoryIcon: "📍",
    question: "My birthday is _______ July.",
    options: ["A) in", "B) on", "C) at", "D) to"],
    correctIndex: 0,
    explanation: "We use 'in' for months, years, and seasons: 'in July'."
  },
  {
    id: 55,
    category: "Prepositions",
    categoryIcon: "📍",
    question: "The cat is sleeping peacefully _______ the sofa cushions.",
    options: ["A) between", "B) across", "C) through", "D) during"],
    correctIndex: 0,
    explanation: "'Between' is used when something is in the space separating two objects/cushions."
  },
  {
    id: 56,
    category: "Prepositions",
    categoryIcon: "📍",
    question: "Please put your pencil _______ your backpack.",
    options: ["A) into", "B) onto", "C) upon", "D) off"],
    correctIndex: 0,
    explanation: "'Into' expresses movement entering inside a container or bag."
  },
  {
    id: 57,
    category: "Prepositions",
    categoryIcon: "📍",
    question: "We usually go to the beach _______ the summer.",
    options: ["A) in", "B) on", "C) at", "D) of"],
    correctIndex: 0,
    explanation: "For seasons (summer, winter, etc.), we use the preposition 'in'."
  },
  {
    id: 58,
    category: "Prepositions",
    categoryIcon: "📍",
    question: "Who is standing _______ the door knocking?",
    options: ["A) at", "B) on", "C) over", "D) with"],
    correctIndex: 0,
    explanation: "We say someone is standing 'at the door'."
  },

  // ==========================================
  // 8. MODAL VERBS (Can, Must, Should, Have to) (🛡️)
  // ==========================================
  {
    id: 59,
    category: "Modal Verbs",
    categoryIcon: "🛡️",
    question: "You _______ look both ways before crossing the busy street.",
    options: ["A) must", "B) might", "C) can't", "D) mustn't"],
    correctIndex: 0,
    explanation: "'Must' expresses strong obligation and essential safety rules."
  },
  {
    id: 60,
    category: "Modal Verbs",
    categoryIcon: "🛡️",
    question: "You look exhausted! You _______ go to bed early tonight.",
    options: ["A) should", "B) must not", "C) can't", "D) shouldn't"],
    correctIndex: 0,
    explanation: "'Should' is used to give friendly advice and recommendations."
  },
  {
    id: 61,
    category: "Modal Verbs",
    categoryIcon: "🛡️",
    question: "Students _______ use their mobile phones during the exam. It is forbidden!",
    options: ["A) shouldn't", "B) mustn't", "C) don't have to", "D) can"],
    correctIndex: 1,
    explanation: "'Mustn't' expresses strict prohibition (not allowed by rule)."
  },
  {
    id: 62,
    category: "Modal Verbs",
    categoryIcon: "🛡️",
    question: "Tomorrow is Sunday, so I _______ wake up early.",
    options: ["A) don't have to", "B) mustn't", "C) can't", "D) shouldn't"],
    correctIndex: 0,
    explanation: "'Don't have to' means there is no necessity or obligation."
  },
  {
    id: 63,
    category: "Modal Verbs",
    categoryIcon: "🛡️",
    question: "Penguins are birds, but they _______ fly in the air.",
    options: ["A) can't", "B) must", "C) should", "D) can"],
    correctIndex: 0,
    explanation: "'Can't' expresses lack of physical ability."
  },
  {
    id: 64,
    category: "Modal Verbs",
    categoryIcon: "🛡️",
    question: "_______ I open the window, teacher? It is very warm in here.",
    options: ["A) May", "B) Must", "C) Should", "D) Will"],
    correctIndex: 0,
    explanation: "'May I...' is a polite and formal way to ask for permission."
  },

  // ==========================================
  // 9. ADVERBS OF FREQUENCY & MANNER (📊)
  // ==========================================
  {
    id: 65,
    category: "Adverbs",
    categoryIcon: "📊",
    question: "Which adverb expresses 0% frequency (never happens)?",
    options: ["A) always", "B) rarely", "C) sometimes", "D) never"],
    correctIndex: 3,
    explanation: "'Never' indicates an event or habit that happens 0% of the time."
  },
  {
    id: 66,
    category: "Adverbs",
    categoryIcon: "📊",
    question: "Which sentence has the adverb in the CORRECT position?",
    options: [
      "A) She goes always to school by bus.",
      "B) She always goes to school by bus.",
      "C) She goes to school always by bus.",
      "D) Always she goes to school by bus."
    ],
    correctIndex: 1,
    explanation: "Adverbs of frequency usually come before the main verb: 'always goes'."
  },
  {
    id: 67,
    category: "Adverbs",
    categoryIcon: "📊",
    question: "He plays guitar very _______. He is a great musician!",
    options: ["A) good", "B) well", "C) best", "D) goodly"],
    correctIndex: 1,
    explanation: "To describe the verb 'plays', we use the adverb 'well' (not adjective 'good')."
  },
  {
    id: 68,
    category: "Adverbs",
    categoryIcon: "📊",
    question: "The turtle moves very _______ through the grass.",
    options: ["A) slow", "B) slowly", "C) slower", "D) slowest"],
    correctIndex: 1,
    explanation: "The adverb of manner for 'slow' is 'slowly'."
  },
  {
    id: 69,
    category: "Adverbs",
    categoryIcon: "📊",
    question: "My father is _______ late for work; he always arrives 10 minutes early.",
    options: ["A) rarely", "B) always", "C) often", "D) usually"],
    correctIndex: 0,
    explanation: "'Rarely' (or seldom) means almost never."
  },

  // ==========================================
  // 10. CONJUNCTIONS & CONNECTORS (🔗)
  // ==========================================
  {
    id: 70,
    category: "Conjunctions",
    categoryIcon: "🔗",
    question: "I wanted to play outside, _______ it started raining heavily.",
    options: ["A) so", "B) because", "C) but", "D) or"],
    correctIndex: 2,
    explanation: "'But' shows contrast between wanting to play and the rain starting."
  },
  {
    id: 71,
    category: "Conjunctions",
    categoryIcon: "🔗",
    question: "He didn't study for the test, _______ he got a bad mark.",
    options: ["A) because", "B) so", "C) although", "D) but"],
    correctIndex: 1,
    explanation: "'So' connects a cause to its natural result or consequence."
  },
  {
    id: 72,
    category: "Conjunctions",
    categoryIcon: "🔗",
    question: "I drank a big glass of water _______ I was very thirsty.",
    options: ["A) because", "B) so", "C) but", "D) although"],
    correctIndex: 0,
    explanation: "'Because' gives the reason or explanation for an action."
  },
  {
    id: 73,
    category: "Conjunctions",
    categoryIcon: "🔗",
    question: "_______ it was freezing cold outside, she didn't wear a winter coat.",
    options: ["A) Because", "B) Although", "C) So", "D) Therefore"],
    correctIndex: 1,
    explanation: "'Although' introduces a surprising contrast / concession."
  },
  {
    id: 74,
    category: "Conjunctions",
    categoryIcon: "🔗",
    question: "Would you like orange juice _______ lemonade with your meal?",
    options: ["A) or", "B) but", "C) so", "D) because"],
    correctIndex: 0,
    explanation: "'Or' presents a choice between two alternatives."
  },

  // ==========================================
  // 11. QUANTIFIERS (Much, Many, Some, Any, A Few) (🔢)
  // ==========================================
  {
    id: 75,
    category: "Quantifiers",
    categoryIcon: "🔢",
    question: "How _______ water do you drink every day?",
    options: ["A) many", "B) much", "C) a few", "D) any"],
    correctIndex: 1,
    explanation: "'Water' is an uncountable noun, so we ask 'How much...?'."
  },
  {
    id: 76,
    category: "Quantifiers",
    categoryIcon: "🔢",
    question: "How _______ students are there in your classroom?",
    options: ["A) much", "B) many", "C) little", "D) any"],
    correctIndex: 1,
    explanation: "'Students' is a countable plural noun, requiring 'How many...?'."
  },
  {
    id: 77,
    category: "Quantifiers",
    categoryIcon: "🔢",
    question: "Is there _______ milk left in the fridge?",
    options: ["A) some", "B) any", "C) many", "D) few"],
    correctIndex: 1,
    explanation: "In standard questions and negative sentences, we use 'any'."
  },
  {
    id: 78,
    category: "Quantifiers",
    categoryIcon: "🔢",
    question: "I have _______ close friends who always support me.",
    options: ["A) a few", "B) a little", "C) much", "D) any"],
    correctIndex: 0,
    explanation: "'A few' is used with countable plural nouns like 'friends'."
  },
  {
    id: 79,
    category: "Quantifiers",
    categoryIcon: "🔢",
    question: "Can I have _______ sugar in my tea, please?",
    options: ["A) a few", "B) a little", "C) many", "D) any"],
    correctIndex: 1,
    explanation: "'A little' is used with uncountable nouns like 'sugar'."
  },

  // ==========================================
  // 12. PRONOUNS & POSSESSIVES (👤)
  // ==========================================
  {
    id: 80,
    category: "Pronouns",
    categoryIcon: "👤",
    question: "This backpack belongs to me. It is _______.",
    options: ["A) my", "B) mine", "C) me", "D) myself"],
    correctIndex: 1,
    explanation: "'Mine' is a possessive pronoun used without a following noun."
  },
  {
    id: 81,
    category: "Pronouns",
    categoryIcon: "👤",
    question: "The little girl hurt _______ while riding her skateboard.",
    options: ["A) himself", "B) herself", "C) itself", "D) itself"],
    correctIndex: 1,
    explanation: "The reflexive pronoun for 'The little girl' (female) is 'herself'."
  },
  {
    id: 82,
    category: "Pronouns",
    categoryIcon: "👤",
    question: "Whose jacket is this? It's not _______; it's David's.",
    options: ["A) mine", "B) my", "C) your", "D) our"],
    correctIndex: 0,
    explanation: "'Mine' stands alone to mean 'my jacket'."
  },
  {
    id: 83,
    category: "Pronouns",
    categoryIcon: "👤",
    question: "Did _______ see where my notebook went?",
    options: ["A) anyone", "B) someone", "C) no one", "D) anything"],
    correctIndex: 0,
    explanation: "In general questions asking about people, 'anyone' is appropriate."
  },

  // ==========================================
  // 13. QUESTION FORMS & WH- WORDS (❓)
  // ==========================================
  {
    id: 84,
    category: "Question Forms",
    categoryIcon: "❓",
    question: "_______ did you leave the party early last night?",
    options: ["A) Why", "B) Who", "C) What", "D) Which"],
    correctIndex: 0,
    explanation: "'Why' asks for reasons and explanations."
  },
  {
    id: 85,
    category: "Question Forms",
    categoryIcon: "❓",
    question: "_______ shoes are these on the floor?",
    options: ["A) Who", "B) Whose", "C) Whom", "D) Who's"],
    correctIndex: 1,
    explanation: "'Whose' asks about ownership or possession."
  },
  {
    id: 86,
    category: "Question Forms",
    categoryIcon: "❓",
    question: "You like rock music, _______ you?",
    options: ["A) don't", "B) do", "C) aren't", "D) won't"],
    correctIndex: 0,
    explanation: "A positive statement in simple present takes a negative tag: 'don't you?'."
  },
  {
    id: 87,
    category: "Question Forms",
    categoryIcon: "❓",
    question: "_______ one do you prefer: the red cap or the blue cap?",
    options: ["A) Which", "B) Where", "C) When", "D) How"],
    correctIndex: 0,
    explanation: "'Which' is used when choosing between a limited set of items."
  },
  {
    id: 88,
    category: "Question Forms",
    categoryIcon: "❓",
    question: "_______ long does it take to travel from Paris to Rome by train?",
    options: ["A) How", "B) What", "C) Where", "D) Why"],
    correctIndex: 0,
    explanation: "'How long' asks about duration of time or length."
  },

  // ==========================================
  // 14. DAILY CONVERSATION & SOCIAL ENGLISH (🗣️)
  // ==========================================
  {
    id: 89,
    category: "Conversation",
    categoryIcon: "🗣️",
    question: "Waiter: 'Are you ready to order?' — Customer: '_______'",
    options: [
      "A) Yes, I'd like the grilled chicken, please.",
      "B) You are welcome.",
      "C) Never mind, thank you.",
      "D) It doesn't matter."
    ],
    correctIndex: 0,
    explanation: "'I'd like the..., please' is the natural and polite way to order food."
  },
  {
    id: 90,
    category: "Conversation",
    categoryIcon: "🗣️",
    question: "Friend: 'I passed my math test with 100%!' — You: '_______'",
    options: [
      "A) Congratulations! That's awesome!",
      "B) I am so sorry to hear that.",
      "C) Better luck next time!",
      "D) Excuse me!"
    ],
    correctIndex: 0,
    explanation: "'Congratulations!' is the appropriate reaction to someone's success."
  },
  {
    id: 91,
    category: "Conversation",
    categoryIcon: "🗣️",
    question: "Stranger: 'Could you tell me how to get to the museum?' — You: '_______'",
    options: [
      "A) Go straight ahead and turn left at the traffic light.",
      "B) Yes, the museum was open yesterday.",
      "C) I don't like museums.",
      "D) It is five o'clock."
    ],
    correctIndex: 0,
    explanation: "Giving clear directions is the proper response to asking for directions."
  },
  {
    id: 92,
    category: "Conversation",
    categoryIcon: "🗣️",
    question: "Someone accidentally bumps into you in the hallway and says 'I'm so sorry!'. What do you say?",
    options: [
      "A) That's okay! No problem.",
      "B) You are welcome.",
      "C) Happy to help!",
      "D) Good job!"
    ],
    correctIndex: 0,
    explanation: "'That's okay / No problem' accepts an apology politely."
  },
  {
    id: 93,
    category: "Conversation",
    categoryIcon: "🗣️",
    question: "Your classmate sneezes in class. What polite expression do you say in English?",
    options: [
      "A) Bless you!",
      "B) Cheers!",
      "C) Bon appetit!",
      "D) Good health!"
    ],
    correctIndex: 0,
    explanation: "In English-speaking culture, you say 'Bless you!' when someone sneezes."
  },
  {
    id: 94,
    category: "Conversation",
    categoryIcon: "🗣️",
    question: "Shopkeeper: 'Can I help you find anything?' — Customer: '_______'",
    options: [
      "A) No thanks, I'm just looking around.",
      "B) Yes, you are right.",
      "C) Same to you!",
      "D) Don't mention it."
    ],
    correctIndex: 0,
    explanation: "'No thanks, I'm just browsing/looking' is the common shopping response."
  },

  // ==========================================
  // 15. PAST CONTINUOUS & MIXED PAST (🎬)
  // ==========================================
  {
    id: 95,
    category: "Past Continuous",
    categoryIcon: "🎬",
    question: "While I _______ for the school bus, the rain started pouring.",
    options: ["A) was waiting", "B) waited", "C) am waiting", "D) were waiting"],
    correctIndex: 0,
    explanation: "With 'While' and subject 'I' describing an ongoing background action: 'was waiting'."
  },
  {
    id: 96,
    category: "Past Continuous",
    categoryIcon: "🎬",
    question: "At 8 PM yesterday, the students _______ for their English quiz.",
    options: ["A) were studying", "B) was studying", "C) are studying", "D) studied"],
    correctIndex: 0,
    explanation: "Specific point in the past with plural 'students' requires 'were studying'."
  },
  {
    id: 97,
    category: "Past Continuous",
    categoryIcon: "🎬",
    question: "He broke his arm while he _______ his skateboard down the hill.",
    options: ["A) was riding", "B) rode", "C) is riding", "D) were riding"],
    correctIndex: 0,
    explanation: "A continuous action in progress in the past uses 'was riding'."
  },
  {
    id: 98,
    category: "Past Continuous",
    categoryIcon: "🎬",
    question: "What _______ you doing when the fire alarm sounded?",
    options: ["A) was", "B) were", "C) did", "D) are"],
    correctIndex: 1,
    explanation: "With pronoun 'you' in past continuous questions, we use 'were'."
  },

  // ==========================================
  // 16. PRESENT PERFECT BASICS (✨)
  // ==========================================
  {
    id: 99,
    category: "Present Perfect",
    categoryIcon: "✨",
    question: "Have you ever _______ to New York City?",
    options: ["A) be", "B) been", "C) went", "D) was"],
    correctIndex: 1,
    explanation: "With 'Have you ever...', we use the past participle 'been'."
  },
  {
    id: 100,
    category: "Present Perfect",
    categoryIcon: "✨",
    question: "I have already _______ my lunch, so I'm not hungry.",
    options: ["A) ate", "B) eaten", "C) eat", "D) eating"],
    correctIndex: 1,
    explanation: "After auxiliary 'have/has' in present perfect, use the past participle 'eaten'."
  },
  {
    id: 101,
    category: "Present Perfect",
    categoryIcon: "✨",
    question: "She has lived in this city _______ five years.",
    options: ["A) since", "B) for", "C) during", "D) from"],
    correctIndex: 1,
    explanation: "We use 'for' with a duration of time (five years), and 'since' with a starting point."
  },
  {
    id: 102,
    category: "Present Perfect",
    categoryIcon: "✨",
    question: "He hasn't finished his art project _______.",
    options: ["A) already", "B) yet", "C) just", "D) never"],
    correctIndex: 1,
    explanation: "In negative present perfect sentences at the end, we use 'yet'."
  },

  // ==========================================
  // 17. COLLOCATIONS & COMMON PHRASES (🧩)
  // ==========================================
  {
    id: 103,
    category: "Collocations",
    categoryIcon: "🧩",
    question: "Every morning, I _______ my bed and tidy up my room.",
    options: ["A) make", "B) do", "C) create", "D) take"],
    correctIndex: 0,
    explanation: "The correct English collocation is to 'make the bed'."
  },
  {
    id: 104,
    category: "Collocations",
    categoryIcon: "🧩",
    question: "Don't forget to _______ your teeth before going to sleep!",
    options: ["A) wash", "B) brush", "C) sweep", "D) comb"],
    correctIndex: 1,
    explanation: "We 'brush' teeth and hair, but we 'wash' hands and face."
  },
  {
    id: 105,
    category: "Collocations",
    categoryIcon: "🧩",
    question: "Can you please _______ the table for dinner?",
    options: ["A) set", "B) make", "C) do", "D) fix"],
    correctIndex: 0,
    explanation: "To arrange plates and silverware for a meal is to 'set the table' (or lay the table)."
  },
  {
    id: 106,
    category: "Collocations",
    categoryIcon: "🧩",
    question: "Students should always _______ attention in class.",
    options: ["A) pay", "B) give", "C) make", "D) spend"],
    correctIndex: 0,
    explanation: "The standard English idiom is to 'pay attention'."
  },
  {
    id: 107,
    category: "Collocations",
    categoryIcon: "🧩",
    question: "It is okay to _______ mistakes when you are learning a new language.",
    options: ["A) make", "B) do", "C) build", "D) take"],
    correctIndex: 0,
    explanation: "In English, you 'make a mistake' (not 'do a mistake')."
  },
  {
    id: 108,
    category: "Collocations",
    categoryIcon: "🧩",
    question: "I need to _______ my homework before I can play video games.",
    options: ["A) do", "B) make", "C) act", "D) write"],
    correctIndex: 0,
    explanation: "We say 'do homework' and 'do chores'."
  },
  {
    id: 109,
    category: "Collocations",
    categoryIcon: "🧩",
    question: "Let's _______ a photo together in front of the castle!",
    options: ["A) take", "B) make", "C) do", "D) catch"],
    correctIndex: 0,
    explanation: "The phrase is to 'take a photo' or 'take a picture'."
  },

  // ==========================================
  // 18. READING COMPREHENSION & MINI-RIDDLES (🧩)
  // ==========================================
  {
    id: 110,
    category: "Riddles & Logic",
    categoryIcon: "🧩",
    question: "I have hands and a face, but no arms and no legs. What am I?",
    options: ["A) A clock", "B) A mirror", "C) A robot", "D) A doll"],
    correctIndex: 0,
    explanation: "A clock has hour/minute 'hands' and a clock 'face'."
  },
  {
    id: 111,
    category: "Riddles & Logic",
    categoryIcon: "🧩",
    question: "I am tall when I am young, and I am short when I am old. What am I?",
    options: ["A) A candle", "B) A tree", "C) A giraffe", "D) A pencil"],
    correctIndex: 0,
    explanation: "A candle melts down and becomes shorter as it burns."
  },
  {
    id: 112,
    category: "Riddles & Logic",
    categoryIcon: "🧩",
    question: "What gets wetter the more it dries?",
    options: ["A) A towel", "B) A sponge", "C) Raincoat", "D) Soap"],
    correctIndex: 0,
    explanation: "A towel absorbs moisture and becomes wet as it dries your body."
  },
  {
    id: 113,
    category: "Riddles & Logic",
    categoryIcon: "🧩",
    question: "What has a neck, but no head?",
    options: ["A) A bottle", "B) A chair", "C) A shirt", "D) A coin"],
    correctIndex: 0,
    explanation: "A bottle has an upper narrow section called the 'neck'."
  },
  {
    id: 114,
    category: "Riddles & Logic",
    categoryIcon: "🧩",
    question: "What has keys that open no locks, and space with no rooms?",
    options: ["A) A keyboard", "B) A map", "C) A car", "D) A safe"],
    correctIndex: 0,
    explanation: "A computer keyboard has letter keys and a 'space' bar."
  },

  // ==========================================
  // 19. OPPOSITES & SYNONYMS (🔀)
  // ==========================================
  {
    id: 115,
    category: "Opposites & Synonyms",
    categoryIcon: "🔀",
    question: "What is the OPPOSITE of 'POLITE'?",
    options: ["A) rude", "B) kind", "C) friendly", "D) generous"],
    correctIndex: 0,
    explanation: "'Rude' (or impolite) is the direct opposite of 'polite'."
  },
  {
    id: 116,
    category: "Opposites & Synonyms",
    categoryIcon: "🔀",
    question: "What is the OPPOSITE of 'BORING'?",
    options: ["A) exciting", "B) dull", "C) tired", "D) sleepy"],
    correctIndex: 0,
    explanation: "Something that is not boring is 'exciting' or 'interesting'."
  },
  {
    id: 117,
    category: "Opposites & Synonyms",
    categoryIcon: "🔀",
    question: "What is the SYNONYM of 'TINY'?",
    options: ["A) very small", "B) gigantic", "C) heavy", "D) wide"],
    correctIndex: 0,
    explanation: "'Tiny' means extremely or very small."
  },
  {
    id: 118,
    category: "Opposites & Synonyms",
    categoryIcon: "🔀",
    question: "What is the OPPOSITE of 'NOISY'?",
    options: ["A) quiet", "B) loud", "C) energetic", "D) crowded"],
    correctIndex: 0,
    explanation: "The antonym of 'noisy' is 'quiet'."
  },
  {
    id: 119,
    category: "Opposites & Synonyms",
    categoryIcon: "🔀",
    question: "What is the SYNONYM of 'START'?",
    options: ["A) begin", "B) finish", "C) stop", "D) pause"],
    correctIndex: 0,
    explanation: "'Begin' and 'start' are synonyms meaning to initiate an action."
  },

  // ==========================================
  // 20. ENVIRONMENT & NATURE (🌍)
  // ==========================================
  {
    id: 120,
    category: "Environment & Nature",
    categoryIcon: "🌍",
    question: "To protect nature, we should _______ plastic bottles instead of throwing them away.",
    options: ["A) recycle", "B) pollute", "C) waste", "D) burn"],
    correctIndex: 0,
    explanation: "'Recycle' means processing used materials to make new products."
  },
  {
    id: 121,
    category: "Environment & Nature",
    categoryIcon: "🌍",
    question: "The Amazon rainforest is famous for having millions of different plant and animal _______.",
    options: ["A) species", "B) seasons", "C) furniture", "D) ingredients"],
    correctIndex: 0,
    explanation: "'Species' refers to distinct biological classifications of animals/plants."
  },
  {
    id: 122,
    category: "Environment & Nature",
    categoryIcon: "🌍",
    question: "Solar panels convert energy from the _______ into electricity.",
    options: ["A) Sun", "B) Moon", "C) Ocean", "D) Wind"],
    correctIndex: 0,
    explanation: "'Solar' comes from the Latin word for sun."
  },
  {
    id: 123,
    category: "Environment & Nature",
    categoryIcon: "🌍",
    question: "An animal that eats only plants is called a _______.",
    options: ["A) herbivore", "B) carnivore", "C) predator", "D) insect"],
    correctIndex: 0,
    explanation: "A 'herbivore' eats plants; a carnivore eats meat."
  },

  // ==========================================
  // 21. FOOD, COOKING & HEALTH (🥗)
  // ==========================================
  {
    id: 124,
    category: "Food & Health",
    categoryIcon: "🥗",
    question: "To make an omelet, you need to _______ the eggs in a bowl first.",
    options: ["A) beat", "B) bake", "C) freeze", "D) peel"],
    correctIndex: 0,
    explanation: "We 'beat' or 'whisk' eggs before cooking an omelet."
  },
  {
    id: 125,
    category: "Food & Health",
    categoryIcon: "🥗",
    question: "Which of the following is a healthy source of protein?",
    options: ["A) grilled chicken", "B) potato chips", "C) cotton candy", "D) soda"],
    correctIndex: 0,
    explanation: "Chicken, eggs, beans, and fish are rich sources of dietary protein."
  },
  {
    id: 126,
    category: "Food & Health",
    categoryIcon: "🥗",
    question: "You should wash your hands before eating to get rid of _______.",
    options: ["A) germs", "B) vitamins", "C) minerals", "D) nutrients"],
    correctIndex: 0,
    explanation: "Washing hands with soap removes harmful bacteria and 'germs'."
  },
  {
    id: 127,
    category: "Food & Health",
    categoryIcon: "🥗",
    question: "What cooking verb means to cook food in boiling water or hot steam?",
    options: ["A) boil", "B) fry", "C) roast", "D) chop"],
    correctIndex: 0,
    explanation: "'Boil' means cooking food submerged in bubbling hot water at 100°C."
  },

  // ==========================================
  // 22. HOBBIES & FREE TIME (🎨)
  // ==========================================
  {
    id: 128,
    category: "Hobbies & Free Time",
    categoryIcon: "🎨",
    question: "Emma loves painting landscapes. Her favorite subject is _______.",
    options: ["A) Art", "B) Geography", "C) History", "D) Mathematics"],
    correctIndex: 0,
    explanation: "Painting, drawing, and sculpting are part of 'Art'."
  },
  {
    id: 129,
    category: "Hobbies & Free Time",
    categoryIcon: "🎨",
    question: "In chess, which piece can move in an 'L' shape?",
    options: ["A) Knight", "B) Bishop", "C) Rook", "D) Queen"],
    correctIndex: 0,
    explanation: "The Knight (horse) is the only chess piece that jumps in an L-shape."
  },
  {
    id: 130,
    category: "Hobbies & Free Time",
    categoryIcon: "🎨",
    question: "He is crazy _______ playing online multiplayer video games.",
    options: ["A) about", "B) at", "C) on", "D) in"],
    correctIndex: 0,
    explanation: "The prepositional adjective combination is 'crazy about (something)'."
  },
  {
    id: 131,
    category: "Hobbies & Free Time",
    categoryIcon: "🎨",
    question: "I am very good _______ solving Rubik's cubes quickly.",
    options: ["A) at", "B) in", "C) with", "D) on"],
    correctIndex: 0,
    explanation: "We say someone is 'good at' an activity or skill."
  },
  {
    id: 132,
    category: "Hobbies & Free Time",
    categoryIcon: "🎨",
    question: "She is interested _______ learning how to play the electric guitar.",
    options: ["A) in", "B) on", "C) for", "D) at"],
    correctIndex: 0,
    explanation: "The standard phrase is 'interested in' doing something."
  },

  // ==========================================
  // 23. TECHNOLOGY & INTERNET (💻)
  // ==========================================
  {
    id: 133,
    category: "Technology",
    categoryIcon: "💻",
    question: "What do you need to enter along with your username to log into an account?",
    options: ["A) password", "B) keyboard", "C) monitor", "D) mousepad"],
    correctIndex: 0,
    explanation: "A 'password' secures online accounts from unauthorized access."
  },
  {
    id: 134,
    category: "Technology",
    categoryIcon: "💻",
    question: "To save an image from the internet onto your smartphone, you _______ it.",
    options: ["A) download", "B) upload", "C) delete", "D) restart"],
    correctIndex: 0,
    explanation: "'Download' means transferring data/files from the internet to your device."
  },
  {
    id: 135,
    category: "Technology",
    categoryIcon: "💻",
    question: "Which of these is a popular wireless technology used to connect devices without cables?",
    options: ["A) Bluetooth", "B) Bluebird", "C) Redwire", "D) Silvernet"],
    correctIndex: 0,
    explanation: "'Bluetooth' is the short-range wireless standard for headphones, mice, etc."
  },
  {
    id: 136,
    category: "Technology",
    categoryIcon: "💻",
    question: "My phone battery is at 3%! Where is the _______?",
    options: ["A) charger", "B) screen", "C) case", "D) microphone"],
    correctIndex: 0,
    explanation: "You plug a 'charger' into power to replenish a phone battery."
  },

  // ==========================================
  // 24. GEOGRAPHY & WORLD FACTS (🗺️)
  // ==========================================
  {
    id: 137,
    category: "World & Geography",
    categoryIcon: "🗺️",
    question: "What is the capital city of England?",
    options: ["A) London", "B) Manchester", "C) Liverpool", "D) Edinburgh"],
    correctIndex: 0,
    explanation: "London is the capital and largest city of England and the United Kingdom."
  },
  {
    id: 138,
    category: "World & Geography",
    categoryIcon: "🗺️",
    question: "Which ocean is the largest on planet Earth?",
    options: ["A) Pacific Ocean", "B) Atlantic Ocean", "C) Indian Ocean", "D) Arctic Ocean"],
    correctIndex: 0,
    explanation: "The Pacific Ocean covers over 30% of Earth's total surface area."
  },
  {
    id: 139,
    category: "World & Geography",
    categoryIcon: "🗺️",
    question: "The Eiffel Tower is a famous monument located in _______.",
    options: ["A) Paris, France", "B) Rome, Italy", "C) Berlin, Germany", "D) Madrid, Spain"],
    correctIndex: 0,
    explanation: "The Eiffel Tower was constructed in Paris, France in 1889."
  },
  {
    id: 140,
    category: "World & Geography",
    categoryIcon: "🗺️",
    question: "Kangaroos and koalas are wild animals native to which continent?",
    options: ["A) Australia", "B) Africa", "C) South America", "D) Asia"],
    correctIndex: 0,
    explanation: "Kangaroos and koalas are marsupials unique and native to Australia."
  },

  // ==========================================
  // 25. JOBS & OCCUPATIONS (👔)
  // ==========================================
  {
    id: 141,
    category: "Jobs & Work",
    categoryIcon: "👔",
    question: "A person who puts out dangerous fires and rescues people is a _______.",
    options: ["A) firefighter", "B) police officer", "C) soldier", "D) pilot"],
    correctIndex: 0,
    explanation: "A 'firefighter' extinguishes fires and performs emergency rescues."
  },
  {
    id: 142,
    category: "Jobs & Work",
    categoryIcon: "👔",
    question: "A person who flies commercial airplanes carrying passengers is a _______.",
    options: ["A) pilot", "B) driver", "C) captain", "D) conductor"],
    correctIndex: 0,
    explanation: "A 'pilot' operates aircraft flight controls in aviation."
  },
  {
    id: 143,
    category: "Jobs & Work",
    categoryIcon: "👔",
    question: "A medical specialist who performs surgical operations in hospitals is a _______.",
    options: ["A) surgeon", "B) nurse", "C) vet", "D) dentist"],
    correctIndex: 0,
    explanation: "A 'surgeon' is a medical doctor trained to perform surgery."
  },
  {
    id: 144,
    category: "Jobs & Work",
    categoryIcon: "👔",
    question: "A person who reports news stories on television or in newspapers is a _______.",
    options: ["A) journalist", "B) novelist", "C) singer", "D) director"],
    correctIndex: 0,
    explanation: "A 'journalist' (or reporter) investigates and reports news."
  },

  // ==========================================
  // 26. SPORTS & COMPETITIONS (⚽)
  // ==========================================
  {
    id: 145,
    category: "Sports",
    categoryIcon: "⚽",
    question: "How many players are on the field for one football (soccer) team during a match?",
    options: ["A) 11", "B) 9", "C) 10", "D) 12"],
    correctIndex: 0,
    explanation: "A standard soccer team fields 11 players including 1 goalkeeper."
  },
  {
    id: 146,
    category: "Sports",
    categoryIcon: "⚽",
    question: "In which sport do athletes hit a shuttlecock over a high net using light rackets?",
    options: ["A) badminton", "B) basketball", "C) tennis", "D) volleyball"],
    correctIndex: 0,
    explanation: "'Badminton' is played with lightweight rackets and a feathered shuttlecock."
  },
  {
    id: 147,
    category: "Sports",
    categoryIcon: "⚽",
    question: "You need a ball, a hoop, and a basketball court. The game is _______.",
    options: ["A) basketball", "B) baseball", "C) hockey", "D) rugby"],
    correctIndex: 0,
    explanation: "Basketball is played by shooting a ball through an elevated hoop."
  },

  // ==========================================
  // 27. MORE ESSENTIAL GRAMMAR & SENTENCE STRUCTURE (📝)
  // ==========================================
  {
    id: 148,
    category: "Grammar",
    categoryIcon: "📝",
    question: "Choose the correct sentence:",
    options: [
      "A) There is many apples on the table.",
      "B) There are many apples on the table.",
      "C) There is much apples on the table.",
      "D) There are much apples on the table."
    ],
    correctIndex: 1,
    explanation: "'Apples' is countable plural, so we use 'There are many...'."
  },
  {
    id: 149,
    category: "Grammar",
    categoryIcon: "📝",
    question: "What is the plural form of the word 'CHILD'?",
    options: ["A) childs", "B) children", "C) childrens", "D) childes"],
    correctIndex: 1,
    explanation: "'Child' is an irregular plural noun: 1 child -> 2 children."
  },
  {
    id: 150,
    category: "Grammar",
    categoryIcon: "📝",
    question: "What is the plural form of 'FOOT'?",
    options: ["A) foots", "B) feet", "C) feets", "D) footes"],
    correctIndex: 1,
    explanation: "'Foot' has the irregular plural 'feet' (one foot, two feet)."
  },
  {
    id: 151,
    category: "Grammar",
    categoryIcon: "📝",
    question: "What is the plural form of 'MOUSE' (the animal)?",
    options: ["A) mouses", "B) mice", "C) meese", "D) mices"],
    correctIndex: 1,
    explanation: "The plural of mouse (the animal) is 'mice'."
  },
  {
    id: 152,
    category: "Grammar",
    categoryIcon: "📝",
    question: "If it rains tomorrow, we _______ stay at home and watch movies.",
    options: ["A) will", "B) would", "C) did", "D) are"],
    correctIndex: 0,
    explanation: "In first conditional (Real future condition: If + present, will + verb), we use 'will'."
  },
  {
    id: 153,
    category: "Grammar",
    categoryIcon: "📝",
    question: "She sings _______ than anyone else in our choir.",
    options: ["A) more beautifully", "B) beautiful", "C) most beautiful", "D) beautifuller"],
    correctIndex: 0,
    explanation: "To compare manner of an action with an adverb, use 'more beautifully than'."
  },
  {
    id: 154,
    category: "Grammar",
    categoryIcon: "📝",
    question: "I have known my best friend _______ 2020.",
    options: ["A) since", "B) for", "C) in", "D) from"],
    correctIndex: 0,
    explanation: "We use 'since' with a specific starting year or date (since 2020)."
  },
  {
    id: 155,
    category: "Grammar",
    categoryIcon: "📝",
    question: "Which word is an ADJECTIVE?",
    options: ["A) carefully", "B) happiness", "C) cheerful", "D) celebrate"],
    correctIndex: 2,
    explanation: "'Cheerful' describes a noun (adjective); carefully is adverb, happiness is noun."
  },
  {
    id: 156,
    category: "Grammar",
    categoryIcon: "📝",
    question: "Neither Tom _______ Jerry was at the meeting.",
    options: ["A) nor", "B) or", "C) and", "D) but"],
    correctIndex: 0,
    explanation: "The correlative conjunction pair is 'neither ... nor'."
  },
  {
    id: 157,
    category: "Grammar",
    categoryIcon: "📝",
    question: "Either you leave right now, _______ you will miss your flight.",
    options: ["A) or", "B) nor", "C) and", "D) so"],
    correctIndex: 0,
    explanation: "The correlative conjunction pair is 'either ... or'."
  },
  {
    id: 158,
    category: "Grammar",
    categoryIcon: "📝",
    question: "What is the past participle of the verb 'SWIM'?",
    options: ["A) swam", "B) swum", "C) swimmed", "D) swimming"],
    correctIndex: 1,
    explanation: "The verb forms are: swim (base), swam (simple past), swum (past participle)."
  },
  {
    id: 159,
    category: "Grammar",
    categoryIcon: "📝",
    question: "What is the past form of the verb 'FLY'?",
    options: ["A) flied", "B) flew", "C) flown", "D) flyed"],
    correctIndex: 1,
    explanation: "The simple past of 'fly' is 'flew'. ('Flown' is past participle)."
  },
  {
    id: 160,
    category: "Grammar",
    categoryIcon: "📝",
    question: "What is the past form of 'SLEEP'?",
    options: ["A) sleeped", "B) slept", "C) slip", "D) sleapt"],
    correctIndex: 1,
    explanation: "The simple past of 'sleep' is 'slept'."
  },
  {
    id: 161,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "What do you call the daughter of your brother or sister?",
    options: ["A) niece", "B) nephew", "C) cousin", "D) aunt"],
    correctIndex: 0,
    explanation: "A female child of your sibling is your 'niece' (male child is 'nephew')."
  },
  {
    id: 162,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "What do you call the son of your brother or sister?",
    options: ["A) nephew", "B) niece", "C) uncle", "D) grandson"],
    correctIndex: 0,
    explanation: "A male child of your sibling is your 'nephew'."
  },
  {
    id: 163,
    category: "Vocabulary",
    categoryIcon: "📚",
    question: "Which of these words means 'very delicious'?",
    options: ["A) yummy", "B) bitter", "C) sour", "D) tasteless"],
    correctIndex: 0,
    explanation: "'Yummy' or 'mouth-watering' means exceptionally delicious."
  },
  {
    id: 164,
    category: "Conversation",
    categoryIcon: "🗣️",
    question: "How do you politely decline an invitation to a party?",
    options: [
      "A) I'd love to, but I have a doctor's appointment.",
      "B) I don't want to see you.",
      "C) Your party sounds boring.",
      "D) You must cancel it."
    ],
    correctIndex: 0,
    explanation: "'I'd love to, but...' shows polite regret with a gentle reason."
  },
  {
    id: 165,
    category: "Grammar",
    categoryIcon: "📝",
    question: "What is the superlative form of 'INTERESTING'?",
    options: [
      "A) the most interesting",
      "B) the interestingest",
      "C) more interesting",
      "D) most interesting"
    ],
    correctIndex: 0,
    explanation: "Superlative of 3+ syllable adjectives is 'the most interesting'."
  }
];

// Export for both Browser global and Node.js testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { QUESTION_BANK };
}
