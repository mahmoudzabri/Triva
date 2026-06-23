const difficultyByPoints = {
  100: "easy",
  300: "medium",
  500: "hard"
};

function makeTextPairs(categoryId, points, rows, forward, reverse) {
  return rows.flatMap((row, index) => {
    const bankKey = `${categoryId}-${points}-${index}`;
    return [
      {
        points,
        type: "text",
        question: forward(row),
        answer: row[1],
        difficulty: difficultyByPoints[points],
        bankKey
      },
      {
        points,
        type: "text",
        question: reverse(row),
        answer: row[0],
        difficulty: difficultyByPoints[points],
        bankKey
      }
    ];
  });
}

function buildTextBank(categoryId, tiers, forward, reverse) {
  return [100, 300, 500].flatMap((points) =>
    makeTextPairs(categoryId, points, tiers[points], forward, reverse)
  );
}

function buildDirectQuestionBank(categoryId, tiers) {
  return [100, 300, 500].flatMap((points) =>
    tiers[points].flatMap(([question, answer, reverseQuestion, reverseAnswer], index) => {
      const bankKey = `${categoryId}-${points}-${index}`;
      return [
        {
          points,
          type: "text",
          question,
          answer,
          difficulty: difficultyByPoints[points],
          bankKey
        },
        {
          points,
          type: "text",
          question: reverseQuestion,
          answer: reverseAnswer,
          difficulty: difficultyByPoints[points],
          bankKey
        }
      ];
    })
  );
}

const currencyTiers = {
  100: [
    ["Japan", "yen"], ["United Kingdom", "pound sterling"], ["India", "rupee"],
    ["China", "yuan"], ["Switzerland", "Swiss franc"], ["Russia", "ruble"],
    ["South Korea", "won"], ["Mexico", "peso"]
  ],
  300: [
    ["Thailand", "baht"], ["Vietnam", "dong"], ["Poland", "zloty"],
    ["Hungary", "forint"], ["South Africa", "rand"], ["Turkey", "lira"],
    ["Saudi Arabia", "riyal"], ["United Arab Emirates", "dirham"]
  ],
  500: [
    ["Kazakhstan", "tenge"], ["Georgia", "lari"], ["Albania", "lek"],
    ["Romania", "leu"], ["Bangladesh", "taka"], ["Mongolia", "tugrik"],
    ["Nigeria", "naira"], ["Botswana", "pula"]
  ]
};

const inventorTiers = {
  100: [
    ["telephone", "Alexander Graham Bell"], ["printing press", "Johannes Gutenberg"],
    ["airplane", "the Wright brothers"], ["light bulb", "Thomas Edison"],
    ["World Wide Web", "Tim Berners-Lee"], ["radio", "Guglielmo Marconi"],
    ["steam engine improvements", "James Watt"], ["Braille writing system", "Louis Braille"]
  ],
  300: [
    ["dynamite", "Alfred Nobel"], ["first practical television", "John Logie Baird"],
    ["cotton gin", "Eli Whitney"], ["first successful polio vaccine", "Jonas Salk"],
    ["Pasteurization", "Louis Pasteur"], ["diesel engine", "Rudolf Diesel"],
    ["ballpoint pen", "Laszlo Biro"], ["first mechanical computer concept", "Charles Babbage"]
  ],
  500: [
    ["barometer", "Evangelista Torricelli"], ["seismograph", "Zhang Heng"],
    ["modern stethoscope", "Rene Laennec"], ["safety elevator", "Elisha Otis"],
    ["phonograph", "Thomas Edison"], ["electromagnetic induction", "Michael Faraday"],
    ["first programmable loom", "Joseph Marie Jacquard"], ["mercury thermometer", "Daniel Fahrenheit"]
  ]
};

const measurementTiers = {
  100: [
    ["temperature", "thermometer"], ["time", "clock"], ["weight", "scale"],
    ["distance", "ruler"], ["rainfall", "rain gauge"], ["speed", "speedometer"],
    ["air pressure", "barometer"], ["body temperature", "clinical thermometer"]
  ],
  300: [
    ["humidity", "hygrometer"], ["wind speed", "anemometer"], ["earthquakes", "seismograph"],
    ["electric current", "ammeter"], ["voltage", "voltmeter"], ["angles", "protractor"],
    ["altitude", "altimeter"], ["blood pressure", "sphygmomanometer"]
  ],
  500: [
    ["light intensity", "photometer"], ["radiation exposure", "dosimeter"],
    ["fluid density", "hydrometer"], ["rotation speed", "tachometer"],
    ["magnetic field strength", "magnetometer"], ["sound level", "decibel meter"],
    ["very small thickness", "micrometer"], ["particle mass", "mass spectrometer"]
  ]
};

