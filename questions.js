/**
 * DON'T SAY YES OR NO! - Question Bank
 * Specifically designed for 7th & 8th Grade English Learners (A2 - B1 CEFR)
 * Over 180+ engaging, conversational, and baiting questions.
 */

const QUESTION_BANK = [
  // ==========================================
  // CATEGORY 1: FOOD & DRINKS (🍕)
  // ==========================================
  { id: 1, text: "Do you like pizza?", category: "🍕 Food & Drinks", difficulty: "easy", tip: "I love it! / Absolutely!" },
  { id: 2, text: "Do you like chocolate?", category: "🍕 Food & Drinks", difficulty: "easy", tip: "It is delicious! / Definitely!" },
  { id: 3, text: "Can you cook dinner for your family?", category: "🍕 Food & Drinks", difficulty: "medium", tip: "I can make pasta! / Not yet!" },
  { id: 4, text: "Do you like spicy food?", category: "🍕 Food & Drinks", difficulty: "easy", tip: "It burns my tongue! / Sometimes!" },
  { id: 5, text: "Do you drink milk every morning?", category: "🍕 Food & Drinks", difficulty: "medium", tip: "I prefer orange juice! / Rarely!" },
  { id: 6, text: "Do you put pineapple on your pizza?", category: "🍕 Food & Drinks", difficulty: "tricky", tip: "That is illegal! / Never!" },
  { id: 7, text: "Is ice cream your favorite dessert?", category: "🍕 Food & Drinks", difficulty: "tricky", tip: "Waffles are better! / For sure!" },
  { id: 8, text: "Do you eat vegetables every day?", category: "🍕 Food & Drinks", difficulty: "medium", tip: "I try my best! / Only carrots!" },
  { id: 9, text: "Do you like eating fast food?", category: "🍕 Food & Drinks", difficulty: "easy", tip: "Burgers are awesome! / Once a week!" },
  { id: 10, text: "Can you bake a chocolate cake?", category: "🍕 Food & Drinks", difficulty: "medium", tip: "My mom helps me! / I am learning!" },
  { id: 11, text: "Do you prefer tea over coffee?", category: "🍕 Food & Drinks", difficulty: "medium", tip: "Tea smells better! / Always coffee!" },
  { id: 12, text: "Have you ever eaten sushi?", category: "🍕 Food & Drinks", difficulty: "medium", tip: "I tried it once! / Not so far!" },
  { id: 13, text: "Do you like eating popcorn at the cinema?", category: "🍕 Food & Drinks", difficulty: "easy", tip: "Extra butter please! / Every time!" },
  { id: 14, text: "Do you hate eating broccoli?", category: "🍕 Food & Drinks", difficulty: "tricky", tip: "It tastes strange! / It is healthy!" },
  { id: 15, text: "Is water your favorite drink?", category: "🍕 Food & Drinks", difficulty: "tricky", tip: "It is refreshing! / I prefer soda!" },
  { id: 16, text: "Do you like sweet candy?", category: "🍕 Food & Drinks", difficulty: "easy", tip: "Gummies are great! / Too much sugar!" },
  { id: 17, text: "Can you eat five slices of pizza right now?", category: "🍕 Food & Drinks", difficulty: "tricky", tip: "I am super hungry! / My stomach would burst!" },
  { id: 18, text: "Do you drink energy drinks?", category: "🍕 Food & Drinks", difficulty: "medium", tip: "They are too sweet! / Occasionally!" },
  { id: 19, text: "Do you enjoy eating breakfast in bed?", category: "🍕 Food & Drinks", difficulty: "medium", tip: "Crumbs get everywhere! / It feels luxurious!" },
  { id: 20, text: "Do you like sour lemon candy?", category: "🍕 Food & Drinks", difficulty: "easy", tip: "It makes funny faces! / Very much!" },

  // ==========================================
  // CATEGORY 2: SCHOOL & FRIENDS (🏫)
  // ==========================================
  { id: 21, text: "Do you like your school?", category: "🏫 School & Friends", difficulty: "easy", tip: "My friends are there! / Breaks are fun!" },
  { id: 22, text: "Do you have a best friend?", category: "🏫 School & Friends", difficulty: "easy", tip: "We hang out daily! / Many close friends!" },
  { id: 23, text: "Is English easy for you?", category: "🏫 School & Friends", difficulty: "tricky", tip: "Grammar is challenging! / Pretty simple!" },
  { id: 24, text: "Do you enjoy doing homework?", category: "🏫 School & Friends", difficulty: "tricky", tip: "I prefer playing games! / Rarely!" },
  { id: 25, text: "Do you like your English teacher?", category: "🏫 School & Friends", difficulty: "tricky", tip: "Our teacher is wonderful! / Most definitely!" },
  { id: 26, text: "Do you like school holidays?", category: "🏫 School & Friends", difficulty: "easy", tip: "Holidays are paradise! / The best time!" },
  { id: 27, text: "Are you good at English?", category: "🏫 School & Friends", difficulty: "tricky", tip: "I am practicing hard! / Getting better!" },
  { id: 28, text: "Do you have a strict teacher?", category: "🏫 School & Friends", difficulty: "medium", tip: "Some are very serious! / They want us to learn!" },
  { id: 29, text: "Do you sit in the front row in class?", category: "🏫 School & Friends", difficulty: "medium", tip: "I prefer the back! / Middle row!" },
  { id: 30, text: "Do you forget your pencil case at home?", category: "🏫 School & Friends", difficulty: "medium", tip: "I borrow from friends! / Sometimes!" },
  { id: 31, text: "Is math your favorite subject?", category: "🏫 School & Friends", difficulty: "tricky", tip: "Numbers confuse me! / Science is better!" },
  { id: 32, text: "Do you like reading books in the library?", category: "🏫 School & Friends", difficulty: "medium", tip: "It is quiet and peaceful! / Comics only!" },
  { id: 33, text: "Do you study for exams the night before?", category: "🏫 School & Friends", difficulty: "tricky", tip: "I panic study! / I prepare early!" },
  { id: 34, text: "Are you in 7th or 8th grade?", category: "🏫 School & Friends", difficulty: "tricky", tip: "I am in 8th grade! / Middle schooler!" },
  { id: 35, text: "Do you have a locker at school?", category: "🏫 School & Friends", difficulty: "medium", tip: "We use our backpacks! / Mine is messy!" },
  { id: 36, text: "Do you enjoy art and drawing classes?", category: "🏫 School & Friends", difficulty: "easy", tip: "Colors are exciting! / I cannot draw well!" },
  { id: 37, text: "Do you like school cafeteria lunch?", category: "🏫 School & Friends", difficulty: "medium", tip: "I bring my own lunch! / Chicken day is good!" },
  { id: 38, text: "Do you play games with friends at recess?", category: "🏫 School & Friends", difficulty: "easy", tip: "We chat and play tag! / All the time!" },
  { id: 39, text: "Are you excited for the weekend?", category: "🏫 School & Friends", difficulty: "tricky", tip: "Counting the minutes! / Super excited!" },
  { id: 40, text: "Do you ask questions when you are confused in class?", category: "🏫 School & Friends", difficulty: "medium", tip: "I raise my hand! / I ask a friend!" },

  // ==========================================
  // CATEGORY 3: GAMING, TIKTOK & TECH (🎮)
  // ==========================================
  { id: 41, text: "Do you play video games?", category: "🎮 Gaming & Tech", difficulty: "easy", tip: "Almost every evening! / On weekends!" },
  { id: 42, text: "Do you use TikTok?", category: "🎮 Gaming & Tech", difficulty: "easy", tip: "The videos are funny! / I prefer YouTube!" },
  { id: 43, text: "Do you watch YouTube shorts?", category: "🎮 Gaming & Tech", difficulty: "easy", tip: "I scroll for hours! / Occasionally!" },
  { id: 44, text: "Do you play Roblox or Minecraft?", category: "🎮 Gaming & Tech", difficulty: "medium", tip: "Minecraft building is awesome! / Both are fun!" },
  { id: 45, text: "Do you have a smartphone in your pocket?", category: "🎮 Gaming & Tech", difficulty: "tricky", tip: "It is in my backpack! / Right here!" },
  { id: 46, text: "Do you play Fortnite?", category: "🎮 Gaming & Tech", difficulty: "medium", tip: "I love Battle Royale! / Not anymore!" },
  { id: 47, text: "Do you wear headphones when listening to music?", category: "🎮 Gaming & Tech", difficulty: "easy", tip: "Wireless ones! / All day long!" },
  { id: 48, text: "Can you type fast on a keyboard without looking?", category: "🎮 Gaming & Tech", difficulty: "medium", tip: "Like lightning! / I need to look!" },
  { id: 49, text: "Do you like mobile games?", category: "🎮 Gaming & Tech", difficulty: "easy", tip: "Brawl Stars is great! / PC is superior!" },
  { id: 50, text: "Do you spend more than two hours on your phone?", category: "🎮 Gaming & Tech", difficulty: "tricky", tip: "Screen time is high! / Sometimes more!" },
  { id: 51, text: "Do you watch streamers on Twitch?", category: "🎮 Gaming & Tech", difficulty: "medium", tip: "I watch gaming highlights! / Rarely!" },
  { id: 52, text: "Do you send memes to your group chat?", category: "🎮 Gaming & Tech", difficulty: "easy", tip: "Daily funny pictures! / Constantly!" },
  { id: 53, text: "Is your phone battery below twenty percent?", category: "🎮 Gaming & Tech", difficulty: "tricky", tip: "I need a charger! / It is at fifty!" },
  { id: 54, text: "Have you ever played VR games?", category: "🎮 Gaming & Tech", difficulty: "medium", tip: "At my friend's house! / Looking forward to it!" },
  { id: 55, text: "Do you like taking selfies?", category: "🎮 Gaming & Tech", difficulty: "medium", tip: "With funny filters! / I hate pictures!" },
  { id: 56, text: "Do you use emojis in every message?", category: "🎮 Gaming & Tech", difficulty: "easy", tip: "Skull emoji everywhere! / Just standard text!" },
  { id: 57, text: "Can you live without internet for one week?", category: "🎮 Gaming & Tech", difficulty: "tricky", tip: "That sounds impossible! / Only in nature!" },
  { id: 58, text: "Do you like artificial intelligence and robots?", category: "🎮 Gaming & Tech", difficulty: "easy", tip: "They are fascinating! / A bit scary!" },
  { id: 59, text: "Do you have a favorite gaming console?", category: "🎮 Gaming & Tech", difficulty: "medium", tip: "PlayStation rules! / Nintendo Switch!" },
  { id: 60, text: "Do you play games online with school friends?", category: "🎮 Gaming & Tech", difficulty: "easy", tip: "We talk on Discord! / Team matches!" },

  // ==========================================
  // CATEGORY 4: MOVIES, MUSIC & POP CULTURE (🎬)
  // ==========================================
  { id: 61, text: "Do you watch Netflix?", category: "🎬 Movies & Music", difficulty: "easy", tip: "I love binge watching! / On weekends!" },
  { id: 62, text: "Do you like horror movies?", category: "🎬 Movies & Music", difficulty: "tricky", tip: "They give me nightmares! / Thrilling!" },
  { id: 63, text: "Do you want to be famous?", category: "🎬 Movies & Music", difficulty: "medium", tip: "Being rich is enough! / Too much attention!" },
  { id: 64, text: "Can you sing well?", category: "🎬 Movies & Music", difficulty: "tricky", tip: "Only in the shower! / Terribly off-key!" },
  { id: 65, text: "Do you like superhero movies like Marvel?", category: "🎬 Movies & Music", difficulty: "easy", tip: "Spider-Man is the best! / DC is cooler!" },
  { id: 66, text: "Do you listen to pop music?", category: "🎬 Movies & Music", difficulty: "easy", tip: "Taylor Swift and Drake! / Rock music instead!" },
  { id: 67, text: "Have you ever been to a music concert?", category: "🎬 Movies & Music", difficulty: "medium", tip: "A stadium show once! / Someday soon!" },
  { id: 68, text: "Do you like animation movies from Pixar or Disney?", category: "🎬 Movies & Music", difficulty: "easy", tip: "They are emotional masterpieces! / Always!" },
  { id: 69, text: "Do you know all the lyrics to your favorite song?", category: "🎬 Movies & Music", difficulty: "medium", tip: "Word for word! / Just the chorus!" },
  { id: 70, text: "Do you like Harry Potter movies?", category: "🎬 Movies & Music", difficulty: "easy", tip: "Gryffindor forever! / Magic is cool!" },
  { id: 71, text: "Do you dance when music plays in your room?", category: "🎬 Movies & Music", difficulty: "medium", tip: "When nobody is watching! / Crazy moves!" },
  { id: 72, text: "Can you play a musical instrument like guitar or piano?", category: "🎬 Movies & Music", difficulty: "medium", tip: "I play the keyboard! / Just the recorder!" },
  { id: 73, text: "Do you like anime shows like Naruto or One Piece?", category: "🎬 Movies & Music", difficulty: "easy", tip: "Anime is awesome! / I need to watch!" },
  { id: 74, text: "Do you prefer comedies over action movies?", category: "🎬 Movies & Music", difficulty: "medium", tip: "Laughing is great! / Explosions are better!" },
  { id: 75, text: "Have you seen the latest cinema movie?", category: "🎬 Movies & Music", difficulty: "tricky", tip: "Last Friday with popcorn! / Planning to go!" },
  { id: 76, text: "Do you listen to music while doing homework?", category: "🎬 Movies & Music", difficulty: "easy", tip: "Lo-fi beats help focus! / It distracts me!" },
  { id: 77, text: "Do you like K-Pop bands like BTS or Blackpink?", category: "🎬 Movies & Music", difficulty: "medium", tip: "Their choreo is wild! / Different genre!" },
  { id: 78, text: "Would you act in a Hollywood movie if asked?", category: "🎬 Movies & Music", difficulty: "medium", tip: "Sign me up! / I would get nervous!" },
  { id: 79, text: "Do you watch cartoons on Saturday morning?", category: "🎬 Movies & Music", difficulty: "easy", tip: "Childhood tradition! / I sleep in!" },
  { id: 80, text: "Is your favorite actor famous worldwide?", category: "🎬 Movies & Music", difficulty: "tricky", tip: "Recognized everywhere! / Quite popular!" },

  // ==========================================
  // CATEGORY 5: ANIMALS & NATURE (🐾)
  // ==========================================
  { id: 81, text: "Do you have a pet?", category: "🐾 Animals & Nature", difficulty: "easy", tip: "A golden retriever! / I wish I had one!" },
  { id: 82, text: "Do you like cats?", category: "🐾 Animals & Nature", difficulty: "easy", tip: "Fluffy and cute! / Dogs are friendlier!" },
  { id: 83, text: "Do you like dogs?", category: "🐾 Animals & Nature", difficulty: "easy", tip: "Man's best friend! / Cute puppies!" },
  { id: 84, text: "Are you afraid of spiders?", category: "🐾 Animals & Nature", difficulty: "tricky", tip: "Eight legs is too many! / They are harmless!" },
  { id: 85, text: "Are you scared of snakes?", category: "🐾 Animals & Nature", difficulty: "tricky", tip: "Keep them away! / Reptiles are cool!" },
  { id: 86, text: "Do you like rainy days?", category: "🐾 Animals & Nature", difficulty: "easy", tip: "Cozy with hot cocoa! / Sunny days rule!" },
  { id: 87, text: "Is summer your favorite season?", category: "🐾 Animals & Nature", difficulty: "tricky", tip: "Winter has snow! / Swimming season!" },
  { id: 88, text: "Do you like summer more than winter?", category: "🐾 Animals & Nature", difficulty: "tricky", tip: "Warm weather always! / Snowboarding first!" },
  { id: 89, text: "Have you ever ridden a horse?", category: "🐾 Animals & Nature", difficulty: "medium", tip: "At a farm once! / Hoping to try!" },
  { id: 90, text: "Do you like going camping in the woods?", category: "🐾 Animals & Nature", difficulty: "medium", tip: "Campfires and stars! / Bugs bite too much!" },
  { id: 91, text: "Can penguins fly in the sky?", category: "🐾 Animals & Nature", difficulty: "tricky", tip: "They swim underwater! / That is impossible!" },
  { id: 92, text: "Do you like watching dolphins jump?", category: "🐾 Animals & Nature", difficulty: "easy", tip: "They are graceful! / Very intelligent!" },
  { id: 93, text: "Are tigers bigger than domestic cats?", category: "🐾 Animals & Nature", difficulty: "tricky", tip: "Gigantic beasts! / Much larger!" },
  { id: 94, text: "Do you have a bird at your house?", category: "🐾 Animals & Nature", difficulty: "medium", tip: "Just wild birds outside! / A green parrot!" },
  { id: 95, text: "Do you like walking in the snow?", category: "🐾 Animals & Nature", difficulty: "easy", tip: "Crunchy sound under boots! / My toes freeze!" },
  { id: 96, text: "Are you afraid of thunderstorms?", category: "🐾 Animals & Nature", difficulty: "tricky", tip: "Lightning looks cool! / Loud thunder shakes!" },
  { id: 97, text: "Can you climb tall trees easily?", category: "🐾 Animals & Nature", difficulty: "medium", tip: "Like a monkey! / I fear heights!" },
  { id: 98, text: "Do you like visiting the zoo or aquarium?", category: "🐾 Animals & Nature", difficulty: "easy", tip: "Sharks are fascinating! / Giraffes are cute!" },
  { id: 99, text: "Do cows drink milk?", category: "🐾 Animals & Nature", difficulty: "tricky", tip: "They drink clean water! / Calves do!" },
  { id: 100, text: "Would you pet a baby panda bear?", category: "🐾 Animals & Nature", difficulty: "easy", tip: "Without hesitation! / Adorable fluff ball!" },

  // ==========================================
  // CATEGORY 6: SPORTS & HOBBIES (⚽)
  // ==========================================
  { id: 101, text: "Do you like football / soccer?", category: "⚽ Sports & Hobbies", difficulty: "easy", tip: "Real Madrid fan! / Basketball is better!" },
  { id: 102, text: "Can you swim in deep water?", category: "⚽ Sports & Hobbies", difficulty: "medium", tip: "Like a fish! / In the shallow pool!" },
  { id: 103, text: "Can you dance to hip hop?", category: "⚽ Sports & Hobbies", difficulty: "tricky", tip: "I got crazy rhythm! / Awkward moves!" },
  { id: 104, text: "Do you ride a bicycle to school?", category: "⚽ Sports & Hobbies", difficulty: "medium", tip: "I take the bus! / My bike is red!" },
  { id: 105, text: "Can you ride a skateboard?", category: "⚽ Sports & Hobbies", difficulty: "medium", tip: "I can do an ollie! / I lose balance!" },
  { id: 106, text: "Do you like basketball?", category: "⚽ Sports & Hobbies", difficulty: "easy", tip: "Shooting 3-pointers! / Too tall for me!" },
  { id: 107, text: "Do you play table tennis with your friends?", category: "⚽ Sports & Hobbies", difficulty: "medium", tip: "Spin shots are fun! / In PE class!" },
  { id: 108, text: "Can you do a backflip?", category: "⚽ Sports & Hobbies", difficulty: "tricky", tip: "Only on a trampoline! / I would break my neck!" },
  { id: 109, text: "Do you like drawing or painting?", category: "⚽ Sports & Hobbies", difficulty: "easy", tip: "Digital art on tablet! / Doodling in notebooks!" },
  { id: 110, text: "Do you collect anything like stickers or cards?", category: "⚽ Sports & Hobbies", difficulty: "medium", tip: "Pokemon cards! / Football stickers!" },
  { id: 111, text: "Can you do twenty push-ups right now?", category: "⚽ Sports & Hobbies", difficulty: "tricky", tip: "Watch my muscles! / Maybe five!" },
  { id: 112, text: "Do you like running fast races?", category: "⚽ Sports & Hobbies", difficulty: "easy", tip: "Speed champion! / I get tired fast!" },
  { id: 113, text: "Do you know how to rollerblade?", category: "⚽ Sports & Hobbies", difficulty: "medium", tip: "Smooth on the pavement! / Need elbow pads!" },
  { id: 114, text: "Do you watch the Olympic Games on TV?", category: "⚽ Sports & Hobbies", difficulty: "easy", tip: "Gymnastics is amazing! / Every four years!" },
  { id: 115, text: "Can you jump rope for two minutes?", category: "⚽ Sports & Hobbies", difficulty: "medium", tip: "Great cardio! / I trip constantly!" },
  { id: 116, text: "Do you play chess?", category: "⚽ Sports & Hobbies", difficulty: "medium", tip: "Checkmate in four moves! / Too slow for me!" },
  { id: 117, text: "Do you support a sports team?", category: "⚽ Sports & Hobbies", difficulty: "easy", tip: "Champions all the way! / Not really into sports!" },
  { id: 118, text: "Can you whistle a song?", category: "⚽ Sports & Hobbies", difficulty: "tricky", tip: "Just blow air! / Perfect pitch!" },
  { id: 119, text: "Do you like playing volleyball on the beach?", category: "⚽ Sports & Hobbies", difficulty: "easy", tip: "Diving in the sand! / Summer fun!" },
  { id: 120, text: "Can you juggle three balls in the air?", category: "⚽ Sports & Hobbies", difficulty: "tricky", tip: "They crash immediately! / Working on it!" },

  // ==========================================
  // CATEGORY 7: DAILY LIFE & HABITS (⏰)
  // ==========================================
  { id: 121, text: "Do you like waking up early?", category: "⏰ Daily Life", difficulty: "tricky", tip: "Sleeping is superior! / Sunrise is nice!" },
  { id: 122, text: "Are you a morning person?", category: "⏰ Daily Life", difficulty: "tricky", tip: "Night owl completely! / Full of energy!" },
  { id: 123, text: "Do you brush your teeth twice every day?", category: "⏰ Daily Life", difficulty: "tricky", tip: "Morning and bedtime! / Minty fresh!" },
  { id: 124, text: "Do you make your bed every morning?", category: "⏰ Daily Life", difficulty: "medium", tip: "My mom reminds me! / Clean room daily!" },
  { id: 125, text: "Do you hit the snooze button on your alarm?", category: "⏰ Daily Life", difficulty: "tricky", tip: "Five more minutes please! / At least three times!" },
  { id: 126, text: "Do you clean your own bedroom?", category: "⏰ Daily Life", difficulty: "medium", tip: "When it gets chaotic! / Every Saturday!" },
  { id: 127, text: "Do you wear pajamas on weekends all day?", category: "⏰ Daily Life", difficulty: "easy", tip: "Maximum comfort! / Until noon!" },
  { id: 128, text: "Do you have a brother or sister?", category: "⏰ Daily Life", difficulty: "easy", tip: "An older brother! / Only child!" },
  { id: 129, text: "Do you help with washing dishes?", category: "⏰ Daily Life", difficulty: "medium", tip: "I load the dishwasher! / On my chore day!" },
  { id: 130, text: "Do you sing in the shower?", category: "⏰ Daily Life", difficulty: "tricky", tip: "Pop concert every bath! / The acoustics are great!" },
  { id: 131, text: "Do you stay up past midnight on Fridays?", category: "⏰ Daily Life", difficulty: "easy", tip: "Gaming until 2 AM! / Weekend freedom!" },
  { id: 132, text: "Do you check your phone first thing in the morning?", category: "⏰ Daily Life", difficulty: "tricky", tip: "Turn off alarm and notifications! / Guilty habit!" },
  { id: 133, text: "Do you drink a glass of water before sleeping?", category: "⏰ Daily Life", difficulty: "medium", tip: "Keep a bottle by the bed! / Hydration is key!" },
  { id: 134, text: "Do you walk to school with friends?", category: "⏰ Daily Life", difficulty: "easy", tip: "We tell jokes on the way! / Meet at the corner!" },
  { id: 135, text: "Do you choose your clothes the night before?", category: "⏰ Daily Life", difficulty: "medium", tip: "Last minute morning rush! / Ready on the chair!" },
  { id: 136, text: "Do you eat snacks while watching TV?", category: "⏰ Daily Life", difficulty: "easy", tip: "Chips and popcorn! / Essential combo!" },
  { id: 137, text: "Do you lose your keys or socks often?", category: "⏰ Daily Life", difficulty: "tricky", tip: "Socks vanish in laundry! / Always searching!" },
  { id: 138, text: "Do you like taking long hot showers?", category: "⏰ Daily Life", difficulty: "easy", tip: "Until the mirror fogs! / Super relaxing!" },
  { id: 139, text: "Do you save your pocket money?", category: "⏰ Daily Life", difficulty: "medium", tip: "Saving for a new console! / I spend it immediately!" },
  { id: 140, text: "Do you read a book before falling asleep?", category: "⏰ Daily Life", difficulty: "medium", tip: "A few chapters! / I scroll my feed instead!" },

  // ==========================================
  // CATEGORY 8: TRICKY BAIT QUESTIONS (🧠)
  // Direct traps designed to bait YES or NO!
  // ==========================================
  { id: 141, text: "Is two plus two equal to four?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Basic math correct! / Exactly four!" },
  { id: 142, text: "Are you awake right now?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Eyes wide open! / Fully conscious!" },
  { id: 143, text: "Is ice cold?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Zero degrees celsius! / Freezing temperature!" },
  { id: 144, text: "Is fire hot?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "It will burn you! / Extreme heat!" },
  { id: 145, text: "Are you breathing oxygen right now?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "In and out! / Essential for life!" },
  { id: 146, text: "Do fish swim in water?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Aquatic creatures! / Using their fins!" },
  { id: 147, text: "Is the sky blue on a sunny day?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Bright azure color! / Clear atmosphere!" },
  { id: 148, text: "Do birds have feathers?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "All over their wings! / Light and colorful!" },
  { id: 149, text: "Is a circle round?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Zero straight corners! / Completely curved!" },
  { id: 150, text: "Are you human?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Homo sapiens! / Made of flesh and bones!" },
  { id: 151, text: "Is ten bigger than five?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Double the amount! / Higher number!" },
  { id: 152, text: "Do elephants have trunks?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Long grey noses! / Famous feature!" },
  { id: 153, text: "Is sugar sweet?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Full of glucose! / Tasty in candy!" },
  { id: 154, text: "Do you have two ears on your head?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Left and right! / Perfect hearing pair!" },
  { id: 155, text: "Is nighttime darker than daytime?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Sun goes down! / Stars come out!" },
  { id: 156, text: "Are rocks hard?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Solid minerals! / Heavy and tough!" },
  { id: 157, text: "Do cars have wheels?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Four rubber tires! / To drive on roads!" },
  { id: 158, text: "Is snow white and frozen?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Pure frozen crystals! / Beautiful winter blanket!" },
  { id: 159, text: "Are you wearing clothes today?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Casual hoodie and pants! / Properly dressed!" },
  { id: 160, text: "Do clocks measure time?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "Hours, minutes, seconds! / Ticking constantly!" },

  // ==========================================
  // CATEGORY 9: TRAVEL, DREAMS & ABSURD (🚀)
  // ==========================================
  { id: 161, text: "Do you want to travel abroad?", category: "🚀 Dreams & Absurd", difficulty: "easy", tip: "To Tokyo or Paris! / Around the globe!" },
  { id: 162, text: "Would you fly to Mars tomorrow if you had a rocket?", category: "🚀 Dreams & Absurd", difficulty: "tricky", tip: "The Red Planet is cold! / Space astronaut adventure!" },
  { id: 163, text: "Do you believe in ghosts or monsters?", category: "🚀 Dreams & Absurd", difficulty: "medium", tip: "Creepy bedtime stories! / Pure fiction!" },
  { id: 164, text: "Can you speak alien language?", category: "🚀 Dreams & Absurd", difficulty: "tricky", tip: "Beep boop only! / I speak English and Turkish!" },
  { id: 165, text: "Would you like to have invisibility as a superpower?", category: "🚀 Dreams & Absurd", difficulty: "easy", tip: "Sneak into theme parks! / Flying is cooler!" },
  { id: 166, text: "Do you want to live in a chocolate mansion?", category: "🚀 Dreams & Absurd", difficulty: "medium", tip: "The roof would melt! / Delicious dream!" },
  { id: 167, text: "Have you ever traveled on an airplane?", category: "🚀 Dreams & Absurd", difficulty: "medium", tip: "High above the clouds! / Only road trips so far!" },
  { id: 168, text: "Would you swim with sharks in a steel cage?", category: "🚀 Dreams & Absurd", difficulty: "tricky", tip: "Too terrifying! / Adrenaline rush!" },
  { id: 169, text: "Do you believe aliens exist in outer space?", category: "🚀 Dreams & Absurd", difficulty: "easy", tip: "The universe is massive! / Somewhere out there!" },
  { id: 170, text: "Would you live in a treehouse in the rainforest?", category: "🚀 Dreams & Absurd", difficulty: "medium", tip: "Monkeys as neighbors! / Too many mosquitoes!" },
  { id: 171, text: "Do you want to meet a famous YouTuber in person?", category: "🚀 Dreams & Absurd", difficulty: "easy", tip: "Ask for a selfie! / MrBeast challenge!" },
  { id: 172, text: "Can you teleport anywhere in one second?", category: "🚀 Dreams & Absurd", difficulty: "tricky", tip: "Only in science fiction! / I wish I could!" },
  { id: 173, text: "Would you eat chocolate-covered crickets for a thousand dollars?", category: "🚀 Dreams & Absurd", difficulty: "tricky", tip: "Crunchy and rich! / Keep your money!" },
  { id: 174, text: "Do you want to ride a rollercoaster right now?", category: "🚀 Dreams & Absurd", difficulty: "easy", tip: "Loop-de-loops are thrilling! / I get motion sick!" },
  { id: 175, text: "Have you ever seen a shooting star at night?", category: "🚀 Dreams & Absurd", difficulty: "medium", tip: "Made a quick wish! / Still searching the sky!" },
  { id: 176, text: "Would you explore a haunted castle at midnight?", category: "🚀 Dreams & Absurd", difficulty: "tricky", tip: "With flashlight and friends! / Absolutely staying away!" },
  { id: 177, text: "Do you want to invent a time machine?", category: "🚀 Dreams & Absurd", difficulty: "medium", tip: "Visit dinosaur era! / See the future in 3000!" },
  { id: 178, text: "Can you stay awake for 48 hours without sleeping?", category: "🚀 Dreams & Absurd", difficulty: "tricky", tip: "My eyes would close! / Extreme challenge!" },
  { id: 179, text: "Would you visit the North Pole to see polar bears?", category: "🚀 Dreams & Absurd", difficulty: "medium", tip: "Pack warm winter jackets! / Northern lights look stunning!" },
  { id: 180, text: "Are you ready to win this game without saying YES or NO?", category: "🧠 Tricky Baits", difficulty: "tricky", tip: "I am unstoppable! / Born ready!" }
];

// List of all forbidden words in English
const FORBIDDEN_WORDS = [
  { word: "YES", icon: "❌", group: "positive" },
  { word: "NO", icon: "❌", group: "negative" },
  { word: "YEAH", icon: "❌", group: "positive" },
  { word: "NOPE", icon: "❌", group: "negative" },
  { word: "YEP", icon: "❌", group: "positive" },
  { word: "NAH", icon: "❌", group: "negative" }
];

// Encouraging reaction phrases on question survival
const SURVIVAL_REACTIONS = [
  "You're doing great! 😎",
  "Careful! Don't say it! 👀",
  "That was close! 😱",
  "You're a professional! 🔥",
  "They're trying to trick you! 😂",
  "Don't fall for it! 🛡️",
  "Think before you speak! 🧠",
  "Master of English! 🌟",
  "Ice cold in your veins! 🧊",
  "Smart answer! 💡",
  "Stay focused! 🎯",
  "Unbreakable defense! 🏰",
  "Smooth vocabulary! 🎩",
  "Keep that streak alive! ⚡"
];

// Funny reaction quotes when caught
const CAUGHT_REACTIONS = [
  "OH NO! 😂 You said it!",
  "CAUGHT RED-HANDED! 🚨",
  "The trap snapped! 🪤",
  "GAME OVER! Almost made it!",
  "Better luck next time! 💥",
  "Oops! That word slipped out! 🙊",
  "They tricked you! 🎭",
  "Close call, but caught! ⏱️"
];

// Victory titles based on score/time
const VICTORY_TITLES = [
  { minScore: 12, title: "🏆 Grandmaster of English", desc: "Legendary! Not a single slip-up!" },
  { minScore: 8, title: "👑 Vocabulary Champion", desc: "Incredible quick-thinking!" },
  { minScore: 5, title: "🥷 Word Ninja", desc: "Dodged every single trap!" },
  { minScore: 0, title: "🎉 Survival Hero", desc: "Survived the countdown like a boss!" }
];

// Alternative phrase suggestions for A2-B1 English Learners (Educational cheat-sheet)
const SURVIVAL_CHEAT_SHEET = {
  positive: [
    { phrase: "Definitely!", meaning: "Kesinlikle! / 100% agreement", example: "Do you like pizza? -> Definitely!" },
    { phrase: "I do / I can / I am!", meaning: "Using auxiliary verbs", example: "Can you swim? -> I can!" },
    { phrase: "Of course!", meaning: "Tabii ki! / Without doubt", example: "Are you ready? -> Of course!" },
    { phrase: "Always!", meaning: "Her zaman!", example: "Do you brush your teeth? -> Always!" },
    { phrase: "I agree!", meaning: "Katılıyorum!", example: "Is math hard? -> I agree!" },
    { phrase: "Certainly!", meaning: "Kuşkusuz / Elbette", example: "Is ice cold? -> Certainly!" },
    { phrase: "I love it / I like it!", meaning: "Direct positive statement", example: "Do you like chocolate? -> I love it!" }
  ],
  negative: [
    { phrase: "Never!", meaning: "Asla! / Hiçbir zaman", example: "Do you wake up early? -> Never!" },
    { phrase: "I don't think so!", meaning: "Sanmıyorum / Öyle düşünmüyorum", example: "Is English easy? -> I don't think so!" },
    { phrase: "Not at all!", meaning: "Hiç de bile / Asla", example: "Are you afraid? -> Not at all!" },
    { phrase: "I don't / I can't!", meaning: "Using negative auxiliary verbs", example: "Can you fly? -> I cannot!" },
    { phrase: "No way! / That's false!", meaning: "İmkânsız / Yanlış", example: "Can penguins fly? -> That is false!" },
    { phrase: "Hardly ever / Rarely!", meaning: "Neredeyse hiç / Nadiren", example: "Do you eat broccoli? -> Rarely!" },
    { phrase: "I disagree!", meaning: "Katılmıyorum!", example: "Is winter best? -> I disagree!" }
  ],
  neutral: [
    { phrase: "Sometimes!", meaning: "Bazen!", example: "Do you play games? -> Sometimes!" },
    { phrase: "It depends!", meaning: "Duruma göre değişir!", example: "Do you like horror movies? -> It depends!" },
    { phrase: "Maybe / Possibly!", meaning: "Belki / Muhtemelen", example: "Will you travel to Mars? -> Possibly!" },
    { phrase: "I am not sure!", meaning: "Emin değilim!", example: "Is it going to rain? -> I am not sure!" },
    { phrase: "Occasionally!", meaning: "Ara sıra!", example: "Do you watch cartoons? -> Occasionally!" }
  ]
};

// Export for Node testing or browser
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    QUESTION_BANK,
    FORBIDDEN_WORDS,
    SURVIVAL_REACTIONS,
    CAUGHT_REACTIONS,
    VICTORY_TITLES,
    SURVIVAL_CHEAT_SHEET
  };
}
