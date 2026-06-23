const brandNameOverrides = {
  "alfa-romeo": "Alfa Romeo",
  "aston-martin": "Aston Martin",
  "audi-sport": "Audi Sport",
  bmw: "BMW",
  "bmw-m": "BMW M",
  byd: "BYD",
  "de-tomaso": "De Tomaso",
  gmc: "GMC",
  jac: "JAC",
  "land-rover": "Land Rover",
  mclaren: "McLaren",
  "mercedes-amg": "Mercedes-AMG",
  "mercedes-benz": "Mercedes-Benz",
  mg: "MG",
  nio: "NIO",
  ram: "RAM",
  "rolls-royce": "Rolls-Royce",
  ruf: "RUF",
  "w-motors": "W Motors",
  xpeng: "XPeng"
};

const easyBrands = [
  "toyota", "ford", "bmw", "mercedes-benz", "audi", "volkswagen", "honda",
  "nissan", "chevrolet", "ferrari", "lamborghini", "porsche", "tesla",
  "hyundai", "kia", "jeep", "lexus", "mazda", "mitsubishi", "subaru",
  "volvo", "land-rover", "jaguar", "bentley", "rolls-royce", "bugatti",
  "maserati", "mini", "fiat", "peugeot", "renault", "citroen", "dodge",
  "cadillac"
];

const mediumBrands = [
  "acura", "alfa-romeo", "aston-martin", "buick", "chrysler", "genesis",
  "gmc", "infiniti", "isuzu", "lincoln", "lotus", "mclaren", "mg", "opel",
  "ram", "saab", "seat", "skoda", "smart", "suzuki", "tata", "vauxhall",
  "byd", "geely", "haval", "chery", "dacia", "daewoo", "hummer", "pontiac",
  "rivian", "polestar", "cupra"
];

const hardBrands = [
  "abarth", "alpine", "alpina", "audi-sport", "bmw-m", "brabus", "caterham",
  "daihatsu", "datsun", "de-tomaso", "fisker", "hongqi", "iveco", "jac",
  "koenigsegg", "lada", "lancia", "lucid", "maybach", "mercedes-amg",
  "morgan", "nio", "pagani", "proton", "rimac", "rover", "ruf", "saleen",
  "scania", "ssangyong", "vinfast", "w-motors", "xpeng"
];

function getBrandName(slug) {
  if (brandNameOverrides[slug]) return brandNameOverrides[slug];
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function createLogoQuestion(slug, points, difficulty) {
  return {
    points,
    type: "image",
    question: "Which car brand uses this logo?",
    image: `/images/car-logos/${slug}.png`,
    answer: getBrandName(slug),
    difficulty
  };
}

export const carLogoQuestions = [
  ...easyBrands.map((slug) => createLogoQuestion(slug, 100, "easy")),
  ...mediumBrands.map((slug) => createLogoQuestion(slug, 300, "medium")),
  ...hardBrands.map((slug) => createLogoQuestion(slug, 500, "hard"))
];