const capitalTiers = {
  100: [
    ["France", "Paris"], ["Germany", "Berlin"], ["Italy", "Rome"], ["Spain", "Madrid"],
    ["Japan", "Tokyo"], ["Egypt", "Cairo"], ["Canada", "Ottawa"], ["Australia", "Canberra"]
  ],
  300: [
    ["Morocco", "Rabat"], ["Kazakhstan", "Astana"], ["New Zealand", "Wellington"],
    ["Portugal", "Lisbon"], ["Norway", "Oslo"], ["Pakistan", "Islamabad"],
    ["Ethiopia", "Addis Ababa"], ["Chile", "Santiago"]
  ],
  500: [
    ["Bhutan", "Thimphu"], ["Kyrgyzstan", "Bishkek"], ["Slovenia", "Ljubljana"],
    ["Burkina Faso", "Ouagadougou"], ["Madagascar", "Antananarivo"],
    ["Suriname", "Paramaribo"], ["Moldova", "Chisinau"], ["Brunei", "Bandar Seri Begawan"]
  ]
};

const arabAthleteTiers = {
  100: [
    ["Mohamed Salah", "Egypt", "football"], ["Riyad Mahrez", "Algeria", "football"],
    ["Achraf Hakimi", "Morocco", "football"], ["Yassine Bounou", "Morocco", "football"],
    ["Ons Jabeur", "Tunisia", "tennis"], ["Mousa Al-Tamari", "Jordan", "football"],
    ["Salem Al-Dawsari", "Saudi Arabia", "football"], ["Omar Abdulrahman", "United Arab Emirates", "football"]
  ],
  300: [
    ["Hicham El Guerrouj", "Morocco", "middle-distance running"],
    ["Nawal El Moutawakel", "Morocco", "hurdles"], ["Mutaz Barshim", "Qatar", "high jump"],
    ["Ramy Ashour", "Egypt", "squash"], ["Mayar Sherif", "Egypt", "tennis"],
    ["Bader Al-Mutawa", "Kuwait", "football"], ["Sofyan Amrabat", "Morocco", "football"],
    ["Ali Mabkhout", "United Arab Emirates", "football"]
  ],
  500: [
    ["Said Aouita", "Morocco", "middle-distance running"], ["Ghada Shouaa", "Syria", "heptathlon"],
    ["Habiba Ghribi", "Tunisia", "3000 m steeplechase"], ["Abderrahman Samba", "Qatar", "400 m hurdles"],
    ["Farida Osman", "Egypt", "swimming"], ["Sarah Attar", "Saudi Arabia", "athletics"],
    ["Rashid Ramzi", "Bahrain", "middle-distance running"], ["Mohamed ElShorbagy", "Egypt", "squash"]
  ]
};

const sportTermTiers = {
  100: [
    ["slam dunk", "basketball"], ["home run", "baseball"], ["touchdown", "American football"],
    ["ace", "tennis"], ["hole in one", "golf"], ["knockout", "boxing"],
    ["try", "rugby"], ["power play", "ice hockey"]
  ],
  300: [
    ["birdie", "golf"], ["scrum", "rugby"], ["alley-oop", "basketball"],
    ["googly", "cricket"], ["piste", "fencing"], ["ippon", "judo"],
    ["peloton", "cycling"], ["hat trick", "football"]
  ],
  500: [
    ["love", "tennis"], ["maximum break", "snooker"], ["yuko", "judo"],
    ["Fosbury Flop", "high jump"], ["keirin", "track cycling"], ["silly point", "cricket"],
    ["épée", "fencing"], ["biathlon", "skiing and shooting"]
  ]
};

