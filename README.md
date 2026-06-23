# Trivia Showdown

A responsive English-only Jeopardy-style trivia board built with React and Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal. The default configured URL is:

```text
http://127.0.0.1:5173/
```

## Edit questions

Question and category data lives in:

```text
src/data/questions.js
```

Each category has six questions using these point values:

```text
100, 100, 300, 300, 500, 500
```

Every category contains at least 20 questions at each point level. A new game
shuffles each point-level bank separately and chooses two unique `100`, two
unique `300`, and two unique `500` questions. Refreshing during an active game
keeps the current board, while New Game and Reset clear it before the next draw.

Image placeholders live in:

```text
public/images/
```

Replace those files or update the image paths in `src/data/questions.js` to use your own uploaded images.

Flag images copied from the country dataset live in:

```text
public/images/flags/
```

The English country-name list is stored at:

```text
src/data/country-assets/countries.json
```

The `Guess the Car Logo` category contains 100 locally stored logo questions in:

```text
public/images/car-logos/
```

The source list and difficulty tiers are in `src/data/carLogoQuestions.js`. Logo
assets came from the MIT-licensed
[`filippofilip95/car-logos-dataset`](https://github.com/filippofilip95/car-logos-dataset);
individual trademarks and logos remain the property of their respective owners.

The `Highlighted Country` category uses `react-simple-maps` and the bundled
`world-atlas` package to render 85 offline map questions. Country lists and
difficulty tiers are stored in `src/data/highlightedCountryQuestions.js`.

## Features

- Six-category setup screen from a larger category list
- Desktop and tablet-friendly board layout
- Editable team names and manual score controls
- Current turn indicator with manual switching
- LocalStorage persistence
- Question screen with an auto-starting 10-second timer
- Text, image, and zoom-image question types
- Show-answer flow with correct, nobody, wrong-penalty, and steal options
- Double points, skip opponent, and steal question power-ups
- Change Question action for swapping a clue with another same-value clue from the same category test bank
- Mute, fullscreen, reset game, and new game controls
