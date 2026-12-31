// Use the last attempt for each question, irrespective of the old scheduling rules.
function NI(previous, attempt) {
  return {
    tries: (previous?.tries || 0) + 1,
    right: (previous?.right || 0) + Number(attempt.correct),
    wrong: !attempt.correct,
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