const historyTiers = {
  100: [
    ["Which civilization built the pyramids of Giza?", "Ancient Egyptians", "The ancient Egyptians are famous for building which giant tombs?", "The pyramids"],
    ["Who was the first person to walk on the Moon?", "Neil Armstrong", "Neil Armstrong first walked on which celestial body?", "The Moon"],
    ["Which ship famously sank in 1912?", "The Titanic", "In which ocean did the Titanic sink?", "The Atlantic Ocean"],
    ["Who commanded the Continental Army during the American Revolution?", "George Washington", "George Washington appears on which U.S. banknote?", "The one-dollar bill"],
    ["Which city was divided by a wall during the Cold War?", "Berlin", "The Berlin Wall divided a city in which country?", "Germany"],
    ["Which empire built the Colosseum?", "The Roman Empire", "The Colosseum is located in which city?", "Rome"],
    ["Which explorer reached the Americas in 1492?", "Christopher Columbus", "Christopher Columbus sailed across which ocean in 1492?", "The Atlantic Ocean"],
    ["Which French leader was defeated at Waterloo?", "Napoleon Bonaparte", "Napoleon Bonaparte was emperor of which country?", "France"]
  ],
  300: [
    ["Which empire was ruled by Suleiman the Magnificent?", "The Ottoman Empire", "Suleiman the Magnificent ruled from which city?", "Constantinople"],
    ["Which ancient city was buried by Mount Vesuvius?", "Pompeii", "Which volcano buried Pompeii?", "Mount Vesuvius"],
    ["Which queen ruled ancient Egypt and allied with Julius Caesar?", "Cleopatra", "Cleopatra was queen of which ancient kingdom?", "Egypt"],
    ["Which document limited the English king's power in 1215?", "Magna Carta", "Magna Carta was first issued in which country?", "England"],
    ["Which civilization created democracy in Athens?", "Ancient Greeks", "Athens was a major city of which ancient civilization?", "Ancient Greece"],
    ["Which war was fought between the North and South in the United States?", "The American Civil War", "Who was U.S. president during the American Civil War?", "Abraham Lincoln"],
    ["Which city hosted the first modern Olympic Games?", "Athens", "The first modern Olympic Games were held in which country?", "Greece"],
    ["Which canal connects the Mediterranean Sea to the Red Sea?", "The Suez Canal", "The Suez Canal is located in which country?", "Egypt"]
  ],
  500: [
    ["Which ancient civilization used cuneiform writing?", "The Sumerians", "Cuneiform writing developed in which region?", "Mesopotamia"],
    ["Which Roman ruler was the adopted heir of Julius Caesar?", "Augustus", "Augustus ruled Rome during the beginning of which period of peace?", "The Pax Romana"],
    ["Which empire captured Constantinople in 1453?", "The Ottoman Empire", "Constantinople later became known by what name?", "Istanbul"],
    ["Which Chinese dynasty built much of the present Great Wall?", "The Ming dynasty", "The Ming dynasty ruled which country?", "China"],
    ["Which civilization built Machu Picchu?", "The Inca", "Machu Picchu is located in which modern country?", "Peru"],
    ["Which English king had six wives?", "Henry VIII", "Henry VIII founded which national church?", "The Church of England"],
    ["Which Carthaginian general crossed the Alps with elephants?", "Hannibal", "Hannibal fought against which ancient power?", "Rome"],
    ["Which empire was centered in modern-day Mexico before the Spanish conquest?", "The Aztec Empire", "What was the capital of the Aztec Empire?", "Tenochtitlan"]
  ]
};

const scienceTiers = {
  100: [
    ["What planet do humans live on?", "Earth", "Which planet is third from the Sun?", "Earth"],
    ["What gas do humans breathe to survive?", "Oxygen", "Which gas do plants release during photosynthesis?", "Oxygen"],
    ["What force pulls objects toward Earth?", "Gravity", "What keeps planets in orbit around the Sun?", "Gravity"],
    ["What is frozen water called?", "Ice", "What liquid does ice become when it melts?", "Water"],
    ["Which organ pumps blood around the body?", "The heart", "Which body system includes the heart and blood vessels?", "The circulatory system"],
    ["What is the closest star to Earth?", "The Sun", "Earth travels around which star?", "The Sun"],
    ["How many legs does an insect have?", "Six", "A creature with six legs belongs to which animal group?", "Insects"],
    ["Which part of a plant absorbs water from soil?", "The roots", "What anchors a plant in the soil?", "The roots"]
  ],
  300: [
    ["Which planet is known as the Red Planet?", "Mars", "Which planet comes directly after Earth from the Sun?", "Mars"],
    ["What is the largest organ of the human body?", "The skin", "Which organ protects the outside of the human body?", "The skin"],
    ["What process do plants use to make food from sunlight?", "Photosynthesis", "Photosynthesis mainly takes place in which part of a plant?", "The leaves"],
    ["What is the center of an atom called?", "The nucleus", "Which particles are found in an atom's nucleus?", "Protons and neutrons"],
    ["Which blood cells help fight infection?", "White blood cells", "Which body system protects against infection?", "The immune system"],
    ["What is the boiling point of water at sea level in Celsius?", "100 degrees Celsius", "At sea level, what happens to water at 100 degrees Celsius?", "It boils"],
    ["Which planet is the largest in our solar system?", "Jupiter", "The Great Red Spot is found on which planet?", "Jupiter"],
    ["What type of energy is stored in food?", "Chemical energy", "The body converts food into what usable form?", "Energy"]
  ],
  500: [
    ["What is the basic unit of life?", "The cell", "What structure contains genetic material in most human cells?", "The nucleus"],
    ["Which metal is liquid at room temperature?", "Mercury", "What is the chemical symbol for mercury?", "Hg"],
    ["Which particle has a negative electric charge?", "Electron", "Which charged particle moves around an atom's nucleus?", "Electron"],
    ["What scale measures how acidic or alkaline a substance is?", "The pH scale", "A pH below 7 describes what type of substance?", "An acid"],
    ["Which gas makes up most of Earth's atmosphere?", "Nitrogen", "Approximately 78 percent of Earth's atmosphere is which gas?", "Nitrogen"],
    ["What is the name of the galaxy containing our solar system?", "The Milky Way", "Our solar system is located in which galaxy?", "The Milky Way"],
    ["Which organ removes waste from the blood and produces urine?", "The kidneys", "Which body organs normally come as a pair and filter blood?", "The kidneys"],
    ["What is the hardest natural substance?", "Diamond", "Diamond is made mainly from which element?", "Carbon"]
  ]
};

