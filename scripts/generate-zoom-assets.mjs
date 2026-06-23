import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { expandedQuestionsByCategory } from "../src/data/expandedQuestionBanks.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(root, "public", "images", "car-logos");

await mkdir(outputDirectory, { recursive: true });

const zoomQuestions = expandedQuestionsByCategory.zoom.filter(
  (question) => question.type === "zoom"
);

await Promise.all(
  zoomQuestions.map(async (question) => {
    const slug = path.basename(question.fullImage, ".png");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
  <rect width="800" height="450" fill="#ffffff"/>
  <image href="${slug}.png" x="-400" y="-225" width="1600" height="900" preserveAspectRatio="xMidYMid meet"/>
</svg>
`;
    await writeFile(path.join(outputDirectory, `zoom-${slug}.svg`), svg, "utf8");
  })
);

console.log(`Generated ${zoomQuestions.length} zoom assets.`);
