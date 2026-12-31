// Inserted inside the Recall closure, beside its own backup reader.
function legacyBackup(raw) {
  if (raw?.v !== 1) return raw;
  const valid = (i) => Number.isInteger(i) && !!qx.questions[i];
  if (
    !valid(raw.pos) ||
    !Array.isArray(raw.stars) ||
    !raw.stars.every(valid) ||
    raw.answers?.constructor !== Object
  )
    throw Error();
  const attempts = Object.entries(raw.answers).map(([index, letters]) => {
    const q = qx.questions[+index];
    if (
      !valid(+index) ||
      typeof letters !== "string" ||
      !letters ||
      letters !==
        q.options
          .filter((o) => letters.includes(o.id))
          .map((o) => o.id)
          .join("") ||
      (q.type !== "multiple" && letters.length > 1)
    )
      throw Error();
    return {
      id: "legacy-" + index + "-" + letters,
      time: Date.now(),
      session: "legacy",
      qid: q.id,
      version: Ke(q),
      correct: Ax(q, [...letters]),
      selected: [...letters],
      stem: q.stem,
      letters,
      key: q.answerOptionIds.join(""),
      fuzzy: false,
    };
  });

  const round = Mi(qx);
  round.index = raw.pos;
  return {
    format: "Recall-1",
    active: qx.id,
    banks: [
      {
        ...qx,
        goal: 20,
        favorites: raw.stars.map((i) => qx.questions[i].id),
        attempts,
        round,
      },
    ],
  };
}
async function migrateOld(db, events) {
  if (events.length) return;
  const raw = localStorage.getItem("my2026-v1");
  if (!raw) return;
  const bank = legacyBackup(JSON.parse(raw)).banks[0];
  const changes = [
    ...bank.attempts.map((a) => ({ ...a, kind: "answer", bank: qx.id })),
    ...bank.favorites.map((qid) => ft("fav", qx.id, { qid, value: true })),
  ];
  await Mx(db, changes);
  gu("recall-guest-round-" + qx.id, bank.round);
  events.push(...changes);
}