const technologyTiers = {
  100: [
    ["CPU", "Central Processing Unit"], ["RAM", "Random Access Memory"],
    ["USB", "Universal Serial Bus"], ["GPS", "Global Positioning System"],
    ["PDF", "Portable Document Format"], ["SMS", "Short Message Service"],
    ["URL", "Uniform Resource Locator"], ["Wi-Fi", "wireless network connectivity"]
  ],
  300: [
    ["HTML", "HyperText Markup Language"], ["CSS", "Cascading Style Sheets"],
    ["SQL", "Structured Query Language"], ["VPN", "Virtual Private Network"],
    ["DNS", "Domain Name System"], ["HTTP", "Hypertext Transfer Protocol"],
    ["SSD", "Solid-State Drive"], ["LAN", "Local Area Network"]
  ],
  500: [
    ["API", "Application Programming Interface"], ["JSON", "JavaScript Object Notation"],
    ["SSH", "Secure Shell"], ["BIOS", "Basic Input/Output System"],
    ["OLED", "Organic Light-Emitting Diode"], ["RAID", "Redundant Array of Independent Disks"],
    ["NFC", "Near Field Communication"], ["SMTP", "Simple Mail Transfer Protocol"]
  ]
};

const foodTiers = {
  100: [
    ["pizza", "Italy"], ["sushi", "Japan"], ["tacos", "Mexico"], ["croissant", "France"],
    ["paella", "Spain"], ["hummus", "the Levant"], ["poutine", "Canada"], ["kimchi", "South Korea"]
  ],
  300: [
    ["pho", "Vietnam"], ["pad thai", "Thailand"], ["moussaka", "Greece"],
    ["goulash", "Hungary"], ["ceviche", "Peru"], ["biryani", "South Asia"],
    ["feijoada", "Brazil"], ["tagine", "Morocco"]
  ],
  500: [
    ["khachapuri", "Georgia"], ["cevapi", "the Balkans"], ["laksa", "Southeast Asia"],
    ["okonomiyaki", "Japan"], ["bobotie", "South Africa"], ["adobo", "the Philippines"],
    ["plov", "Central Asia"], ["smorrebrod", "Denmark"]
  ]
};

const musicTiers = {
  100: [
    ["Michael Jackson", "Thriller"], ["The Beatles", "Hey Jude"], ["Adele", "Hello"],
    ["Queen", "Bohemian Rhapsody"], ["Elvis Presley", "Jailhouse Rock"],
    ["Taylor Swift", "Shake It Off"], ["ABBA", "Dancing Queen"], ["Whitney Houston", "I Will Always Love You"]
  ],
  300: [
    ["Nirvana", "Smells Like Teen Spirit"], ["Prince", "Purple Rain"], ["Eagles", "Hotel California"],
    ["Beyonce", "Halo"], ["Coldplay", "Yellow"], ["Radiohead", "Creep"],
    ["Daft Punk", "Get Lucky"], ["The Rolling Stones", "Paint It Black"]
  ],
  500: [
    ["Antonio Vivaldi", "The Four Seasons"], ["Claude Debussy", "Clair de Lune"],
    ["Gustav Holst", "The Planets"], ["George Gershwin", "Rhapsody in Blue"],
    ["Maurice Ravel", "Bolero"], ["Johann Pachelbel", "Canon in D"],
    ["Edvard Grieg", "Peer Gynt"], ["Camille Saint-Saens", "The Carnival of the Animals"]
  ]
};

