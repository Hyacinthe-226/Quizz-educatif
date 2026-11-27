import { CLASSES, DIFFICULTIES, getQuestionBank, getCategoryName } from "../data/questions.js";
import { getHistory, getLeaderboard, saveGame } from "./storage.js";
import { icon } from "./icons.js";

const app = document.querySelector("#app");
const toast = document.querySelector("#toast");
const installButton = document.querySelector('[data-action="install"]');
const state = {
  screen: "home",
  name: "",
  classInfo: null,
  difficulty: null,
  questions: [],
  questionIndex: 0,
  selectedAnswer: null,
  answered: false,
  answers: [],
  remaining: 0,
  questionStartedAt: 0,
  gameStartedAt: 0,
  timerId: null,
  lastGame: null,
  leaderboardClass: null,
  installPrompt: null,
  toastTimeout: null
};

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[character]));

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(state.toastTimeout);
  state.toastTimeout = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function classLabel(id) {
  return CLASSES.find((item) => item.id === id)?.label || "Classe inconnue";
}

function difficultyLabel(id) {
  return DIFFICULTIES.find((item) => item.id === id)?.label || "Difficulté inconnue";
}

function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">Le mini-défi qui réveille</span>
        <h1>Réveille ton cerveau,<br><span>relève le défi !</span></h1>
        <p>Un jeu de quiz amusant, plein de petits défis malins et adapté à ta classe. Prêt·e à faire travailler tes neurones ?</p>
        <form class="name-form" id="name-form">
          <label class="sr-only" for="student-name">Ton prénom ou ton nom</label>
          <input class="field" id="student-name" name="studentName" maxlength="35" autocomplete="given-name" placeholder="Ton prénom ou ton nom" required value="${escapeHTML(state.name)}">
          <button class="button button-yellow" type="submit">Commencer <span aria-hidden="true">→</span></button>
        </form>
        <p class="inline-error" id="name-error" aria-live="polite"></p>
      </div>
      <div class="hero-art" aria-hidden="true">
        ${icon("spark", "spark spark-one")}${icon("spark", "spark spark-two")}
        <div class="brain-orbit">${icon("brain")}</div>
      </div>
    </section>
    <section class="feature-row" aria-label="À propos de BrainUp">
      <article class="feature"><span class="feature-icon">${icon("target")}</span><strong>À ton niveau</strong><span>Des quiz adaptés à ta classe</span></article>
      <article class="feature"><span class="feature-icon">${icon("zap")}</span><strong>Rapide et malin</strong><span>25 questions pour te challenger</span></article>
      <article class="feature"><span class="feature-icon">${icon("device")}</span><strong>Joue partout</strong><span>Installe BrainUp, même hors ligne</span></article>
    </section>`;
}

function renderClasses() {
  const groups = ["Primaire", "Collège", "Lycée"];
  app.innerHTML = `
    <div class="page-heading">
      <div><span class="step-label">ÉTAPE 1 SUR 3 · BONJOUR ${escapeHTML(state.name)}</span><h2>Tu es dans quelle classe ?</h2><p>On choisira des questions faites pour toi.</p></div>
      <span class="student-chip">${escapeHTML(state.name)}</span>
    </div>
    ${groups.map((group) => `
      <section class="class-group">
        <h3>${group}</h3>
        <div class="card-grid">
          ${CLASSES.filter((item) => item.group === group).map((item) => `
            <button type="button" class="select-card ${state.classInfo?.id === item.id ? "selected" : ""}" data-class="${item.id}" aria-pressed="${state.classInfo?.id === item.id}">
              ${item.label}
            </button>`).join("")}
        </div>
      </section>`).join("")}
    <div class="selection-summary">
      <span>Ta classe sélectionnée : <strong>${state.classInfo ? escapeHTML(state.classInfo.label) : "choisis une classe"}</strong></span>
      <button class="button" type="button" data-action="to-difficulty" ${state.classInfo ? "" : "disabled"}>Continuer →</button>
    </div>
    <button class="back-link" type="button" data-action="home">← Modifier mon prénom</button>`;
}

function renderDifficulties() {
  app.innerHTML = `
    <div class="page-heading">
      <div><span class="step-label">ÉTAPE 2 SUR 3 · ${escapeHTML(state.classInfo.label)}</span><h2>Choisis ton défi</h2><p>Chaque partie contient 25 questions, adaptées à ta classe.</p></div>
      <span class="student-chip">${escapeHTML(state.name)}</span>
    </div>
    <div class="selection-summary"><span>Classe sélectionnée : <strong>${escapeHTML(state.classInfo.label)}</strong></span><button class="back-link" type="button" data-action="classes">Changer</button></div>
    <div class="level-grid">
      ${DIFFICULTIES.map((difficulty) => `
        <button type="button" class="level-card difficulty-${difficulty.id}" data-difficulty="${difficulty.id}">
          <span class="level-icon">${icon(difficulty.icon)}</span>
          <h3>${difficulty.label}</h3><p>${difficulty.description}</p>
          <small>25 questions · ${difficulty.time} s par question →</small>
        </button>`).join("")}
    </div>
    <button class="back-link" type="button" data-action="classes">← Retour aux classes</button>`;
}

function stopTimer() {
  clearInterval(state.timerId);
  state.timerId = null;
}

function requestInstall() {
  if (state.installPrompt) {
    state.installPrompt.prompt();
    state.installPrompt.userChoice.then(() => {
      state.installPrompt = null;
      installButton.hidden = true;
    });
  } else showToast("Pour installer BrainUp, ouvre le menu de ton navigateur puis choisis « Installer l’application ».");
}

function startTimer() {
  stopTimer();
  state.remaining = state.difficulty.time;
  state.questionStartedAt = Date.now();
  state.timerId = setInterval(() => {
    state.remaining -= 1;
    const timer = document.querySelector("#question-timer");
    if (timer) {
      timer.textContent = `${state.remaining}s`;
      timer.classList.toggle("warning", state.remaining <= 7);
    }
    if (state.remaining <= 0) submitAnswer(null, true);
  }, 1000);
}

function beginQuiz() {
  state.questions = shuffle(getQuestionBank(state.classInfo, state.difficulty.id));
  state.questionIndex = 0;
  state.answers = [];
  state.selectedAnswer = null;
  state.answered = false;
  state.gameStartedAt = Date.now();
  state.screen = "quiz";
  renderQuiz();
  startTimer();
}

function renderQuiz() {
  const question = state.questions[state.questionIndex];
  if (!question) return finishQuiz();
  state.selectedAnswer = null;
  state.answered = false;
  const letters = ["A", "B", "C", "D"];
  const progress = (state.questionIndex / state.questions.length) * 100;
  app.innerHTML = `
    <section class="quiz-wrap">
      <div class="quiz-top">
        <span class="quiz-counter">Question ${state.questionIndex + 1} sur ${state.questions.length}</span>
        <span class="timer" id="question-timer">${state.difficulty.time}s</span>
      </div>
      <div class="progress-track" role="progressbar" aria-label="Progression du quiz" aria-valuenow="${state.questionIndex + 1}" aria-valuemin="1" aria-valuemax="${state.questions.length}">
        <div class="progress-fill" style="width:${progress}%"></div>
      </div>
      <article class="quiz-card">
        <div class="quiz-meta"><span class="pill">${escapeHTML(question.categoryLabel)}</span><span>${escapeHTML(state.classInfo.label)} · ${escapeHTML(state.difficulty.label)}</span></div>
        <h2 class="question-text">${escapeHTML(question.text)}</h2>
        <div class="answer-list" role="group" aria-label="Choisis une réponse">
          ${question.options.map((option, index) => `
            <button type="button" class="answer-option" data-answer="${index}" aria-pressed="false">
              <span class="answer-key">${letters[index]}</span><span>${escapeHTML(option)}</span>
            </button>`).join("")}
        </div>
        <div id="feedback" aria-live="polite"></div>
        <div class="quiz-actions">
          <span class="score-chip">Bonnes réponses : ${state.answers.filter((answer) => answer.correct).length}</span>
          <button type="button" class="button" id="submit-answer" disabled>Valider ma réponse</button>
        </div>
      </article>
    </section>`;
}

function selectAnswer(index) {
  if (state.answered) return;
  state.selectedAnswer = index;
  document.querySelectorAll(".answer-option").forEach((button) => {
    const selected = Number(button.dataset.answer) === index;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document.querySelector("#submit-answer").disabled = false;
}

function submitAnswer(selected = state.selectedAnswer, timedOut = false) {
  if (state.answered) return;
  state.answered = true;
  stopTimer();
  const question = state.questions[state.questionIndex];
  const elapsedSeconds = Math.min(state.difficulty.time, Math.max(0, (Date.now() - state.questionStartedAt) / 1000));
  const correct = selected === question.answer;
  state.answers.push({
    correct,
    category: question.category,
    seconds: elapsedSeconds,
    difficulty: state.difficulty.id
  });
  const options = document.querySelectorAll(".answer-option");
  options.forEach((button) => {
    const answerIndex = Number(button.dataset.answer);
    button.disabled = true;
    if (answerIndex === question.answer) button.classList.add("correct");
    else if (answerIndex === selected) button.classList.add("wrong");
  });
  const feedback = document.querySelector("#feedback");
  feedback.className = `feedback ${correct ? "good" : "bad"}`;
  const message = timedOut ? "Le temps est écoulé. " : "";
  feedback.innerHTML = `<strong>${correct ? "Bien joué !" : "Pas tout à fait."}</strong> ${message}${escapeHTML(question.explanation)}`;
  const button = document.querySelector("#submit-answer");
  button.disabled = false;
  button.classList.add("button-yellow");
  button.textContent = state.questionIndex === state.questions.length - 1 ? "Voir mes résultats →" : "Question suivante →";
  button.id = "next-question";
  button.focus();
  state.advanceTimeout = setTimeout(nextQuestion, 5000);
}

function nextQuestion() {
  if (!state.answered) return;
  clearTimeout(state.advanceTimeout);
  state.questionIndex += 1;
  if (state.questionIndex >= state.questions.length) return finishQuiz();
  renderQuiz();
  startTimer();
}

function getPerformance(accuracy, avgSeconds) {
  const speedScore = Math.max(0, 100 - (avgSeconds / state.difficulty.time) * 100);
  const difficultyBonus = { facile: 0, moyen: 8, difficile: 15 }[state.difficulty.id];
  return Math.round(Math.min(100, accuracy * 0.7 + speedScore * 0.15 + difficultyBonus));
}

function getAppreciation(performance) {
  if (performance >= 90) return "Impressionnant·e ! Ton raisonnement est au top.";
  if (performance >= 75) return "Très bon raisonnement ! Continue sur cette lancée.";
  if (performance >= 55) return "Beaux efforts ! Quelques défis de plus et tu progresseras encore.";
  return "Chaque partie te fait progresser. Prêt·e à retenter ta chance ?";
}

function finishQuiz() {
  stopTimer();
  clearTimeout(state.advanceTimeout);
  const correct = state.answers.filter((answer) => answer.correct).length;
  const accuracy = correct / state.questions.length * 100;
  const durationSeconds = Math.max(1, Math.round((Date.now() - state.gameStartedAt) / 1000));
  const avgSeconds = state.answers.reduce((sum, answer) => sum + answer.seconds, 0) / state.answers.length;
  const categoryStats = {};
  state.answers.forEach((answer) => {
    const entry = categoryStats[answer.category] || { correct: 0, total: 0 };
    entry.total += 1;
    if (answer.correct) entry.correct += 1;
    categoryStats[answer.category] = entry;
  });
  const categoryResults = Object.entries(categoryStats)
    .map(([category, value]) => ({ category, rate: value.correct / value.total, total: value.total }))
    .sort((a, b) => b.rate - a.rate);
  const performance = getPerformance(accuracy, avgSeconds);
  state.lastGame = {
    name: state.name,
    classId: state.classInfo.id,
    className: state.classInfo.label,
    difficulty: state.difficulty.id,
    score: correct,
    total: state.questions.length,
    percentage: Math.round(accuracy),
    performance,
    durationSeconds,
    averageSeconds: Math.round(avgSeconds * 10) / 10,
    date: new Date().toISOString(),
    categoryStats
  };
  try {
    saveGame(state.lastGame);
  } catch (error) {
    showToast(error.message);
  }
  state.lastGame.categoryResults = categoryResults;
  state.screen = "results";
  renderResults();
}

function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return mins ? `${mins} min ${String(secs).padStart(2, "0")} s` : `${secs} s`;
}

function renderResults() {
  const game = state.lastGame;
  const best = game.categoryResults[0];
  const weakest = game.categoryResults[game.categoryResults.length - 1];
  const excellent = game.score >= 20;
  const averageTime = game.averageSeconds.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  app.innerHTML = `
    <section class="results-hero ${excellent ? "excellent" : ""}">
      ${excellent ? `${icon("spark", "result-spark result-spark-one")}${icon("spark", "result-spark result-spark-two")}` : ""}
      <span class="eyebrow">Bravo ${escapeHTML(game.name)} !</span>
      <h2>Défi terminé</h2>
      <div class="result-score">${game.score}<small> / ${game.total}</small></div>
      <p>${escapeHTML(getAppreciation(game.performance))}</p>
    </section>
    <section class="result-stats" aria-label="Résumé de la partie">
      <div class="stat-card"><span class="stat-value">${game.percentage}%</span><span class="stat-label">Réussite</span></div>
      <div class="stat-card"><span class="stat-value">${game.performance}/100</span><span class="stat-label">Indice de performance cérébrale</span></div>
      <div class="stat-card"><span class="stat-value">${game.score} / ${game.total - game.score}</span><span class="stat-label">Bonnes / mauvaises</span></div>
      <div class="stat-card"><span class="stat-value">${formatDuration(game.durationSeconds)}</span><span class="stat-label">Temps de jeu · ${averageTime}s / question</span></div>
    </section>
    <section class="analysis-card">
      <h3>Ton bilan · ${escapeHTML(game.className)} · ${escapeHTML(difficultyLabel(game.difficulty))}</h3>
      <p class="sr-only">Cet indice ludique n’est pas une mesure scientifique ni un test de QI.</p>
      <div class="strength-grid">
        <div class="strength"><strong>${icon("spark")} Ton point fort</strong><span>${escapeHTML(getCategoryName(best.category))} · ${Math.round(best.rate * 100)}% de réussite</span></div>
        <div class="strength"><strong>${icon("sprout")} À entraîner</strong><span>${escapeHTML(getCategoryName(weakest.category))} · ${Math.round(weakest.rate * 100)}% de réussite</span></div>
      </div>
      <p style="font-size:12px;margin:14px 0 0">L’indice est un repère de jeu basé sur tes réponses, ton rythme et la difficulté. Il ne mesure pas le QI.</p>
    </section>
    <div class="result-actions">
      <button class="button" type="button" data-action="replay">Rejouer</button>
      <button class="button button-secondary" type="button" data-action="change-difficulty">Changer de difficulté</button>
      <button class="button button-secondary" type="button" data-action="home">Retour à l’accueil</button>
    </div>`;
}

function renderHistory() {
  let history;
  try {
    history = getHistory();
  } catch (error) {
    app.innerHTML = `<section class="panel"><h2>Historique indisponible</h2><p>${escapeHTML(error.message)}</p><button class="button" data-action="home">Retour à l’accueil</button></section>`;
    return;
  }
  const rows = history.map((game) => `
    <tr>
      <td><strong>${escapeHTML(game.name)}</strong></td>
      <td>${escapeHTML(game.className || classLabel(game.classId))}</td>
      <td>${escapeHTML(difficultyLabel(game.difficulty))}</td>
      <td>${game.score} / ${game.total || 25}</td>
      <td>${game.performance}/100</td>
      <td>${new Date(game.date).toLocaleDateString("fr-FR")}</td>
    </tr>`).join("");
  app.innerHTML = `
    <div class="page-heading"><div><span class="eyebrow">Tes progrès</span><h2>Mes parties</h2><p>Les résultats sont enregistrés sur cet appareil.</p></div><button class="button button-secondary" type="button" data-action="home">Accueil</button></div>
    ${history.length ? `<section class="panel"><div class="table-wrap"><table><thead><tr><th>Joueur</th><th>Classe</th><th>Défi</th><th>Score</th><th>Indice</th><th>Date</th></tr></thead><tbody>${rows}</tbody></table></div></section>` : `<section class="panel empty-state"><div class="empty-icon">${icon("archive")}</div><h3>Pas encore de partie</h3><p>Ton premier défi apparaîtra ici.</p><button class="button" type="button" data-action="home">Commencer un quiz</button></section>`}`;
}

function renderLeaderboard() {
  const classes = CLASSES.map((item) => `<option value="${item.id}" ${state.leaderboardClass === item.id ? "selected" : ""}>${item.label}</option>`).join("");
  let scores;
  try {
    scores = getLeaderboard(state.leaderboardClass);
  } catch (error) {
    app.innerHTML = `<section class="panel"><h2>Classement indisponible</h2><p>${escapeHTML(error.message)}</p><button class="button" data-action="home">Retour à l’accueil</button></section>`;
    return;
  }
  app.innerHTML = `
    <div class="page-heading"><div><span class="eyebrow">Défis relevés</span><h2>Classement</h2><p>Les meilleurs scores enregistrés sur cet appareil.</p></div><button class="button button-secondary" type="button" data-action="home">Accueil</button></div>
    <div class="tabs">
      <button class="tab ${state.leaderboardClass ? "" : "active"}" type="button" data-board="all">Tous les élèves</button>
      <select class="field" id="leaderboard-class" aria-label="Filtrer par classe"><option value="">Choisir une classe…</option>${classes}</select>
    </div>
    ${scores.length ? `<section class="panel"><div class="table-wrap"><table><thead><tr><th>Rang</th><th>Joueur</th><th>Classe</th><th>Difficulté</th><th>Score</th><th>Indice</th></tr></thead><tbody>${scores.map((game, index) => `
      <tr><td>${index < 3 ? icon("medal", `rank-medal rank-medal-${index + 1}`) : `<span class="rank-number">#${index + 1}</span>`}</td><td><strong>${escapeHTML(game.name)}</strong></td><td>${escapeHTML(game.className || classLabel(game.classId))}</td><td>${escapeHTML(difficultyLabel(game.difficulty))}</td><td>${game.score} / ${game.total || 25}</td><td>${game.performance}/100</td></tr>`).join("")}</tbody></table></div></section>` : `<section class="panel empty-state"><div class="empty-icon">${icon("trophy")}</div><h3>Le classement est vide</h3><p>Joue une partie pour inscrire ton premier score.</p><button class="button" type="button" data-action="home">Lancer un défi</button></section>`}`;
}

function showScreen(screen) {
  state.screen = screen;
  if (screen === "home") renderHome();
  else if (screen === "classes") renderClasses();
  else if (screen === "difficulty") renderDifficulties();
  else if (screen === "results") renderResults();
  else if (screen === "history") renderHistory();
  else if (screen === "leaderboard") renderLeaderboard();
  app.focus({ preventScroll: true });
}

app.addEventListener("submit", (event) => {
  if (event.target.id !== "name-form") return;
  event.preventDefault();
  const name = new FormData(event.target).get("studentName").trim();
  const error = document.querySelector("#name-error");
  if (!name) {
    error.textContent = "Entre ton prénom ou ton nom pour continuer.";
    document.querySelector("#student-name").focus();
    return;
  }
  state.name = name;
  state.classInfo = null;
  showScreen("classes");
});

app.addEventListener("change", (event) => {
  if (event.target.id === "leaderboard-class") {
    state.leaderboardClass = event.target.value || null;
    renderLeaderboard();
  }
});

app.addEventListener("click", (event) => {
  const classButton = event.target.closest("[data-class]");
  if (classButton) {
    state.classInfo = CLASSES.find((item) => item.id === classButton.dataset.class);
    renderClasses();
    return;
  }
  const difficultyButton = event.target.closest("[data-difficulty]");
  if (difficultyButton) {
    state.difficulty = DIFFICULTIES.find((item) => item.id === difficultyButton.dataset.difficulty);
    beginQuiz();
    return;
  }
  const answerButton = event.target.closest("[data-answer]");
  if (answerButton) {
    selectAnswer(Number(answerButton.dataset.answer));
    return;
  }
  const boardButton = event.target.closest("[data-board]");
  if (boardButton) {
    state.leaderboardClass = null;
    renderLeaderboard();
    return;
  }
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (!action) return;
  if (action === "home") {
    stopTimer();
    clearTimeout(state.advanceTimeout);
    showScreen("home");
  } else if (action === "classes") showScreen("classes");
  else if (action === "to-difficulty" && state.classInfo) showScreen("difficulty");
  else if (action === "history") showScreen("history");
  else if (action === "leaderboard") {
    state.leaderboardClass = null;
    showScreen("leaderboard");
  } else if (action === "install") {
    requestInstall();
  } else if (action === "replay") beginQuiz();
  else if (action === "change-difficulty") showScreen("difficulty");
  else if (action === "submit" && state.selectedAnswer !== null) submitAnswer();
  else if (action === "next") nextQuestion();
});

document.querySelector('.brand[data-action="home"]').addEventListener("click", (event) => {
  event.preventDefault();
  stopTimer();
  clearTimeout(state.advanceTimeout);
  showScreen("home");
});
document.querySelector('.top-actions [data-action="history"]').addEventListener("click", () => showScreen("history"));
document.querySelector('.top-actions [data-action="leaderboard"]').addEventListener("click", () => {
  state.leaderboardClass = null;
  showScreen("leaderboard");
});
installButton.addEventListener("click", requestInstall);

app.addEventListener("click", (event) => {
  if (event.target.closest("#submit-answer")) {
    if (state.selectedAnswer !== null) submitAnswer();
  } else if (event.target.closest("#next-question")) nextQuestion();
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  state.installPrompt = event;
  installButton.hidden = false;
});

window.addEventListener("appinstalled", () => {
  state.installPrompt = null;
  installButton.hidden = true;
  showToast("BrainUp est installé sur ton appareil !");
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Échec de l’enregistrement du mode hors ligne :", error);
    });
  });
}

renderHome();
