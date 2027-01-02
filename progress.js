const requiredCorrectAnswers = 3;

// Replay each question independently, including answers restored from backups.
function NI(previous, attempt) {
  const streak = previous?.wrong && attempt.correct
    ? previous.streak + 1
    : 0;
  const mastered = streak === requiredCorrectAnswers;
  return {
    streak,
    wrong: !attempt.correct || (!!previous?.wrong && !mastered),
    tries: (previous?.tries || 0) + 1,
    right: (previous?.right || 0) + Number(attempt.correct),
    skipped: !attempt.selected.length,
    last: attempt.time,
  };
}
function wa(bank, mode, filter) {
  const questions = mu(bank, filter);
  if (mode === "wrong")
    return questions.filter((q) => bank.states.get(q.id)?.wrong);
  if (mode === "fav") return questions.filter((q) => bank.fav.has(q.id));
  return questions;
}
function Mi(bank, mode = "order", filter = {}, custom = null) {
  const queue = custom || wa(bank, mode, filter).map((q) => q.id);
  const answered = {};
  if (mode === "order") {
    const included = new Set(queue);
    for (const attempt of bank.history || [])
      if (included.has(attempt.qid)) answered[attempt.qid] = attempt;
  }
  const index = Math.max(
    0,
    queue.findIndex((id) => !answered[id]),
  );
  return {
    id: Vt(),
    continuous: true,
    mode,
    f: filter,
    queue,
    index,
    selected: [],
    answered,
    size: queue.length,
    day: Xt(Date.now()),
    bank: bank.id,
  };
}
function restorePractice(bank, saved) {
  if (
    saved?.bank !== bank.id ||
    !saved.queue?.length ||
    !saved.queue.every((id) => bank.map.has(id)) ||
    !saved.queue[saved.index]
  )
    return Mi(bank);
  if (!saved.continuous) {
    const full = Mi(bank);
    full.index = full.queue.indexOf(saved.queue[saved.index]);
    return full;
  }
  if (saved.mode !== "order") return saved;
  const fresh = Mi(bank, "order", saved.f, saved.queue);
  return { ...saved, answered: fresh.answered };
}

function mistakeProgress(state) {
  if (state?.wrong) return "错题本 · 连对 " + state.streak + "/" + requiredCorrectAnswers;
  if (state?.streak === requiredCorrectAnswers) return "已连对 3 次，移出错题本";
  return "";
}