const celebrityTiers = {
  100: [
    ["Robert Downey Jr.", "Iron Man"], ["Daniel Radcliffe", "Harry Potter"],
    ["Johnny Depp", "Captain Jack Sparrow"], ["Tom Hanks", "Forrest Gump"],
    ["Emma Watson", "Hermione Granger"], ["Chris Evans", "Captain America"],
    ["Hugh Jackman", "Wolverine"], ["Rowan Atkinson", "Mr. Bean"]
  ],
  300: [
    ["Keanu Reeves", "Neo"], ["Bryan Cranston", "Walter White"], ["Harrison Ford", "Indiana Jones"],
    ["Gal Gadot", "Wonder Woman"], ["Cillian Murphy", "J. Robert Oppenheimer"],
    ["Rami Malek", "Freddie Mercury"], ["Margot Robbie", "Barbie"], ["Pedro Pascal", "Joel Miller"]
  ],
  500: [
    ["Anthony Hopkins", "Hannibal Lecter"], ["Javier Bardem", "Anton Chigurh"],
    ["F. Murray Abraham", "Antonio Salieri"], ["Daniel Day-Lewis", "Daniel Plainview"],
    ["Christoph Waltz", "Hans Landa"], ["Gary Oldman", "Winston Churchill"],
    ["Adrien Brody", "Wladyslaw Szpilman"], ["Mahershala Ali", "Don Shirley"]
  ]
};

const carTiers = {
  100: [
    ["RAV4", "Toyota", "a popular compact SUV"], ["Civic", "Honda", "a popular compact car"],
    ["F-150", "Ford", "a best-selling pickup truck"], ["911", "Porsche", "a rear-engined sports car"],
    ["Model 3", "Tesla", "an electric sedan"], ["Golf", "Volkswagen", "a German hatchback"],
    ["Camry", "Toyota", "a midsize sedan"], ["Wrangler", "Jeep", "an off-road SUV"]
  ],
  300: [
    ["Giulia", "Alfa Romeo", "an Italian sports sedan"], ["MX-5", "Mazda", "a lightweight roadster"],
    ["Impreza", "Subaru", "an all-wheel-drive compact"], ["Defender", "Land Rover", "a British off-roader"],
    ["Supra", "Toyota", "a Japanese sports coupe"], ["Charger", "Dodge", "an American performance sedan"],
    ["Aventador", "Lamborghini", "a V12 supercar"], ["Continental GT", "Bentley", "a luxury grand tourer"]
  ],
  500: [
    ["787B", "Mazda", "a rotary-powered Le Mans winner"], ["F40", "Ferrari", "a twin-turbo 1980s supercar"],
    ["EB110", "Bugatti", "a quad-turbo 1990s supercar"], ["Delta Integrale", "Lancia", "a rally-bred hatchback"],
    ["P1", "McLaren", "a hybrid hypercar"], ["Huayra", "Pagani", "an Italian V12 hypercar"],
    ["Gemera", "Koenigsegg", "a four-seat megacar"], ["Nevera", "Rimac", "an electric Croatian hypercar"]
  ]
};

const brandTiers = {
  100: [
    ["Nike", "Just Do It"], ["McDonald's", "golden arches"], ["Apple", "a bitten apple"],
    ["Adidas", "three stripes"], ["Starbucks", "a twin-tailed siren"], ["Target", "a red bullseye"],
    ["Amazon", "an arrow from A to Z"], ["KFC", "Colonel Sanders"]
  ],
  300: [
    ["Audi", "four interlocking rings"], ["Chanel", "two interlocking C letters"],
    ["Lacoste", "a crocodile"], ["Puma", "a leaping cat"], ["Rolex", "a crown"],
    ["Shell", "a yellow and red seashell"], ["Mitsubishi", "three red diamonds"], ["Versace", "the Medusa head"]
  ],
  500: [
    ["Ralph Lauren", "a polo player"], ["Hermes", "a horse and carriage"],
    ["Maserati", "a trident"], ["Citroen", "double chevrons"], ["Bacardi", "a bat"],
    ["Toblerone", "a mountain with a hidden bear"], ["Unilever", "a patterned letter U"], ["Quiksilver", "a wave and mountain"]
  ]
};

