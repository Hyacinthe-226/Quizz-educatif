const HISTORY_KEY = "brainup.history.v1";

function readHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) throw new Error("Le format de l’historique est invalide.");
    return parsed;
  } catch (error) {
    throw new Error(`Impossible de lire les parties enregistrées : ${error.message}`);
  }
}

function writeHistory(history) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    throw new Error(`Impossible d’enregistrer la partie sur cet appareil : ${error.message}`);
  }
}

export function saveGame(game) {
  const history = readHistory();
  history.unshift(game);
  writeHistory(history.slice(0, 300));
}

export function getHistory() {
  return readHistory();
}

export function getLeaderboard(classId = null) {
  const history = readHistory()
    .filter((game) => Number.isFinite(game.score) && Number.isFinite(game.performance))
    .filter((game) => !classId || game.classId === classId)
    .sort((a, b) => b.score - a.score || b.performance - a.performance || a.durationSeconds - b.durationSeconds);
  return history.slice(0, 20);
}
