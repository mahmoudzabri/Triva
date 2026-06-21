const questionImage = "/images/question-placeholder.svg";
const zoomClose = "/images/zoom-close.svg";
const zoomFull = "/images/zoom-full.svg";

export const extraQuestionsByCategory = {
  "general-knowledge": [
    { points: 100, type: "text", question: "How many months have 31 days?", answer: "Seven", difficulty: "easy" },
    { points: 100, type: "text", question: "What is the opposite of north?", answer: "South", difficulty: "easy" },
    { points: 300, type: "text", question: "What language has the most native speakers in the world?", answer: "Mandarin Chinese", difficulty: "medium" },
    { points: 300, type: "text", question: "Which animal is known as the ship of the desert?", answer: "Camel", difficulty: "medium" },
    { points: 500, type: "text", question: "What is the hardest natural substance on Earth?", answer: "Diamond", difficulty: "hard" },
    { points: 500, type: "text", question: "What is the name of the tiny dot over a lowercase i or j?", answer: "A tittle", difficulty: "hard" }
  ],
  "general-knowledge-2": [
    { points: 100, type: "text", question: "How many legs does a spider have?", answer: "Eight", difficulty: "easy" },
    { points: 100, type: "text", question: "What do bees make?", answer: "Honey", difficulty: "easy" },
    { points: 300, type: "text", question: "Which metal is liquid at room temperature?", answer: "Mercury", difficulty: "medium" },
    { points: 300, type: "text", question: "What is the tallest animal in the world?", answer: "Giraffe", difficulty: "medium" },
    { points: 500, type: "text", question: "What is the term for a word that is spelled the same backward and forward?", answer: "Palindrome", difficulty: "hard" },
    { points: 500, type: "text", question: "Which chess piece can only move diagonally?", answer: "Bishop", difficulty: "hard" }
  ],
  "general-knowledge-3": [
    { points: 100, type: "text", question: "How many sides does a triangle have?", answer: "Three", difficulty: "easy" },
    { points: 100, type: "text", question: "Which day comes after Friday?", answer: "Saturday", difficulty: "easy" },
    { points: 300, type: "text", question: "What is the main ingredient in hummus?", answer: "Chickpeas", difficulty: "medium" },
    { points: 300, type: "text", question: "Which instrument is used to measure temperature?", answer: "Thermometer", difficulty: "medium" },
    { points: 500, type: "text", question: "What does the Roman numeral C stand for?", answer: "100", difficulty: "hard" },
    { points: 500, type: "text", question: "Which famous scientist developed the theory of general relativity?", answer: "Albert Einstein", difficulty: "hard" }
  ],
  geography: [
    { points: 100, type: "text", question: "What is the capital city of Jordan?", answer: "Amman", difficulty: "easy" },
    { points: 100, type: "text", question: "Which continent is Brazil in?", answer: "South America", difficulty: "easy" },
    { points: 300, type: "text", question: "Which sea is between Jordan and Palestine?", answer: "The Dead Sea", difficulty: "medium" },
    { points: 300, type: "text", question: "Which country is shaped like a boot?", answer: "Italy", difficulty: "medium" },
    { points: 500, type: "text", question: "Which African country has Addis Ababa as its capital?", answer: "Ethiopia", difficulty: "hard" },
    { points: 500, type: "text", question: "Which mountain range separates Europe and Asia?", answer: "The Ural Mountains", difficulty: "hard" }
  ],
  "arab-sports": [
    { points: 100, type: "text", question: "Which sport is Riyad Mahrez famous for?", answer: "Football", difficulty: "easy" },
    { points: 100, type: "text", question: "Which country does Zamalek SC come from?", answer: "Egypt", difficulty: "easy" },
    { points: 300, type: "text", question: "Which Saudi club signed Cristiano Ronaldo in 2022?", answer: "Al Nassr", difficulty: "medium" },
    { points: 300, type: "text", question: "Which Jordanian football club is based in Amman and known for green colors?", answer: "Al-Wehdat", difficulty: "medium" },
    { points: 500, type: "text", question: "Which Egyptian football club is nicknamed The Red Devils?", answer: "Al Ahly", difficulty: "hard" },
    { points: 500, type: "text", question: "Which Moroccan national team made the FIFA World Cup semi-finals in 2022?", answer: "Morocco", difficulty: "hard" }
  ],
  "international-sports": [
    { points: 100, type: "text", question: "How many players are on a football team on the field?", answer: "Eleven", difficulty: "easy" },
    { points: 100, type: "text", question: "What sport uses a puck?", answer: "Ice hockey", difficulty: "easy" },
    { points: 300, type: "text", question: "Which country hosts the Wimbledon tennis tournament?", answer: "The United Kingdom", difficulty: "medium" },
    { points: 300, type: "text", question: "In bowling, what is it called when you knock all pins down on the first roll?", answer: "A strike", difficulty: "medium" },
    { points: 500, type: "text", question: "What is the only Grand Slam tennis tournament played on clay?", answer: "The French Open", difficulty: "hard" },
    { points: 500, type: "text", question: "In Formula 1, what flag signals the end of a race?", answer: "The checkered flag", difficulty: "hard" }
  ],
  history: [
    { points: 100, type: "text", question: "Which ancient civilization built the pyramids of Giza?", answer: "Ancient Egyptians", difficulty: "easy" },
    { points: 100, type: "text", question: "Who was known as the first man on the Moon?", answer: "Neil Armstrong", difficulty: "easy" },
    { points: 300, type: "text", question: "Which wall divided a German city until 1989?", answer: "The Berlin Wall", difficulty: "medium" },
    { points: 300, type: "text", question: "What ship sank on its first voyage in 1912?", answer: "The Titanic", difficulty: "medium" },
    { points: 500, type: "text", question: "Which civilization used cuneiform writing?", answer: "The Sumerians", difficulty: "hard" },
    { points: 500, type: "text", question: "Who was the first emperor of Rome?", answer: "Augustus", difficulty: "hard" }
  ],
  science: [
    { points: 100, type: "text", question: "What planet do we live on?", answer: "Earth", difficulty: "easy" },
    { points: 100, type: "text", question: "What gas do plants absorb from the air?", answer: "Carbon dioxide", difficulty: "easy" },
    { points: 300, type: "text", question: "What organ pumps blood around the body?", answer: "The heart", difficulty: "medium" },
    { points: 300, type: "text", question: "How many bones are in the adult human body?", answer: "206", difficulty: "medium" },
    { points: 500, type: "text", question: "What is the chemical symbol for gold?", answer: "Au", difficulty: "hard" },
    { points: 500, type: "text", question: "What particle has a negative electric charge?", answer: "Electron", difficulty: "hard" }
  ],
  technology: [
    { points: 100, type: "text", question: "What does Wi-Fi let devices connect to wirelessly?", answer: "A network or the internet", difficulty: "easy" },
    { points: 100, type: "text", question: "Which key is used to make capital letters while typing?", answer: "Shift", difficulty: "easy" },
    { points: 300, type: "text", question: "What does HTML stand for?", answer: "HyperText Markup Language", difficulty: "medium" },
    { points: 300, type: "text", question: "Which company makes Android?", answer: "Google", difficulty: "medium" },
    { points: 500, type: "text", question: "What type of attack tries many passwords until one works?", answer: "Brute force attack", difficulty: "hard" },
    { points: 500, type: "text", question: "What does GPU stand for?", answer: "Graphics Processing Unit", difficulty: "hard" }
  ],
  "food-drinks": [
    { points: 100, type: "text", question: "Which fruit is yellow and often peeled before eating?", answer: "Banana", difficulty: "easy" },
    { points: 100, type: "text", question: "What drink is made by steeping leaves in hot water?", answer: "Tea", difficulty: "easy" },
    { points: 300, type: "text", question: "Which country is famous for tacos?", answer: "Mexico", difficulty: "medium" },
    { points: 300, type: "text", question: "What type of food is mozzarella?", answer: "Cheese", difficulty: "medium" },
    { points: 500, type: "text", question: "What sauce is traditionally used on eggs Benedict?", answer: "Hollandaise", difficulty: "hard" },
    { points: 500, type: "text", question: "What grain is used to make risotto?", answer: "Arborio rice", difficulty: "hard" }
  ],
  music: [
    { points: 100, type: "text", question: "Who is known as the King of Pop?", answer: "Michael Jackson", difficulty: "easy" },
    { points: 100, type: "text", question: "How many beats are in a common 4/4 bar?", answer: "Four", difficulty: "easy" },
    { points: 300, type: "text", question: "Which singer released the album 25?", answer: "Adele", difficulty: "medium" },
    { points: 300, type: "text", question: "What family of instruments includes the violin and cello?", answer: "Strings", difficulty: "medium" },
    { points: 500, type: "text", question: "Which composer became deaf later in life and wrote the Ninth Symphony?", answer: "Ludwig van Beethoven", difficulty: "hard" },
    { points: 500, type: "text", question: "What is the term for gradually getting louder in music?", answer: "Crescendo", difficulty: "hard" }
  ],
  celebrities: [
    { points: 100, type: "text", question: "Which actor plays Captain Jack Sparrow?", answer: "Johnny Depp", difficulty: "easy" },
    { points: 100, type: "text", question: "Which singer is known for the song Shake It Off?", answer: "Taylor Swift", difficulty: "easy" },
    { points: 300, type: "text", question: "Who played Hermione Granger in the Harry Potter films?", answer: "Emma Watson", difficulty: "medium" },
    { points: 300, type: "text", question: "Which actor starred as Neo in The Matrix?", answer: "Keanu Reeves", difficulty: "medium" },
    { points: 500, type: "text", question: "Which actress won an Oscar for La La Land?", answer: "Emma Stone", difficulty: "hard" },
    { points: 500, type: "text", question: "Which actor played Forrest Gump?", answer: "Tom Hanks", difficulty: "hard" }
  ],
  "flags-countries": [
    { points: 100, type: "image", question: "Which country has this flag?", image: "/images/flags/jo.png", answer: "Jordan", difficulty: "easy" },
    { points: 100, type: "image", question: "Which country has this flag?", image: "/images/flags/us.png", answer: "United States", difficulty: "easy" },
    { points: 300, type: "image", question: "Which country has this flag?", image: "/images/flags/kr.png", answer: "South Korea", difficulty: "medium" },
    { points: 300, type: "image", question: "Which country has this flag?", image: "/images/flags/za.png", answer: "South Africa", difficulty: "medium" },
    { points: 500, type: "image", question: "Which country has this flag?", image: "/images/flags/np.png", answer: "Nepal", difficulty: "hard" },
    { points: 500, type: "image", question: "Which country has this flag?", image: "/images/flags/sc.png", answer: "Seychelles", difficulty: "hard" }
  ],
  cars: [
    { points: 100, type: "text", question: "Which company makes the Corolla?", answer: "Toyota", difficulty: "easy" },
    { points: 100, type: "text", question: "What car brand has a three-pointed star logo?", answer: "Mercedes-Benz", difficulty: "easy" },
    { points: 300, type: "text", question: "Which country is home to BMW?", answer: "Germany", difficulty: "medium" },
    { points: 300, type: "image", question: "Replace this placeholder with a car logo. Which brand is it?", image: questionImage, answer: "Your uploaded car logo answer", difficulty: "medium" },
    { points: 500, type: "text", question: "What does EV stand for in cars?", answer: "Electric Vehicle", difficulty: "hard" },
    { points: 500, type: "text", question: "Which Italian brand makes the Aventador?", answer: "Lamborghini", difficulty: "hard" }
  ],
  "brands-logos": [
    { points: 100, type: "text", question: "Which brand uses a red and white target logo?", answer: "Target", difficulty: "easy" },
    { points: 100, type: "text", question: "Which brand is famous for a mermaid logo?", answer: "Starbucks", difficulty: "easy" },
    { points: 300, type: "text", question: "Which company uses the slogan Just Do It?", answer: "Nike", difficulty: "medium" },
    { points: 300, type: "image", question: "Replace this placeholder with a brand logo. Which brand is it?", image: questionImage, answer: "Your uploaded brand logo answer", difficulty: "medium" },
    { points: 500, type: "text", question: "Which tech company owns YouTube?", answer: "Google", difficulty: "hard" },
    { points: 500, type: "text", question: "Which luxury brand uses the LV monogram?", answer: "Louis Vuitton", difficulty: "hard" }
  ],
  "video-games": [
    { points: 100, type: "text", question: "Which game has creepers and blocks?", answer: "Minecraft", difficulty: "easy" },
    { points: 100, type: "text", question: "Which company makes Xbox?", answer: "Microsoft", difficulty: "easy" },
    { points: 300, type: "text", question: "Which game series features Pikachu?", answer: "Pokemon", difficulty: "medium" },
    { points: 300, type: "text", question: "What game is known for the phrase Finish Him?", answer: "Mortal Kombat", difficulty: "medium" },
    { points: 500, type: "text", question: "Which game studio created Elden Ring?", answer: "FromSoftware", difficulty: "hard" },
    { points: 500, type: "text", question: "What is the name of the fictional city in Grand Theft Auto: Vice City?", answer: "Vice City", difficulty: "hard" }
  ],
  "food-restaurants-jordan": [
    { points: 100, type: "text", question: "What popular bread is often served with falafel and hummus?", answer: "Pita bread", difficulty: "easy" },
    { points: 100, type: "text", question: "What Jordanian dessert is often topped with syrup and pistachios?", answer: "Kunafa", difficulty: "easy" },
    { points: 300, type: "text", question: "Which ingredient gives mansaf its distinctive sauce flavor?", answer: "Jameed", difficulty: "medium" },
    { points: 300, type: "text", question: "What grilled meat dish is commonly served on skewers?", answer: "Kebab", difficulty: "medium" },
    { points: 500, type: "text", question: "What is the Arabic name for thyme mixture often eaten with olive oil?", answer: "Za'atar", difficulty: "hard" },
    { points: 500, type: "text", question: "Which dish is made with layers of bread, rice, meat, and yogurt sauce?", answer: "Fatteh", difficulty: "hard" }
  ],
  fortnite: [
    { points: 100, type: "text", question: "What color usually marks uncommon items in Fortnite?", answer: "Green", difficulty: "easy" },
    { points: 100, type: "text", question: "What item helps players glide after jumping from the Battle Bus?", answer: "A glider", difficulty: "easy" },
    { points: 300, type: "text", question: "What is the name of Fortnite's main battle pass currency?", answer: "Battle Stars", difficulty: "medium" },
    { points: 300, type: "text", question: "What is the common name for a full team of four players?", answer: "Squad", difficulty: "medium" },
    { points: 500, type: "text", question: "Which mode removes building from Battle Royale gameplay?", answer: "Zero Build", difficulty: "hard" },
    { points: 500, type: "text", question: "What item is used to reboot eliminated teammates at a van?", answer: "Reboot Card", difficulty: "hard" }
  ],
  zoom: [
    { points: 100, type: "zoom", question: "What is this zoomed-in object?", zoomedImage: zoomClose, fullImage: zoomFull, answer: "A tennis ball placeholder", difficulty: "easy" },
    { points: 100, type: "zoom", question: "Guess the object from this close-up.", zoomedImage: zoomClose, fullImage: zoomFull, answer: "A round sports object placeholder", difficulty: "easy" },
    { points: 300, type: "zoom", question: "What is shown in this zoom clue?", zoomedImage: zoomClose, fullImage: zoomFull, answer: "A close-up image placeholder", difficulty: "medium" },
    { points: 300, type: "zoom", question: "Reveal the full image after the guess.", zoomedImage: zoomClose, fullImage: zoomFull, answer: "Your custom uploaded zoom answer", difficulty: "medium" },
    { points: 500, type: "zoom", question: "Identify the hidden object from the texture.", zoomedImage: zoomClose, fullImage: zoomFull, answer: "A replacement hard zoom image", difficulty: "hard" },
    { points: 500, type: "zoom", question: "What is this difficult zoomed-in image?", zoomedImage: zoomClose, fullImage: zoomFull, answer: "Your custom hard zoom answer", difficulty: "hard" }
  ]
};