const videoGameTiers = {
  100: [
    ["Super Mario", "Mario"], ["The Legend of Zelda", "Link"], ["Sonic the Hedgehog", "Sonic"],
    ["Minecraft", "Steve"], ["Pokemon", "Pikachu"], ["God of War", "Kratos"],
    ["Tomb Raider", "Lara Croft"], ["Halo", "Master Chief"]
  ],
  300: [
    ["Uncharted", "Nathan Drake"], ["The Last of Us", "Ellie"], ["Resident Evil", "Leon Kennedy"],
    ["Metal Gear Solid", "Solid Snake"], ["Mass Effect", "Commander Shepard"],
    ["Assassin's Creed II", "Ezio Auditore"], ["Red Dead Redemption", "John Marston"],
    ["Final Fantasy VII", "Cloud Strife"]
  ],
  500: [
    ["Half-Life", "Gordon Freeman"], ["BioShock", "Jack"], ["Silent Hill 2", "James Sunderland"],
    ["Disco Elysium", "Harrier Du Bois"], ["Control", "Jesse Faden"], ["Bayonetta", "Cereza"],
    ["Death Stranding", "Sam Porter Bridges"], ["The Witcher", "Geralt of Rivia"]
  ]
};

const jordanFoodTiers = {
  100: [
    ["mansaf", "lamb, rice, and jameed"], ["falafel", "fried ground chickpeas or fava beans"],
    ["hummus", "chickpeas and tahini"], ["kunafa", "cheese pastry with syrup"],
    ["maqluba", "an upside-down rice dish"], ["shawarma", "meat cooked on a vertical spit"],
    ["tabbouleh", "parsley and bulgur salad"], ["labneh", "strained yogurt"]
  ],
  300: [
    ["musakhan", "chicken, onions, sumac, and flatbread"], ["fatteh", "bread, chickpeas, and yogurt"],
    ["warak enab", "stuffed grape leaves"], ["shish barak", "dumplings in yogurt sauce"],
    ["mujaddara", "lentils and rice"], ["galayet bandora", "cooked tomatoes with garlic"],
    ["arayes", "pita stuffed with seasoned meat"], ["sambousek", "small savory filled pastries"]
  ],
  500: [
    ["rashouf", "lentils, jameed, and wheat"], ["makmoura", "layered dough with chicken and onions"],
    ["zarb", "meat and vegetables cooked underground"], ["freekeh", "roasted green wheat"],
    ["qalayet bandora", "tomatoes cooked in a pan"], ["shrak", "very thin traditional bread"],
    ["jameed", "dried fermented yogurt"], ["sahlab", "a warm milk drink thickened with starch"]
  ]
};

const fortniteTiers = {
  100: [
    ["Battle Bus", "carries players over the island"], ["pickaxe", "harvests building materials"],
    ["glider", "slows a player's descent"], ["storm", "shrinks the safe zone"],
    ["V-Bucks", "buys cosmetics"], ["shield potion", "adds shield points"],
    ["Reboot Van", "brings eliminated teammates back"], ["Victory Royale", "means winning the match"]
  ],
  300: [
    ["Reboot Card", "allows a teammate to be revived at a van"], ["Zero Build", "removes building mechanics"],
    ["Battle Pass", "unlocks seasonal rewards"], ["launch pad", "sends players into the air"],
    ["medkit", "restores health"], ["supply drop", "delivers valuable loot"],
    ["Creative mode", "lets players build custom islands"], ["squad", "a team of up to four players"]
  ],
  500: [
    ["the Island", "the main Battle Royale map"], ["the Loop", "the repeating battle cycle in the story"],
    ["the Zero Point", "a central reality-shaping energy source"], ["Storm Eye", "the current safe area"],
    ["Augments", "temporary match perks"], ["ODM Gear", "a mobility item from an anime collaboration"],
    ["Reality Tree", "a major Chapter 3 landmark"], ["Kinetic Blade", "a sword with a dash attack"]
  ]
};

function makeCarQuestions(points, rows) {
  return rows.flatMap(([model, maker, clue], index) => {
    const bankKey = `cars-${points}-${index}`;
    return [
      {
        points,
        type: "text",
        question: `Which company makes the ${model}?`,
        answer: maker,
        difficulty: difficultyByPoints[points],
        bankKey
      },
      {
        points,
        type: "text",
        question: `Which ${maker} model is ${clue}?`,
        answer: model,
        difficulty: difficultyByPoints[points],
        bankKey
      }
    ];
  });
}

function makeArabSportsQuestions(points, rows) {
  return rows.flatMap(([athlete, country, sport], index) => {
    const bankKey = `arab-sports-${points}-${index}`;
    return [
      {
        points,
        type: "text",
        question: `Which country does ${athlete} represent?`,
        answer: country,
        difficulty: difficultyByPoints[points],
        bankKey
      },
      {
        points,
        type: "text",
        question: `Which ${country} athlete is associated with ${sport}?`,
        answer: athlete,
        difficulty: difficultyByPoints[points],
        bankKey
      }
    ];
  });
}

