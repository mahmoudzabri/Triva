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

The data file can hold more than six questions per category. Each new game
randomly chooses two `100`, two `300`, and two `500` questions from the selected
category's test bank, then saves that board in localStorage so refreshes do not
reshuffle the current game.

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

## Features

- Six-category setup screen from a larger category list
- Desktop and tablet-friendly board layout
- Editable team names and manual score controls
- Current turn indicator with manual switching
- LocalStorage persistence
- Question screen with 30-second timer controls
- Text, image, and zoom-image question types
- Show-answer flow with correct, nobody, wrong-penalty, and steal options
- Double points, skip opponent, and steal question power-ups
- Change Question action for swapping a clue with another same-value clue from the same category test bank
- Mute, fullscreen, reset game, and new game controls
