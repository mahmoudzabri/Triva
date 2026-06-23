import { extraQuestionsByCategory } from "./questionBankExtras.js";
import { carLogoQuestions } from "./carLogoQuestions.js";
import { expandedQuestionsByCategory } from "./expandedQuestionBanks.js";
import { highlightedCountryQuestions } from "./highlightedCountryQuestions.js";

export const POINT_VALUES = [100, 100, 300, 300, 500, 500];
const POINT_OVERRIDE_SEPARATOR = "@";

const categoryImage = "/images/category-placeholder.svg";
const questionImage = "/images/question-placeholder.svg";

export const categories = addQuestionBankExtras([
  {
    id: "general-knowledge",
    category: "General Knowledge",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "How many days are in a leap year?", answer: "366", difficulty: "easy" },
      { points: 100, type: "text", question: "What color do you get when you mix red and white?", answer: "Pink", difficulty: "easy" },
      { points: 300, type: "text", question: "Which planet is known as the Red Planet?", answer: "Mars", difficulty: "medium" },
      { points: 300, type: "text", question: "What is the largest ocean on Earth?", answer: "The Pacific Ocean", difficulty: "medium" },
      { points: 500, type: "text", question: "What is the only number that has the same number of letters as its value in English?", answer: "Four", difficulty: "hard" },
      { points: 500, type: "text", question: "Which element has the chemical symbol W?", answer: "Tungsten", difficulty: "hard" }
    ]
  },
  {
    id: "general-knowledge-2",
    category: "General Knowledge 2",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "What is the color of an emerald?", answer: "Green", difficulty: "easy" },
      { points: 100, type: "text", question: "How many wheels does a bicycle usually have?", answer: "Two", difficulty: "easy" },
      { points: 300, type: "text", question: "What is the largest mammal in the world?", answer: "Blue whale", difficulty: "medium" },
      { points: 300, type: "text", question: "Which month has Valentine's Day?", answer: "February", difficulty: "medium" },
      { points: 500, type: "text", question: "What is the capital city of New Zealand?", answer: "Wellington", difficulty: "hard" },
      { points: 500, type: "text", question: "What is the smallest prime number?", answer: "2", difficulty: "hard" }
    ]
  },
  {
    id: "general-knowledge-3",
    category: "General Knowledge 3",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "What do you call frozen water?", answer: "Ice", difficulty: "easy" },
      { points: 100, type: "text", question: "How many hours are in one day?", answer: "24", difficulty: "easy" },
      { points: 300, type: "text", question: "Which country invented pizza as we know it today?", answer: "Italy", difficulty: "medium" },
      { points: 300, type: "text", question: "What is the currency of the United Kingdom?", answer: "Pound sterling", difficulty: "medium" },
      { points: 500, type: "text", question: "What is the largest internal organ in the human body?", answer: "The liver", difficulty: "hard" },
      { points: 500, type: "text", question: "Which famous playwright wrote Macbeth?", answer: "William Shakespeare", difficulty: "hard" }
    ]
  },
  {
    id: "geography",
    category: "Geography",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "What is the capital city of France?", answer: "Paris", difficulty: "easy" },
      { points: 100, type: "text", question: "Which continent is Egypt in?", answer: "Africa", difficulty: "easy" },
      { points: 300, type: "text", question: "Which country has the city of Kyoto?", answer: "Japan", difficulty: "medium" },
      { points: 300, type: "text", question: "What river runs through London?", answer: "The River Thames", difficulty: "medium" },
      { points: 500, type: "text", question: "Which country has the longest coastline in the world?", answer: "Canada", difficulty: "hard" },
      { points: 500, type: "text", question: "What is the smallest country in the world by area?", answer: "Vatican City", difficulty: "hard" }
    ]
  },
  {
    id: "arab-sports",
    category: "Arab Sports",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "Which sport is Mohamed Salah famous for?", answer: "Football", difficulty: "easy" },
      { points: 100, type: "text", question: "Which country does Al Hilal football club come from?", answer: "Saudi Arabia", difficulty: "easy" },
      { points: 300, type: "text", question: "Which Moroccan footballer is known for playing as a right back for PSG and Morocco?", answer: "Achraf Hakimi", difficulty: "medium" },
      { points: 300, type: "text", question: "Which Arab country hosted the 2022 FIFA World Cup?", answer: "Qatar", difficulty: "medium" },
      { points: 500, type: "text", question: "Which Tunisian tennis player reached the Wimbledon singles final in 2022 and 2023?", answer: "Ons Jabeur", difficulty: "hard" },
      { points: 500, type: "text", question: "Which Egyptian squash player has held the world number one ranking multiple times and is known as The Beast?", answer: "Mohamed ElShorbagy", difficulty: "hard" }
    ]
  },
  {
    id: "international-sports",
    category: "International Sports",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "How many players are on a basketball team on the court?", answer: "Five", difficulty: "easy" },
      { points: 100, type: "text", question: "In tennis, what is a score of zero called?", answer: "Love", difficulty: "easy" },
      { points: 300, type: "text", question: "Which country has won the most FIFA World Cups in men's football?", answer: "Brazil", difficulty: "medium" },
      { points: 300, type: "text", question: "What is the maximum break in standard snooker?", answer: "147", difficulty: "medium" },
      { points: 500, type: "text", question: "Which swimmer won eight gold medals at the 2008 Beijing Olympics?", answer: "Michael Phelps", difficulty: "hard" },
      { points: 500, type: "text", question: "What cycling race uses the yellow jersey for the overall leader?", answer: "The Tour de France", difficulty: "hard" }
    ]
  },
  {
    id: "history",
    category: "History",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "Who was the first president of the United States?", answer: "George Washington", difficulty: "easy" },
      { points: 100, type: "text", question: "The pyramids of Giza are in which country?", answer: "Egypt", difficulty: "easy" },
      { points: 300, type: "text", question: "In which year did World War II end?", answer: "1945", difficulty: "medium" },
      { points: 300, type: "text", question: "What ancient city was buried by the eruption of Mount Vesuvius?", answer: "Pompeii", difficulty: "medium" },
      { points: 500, type: "text", question: "Which empire was ruled by Suleiman the Magnificent?", answer: "The Ottoman Empire", difficulty: "hard" },
      { points: 500, type: "text", question: "The Magna Carta was signed in which year?", answer: "1215", difficulty: "hard" }
    ]
  },
  {
    id: "science",
    category: "Science",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "What gas do humans need to breathe?", answer: "Oxygen", difficulty: "easy" },
      { points: 100, type: "text", question: "What force keeps us on the ground?", answer: "Gravity", difficulty: "easy" },
      { points: 300, type: "text", question: "What part of the cell contains DNA?", answer: "The nucleus", difficulty: "medium" },
      { points: 300, type: "text", question: "What is H2O commonly called?", answer: "Water", difficulty: "medium" },
      { points: 500, type: "text", question: "What is the speed of light in a vacuum, rounded to the nearest 1,000 km/s?", answer: "300,000 km/s", difficulty: "hard" },
      { points: 500, type: "text", question: "What scale measures the acidity or alkalinity of a solution?", answer: "The pH scale", difficulty: "hard" }
    ]
  },
  {
    id: "technology",
    category: "Technology",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "What does CPU stand for?", answer: "Central Processing Unit", difficulty: "easy" },
      { points: 100, type: "text", question: "What device is used to point and click on a computer?", answer: "A mouse", difficulty: "easy" },
      { points: 300, type: "text", question: "What does URL stand for?", answer: "Uniform Resource Locator", difficulty: "medium" },
      { points: 300, type: "text", question: "Which company created the iPhone?", answer: "Apple", difficulty: "medium" },
      { points: 500, type: "text", question: "What database language is commonly used to query relational databases?", answer: "SQL", difficulty: "hard" },
      { points: 500, type: "text", question: "What does API stand for in software development?", answer: "Application Programming Interface", difficulty: "hard" }
    ]
  },
  {
    id: "food-drinks",
    category: "Food & Drinks",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "Which fruit is used to make guacamole?", answer: "Avocado", difficulty: "easy" },
      { points: 100, type: "text", question: "What drink is made from roasted coffee beans?", answer: "Coffee", difficulty: "easy" },
      { points: 300, type: "text", question: "Which country is famous for sushi?", answer: "Japan", difficulty: "medium" },
      { points: 300, type: "text", question: "What type of pasta is shaped like small tubes?", answer: "Penne", difficulty: "medium" },
      { points: 500, type: "text", question: "What spice gives traditional curry powder much of its yellow color?", answer: "Turmeric", difficulty: "hard" },
      { points: 500, type: "text", question: "What fermented cabbage dish is strongly associated with Korea?", answer: "Kimchi", difficulty: "hard" }
    ]
  },
  {
    id: "music",
    category: "Music",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "How many strings does a standard guitar have?", answer: "Six", difficulty: "easy" },
      { points: 100, type: "text", question: "What instrument has black and white keys?", answer: "A piano", difficulty: "easy" },
      { points: 300, type: "text", question: "Which band released the album Abbey Road?", answer: "The Beatles", difficulty: "medium" },
      { points: 300, type: "text", question: "What is the highest female singing voice called?", answer: "Soprano", difficulty: "medium" },
      { points: 500, type: "text", question: "Which composer wrote the Four Seasons?", answer: "Antonio Vivaldi", difficulty: "hard" },
      { points: 500, type: "text", question: "What studio effect repeats a sound after a short delay?", answer: "Echo or delay", difficulty: "hard" }
    ]
  },
  {
    id: "celebrities",
    category: "Celebrities",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "Which actor plays Iron Man in the Marvel films?", answer: "Robert Downey Jr.", difficulty: "easy" },
      { points: 100, type: "text", question: "Which singer is known as the Queen of Pop?", answer: "Madonna", difficulty: "easy" },
      { points: 300, type: "text", question: "Who played Jack in the 1997 film Titanic?", answer: "Leonardo DiCaprio", difficulty: "medium" },
      { points: 300, type: "text", question: "Which celebrity founded the cosmetics brand Fenty Beauty?", answer: "Rihanna", difficulty: "medium" },
      { points: 500, type: "text", question: "Which actor won an Oscar for playing the Joker in The Dark Knight?", answer: "Heath Ledger", difficulty: "hard" },
      { points: 500, type: "text", question: "Which filmmaker directed Inception and Oppenheimer?", answer: "Christopher Nolan", difficulty: "hard" }
    ]
  },
  {
    id: "flags-countries",
    category: "Flags & Countries",
    image: categoryImage,
    questions: [
      { points: 100, type: "image", question: "Which country has this flag?", image: "/images/flags/ca.png", answer: "Canada", difficulty: "easy" },
      { points: 100, type: "image", question: "Which country has this flag?", image: "/images/flags/jp.png", answer: "Japan", difficulty: "easy" },
      { points: 300, type: "image", question: "Which country has this cedar tree flag?", image: "/images/flags/lb.png", answer: "Lebanon", difficulty: "medium" },
      { points: 300, type: "image", question: "Which country has this flag?", image: "/images/flags/br.png", answer: "Brazil", difficulty: "medium" },
      { points: 500, type: "image", question: "Which country has this dragon flag?", image: "/images/flags/bt.png", answer: "Bhutan", difficulty: "hard" },
      { points: 500, type: "image", question: "Which country has this flag?", image: "/images/flags/vn.png", answer: "Vietnam", difficulty: "hard" }
    ]
  },
  {
    id: "highlighted-country",
    category: "Highlighted Country",
    image: categoryImage,
    questions: highlightedCountryQuestions
  },
  {
    id: "cars",
    category: "Cars",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "Which company makes the Mustang?", answer: "Ford", difficulty: "easy" },
      { points: 100, type: "text", question: "What car brand has a prancing horse logo?", answer: "Ferrari", difficulty: "easy" },
      { points: 300, type: "image", question: "What car brand could this placeholder logo represent?", image: questionImage, answer: "Use your uploaded logo image and answer here", difficulty: "medium" },
      { points: 300, type: "text", question: "Which country is home to Toyota?", answer: "Japan", difficulty: "medium" },
      { points: 500, type: "text", question: "Which Mazda race car used a famous four-rotor engine?", answer: "Mazda 787B", difficulty: "hard" },
      { points: 500, type: "text", question: "What does ABS stand for in car braking systems?", answer: "Anti-lock Braking System", difficulty: "hard" }
    ]
  },
  {
    id: "car-logos",
    category: "Guess the Car Logo",
    image: "/images/car-logos/ferrari.png",
    questions: carLogoQuestions
  },
  {
    id: "brands-logos",
    category: "Brands & Logos",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "Which fast food brand uses golden arches?", answer: "McDonald's", difficulty: "easy" },
      { points: 100, type: "text", question: "Which sports brand uses a swoosh logo?", answer: "Nike", difficulty: "easy" },
      { points: 300, type: "image", question: "Replace this placeholder with a logo. Which brand is it?", image: questionImage, answer: "Your uploaded logo answer", difficulty: "medium" },
      { points: 300, type: "text", question: "Which company uses a bitten apple logo?", answer: "Apple", difficulty: "medium" },
      { points: 500, type: "text", question: "Which luxury brand is known for the interlocking double C logo?", answer: "Chanel", difficulty: "hard" },
      { points: 500, type: "text", question: "Which car company uses four interlocking rings?", answer: "Audi", difficulty: "hard" }
    ]
  },
  {
    id: "video-games",
    category: "Video Games",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "Which game features a character named Mario?", answer: "Super Mario", difficulty: "easy" },
      { points: 100, type: "text", question: "In Minecraft, what do you mine to make torches?", answer: "Coal", difficulty: "easy" },
      { points: 300, type: "text", question: "What company makes the PlayStation console?", answer: "Sony", difficulty: "medium" },
      { points: 300, type: "text", question: "Which game series includes Master Chief?", answer: "Halo", difficulty: "medium" },
      { points: 500, type: "text", question: "What year was the first Nintendo Entertainment System released in Japan?", answer: "1983", difficulty: "hard" },
      { points: 500, type: "text", question: "Which studio developed The Legend of Zelda: Breath of the Wild?", answer: "Nintendo EPD", difficulty: "hard" }
    ]
  },
  {
    id: "food-restaurants-jordan",
    category: "Food Restaurants in Jordan",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "What popular Jordanian dish is made with lamb, rice, and jameed?", answer: "Mansaf", difficulty: "easy" },
      { points: 100, type: "text", question: "Which city is the capital of Jordan and has many well-known restaurants?", answer: "Amman", difficulty: "easy" },
      { points: 300, type: "text", question: "What is the common street food made from chickpeas and often served in pita?", answer: "Falafel", difficulty: "medium" },
      { points: 300, type: "text", question: "What sweet cheese pastry is popular across Jordan and the Levant?", answer: "Kunafa", difficulty: "medium" },
      { points: 500, type: "text", question: "Which downtown Amman area is famous for older restaurants and traditional food spots?", answer: "Al Balad", difficulty: "hard" },
      { points: 500, type: "text", question: "What Levantine dip is made from eggplant, tahini, lemon, and garlic?", answer: "Mutabbal or baba ghanoush", difficulty: "hard" }
    ]
  },
  {
    id: "fortnite",
    category: "Fortnite",
    image: categoryImage,
    questions: [
      { points: 100, type: "text", question: "What is the main goal in Fortnite Battle Royale?", answer: "Be the last player or team standing", difficulty: "easy" },
      { points: 100, type: "text", question: "What tool does every player start with for harvesting materials?", answer: "A pickaxe", difficulty: "easy" },
      { points: 300, type: "text", question: "What is the shrinking danger zone called?", answer: "The storm", difficulty: "medium" },
      { points: 300, type: "text", question: "Which company developed Fortnite?", answer: "Epic Games", difficulty: "medium" },
      { points: 500, type: "text", question: "What is the in-game currency used for cosmetic purchases?", answer: "V-Bucks", difficulty: "hard" },
      { points: 500, type: "text", question: "What mode lets players design custom islands and experiences?", answer: "Creative", difficulty: "hard" }
    ]
  },
  {
    id: "zoom",
    category: "Zoom",
    image: categoryImage,
    questions: [
      { points: 100, type: "zoom", question: "What is this zoomed-in object?", zoomedImage: "/images/zoom-close.svg", fullImage: "/images/zoom-full.svg", answer: "A tennis ball", difficulty: "easy" },
      { points: 100, type: "zoom", question: "What could this close-up image be?", zoomedImage: "/images/zoom-close.svg", fullImage: "/images/zoom-full.svg", answer: "A bright round object placeholder", difficulty: "easy" },
      { points: 300, type: "zoom", question: "What is this zoomed-in image?", zoomedImage: "/images/zoom-close.svg", fullImage: "/images/zoom-full.svg", answer: "A logo or object placeholder", difficulty: "medium" },
      { points: 300, type: "zoom", question: "Reveal the full image to confirm the answer.", zoomedImage: "/images/zoom-close.svg", fullImage: "/images/zoom-full.svg", answer: "A custom uploaded image answer", difficulty: "medium" },
      { points: 500, type: "zoom", question: "What is hidden in this close-up?", zoomedImage: "/images/zoom-close.svg", fullImage: "/images/zoom-full.svg", answer: "A detailed placeholder object", difficulty: "hard" },
      { points: 500, type: "zoom", question: "Guess the full object from the close-up texture.", zoomedImage: "/images/zoom-close.svg", fullImage: "/images/zoom-full.svg", answer: "A replacement image of your choice", difficulty: "hard" }
    ]
  }
]);

function addQuestionBankExtras(categoryList) {
  return categoryList.map((category) => ({
    ...category,
    questions: [
      ...category.questions,
      ...(extraQuestionsByCategory[category.id] || []),
      ...(expandedQuestionsByCategory[category.id] || [])
    ]
  }));
}

export function getQuestionById(questionId) {
  const [sourceQuestionId, pointOverride] = questionId.split(POINT_OVERRIDE_SEPARATOR);

  for (const category of categories) {
    const question = category.questions.find((item, index) => `${category.id}-${index}` === sourceQuestionId);
    if (question) {
      return {
        ...question,
        id: questionId,
        sourceQuestionId,
        sourcePoints: question.points,
        points: pointOverride ? Number(pointOverride) : question.points,
        categoryId: category.id,
        category: category.category
      };
    }
  }
  return null;
}

export function createQuestionId(sourceQuestionId, points) {
  const question = getQuestionById(sourceQuestionId);
  return question && question.points !== points
    ? `${sourceQuestionId}${POINT_OVERRIDE_SEPARATOR}${points}`
    : sourceQuestionId;
}

export function getSourceQuestionId(questionId) {
  return questionId.split(POINT_OVERRIDE_SEPARATOR)[0];
}