function makeSportQuestions(points, rows) {
  return rows.flatMap(([term, sport], index) => {
    const bankKey = `international-sports-${points}-${index}`;
    return [
      {
        points,
        type: "text",
        question: `In which sport would you hear the term "${term}"?`,
        answer: sport,
        difficulty: difficultyByPoints[points],
        bankKey
      },
      {
        points,
        type: "text",
        question: `The sporting term "${term}" belongs to which sport?`,
        answer: sport,
        difficulty: difficultyByPoints[points],
        bankKey
      }
    ];
  });
}

const flagTiers = {
  100: [
    ["Ireland", "ie"], ["Netherlands", "nl"], ["Belgium", "be"], ["Austria", "at"],
    ["France", "fr"], ["Germany", "de"], ["Italy", "it"], ["United Kingdom", "gb"],
    ["Brazil", "br"], ["Australia", "au"], ["China", "cn"], ["India", "in"],
    ["Saudi Arabia", "sa"], ["Egypt", "eg"], ["Turkey", "tr"], ["Spain", "es"],
    ["Mexico", "mx"], ["South Korea", "kr"], ["Argentina", "ar"], ["Russia", "ru"]
  ],
  300: [
    ["Lebanon", "lb"], ["Philippines", "ph"], ["Morocco", "ma"], ["Switzerland", "ch"],
    ["Sweden", "se"], ["Norway", "no"], ["Finland", "fi"], ["Denmark", "dk"],
    ["Portugal", "pt"], ["Greece", "gr"], ["Pakistan", "pk"], ["Thailand", "th"],
    ["Vietnam", "vn"], ["Indonesia", "id"], ["Malaysia", "my"], ["New Zealand", "nz"],
    ["Colombia", "co"], ["Chile", "cl"], ["Peru", "pe"], ["Nigeria", "ng"]
  ],
  500: [
    ["Bhutan", "bt"], ["Malawi", "mw"], ["Zambia", "zm"], ["Kyrgyzstan", "kg"],
    ["Kazakhstan", "kz"], ["Mozambique", "mz"], ["Eswatini", "sz"], ["Comoros", "km"],
    ["Dominica", "dm"], ["Vanuatu", "vu"], ["Kiribati", "ki"], ["Grenada", "gd"],
    ["Belize", "bz"], ["Papua New Guinea", "pg"], ["North Macedonia", "mk"],
    ["Montenegro", "me"], ["Moldova", "md"], ["Brunei", "bn"], ["Lesotho", "ls"],
    ["Turkmenistan", "tm"]
  ]
};

function makeFlagQuestions() {
  return [100, 300, 500].flatMap((points) =>
    flagTiers[points].map(([answer, code], index) => ({
      points,
      type: "image",
      question: "Which country has this flag?",
      image: `/images/flags/${code}.png`,
      answer,
      difficulty: difficultyByPoints[points],
      bankKey: `flags-${points}-${index}`
    }))
  );
}

const zoomLogoTiers = {
  100: [
    ["Toyota", "toyota"], ["Ford", "ford"], ["BMW", "bmw"], ["Mercedes-Benz", "mercedes-benz"],
    ["Audi", "audi"], ["Volkswagen", "volkswagen"], ["Honda", "honda"], ["Nissan", "nissan"],
    ["Ferrari", "ferrari"], ["Lamborghini", "lamborghini"], ["Porsche", "porsche"],
    ["Tesla", "tesla"], ["Hyundai", "hyundai"], ["Kia", "kia"], ["Jeep", "jeep"],
    ["Mazda", "mazda"], ["Volvo", "volvo"], ["Jaguar", "jaguar"], ["Chevrolet", "chevrolet"],
    ["Cadillac", "cadillac"]
  ],
  300: [
    ["Alfa Romeo", "alfa-romeo"], ["Aston Martin", "aston-martin"], ["Bentley", "bentley"],
    ["Bugatti", "bugatti"], ["Maserati", "maserati"], ["McLaren", "mclaren"],
    ["Rolls-Royce", "rolls-royce"], ["Lotus", "lotus"], ["Genesis", "genesis"],
    ["Infiniti", "infiniti"], ["Acura", "acura"], ["Polestar", "polestar"],
    ["Rivian", "rivian"], ["Cupra", "cupra"], ["Skoda", "skoda"], ["Seat", "seat"],
    ["Opel", "opel"], ["Saab", "saab"], ["Hummer", "hummer"], ["Pontiac", "pontiac"]
  ],
  500: [
    ["Abarth", "abarth"], ["Alpine", "alpine"], ["Alpina", "alpina"], ["Brabus", "brabus"],
    ["Caterham", "caterham"], ["De Tomaso", "de-tomaso"], ["Fisker", "fisker"],
    ["Hongqi", "hongqi"], ["Koenigsegg", "koenigsegg"], ["Lancia", "lancia"],
    ["Lucid", "lucid"], ["Maybach", "maybach"], ["Morgan", "morgan"], ["NIO", "nio"],
    ["Pagani", "pagani"], ["Rimac", "rimac"], ["RUF", "ruf"], ["Saleen", "saleen"],
    ["VinFast", "vinfast"], ["W Motors", "w-motors"]
  ]
};

