function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startGame(worldId) {
  const world = WORLDS[worldId];
  if (!world) return;

  const state = {
    worldId,
    cards: shuffle(world.cards),
    index: 0,
    score: 0,
    correct: 0,
    wrong: 0,
    startTime: Date.now(),
    endTime: null,
    finished: false,
  };

  return state;
}

function submitAnswer(state, direction) {
  if (state.finished) return null;

  const card = state.cards[state.index];
  if (!card) return null;

  const catMap = { right: "number", left: "quantity", up: "ordinal", down: "scale" };
  const expected = catMap[direction];
  const isCorrect = expected === card.category;

  if (isCorrect) {
    state.score += 10;
    state.correct++;
  } else {
    state.wrong++;
  }

  const result = {
    card,
    direction,
    expected: card.category,
    isCorrect,
    explanation: card.explanation,
  };

  state.index++;

  if (state.index >= state.cards.length) {
    state.finished = true;
    state.endTime = Date.now();
  }

  return result;
}

function getGameResults(state) {
  const total = state.cards.length;
  const pct = total > 0 ? Math.round((state.correct / total) * 100) : 0;
  const elapsed = state.endTime
    ? Math.round((state.endTime - state.startTime) / 1000)
    : null;

  return {
    score: state.score,
    correct: state.correct,
    wrong: state.wrong,
    total,
    percentage: pct,
    time: elapsed,
  };
}
