/**
 * English Taboo Game - Vocabulary Database
 * Tailored for 7th & 8th Grade Middle School Students (CEFR Level A1–A2)
 * Topics aligned with curriculum units: School, Family, Food, Animals, Jobs,
 * Hobbies, Sports, Daily Routines, Places, Transport, Clothes, Body, Weather, Tech, Verbs, Adjectives.
 */

const INITIAL_CARDS = [
  // ==================== 1. SCHOOL & EDUCATION ====================
  {
    id: "sch-1",
    word: "TEACHER",
    taboo: ["School", "Student", "Lesson", "Classroom", "Teach"],
    category: "School & Education",
    level: "A1"
  },
  {
    id: "sch-2",
    word: "HOMEWORK",
    taboo: ["Teacher", "Student", "Home", "Book", "Do"],
    category: "School & Education",
    level: "A1"
  },
  {
    id: "sch-3",
    word: "STUDENT",
    taboo: ["Teacher", "School", "Class", "Learn", "Exam"],
    category: "School & Education",
    level: "A1"
  },
  {
    id: "sch-4",
    word: "LIBRARY",
    taboo: ["Book", "Read", "Quiet", "Silence", "Study"],
    category: "School & Education",
    level: "A2"
  },
  {
    id: "sch-5",
    word: "PENCIL",
    taboo: ["Write", "Draw", "Pen", "Eraser", "Paper"],
    category: "School & Education",
    level: "A1"
  },
  {
    id: "sch-6",
    word: "EXAM",
    taboo: ["Test", "Question", "Grade", "Mark", "Study"],
    category: "School & Education",
    level: "A2"
  },
  {
    id: "sch-7",
    word: "BLACKBOARD",
    taboo: ["Chalk", "Write", "Teacher", "Wall", "Classroom"],
    category: "School & Education",
    level: "A1"
  },
  {
    id: "sch-8",
    word: "BACKPACK",
    taboo: ["Bag", "School", "Book", "Carry", "Shoulder"],
    category: "School & Education",
    level: "A1"
  },
  {
    id: "sch-9",
    word: "TIMETABLE",
    taboo: ["Lesson", "Day", "Hour", "Schedule", "School"],
    category: "School & Education",
    level: "A2"
  },
  {
    id: "sch-10",
    word: "CALCULATOR",
    taboo: ["Math", "Number", "Count", "Plus", "Problem"],
    category: "School & Education",
    level: "A2"
  },
  {
    id: "sch-11",
    word: "RULER",
    taboo: ["Measure", "Line", "Straight", "Centimeter", "Pencil"],
    category: "School & Education",
    level: "A1"
  },
  {
    id: "sch-12",
    word: "DICTIONARY",
    taboo: ["Word", "Meaning", "Book", "Language", "Look up"],
    category: "School & Education",
    level: "A2"
  },
  {
    id: "sch-13",
    word: "DESK",
    taboo: ["Sit", "Table", "Chair", "Classroom", "Student"],
    category: "School & Education",
    level: "A1"
  },
  {
    id: "sch-14",
    word: "UNIFORM",
    taboo: ["Clothes", "Wear", "School", "Same", "Student"],
    category: "School & Education",
    level: "A2"
  },
  {
    id: "sch-15",
    word: "SCISSORS",
    taboo: ["Cut", "Paper", "Sharp", "Two", "Hand"],
    category: "School & Education",
    level: "A1"
  },

  // ==================== 2. FAMILY & PEOPLE ====================
  {
    id: "fam-1",
    word: "MOTHER",
    taboo: ["Mom", "Father", "Woman", "Family", "Parent"],
    category: "Family & People",
    level: "A1"
  },
  {
    id: "fam-2",
    word: "FATHER",
    taboo: ["Dad", "Mother", "Man", "Family", "Parent"],
    category: "Family & People",
    level: "A1"
  },
  {
    id: "fam-3",
    word: "BROTHER",
    taboo: ["Sister", "Boy", "Family", "Sibling", "Son"],
    category: "Family & People",
    level: "A1"
  },
  {
    id: "fam-4",
    word: "SISTER",
    taboo: ["Brother", "Girl", "Family", "Sibling", "Daughter"],
    category: "Family & People",
    level: "A1"
  },
  {
    id: "fam-5",
    word: "BABY",
    taboo: ["Small", "Cry", "Milk", "Child", "Born"],
    category: "Family & People",
    level: "A1"
  },
  {
    id: "fam-6",
    word: "GRANDFATHER",
    taboo: ["Old", "Father", "Grandmother", "Family", "Grandpa"],
    category: "Family & People",
    level: "A1"
  },
  {
    id: "fam-7",
    word: "FRIEND",
    taboo: ["Best", "Play", "Together", "Love", "Classmate"],
    category: "Family & People",
    level: "A1"
  },
  {
    id: "fam-8",
    word: "NEIGHBOR",
    taboo: ["House", "Next door", "Live", "Near", "Street"],
    category: "Family & People",
    level: "A2"
  },
  {
    id: "fam-9",
    word: "TWIN",
    taboo: ["Same", "Two", "Brother", "Sister", "Born"],
    category: "Family & People",
    level: "A2"
  },
  {
    id: "fam-10",
    word: "COUSIN",
    taboo: ["Uncle", "Aunt", "Family", "Relative", "Child"],
    category: "Family & People",
    level: "A2"
  },
  {
    id: "fam-11",
    word: "UNCLE",
    taboo: ["Aunt", "Brother", "Father", "Mother", "Family"],
    category: "Family & People",
    level: "A1"
  },
  {
    id: "fam-12",
    word: "AUNT",
    taboo: ["Uncle", "Sister", "Mother", "Father", "Family"],
    category: "Family & People",
    level: "A1"
  },

  // ==================== 3. FOOD & DRINKS ====================
  {
    id: "foo-1",
    word: "PIZZA",
    taboo: ["Cheese", "Italian", "Slice", "Oven", "Tomato"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-2",
    word: "APPLE",
    taboo: ["Fruit", "Red", "Green", "Tree", "Eat"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-3",
    word: "BREAKFAST",
    taboo: ["Morning", "Egg", "Eat", "Meal", "Bread"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-4",
    word: "CAKE",
    taboo: ["Birthday", "Sweet", "Candle", "Bake", "Party"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-5",
    word: "WATER",
    taboo: ["Drink", "Thirsty", "Glass", "Bottle", "Liquid"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-6",
    word: "MILK",
    taboo: ["Cow", "White", "Drink", "Breakfast", "Glass"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-7",
    word: "TEA",
    taboo: ["Hot", "Cup", "Drink", "Turkish", "Sugar"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-8",
    word: "ICE CREAM",
    taboo: ["Cold", "Summer", "Sweet", "Vanilla", "Chocolate"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-9",
    word: "BREAD",
    taboo: ["Bakery", "Eat", "Sandwich", "Flour", "Breakfast"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-10",
    word: "CHEESE",
    taboo: ["Yellow", "Mouse", "Milk", "Pizza", "White"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-11",
    word: "CHOCOLATE",
    taboo: ["Sweet", "Brown", "Candy", "Bar", "Eat"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-12",
    word: "SOUP",
    taboo: ["Hot", "Bowl", "Spoon", "Drink", "Winter"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-13",
    word: "BURGER",
    taboo: ["Fast food", "Meat", "Bread", "Cheese", "Fries"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-14",
    word: "BANANA",
    taboo: ["Fruit", "Yellow", "Monkey", "Peel", "Sweet"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-15",
    word: "LEMON",
    taboo: ["Sour", "Yellow", "Tea", "Juice", "Fruit"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-16",
    word: "COFFEE",
    taboo: ["Drink", "Hot", "Cup", "Morning", "Black"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-17",
    word: "CHICKEN",
    taboo: ["Bird", "Egg", "Meat", "Farm", "Eat"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-18",
    word: "SANDWICH",
    taboo: ["Bread", "Cheese", "Lunch", "Tomato", "Eat"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-19",
    word: "ORANGE",
    taboo: ["Fruit", "Color", "Juice", "Vitamin C", "Round"],
    category: "Food & Drinks",
    level: "A1"
  },
  {
    id: "foo-20",
    word: "EGG",
    taboo: ["Chicken", "Breakfast", "White", "Yellow", "Boil"],
    category: "Food & Drinks",
    level: "A1"
  },

  // ==================== 4. ANIMALS & NATURE ====================
  {
    id: "ani-1",
    word: "DOG",
    taboo: ["Bark", "Pet", "Puppy", "Animal", "Cat"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-2",
    word: "CAT",
    taboo: ["Meow", "Pet", "Kitten", "Dog", "Tail"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-3",
    word: "ELEPHANT",
    taboo: ["Big", "Trunk", "Africa", "Grey", "Animal"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-4",
    word: "LION",
    taboo: ["King", "Jungle", "Wild", "Animal", "Roar"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-5",
    word: "DOLPHIN",
    taboo: ["Sea", "Swim", "Smart", "Fish", "Ocean"],
    category: "Animals & Nature",
    level: "A2"
  },
  {
    id: "ani-6",
    word: "BIRD",
    taboo: ["Fly", "Wing", "Feather", "Sky", "Sing"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-7",
    word: "MONKEY",
    taboo: ["Banana", "Climb", "Tree", "Jungle", "Tail"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-8",
    word: "SNAKE",
    taboo: ["Long", "Legs", "Dangerous", "Poison", "Crawl"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-9",
    word: "BUTTERFLY",
    taboo: ["Insect", "Wings", "Color", "Fly", "Flower"],
    category: "Animals & Nature",
    level: "A2"
  },
  {
    id: "ani-10",
    word: "SHARK",
    taboo: ["Sea", "Teeth", "Dangerous", "Ocean", "Fish"],
    category: "Animals & Nature",
    level: "A2"
  },
  {
    id: "ani-11",
    word: "BEAR",
    taboo: ["Honey", "Forest", "Big", "Sleep", "Winter"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-12",
    word: "GIRAFFE",
    taboo: ["Tall", "Neck", "Yellow", "Spots", "Africa"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-13",
    word: "RABBIT",
    taboo: ["Carrot", "Ears", "Jump", "Hop", "Fast"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-14",
    word: "TREE",
    taboo: ["Green", "Leaves", "Forest", "Wood", "Nature"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-15",
    word: "FLOWER",
    taboo: ["Rose", "Garden", "Smell", "Color", "Plant"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-16",
    word: "FOREST",
    taboo: ["Trees", "Animals", "Green", "Woods", "Nature"],
    category: "Animals & Nature",
    level: "A2"
  },
  {
    id: "ani-17",
    word: "MOUNTAIN",
    taboo: ["High", "Climb", "Snow", "Everest", "Rock"],
    category: "Animals & Nature",
    level: "A2"
  },
  {
    id: "ani-18",
    word: "SEA",
    taboo: ["Water", "Swim", "Beach", "Fish", "Blue"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-19",
    word: "SPIDER",
    taboo: ["Eight", "Legs", "Web", "Insect", "Scared"],
    category: "Animals & Nature",
    level: "A1"
  },
  {
    id: "ani-20",
    word: "HORSE",
    taboo: ["Ride", "Animal", "Fast", "Farm", "Run"],
    category: "Animals & Nature",
    level: "A1"
  },

  // ==================== 5. JOBS & PROFESSIONS ====================
  {
    id: "job-1",
    word: "DOCTOR",
    taboo: ["Hospital", "Sick", "Medicine", "Patient", "Nurse"],
    category: "Jobs & Professions",
    level: "A1"
  },
  {
    id: "job-2",
    word: "POLICE OFFICER",
    taboo: ["Arrest", "Gun", "Car", "Thief", "Crime"],
    category: "Jobs & Professions",
    level: "A1"
  },
  {
    id: "job-3",
    word: "CHEF",
    taboo: ["Cook", "Food", "Restaurant", "Kitchen", "Eat"],
    category: "Jobs & Professions",
    level: "A1"
  },
  {
    id: "job-4",
    word: "PILOT",
    taboo: ["Plane", "Fly", "Airport", "Sky", "Drive"],
    category: "Jobs & Professions",
    level: "A1"
  },
  {
    id: "job-5",
    word: "FIREFIGHTER",
    taboo: ["Fire", "Water", "Red car", "Save", "Burn"],
    category: "Jobs & Professions",
    level: "A2"
  },
  {
    id: "job-6",
    word: "NURSE",
    taboo: ["Doctor", "Hospital", "Help", "Sick", "Medicine"],
    category: "Jobs & Professions",
    level: "A1"
  },
  {
    id: "job-7",
    word: "SINGER",
    taboo: ["Song", "Music", "Microphone", "Voice", "Stage"],
    category: "Jobs & Professions",
    level: "A1"
  },
  {
    id: "job-8",
    word: "ACTOR",
    taboo: ["Movie", "Cinema", "Film", "Play", "Famous"],
    category: "Jobs & Professions",
    level: "A2"
  },
  {
    id: "job-9",
    word: "DENTIST",
    taboo: ["Teeth", "Tooth", "Mouth", "Doctor", "Pain"],
    category: "Jobs & Professions",
    level: "A1"
  },
  {
    id: "job-10",
    word: "FARMER",
    taboo: ["Farm", "Animals", "Tractor", "Village", "Grow"],
    category: "Jobs & Professions",
    level: "A1"
  },
  {
    id: "job-11",
    word: "SCIENTIST",
    taboo: ["Laboratory", "Experiment", "Science", "Invent", "Test"],
    category: "Jobs & Professions",
    level: "A2"
  },
  {
    id: "job-12",
    word: "WAITER",
    taboo: ["Restaurant", "Food", "Menu", "Bring", "Order"],
    category: "Jobs & Professions",
    level: "A2"
  },
  {
    id: "job-13",
    word: "ASTRONAUT",
    taboo: ["Space", "Moon", "Rocket", "Star", "Fly"],
    category: "Jobs & Professions",
    level: "A2"
  },
  {
    id: "job-14",
    word: "DRIVER",
    taboo: ["Car", "Bus", "Taxi", "Road", "Wheel"],
    category: "Jobs & Professions",
    level: "A1"
  },
  {
    id: "job-15",
    word: "ENGINEER",
    taboo: ["Build", "Machine", "Bridge", "Design", "Project"],
    category: "Jobs & Professions",
    level: "A2"
  },

  // ==================== 6. HOBBIES, SPORTS & FREE TIME ====================
  {
    id: "hob-1",
    word: "FOOTBALL",
    taboo: ["Ball", "Goal", "Play", "Kick", "Match"],
    category: "Hobbies & Sports",
    level: "A1"
  },
  {
    id: "hob-2",
    word: "BASKETBALL",
    taboo: ["Ball", "Hoop", "Bounce", "Tall", "Court"],
    category: "Hobbies & Sports",
    level: "A1"
  },
  {
    id: "hob-3",
    word: "SWIMMING",
    taboo: ["Pool", "Water", "Sea", "Summer", "Goggles"],
    category: "Hobbies & Sports",
    level: "A1"
  },
  {
    id: "hob-4",
    word: "GUITAR",
    taboo: ["Music", "Strings", "Play", "Instrument", "Song"],
    category: "Hobbies & Sports",
    level: "A1"
  },
  {
    id: "hob-5",
    word: "VIDEO GAME",
    taboo: ["Computer", "Console", "Play", "PlayStation", "Screen"],
    category: "Hobbies & Sports",
    level: "A1"
  },
  {
    id: "hob-6",
    word: "READING",
    taboo: ["Book", "Page", "Library", "Story", "Words"],
    category: "Hobbies & Sports",
    level: "A1"
  },
  {
    id: "hob-7",
    word: "PAINTING",
    taboo: ["Color", "Brush", "Picture", "Draw", "Art"],
    category: "Hobbies & Sports",
    level: "A1"
  },
  {
    id: "hob-8",
    word: "DANCING",
    taboo: ["Music", "Body", "Move", "Party", "Song"],
    category: "Hobbies & Sports",
    level: "A1"
  },
  {
    id: "hob-9",
    word: "CYCLING",
    taboo: ["Bicycle", "Bike", "Ride", "Helmet", "Pedal"],
    category: "Hobbies & Sports",
    level: "A2"
  },
  {
    id: "hob-10",
    word: "CINEMA",
    taboo: ["Movie", "Film", "Popcorn", "Screen", "Watch"],
    category: "Hobbies & Sports",
    level: "A1"
  },
  {
    id: "hob-11",
    word: "CAMPING",
    taboo: ["Tent", "Forest", "Fire", "Nature", "Sleep"],
    category: "Hobbies & Sports",
    level: "A2"
  },
  {
    id: "hob-12",
    word: "CHESS",
    taboo: ["King", "Queen", "Board", "Black", "White"],
    category: "Hobbies & Sports",
    level: "A2"
  },
  {
    id: "hob-13",
    word: "TENNIS",
    taboo: ["Racket", "Ball", "Court", "Net", "Green"],
    category: "Hobbies & Sports",
    level: "A1"
  },
  {
    id: "hob-14",
    word: "SKATEBOARD",
    taboo: ["Wheels", "Ride", "Helmet", "Street", "Park"],
    category: "Hobbies & Sports",
    level: "A2"
  },
  {
    id: "hob-15",
    word: "FISHING",
    taboo: ["Fish", "Water", "River", "Sea", "Catch"],
    category: "Hobbies & Sports",
    level: "A2"
  },

  // ==================== 7. DAILY ROUTINES & CHORES ====================
  {
    id: "rou-1",
    word: "WAKE UP",
    taboo: ["Morning", "Bed", "Alarm", "Early", "Eyes"],
    category: "Daily Routines",
    level: "A1"
  },
  {
    id: "rou-2",
    word: "BRUSH TEETH",
    taboo: ["Toothpaste", "Mouth", "Clean", "Morning", "Night"],
    category: "Daily Routines",
    level: "A1"
  },
  {
    id: "rou-3",
    word: "COOK",
    taboo: ["Kitchen", "Food", "Dinner", "Oven", "Make"],
    category: "Daily Routines",
    level: "A1"
  },
  {
    id: "rou-4",
    word: "SHOWER",
    taboo: ["Water", "Bathroom", "Soap", "Wash", "Clean"],
    category: "Daily Routines",
    level: "A1"
  },
  {
    id: "rou-5",
    word: "SHOPPING",
    taboo: ["Buy", "Money", "Market", "Mall", "Store"],
    category: "Daily Routines",
    level: "A1"
  },
  {
    id: "rou-6",
    word: "WASH DISHES",
    taboo: ["Kitchen", "Plates", "Soap", "Clean", "Water"],
    category: "Daily Routines",
    level: "A2"
  },
  {
    id: "rou-7",
    word: "IRON",
    taboo: ["Clothes", "Hot", "Shirt", "Press", "Wrinkle"],
    category: "Daily Routines",
    level: "A2"
  },
  {
    id: "rou-8",
    word: "SLEEP",
    taboo: ["Bed", "Night", "Dream", "Tired", "Pillow"],
    category: "Daily Routines",
    level: "A1"
  },
  {
    id: "rou-9",
    word: "MAKE THE BED",
    taboo: ["Morning", "Room", "Pillow", "Blanket", "Tidy"],
    category: "Daily Routines",
    level: "A2"
  },
  {
    id: "rou-10",
    word: "WALK THE DOG",
    taboo: ["Pet", "Street", "Park", "Animal", "Outside"],
    category: "Daily Routines",
    level: "A1"
  },

  // ==================== 8. PLACES IN TOWN ====================
  {
    id: "pla-1",
    word: "HOSPITAL",
    taboo: ["Doctor", "Sick", "Nurse", "Medicine", "Emergency"],
    category: "Places in Town",
    level: "A1"
  },
  {
    id: "pla-2",
    word: "SUPERMARKET",
    taboo: ["Buy", "Food", "Shop", "Basket", "Pay"],
    category: "Places in Town",
    level: "A1"
  },
  {
    id: "pla-3",
    word: "AIRPORT",
    taboo: ["Plane", "Fly", "Passport", "Travel", "Luggage"],
    category: "Places in Town",
    level: "A2"
  },
  {
    id: "pla-4",
    word: "MUSEUM",
    taboo: ["Old", "History", "Art", "Visit", "Statue"],
    category: "Places in Town",
    level: "A2"
  },
  {
    id: "pla-5",
    word: "BANK",
    taboo: ["Money", "Cash", "Account", "Save", "ATM"],
    category: "Places in Town",
    level: "A2"
  },
  {
    id: "pla-6",
    word: "PARK",
    taboo: ["Green", "Trees", "Play", "Walk", "Bench"],
    category: "Places in Town",
    level: "A1"
  },
  {
    id: "pla-7",
    word: "RESTAURANT",
    taboo: ["Eat", "Food", "Waiter", "Menu", "Dinner"],
    category: "Places in Town",
    level: "A1"
  },
  {
    id: "pla-8",
    word: "PHARMACY",
    taboo: ["Medicine", "Pills", "Chemist", "Sick", "Doctor"],
    category: "Places in Town",
    level: "A2"
  },
  {
    id: "pla-9",
    word: "HOTEL",
    taboo: ["Holiday", "Room", "Sleep", "Stay", "Bed"],
    category: "Places in Town",
    level: "A1"
  },
  {
    id: "pla-10",
    word: "ZOO",
    taboo: ["Animals", "Cages", "Wild", "Visit", "Lion"],
    category: "Places in Town",
    level: "A1"
  },
  {
    id: "pla-11",
    word: "POST OFFICE",
    taboo: ["Letter", "Mail", "Send", "Stamp", "Box"],
    category: "Places in Town",
    level: "A2"
  },
  {
    id: "pla-12",
    word: "BAKERY",
    taboo: ["Bread", "Cake", "Buy", "Morning", "Flour"],
    category: "Places in Town",
    level: "A1"
  },
  {
    id: "pla-13",
    word: "STADIUM",
    taboo: ["Match", "Football", "Watch", "Cheer", "Seat"],
    category: "Places in Town",
    level: "A2"
  },
  {
    id: "pla-14",
    word: "BEACH",
    taboo: ["Sand", "Sea", "Sun", "Swim", "Summer"],
    category: "Places in Town",
    level: "A1"
  },

  // ==================== 9. TRANSPORTATION ====================
  {
    id: "tra-1",
    word: "CAR",
    taboo: ["Drive", "Wheels", "Road", "Vehicle", "Fast"],
    category: "Transportation",
    level: "A1"
  },
  {
    id: "tra-2",
    word: "BUS",
    taboo: ["Passenger", "Stop", "Ticket", "Driver", "School"],
    category: "Transportation",
    level: "A1"
  },
  {
    id: "tra-3",
    word: "AIRPLANE",
    taboo: ["Fly", "Sky", "Airport", "Wings", "Pilot"],
    category: "Transportation",
    level: "A1"
  },
  {
    id: "tra-4",
    word: "TRAIN",
    taboo: ["Railway", "Station", "Track", "Ticket", "Fast"],
    category: "Transportation",
    level: "A1"
  },
  {
    id: "tra-5",
    word: "BICYCLE",
    taboo: ["Ride", "Pedal", "Two wheels", "Helmet", "Bike"],
    category: "Transportation",
    level: "A1"
  },
  {
    id: "tra-6",
    word: "SHIP",
    taboo: ["Sea", "Water", "Big", "Boat", "Captain"],
    category: "Transportation",
    level: "A2"
  },
  {
    id: "tra-7",
    word: "HELICOPTER",
    taboo: ["Fly", "Sky", "Blades", "Pilot", "Propeller"],
    category: "Transportation",
    level: "A2"
  },
  {
    id: "tra-8",
    word: "TAXI",
    taboo: ["Yellow", "Pay", "Driver", "Call", "Car"],
    category: "Transportation",
    level: "A1"
  },
  {
    id: "tra-9",
    word: "MOTORCYCLE",
    taboo: ["Two wheels", "Fast", "Helmet", "Ride", "Engine"],
    category: "Transportation",
    level: "A2"
  },
  {
    id: "tra-10",
    word: "SUBWAY",
    taboo: ["Metro", "Underground", "Train", "Station", "Fast"],
    category: "Transportation",
    level: "A2"
  },

  // ==================== 10. CLOTHES & ACCESSORIES ====================
  {
    id: "clo-1",
    word: "JACKET",
    taboo: ["Wear", "Coat", "Cold", "Zip", "Winter"],
    category: "Clothes & Accessories",
    level: "A1"
  },
  {
    id: "clo-2",
    word: "SHOES",
    taboo: ["Feet", "Wear", "Walk", "Socks", "Sneakers"],
    category: "Clothes & Accessories",
    level: "A1"
  },
  {
    id: "clo-3",
    word: "T-SHIRT",
    taboo: ["Summer", "Wear", "Clothes", "Cotton", "Short sleeve"],
    category: "Clothes & Accessories",
    level: "A1"
  },
  {
    id: "clo-4",
    word: "HAT",
    taboo: ["Head", "Wear", "Sun", "Cap", "Winter"],
    category: "Clothes & Accessories",
    level: "A1"
  },
  {
    id: "clo-5",
    word: "DRESS",
    taboo: ["Wear", "Girl", "Woman", "Party", "Clothes"],
    category: "Clothes & Accessories",
    level: "A1"
  },
  {
    id: "clo-6",
    word: "GLASSES",
    taboo: ["Eyes", "See", "Wear", "Read", "Sunglasses"],
    category: "Clothes & Accessories",
    level: "A1"
  },
  {
    id: "clo-7",
    word: "WATCH",
    taboo: ["Time", "Wrist", "Hour", "Clock", "Wear"],
    category: "Clothes & Accessories",
    level: "A1"
  },
  {
    id: "clo-8",
    word: "GLOVES",
    taboo: ["Hands", "Fingers", "Cold", "Winter", "Wear"],
    category: "Clothes & Accessories",
    level: "A2"
  },
  {
    id: "clo-9",
    word: "SCARF",
    taboo: ["Neck", "Winter", "Warm", "Cold", "Wear"],
    category: "Clothes & Accessories",
    level: "A2"
  },
  {
    id: "clo-10",
    word: "UMBRELLA",
    taboo: ["Rain", "Water", "Open", "Wet", "Sky"],
    category: "Clothes & Accessories",
    level: "A1"
  },
  {
    id: "clo-11",
    word: "BOOTS",
    taboo: ["Shoes", "Winter", "Snow", "Feet", "Wear"],
    category: "Clothes & Accessories",
    level: "A2"
  },
  {
    id: "clo-12",
    word: "SOCKS",
    taboo: ["Feet", "Shoes", "Wear", "Pair", "Warm"],
    category: "Clothes & Accessories",
    level: "A1"
  },

  // ==================== 11. BODY & HEALTH ====================
  {
    id: "bod-1",
    word: "EYE",
    taboo: ["See", "Look", "Face", "Glasses", "Two"],
    category: "Body & Health",
    level: "A1"
  },
  {
    id: "bod-2",
    word: "HAND",
    taboo: ["Fingers", "Hold", "Arm", "Touch", "Five"],
    category: "Body & Health",
    level: "A1"
  },
  {
    id: "bod-3",
    word: "HEART",
    taboo: ["Chest", "Love", "Beat", "Blood", "Body"],
    category: "Body & Health",
    level: "A2"
  },
  {
    id: "bod-4",
    word: "HEAD",
    taboo: ["Hair", "Brain", "Face", "Hat", "Neck"],
    category: "Body & Health",
    level: "A1"
  },
  {
    id: "bod-5",
    word: "EAR",
    taboo: ["Listen", "Hear", "Music", "Sound", "Head"],
    category: "Body & Health",
    level: "A1"
  },
  {
    id: "bod-6",
    word: "LEG",
    taboo: ["Walk", "Foot", "Run", "Body", "Two"],
    category: "Body & Health",
    level: "A1"
  },
  {
    id: "bod-7",
    word: "TOOTHACHE",
    taboo: ["Dentist", "Pain", "Teeth", "Mouth", "Hurt"],
    category: "Body & Health",
    level: "A2"
  },
  {
    id: "bod-8",
    word: "HEADACHE",
    taboo: ["Head", "Pain", "Pill", "Hurt", "Tired"],
    category: "Body & Health",
    level: "A2"
  },
  {
    id: "bod-9",
    word: "FEVER",
    taboo: ["Hot", "Sick", "Temperature", "Bed", "Doctor"],
    category: "Body & Health",
    level: "A2"
  },
  {
    id: "bod-10",
    word: "MOUTH",
    taboo: ["Eat", "Speak", "Teeth", "Lips", "Face"],
    category: "Body & Health",
    level: "A1"
  },
  {
    id: "bod-11",
    word: "NOSE",
    taboo: ["Smell", "Face", "Breathe", "Eyes", "Center"],
    category: "Body & Health",
    level: "A1"
  },
  {
    id: "bod-12",
    word: "STOMACHACHE",
    taboo: ["Belly", "Food", "Pain", "Hurt", "Sick"],
    category: "Body & Health",
    level: "A2"
  },

  // ==================== 12. WEATHER & SEASONS ====================
  {
    id: "wea-1",
    word: "RAIN",
    taboo: ["Water", "Cloud", "Umbrella", "Wet", "Sky"],
    category: "Weather & Seasons",
    level: "A1"
  },
  {
    id: "wea-2",
    word: "SNOW",
    taboo: ["White", "Cold", "Winter", "Snowman", "Ice"],
    category: "Weather & Seasons",
    level: "A1"
  },
  {
    id: "wea-3",
    word: "SUMMER",
    taboo: ["Hot", "Sun", "Holiday", "Beach", "Season"],
    category: "Weather & Seasons",
    level: "A1"
  },
  {
    id: "wea-4",
    word: "WINTER",
    taboo: ["Cold", "Snow", "December", "Season", "Coat"],
    category: "Weather & Seasons",
    level: "A1"
  },
  {
    id: "wea-5",
    word: "SUNNY",
    taboo: ["Bright", "Sky", "Hot", "Day", "Summer"],
    category: "Weather & Seasons",
    level: "A1"
  },
  {
    id: "wea-6",
    word: "WINDY",
    taboo: ["Air", "Blow", "Kite", "Cold", "Storm"],
    category: "Weather & Seasons",
    level: "A1"
  },
  {
    id: "wea-7",
    word: "RAINBOW",
    taboo: ["Colors", "Sky", "Rain", "Sun", "Seven"],
    category: "Weather & Seasons",
    level: "A2"
  },
  {
    id: "wea-8",
    word: "STORM",
    taboo: ["Thunder", "Lightning", "Rain", "Wind", "Dark"],
    category: "Weather & Seasons",
    level: "A2"
  },
  {
    id: "wea-9",
    word: "SPRING",
    taboo: ["Flowers", "Season", "Warm", "Green", "March"],
    category: "Weather & Seasons",
    level: "A2"
  },
  {
    id: "wea-10",
    word: "AUTUMN",
    taboo: ["Fall", "Leaves", "Yellow", "Season", "September"],
    category: "Weather & Seasons",
    level: "A2"
  },

  // ==================== 13. TECHNOLOGY & MEDIA ====================
  {
    id: "tec-1",
    word: "SMARTPHONE",
    taboo: ["Call", "Mobile", "Screen", "App", "Message"],
    category: "Technology & Media",
    level: "A1"
  },
  {
    id: "tec-2",
    word: "COMPUTER",
    taboo: ["Keyboard", "Mouse", "Screen", "Internet", "Laptop"],
    category: "Technology & Media",
    level: "A1"
  },
  {
    id: "tec-3",
    word: "INTERNET",
    taboo: ["Online", "Wi-Fi", "Web", "Search", "Google"],
    category: "Technology & Media",
    level: "A1"
  },
  {
    id: "tec-4",
    word: "TELEVISION",
    taboo: ["Watch", "Screen", "Movie", "Remote", "Channel"],
    category: "Technology & Media",
    level: "A1"
  },
  {
    id: "tec-5",
    word: "CAMERA",
    taboo: ["Photo", "Picture", "Smile", "Shoot", "Video"],
    category: "Technology & Media",
    level: "A1"
  },
  {
    id: "tec-6",
    word: "HEADPHONES",
    taboo: ["Ears", "Music", "Listen", "Sound", "Hear"],
    category: "Technology & Media",
    level: "A2"
  },
  {
    id: "tec-7",
    word: "TABLET",
    taboo: ["iPad", "Screen", "Touch", "App", "Play"],
    category: "Technology & Media",
    level: "A1"
  },
  {
    id: "tec-8",
    word: "EMAIL",
    taboo: ["Send", "Message", "Letter", "Write", "Computer"],
    category: "Technology & Media",
    level: "A1"
  },
  {
    id: "tec-9",
    word: "ROBOT",
    taboo: ["Machine", "Metal", "Future", "Artificial", "Talk"],
    category: "Technology & Media",
    level: "A2"
  },
  {
    id: "tec-10",
    word: "KEYBOARD",
    taboo: ["Type", "Buttons", "Letters", "Computer", "Keys"],
    category: "Technology & Media",
    level: "A2"
  },
  {
    id: "tec-11",
    word: "MOUSE",
    taboo: ["Click", "Computer", "Screen", "Pad", "Cursor"],
    category: "Technology & Media",
    level: "A1"
  },
  {
    id: "tec-12",
    word: "BATTERY",
    taboo: ["Charge", "Power", "Phone", "Energy", "Percent"],
    category: "Technology & Media",
    level: "A2"
  },

  // ==================== 14. COMMON VERBS ====================
  {
    id: "vrb-1",
    word: "EAT",
    taboo: ["Food", "Mouth", "Hungry", "Lunch", "Dinner"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-2",
    word: "DRINK",
    taboo: ["Water", "Thirsty", "Glass", "Tea", "Cup"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-3",
    word: "RUN",
    taboo: ["Fast", "Legs", "Walk", "Race", "Sport"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-4",
    word: "FLY",
    taboo: ["Sky", "Bird", "Wings", "Plane", "Air"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-5",
    word: "SING",
    taboo: ["Song", "Music", "Voice", "Singer", "Microphone"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-6",
    word: "JUMP",
    taboo: ["Up", "Legs", "High", "Hop", "Floor"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-7",
    word: "WRITE",
    taboo: ["Pen", "Pencil", "Paper", "Notebook", "Letter"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-8",
    word: "BUY",
    taboo: ["Money", "Shop", "Pay", "Store", "Price"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-9",
    word: "TRAVEL",
    taboo: ["Holiday", "Trip", "Plane", "Country", "Visit"],
    category: "Common Verbs",
    level: "A2"
  },
  {
    id: "vrb-10",
    word: "HELP",
    taboo: ["Assist", "Please", "Problem", "Friend", "Save"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-11",
    word: "TEACH",
    taboo: ["Teacher", "Student", "School", "Lesson", "Learn"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-12",
    word: "LEARN",
    taboo: ["Student", "Study", "School", "New", "Knowledge"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-13",
    word: "CLEAN",
    taboo: ["Dirty", "Wash", "House", "Tidy", "Soap"],
    category: "Common Verbs",
    level: "A1"
  },
  {
    id: "vrb-14",
    word: "LAUGH",
    taboo: ["Funny", "Smile", "Joke", "Happy", "Mouth"],
    category: "Common Verbs",
    level: "A1"
  },

  // ==================== 15. COMMON ADJECTIVES & FEELINGS ====================
  {
    id: "adj-1",
    word: "HAPPY",
    taboo: ["Smile", "Glad", "Joy", "Sad", "Good"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-2",
    word: "SAD",
    taboo: ["Cry", "Tears", "Happy", "Unhappy", "Bad"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-3",
    word: "ANGRY",
    taboo: ["Mad", "Fight", "Calm", "Furious", "Red"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-4",
    word: "TIRED",
    taboo: ["Sleep", "Bed", "Exhausted", "Rest", "Night"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-5",
    word: "FAST",
    taboo: ["Quick", "Speed", "Slow", "Run", "Car"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-6",
    word: "SLOW",
    taboo: ["Fast", "Turtle", "Snail", "Speed", "Walk"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-7",
    word: "BIG",
    taboo: ["Large", "Huge", "Small", "Giant", "Elephant"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-8",
    word: "SMALL",
    taboo: ["Little", "Tiny", "Big", "Baby", "Mouse"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-9",
    word: "EXPENSIVE",
    taboo: ["Money", "Cheap", "Cost", "Price", "Gold"],
    category: "Adjectives & Feelings",
    level: "A2"
  },
  {
    id: "adj-10",
    word: "DELICIOUS",
    taboo: ["Tasty", "Food", "Yummy", "Eat", "Good"],
    category: "Adjectives & Feelings",
    level: "A2"
  },
  {
    id: "adj-11",
    word: "BEAUTIFUL",
    taboo: ["Pretty", "Ugly", "Nice", "Look", "Attractive"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-12",
    word: "DANGEROUS",
    taboo: ["Safe", "Hazard", "Harm", "Careful", "Risk"],
    category: "Adjectives & Feelings",
    level: "A2"
  },
  {
    id: "adj-13",
    word: "HUNGRY",
    taboo: ["Eat", "Food", "Stomach", "Dinner", "Lunch"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-14",
    word: "THIRSTY",
    taboo: ["Drink", "Water", "Dry", "Glass", "Bottle"],
    category: "Adjectives & Feelings",
    level: "A1"
  },
  {
    id: "adj-15",
    word: "STRONG",
    taboo: ["Muscles", "Weak", "Heavy", "Power", "Lift"],
    category: "Adjectives & Feelings",
    level: "A2"
  },

  // ==================== 16. HOUSE & FURNITURE ====================
  {
    id: "hou-1",
    word: "KITCHEN",
    taboo: ["Cook", "Food", "Fridge", "Oven", "Room"],
    category: "House & Furniture",
    level: "A1"
  },
  {
    id: "hou-2",
    word: "BEDROOM",
    taboo: ["Sleep", "Bed", "Night", "Pillow", "Room"],
    category: "House & Furniture",
    level: "A1"
  },
  {
    id: "hou-3",
    word: "SOFA",
    taboo: ["Sit", "Living room", "Couch", "Comfortable", "Watch TV"],
    category: "House & Furniture",
    level: "A1"
  },
  {
    id: "hou-4",
    word: "REFRIGERATOR",
    taboo: ["Fridge", "Cold", "Food", "Kitchen", "Milk"],
    category: "House & Furniture",
    level: "A2"
  },
  {
    id: "hou-5",
    word: "MIRROR",
    taboo: ["Look", "Face", "Reflection", "Glass", "See"],
    category: "House & Furniture",
    level: "A2"
  },
  {
    id: "hou-6",
    word: "WINDOW",
    taboo: ["Glass", "Open", "Look", "Sun", "Room"],
    category: "House & Furniture",
    level: "A1"
  },
  {
    id: "hou-7",
    word: "DOOR",
    taboo: ["Open", "Close", "Key", "Knock", "Enter"],
    category: "House & Furniture",
    level: "A1"
  },
  {
    id: "hou-8",
    word: "CLOCK",
    taboo: ["Time", "Watch", "Hour", "Minute", "Wall"],
    category: "House & Furniture",
    level: "A1"
  },
  {
    id: "hou-9",
    word: "BED",
    taboo: ["Sleep", "Night", "Pillow", "Blanket", "Bedroom"],
    category: "House & Furniture",
    level: "A1"
  },
  {
    id: "hou-10",
    word: "TABLE",
    taboo: ["Chair", "Eat", "Food", "Desk", "Wood"],
    category: "House & Furniture",
    level: "A1"
  },
  {
    id: "hou-11",
    word: "BATHROOM",
    taboo: ["Shower", "Wash", "Toilet", "Soap", "Water"],
    category: "House & Furniture",
    level: "A1"
  },
  {
    id: "hou-12",
    word: "BALCONY",
    taboo: ["Outside", "View", "Apartment", "Sit", "Air"],
    category: "House & Furniture",
    level: "A2"
  }
];

// Helper to get all categories
const CARD_CATEGORIES = Array.from(new Set(INITIAL_CARDS.map(c => c.category))).sort();

// Export for module or global use
if (typeof module !== "undefined" && module.exports) {
  module.exports = { INITIAL_CARDS, CARD_CATEGORIES };
}
