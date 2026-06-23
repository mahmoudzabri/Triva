export const STORAGE_KEY = "trivia-showdown-state-v1";
const LAST_BOARD_KEY = "trivia-showdown-last-board-v1";

export function loadGameState(fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

export function saveGameState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearGameState() {
  localStorage.removeItem(STORAGE_KEY);
}

export function loadLastBoard() {
  try {
    const raw = localStorage.getItem(LAST_BOARD_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveLastBoard(boardQuestionIds) {
  localStorage.setItem(LAST_BOARD_KEY, JSON.stringify(boardQuestionIds));
}
