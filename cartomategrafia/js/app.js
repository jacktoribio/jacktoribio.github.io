const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

let gameState = null;
let cleanupSwipe = null;

// ─── Router ───
function navigate(view, data) {
  const app = $("#app");
  app.innerHTML = "";
  if (view === "hub") renderHub(app);
  else if (view === "game") renderGame(app, data);
  else if (view === "results") renderResults(app, data);
}

// ─── Hub ───
function renderHub(container) {
  container.innerHTML = `
    <div class="hub">
      <h1>Cartomategrafía<br><span>El Idioma del Razonamiento</span></h1>
      <p class="subtitle">Clasifica conceptos deslizando las tarjetas</p>
      <div class="worlds">
        ${WORLD_LIST.map((w) => `
          <button class="world-btn${w.locked ? " locked" : ""}" data-world="${w.id}" style="--accent:${w.color}">
            <span>${w.title}: ${w.subtitle}</span>
            <span class="arrow">→</span>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  $$(".world-btn:not(.locked)").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.world;
      gameState = startGame(id);
      if (gameState) navigate("game", gameState);
    });
  });
}

// ─── Game ───
function renderGame(container, state) {
  const world = WORLDS[state.worldId];
  const { categories } = world;

  container.innerHTML = `
    <button class="back-btn" id="backBtn">← Volver al menú</button>
    <div class="score-bar">
      <span class="score">Puntaje: <span id="scoreDisplay">0</span></span>
      <span>Carta <span id="cardCount">1</span>/${state.cards.length}</span>
    </div>
    <div class="card-area">
      <div class="dir-labels">
        <div class="label label-right" id="dirRight">${categories.right.name}</div>
        <div class="label label-left" id="dirLeft">${categories.left.name}</div>
        <div class="label label-up" id="dirUp">${categories.up.name}</div>
        <div class="label label-down" id="dirDown">${categories.down.name}</div>
      </div>
      <div class="card" id="gameCard">${state.cards[0].text}</div>
      <div class="feedback" id="feedback"></div>
      <div class="hint-arrows">← ↑ → ↓</div>
      <div class="explanation" id="explanation"></div>
    </div>
  `;

  const card = $("#gameCard");
  const feedback = $("#feedback");
  const explanation = $("#explanation");
  const scoreDisplay = $("#scoreDisplay");
  const cardCount = $("#cardCount");

  showDirectionHints(true);

  function showDirectionHints(show) {
    $$(".label").forEach((l) => l.classList.toggle("show", show));
  }

  function onDirChange(e) {
    $$(".label").forEach((l) => l.classList.remove("show"));
    const dirLabel = $(`#dir${e.detail.direction.charAt(0).toUpperCase() + e.detail.direction.slice(1)}`);
    if (dirLabel) dirLabel.classList.add("show");
  }

  card.addEventListener("dirchange", onDirChange);

  cleanupSwipe = createSwipeHandler(card, (direction) => {
    const result = submitAnswer(state, direction);
    if (!result) return;

    showDirectionHints(false);

    if (result.isCorrect) {
      feedback.textContent = "✓";
      feedback.className = "feedback show correct";
      card.className = "card correct";
    } else {
      feedback.textContent = "✗";
      feedback.className = "feedback show wrong";
      card.className = "card wrong";
      explanation.textContent = result.explanation;
      explanation.className = "explanation show";
    }

    scoreDisplay.textContent = state.score;

    setTimeout(() => {
      feedback.className = "feedback";
      explanation.className = "explanation";
      card.className = "card hidden";

      setTimeout(() => {
        if (state.finished) {
          navigate("results", state);
        } else {
          card.textContent = state.cards[state.index].text;
          cardCount.textContent = state.index + 1;
          card.className = "card";
          showDirectionHints(true);
        }
      }, 200);
    }, 800);
  });

  $("#backBtn").addEventListener("click", () => {
    if (cleanupSwipe) cleanupSwipe();
    navigate("hub");
  });
}

// ─── Results ───
function renderResults(container, state) {
  const results = getGameResults(state);
  const pctColor = results.percentage >= 70 ? "var(--correct)" : "var(--wrong)";

  container.innerHTML = `
    <button class="back-btn" id="backBtn">← Volver al menú</button>
    <div class="results">
      <h2>Resultados</h2>
      <div class="percentage" style="color:${pctColor}">${results.percentage}%</div>
      <div class="stat">Puntaje: <strong>${results.score}</strong></div>
      <div class="stat">Correctas: <strong>${results.correct}</strong> / ${results.total}</div>
      <div class="stat">Incorrectas: <strong>${results.wrong}</strong></div>
      <div class="stat">Tiempo: <strong>${results.time}s</strong></div>
      <div class="btn-group">
        <button class="btn" id="retryBtn">Intentar de nuevo</button>
        <button class="btn btn-primary" id="menuBtn">Menú principal</button>
      </div>
    </div>
  `;

  $("#retryBtn").addEventListener("click", () => {
    gameState = startGame(state.worldId);
    if (gameState) navigate("game", gameState);
  });

  $("#menuBtn").addEventListener("click", () => navigate("hub"));
  $("#backBtn").addEventListener("click", () => navigate("hub"));
}

// ─── Init ───
navigate("hub");