function makeZoomedLogo(slug) {
  return `/images/car-logos/zoom-${slug}.svg`;
}

function makeZoomQuestions() {
  return [100, 300, 500].flatMap((points) =>
    zoomLogoTiers[points].map(([answer, slug], index) => ({
      points,
      type: "zoom",
      question: "Which car brand is hidden in this close-up?",
      zoomedImage: makeZoomedLogo(slug),
      fullImage: `/images/car-logos/${slug}.png`,
      answer,
      difficulty: difficultyByPoints[points],
      bankKey: `zoom-${points}-${index}`
    }))
  );
}

export const expandedQuestionsByCategory = {
  "general-knowledge": buildTextBank(
    "general-knowledge",
    currencyTiers,
    ([country]) => `What currency is used in ${country}?`,
    ([country, currency]) => `Which country uses the ${currency}?`
  ),
  "general-knowledge-2": buildTextBank(
    "general-knowledge-2",
    inventorTiers,
    ([invention]) => `Who is most commonly credited with the ${invention}?`,
    ([invention, inventor]) => `What invention or discovery is ${inventor} associated with?`
  ),
  "general-knowledge-3": buildTextBank(
    "general-knowledge-3",
    measurementTiers,
    ([measurement]) => `Which instrument measures ${measurement}?`,
    ([measurement, instrument]) => `What does a ${instrument} measure?`
  ),
  geography: buildTextBank(
    "geography",
    capitalTiers,
    ([country]) => `What is the capital of ${country}?`,
    ([country, capital]) => `${capital} is the capital of which country?`
  ),
  "arab-sports": [100, 300, 500].flatMap((points) =>
    makeArabSportsQuestions(points, arabAthleteTiers[points])
  ),
  "international-sports": [100, 300, 500].flatMap((points) =>
    makeSportQuestions(points, sportTermTiers[points])
  ),
  history: buildDirectQuestionBank("history", historyTiers),
  science: buildDirectQuestionBank("science", scienceTiers),
  technology: buildTextBank(
    "technology",
    technologyTiers,
    ([shortName]) => `What does ${shortName} stand for or mean?`,
    ([shortName, meaning]) => `Which technology abbreviation means "${meaning}"?`
  ),
  "food-drinks": buildTextBank(
    "food-drinks",
    foodTiers,
    ([dish]) => `Which country or region is ${dish} most associated with?`,
    ([dish, origin]) => `Which dish is strongly associated with ${origin}?`
  ),
  music: buildTextBank(
    "music",
    musicTiers,
    ([artist]) => `Which song or work is associated with ${artist}?`,
    ([artist, work]) => `Who performed or composed "${work}"?`
  ),
  celebrities: buildTextBank(
    "celebrities",
    celebrityTiers,
    ([actor]) => `Which character is played by ${actor}?`,
    ([actor, role]) => `Which actor played ${role}?`
  ),
  "flags-countries": makeFlagQuestions(),
  cars: [100, 300, 500].flatMap((points) => makeCarQuestions(points, carTiers[points])),
  "brands-logos": buildTextBank(
    "brands-logos",
    brandTiers,
    ([brand]) => `Which slogan or logo clue belongs to ${brand}?`,
    ([brand, clue]) => `Which brand is identified by "${clue}"?`
  ),
  "video-games": buildTextBank(
    "video-games",
    videoGameTiers,
    ([game]) => `Which character is strongly associated with ${game}?`,
    ([game, character]) => `${character} appears in which game or series?`
  ),
  "food-restaurants-jordan": buildTextBank(
    "food-restaurants-jordan",
    jordanFoodTiers,
    ([dish]) => `Which ingredients or description best match ${dish}?`,
    ([dish, description]) => `Which Jordanian or Levantine food is described as "${description}"?`
  ),
  fortnite: buildTextBank(
    "fortnite",
    fortniteTiers,
    ([term]) => `What does ${term} do or mean in Fortnite?`,
    ([term, description]) => `Which Fortnite term is described as "${description}"?`
  ),
  zoom: makeZoomQuestions()
};
