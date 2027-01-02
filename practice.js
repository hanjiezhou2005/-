var s = He(nl(), 1),
  TI = [
    ["练习", en],
    ["错题本", Di],
    ["题库", Ai],
    ["统计", ba],
  ],
  fr = (e, t) =>
    e.chapters.find((a) => a.id === t.chapterId)?.title || "未分章";
function cr(e, t = null) {
  try {
    return JSON.parse(localStorage.getItem(e)) ?? t;
  } catch {
    return t;
  }
}
function gu(e, t) {
  try {
    localStorage.setItem(e, JSON.stringify(t));
  } catch {
    if (!window.storageWarning) {
      window.storageWarning = true;
      alert("当前设备无法保存答题位置，请及时导出完整备份。");
    }
  }
}
function pr(e, t) {
  if (mobileApp.android) return window.RecallAndroid.save(e, JSON.stringify(t));
  let a = document.createElement("a");
  ((a.href = URL.createObjectURL(
    new Blob([JSON.stringify(t, null, 2)], { type: "application/json" }),
  )),
    (a.download = e + ".json"),
    a.click(),
    setTimeout(() => URL.revokeObjectURL(a.href), 3e3));
}
function RI({ title: e, close: t, children: a, wide: l = !1 }) {
  let n = (0, T.useRef)(null);
  return (
    (0, T.useEffect)(() => {
      let i = n.current;
      return (
        i.showModal(),
        (document.body.style.overflow = "hidden"),
        () => {
          (i.close(), (document.body.style.overflow = ""));
        }
      );
    }, []),
    (0, s.jsx)("dialog", {
      className: e === "本题考点" ? "learning" : l ? "wide" : "",
      ref: n,
      "aria-label": e,
      onCancel: (i) => {
        (i.preventDefault(), t());
      },
      onClick: (i) => {
        i.target === n.current && t();
      },
      children: (0, s.jsxs)("div", {
        children: [
          (0, s.jsxs)("div", {
            className: "dialogHead row between",
            children: [
              (0, s.jsx)("h2", { children: e === "本题考点" ? [s.jsx(LearnGlyph, {size:20}, "book"),e] : e }),
              (0, s.jsx)("button", {
                "aria-label": "关闭",
                className: "icon",
                onClick: t,
                children: (0, s.jsx)(ll, {}),
              }),
            ],
          }),
          (0, s.jsx)("div", { className: "dialogBody", children: a }),
        ],
      }),
    })
  );
}
function Zt({ value: e, onChange: t, items: a, label: l }) {
  return (0, s.jsxs)("div", {
    className: "select",
    children: [
      (0, s.jsx)("select", {
        "aria-label": l,
        value: e || "",
        onChange: (n) => t(n.target.value),
        children: a.map(([n, i]) =>
          (0, s.jsx)("option", { value: n, children: i }, n),
        ),
      }),
      (0, s.jsx)(el, { size: 16 }),
    ],
  });
}
function mr({ bank: e, f: t, set: a }) {
  let l = [
    ...new Set(
      e.questions
        .filter((n) => !t.chapter || t.chapter === n.chapterId)
        .flatMap((n) => n.tags),
    ),
  ];
  return (0, s.jsxs)("div", {
    className: "filters",
    children: [
      (0, s.jsx)(Zt, {
        label: "章节",
        items: [["", "全部章节"], ...e.chapters.map((n) => [n.id, n.title])],
        value: t.chapter,
        onChange: (n) => a({ ...t, chapter: n, tag: "" }),
      }),
      (0, s.jsx)(Zt, {
        label: "题型",
        items: [["", "全部题型"], ...Object.entries(Da)],
        value: t.type,
        onChange: (n) => a({ ...t, type: n }),
      }),
      (0, s.jsx)(Zt, {
        label: "标签",
        items: [["", "全部标签"], ...l.map((n) => [n, n])],
        value: t.tag,
        onChange: (n) => a({ ...t, tag: n }),
      }),
      (0, s.jsx)(Zt, {
        label: "学习状态",
        items: [
          ["", "全部状态"],
          ["new", "未练习"],
          ["done", "已练习"],
          ["wrong", "错题"],
          ["fav", "已收藏"],
        ],
        value: t.status,
        onChange: (n) => a({ ...t, status: n }),
      }),
    ],
  });
}
function qI({ b: e, q: t, save: a, close: l }) {
  let [n, i] = (0, T.useState)({ ...t, tags: t.tags.join("，") }),
    [d, u] = (0, T.useState)("");
  function o(p) {
    i({ ...n, ...p });
  }
  function m(p) {
    p.preventDefault();
    try {
      let g = sn({ title: e.title, chapters: e.chapters, questions: [n] })
        .questions[0];
      a(g);
    } catch (g) {
      u(g.message);
    }
  }
  return (0, s.jsxs)("form", {
    className: "stack",
    onSubmit: m,
    children: [
      (0, s.jsxs)("div", {
        className: "split",
        children: [
          (0, s.jsxs)("label", {
            children: [
              "章节",
              (0, s.jsx)(Zt, {
                label: "编辑章节",
                value: n.chapterId,
                items: e.chapters.map((p) => [p.id, p.title]),
                onChange: (p) => o({ chapterId: p }),
              }),
            ],
          }),
          (0, s.jsxs)("label", {
            children: [
              "题型",
              (0, s.jsx)(Zt, {
                label: "编辑题型",
                value: n.type,
                items: Object.entries(Da),
                onChange: (p) =>
                  o({
                    type: p,
                    answerOptionIds: [],
                    options:
                      p === "boolean"
                        ? [
                            { id: "A", text: "对" },
                            { id: "B", text: "错" },
                          ]
                        : n.options,
                  }),
              }),
            ],
          }),
        ],
      }),
      (0, s.jsxs)("label", {
        children: [
          "题干",
          (0, s.jsx)("textarea", {
            rows: "4",
            required: !0,
            value: n.stem,
            onChange: (p) => o({ stem: p.target.value }),
          }),
        ],
      }),
      (0, s.jsxs)("div", {
        className: "stack small",
        children: [
          (0, s.jsxs)("div", {
            className: "row between",
            children: [
              (0, s.jsx)("b", { children: "选项" }),
              (0, s.jsx)("span", {
                className: "muted",
                children: "点选字母设置正确答案",
              }),
            ],
          }),
          n.options.map((p, g) => {
            let f = n.answerOptionIds.includes(p.id);
            return (0, s.jsxs)(
              "div",
              {
                className: "row",
                children: [
                  (0, s.jsx)("button", {
                    "aria-label": "正确选项 " + Sa[g],
                    "aria-pressed": f,
                    type: "button",
                    className: "dotbtn " + (f ? "chosen" : ""),
                    onClick: () =>
                      o({
                        answerOptionIds:
                          n.type === "multiple"
                            ? f
                              ? n.answerOptionIds.filter((I) => I !== p.id)
                              : [...n.answerOptionIds, p.id]
                            : [p.id],
                      }),
                    children: Sa[g],
                  }),
                  (0, s.jsx)("input", {
                    "aria-label": "选项 " + Sa[g],
                    required: !0,
                    value: p.text,
                    onChange: (I) =>
                      o({
                        options: n.options.map((L) =>
                          L === p ? { ...L, text: I.target.value } : L,
                        ),
                      }),
                  }),
                  n.options.length > 2 &&
                    (0, s.jsx)("button", {
                      type: "button",
                      className: "icon",
                      "aria-label": "删除选项 " + Sa[g],
                      onClick: () =>
                        o({
                          options: n.options.filter((I) => I !== p),
                          answerOptionIds: n.answerOptionIds.filter(
                            (I) => I !== p.id,
                          ),
                        }),
                      children: (0, s.jsx)(ll, { size: 17 }),
                    }),
                ],
              },
              p.id,
            );
          }),
          n.type !== "boolean" &&
            n.options.length < 26 &&
            (0, s.jsxs)("button", {
              className: "link",
              type: "button",
              onClick: () =>
                o({
                  options: [
                    ...n.options,
                    {
                      id:
                        [...Sa].find(
                          (p) => !n.options.some((g) => g.id === p),
                        ) || Vt(),
                      text: "",
                    },
                  ],
                }),
              children: [(0, s.jsx)(tl, {}), "添加选项"],
            }),
        ],
      }),
      (0, s.jsxs)("label", {
        children: [
          "解析",
          (0, s.jsx)("textarea", {
            rows: "3",
            placeholder: "可填写解题思路、出处或易错点",
            value: n.explanation,
            onChange: (p) => o({ explanation: p.target.value }),
          }),
        ],
      }),
      (0, s.jsxs)("label", {
        children: [
          "知识点标签",
          (0, s.jsx)("input", {
            placeholder: "用逗号分隔多个标签",
            value: n.tags,
            onChange: (p) => o({ tags: p.target.value }),
          }),
        ],
      }),
      Ke(n) !== Ke(t) &&
        (0, s.jsx)("p", {
          className: "notice",
          children: "题目或答案改变后将重新练习，原记录保留在历史中。",
        }),
      d && (0, s.jsx)("p", { className: "bad", children: d }),
      (0, s.jsxs)("div", {
        className: "actions",
        children: [
          (0, s.jsx)("button", {
            className: "btn",
            type: "button",
            onClick: l,
            children: "取消",
          }),
          (0, s.jsx)("button", {
            className: "primary btn",
            children: "保存修改",
          }),
        ],
      }),
    ],
  });
}
function UI({ banks: e, save: t }) {
  let [a, l] = (0, T.useState)(!1),
    [n, i] = (0, T.useState)(null),
    [d, u] = (0, T.useState)(""),
    [o, m] = (0, T.useState)(!1),
    [p, g] = (0, T.useState)(!1),
    f = e.get(n?.id);
  async function I(h) {
    if (h) {
      (m(!0), u(""), i(null));
      try {
        let A = await Cx(h);
        (l(/\.docx$/i.test(h.name)), i(A), g(!1));
      } catch (A) {
        u("导入失败，" + A.message);
      } finally {
        m(!1);
      }
    }
  }
  let L = {
    schemaVersion: 1,
    id: "demo-" + String(Date.now()),
    title: "我的题库",
    chapters: [{ id: "c01", title: "第一章" }],
    questions: [
      {
        id: "q1",
        chapterId: "c01",
        type: "single",
        sourceNumber: 1,
        stem: "一周有多少天？",
        options: [
          { id: "A", text: "6 天" },
          { id: "B", text: "7 天" },
        ],
        answerOptionIds: ["B"],
        tags: ["常识"],
        explanation: "一周包括星期一至星期日。",
      },
    ],
  };
  return (0, s.jsxs)("div", {
    className: "stack",
    children: [
      (0, s.jsxs)("label", {
        className: "drop",
        onDragOver: (h) => h.preventDefault(),
        onDrop: (h) => {
          (h.preventDefault(), I(h.dataTransfer.files[0]));
        },
        children: [
          (0, s.jsx)(hi, { size: 34 }),
          (0, s.jsx)("strong", {
            children: o ? "正在读取…" : "选择文件或拖放到此处",
          }),
          (0, s.jsx)("span", {
            children: "DOCX 或 JSON，最大 15 MB",
          }),
          (0, s.jsx)("input", {
            type: "file",
            accept: ".docx,.json",
            disabled: o,
            onChange: (h) => {
              (I(h.target.files[0]), (h.target.value = ""));
            },
          }),
        ],
      }),
      d && (0, s.jsx)("p", { className: "bad", children: d }),
      n &&
        (0, s.jsxs)(s.Fragment, {
          children: [
            (0, s.jsxs)("label", {
              children: [
                "题库名称",
                (0, s.jsx)("input", {
                  value: n.title,
                  onChange: (h) => i({ ...n, title: h.target.value }),
                }),
              ],
            }),
            (0, s.jsxs)("p", {
              children: [
                n.chapters.length,
                " 个章节 \xB7 ",
                n.questions.length,
                " 题",
              ],
            }),
            f &&
              (0, s.jsxs)("div", {
                className: "stack small",
                children: [
                  (0, s.jsx)(Zt, {
                    label: "导入方式",
                    items: [
                      ["new", "作为独立题库添加"],
                      ["update", "更新同 ID 题库「" + f.title + "」"],
                    ],
                    value: p ? "update" : "new",
                    onChange: (h) => g(h === "update"),
                  }),
                  p &&
                    (0, s.jsxs)("p", {
                      className: "notice",
                      children: [
                        "将用文件中的 ",
                        n.questions.length,
                        " 题替换原有 ",
                        f.questions.length,
                        " 题。内容相同的题目沿用进度，缺失的题目将不再显示。建议先导出原题库。",
                      ],
                    }),
                ],
              }),
            (0, s.jsx)("button", {
              className: "btn primary",
              disabled: !n.title.trim(),
              onClick: () =>
                t({
                  ...n,
                  id: p ? n.id : f || !n.id ? Vt() : n.id,
                  title: n.title.trim(),
                  questions: n.questions.map((h) => ({
                    ...h,
                    tags:
                      !a || h.tags.length
                        ? h.tags
                        : f?.map.get(h.id)?.tags || [],
                  })),
                }),
              children: p ? "确认更新题库" : "添加题库",
            }),
          ],
        }),
      (0, s.jsx)("div", {
        className: "hint",
        children:
          "支持原马原 Word 排版和包含答案的结构化 JSON。其他课程可下载模板，使用 single、multiple 或 boolean 设置题型。",
      }),
      (0, s.jsxs)("button", {
        className: "link",
        onClick: () => pr("Recall-题库模板", L),
        children: [(0, s.jsx)(La, {}), "下载 JSON 模板"],
      }),
      (0, s.jsxs)("details", {
        children: [
          (0, s.jsx)("summary", {
            children: "Word 排版示例",
          }),
          (0, s.jsx)("pre", {
            children: `课程名称
第一章 (1题)
[单选] 1. 一周有多少天？
A. 6 天
B. 7 天
答案：B
解析：一周有七天。
标签：常识`,
          }),
          (0, s.jsx)("p", {
            className: "hint",
            children:
              "每一行用回车分段。也支持 [多选] 和 [判断]，多选答案如 AC。章节内同型的题号不能重复。",
          }),
        ],
      }),
    ],
  });
}
function zI({ b: e, open: t, begin: a, favorite: l }) {
  let [n, i] = (0, T.useState)({}),
    [d, u] = (0, T.useState)(0),
    o = mu(e, n),
    m = Math.ceil(o.length / 15),
    p = (g) => {
      (i(g), u(0));
    };
  return (0, s.jsxs)("section", {
    className: "card block stack",
    children: [
      (0, s.jsxs)("div", {
        className: "row between wrap",
        children: [
          (0, s.jsxs)("h2", {
            children: [
              "全部题目 ",
              (0, s.jsxs)("small", {
                children: [e.questions.length, " 题"],
              }),
            ],
          }),
          (0, s.jsxs)("div", {
            className: "row wrap",
            children: [
              (0, s.jsxs)("button", {
                className: "btn compact",
                onClick: () =>
                  pr(e.title, {
                    schemaVersion: 1,
                    id: e.id,
                    title: e.title,
                    chapters: e.chapters,
                    questions: e.questions,
                  }),
                children: [(0, s.jsx)(La, {}), "导出题库"],
              }),
              (0, s.jsxs)("button", {
                className: "btn compact primary",
                onClick: () => t("import"),
                children: [(0, s.jsx)(tl, {}), "导入题库"],
              }),
            ],
          }),
        ],
      }),
      (0, s.jsxs)("div", {
        className: "search",
        children: [
          (0, s.jsx)(dn, {}),
          (0, s.jsx)("input", {
            placeholder: "搜索题干、选项、标签或原题号",
            value: n.search || "",
            onChange: (g) => p({ ...n, search: g.target.value }),
          }),
        ],
      }),
      (0, s.jsx)(mr, { bank: e, f: n, set: p }),
      (0, s.jsxs)("div", {
        className: "row between",
        children: [
          (0, s.jsxs)("span", {
            className: "muted",
            children: ["已筛选 ", o.length, " 题"],
          }),
          (0, s.jsx)("button", {
            className: "link",
            disabled: !o.length,
            onClick: () => a("order", n),
            children: "练习筛选结果",
          }),
        ],
      }),
      (0, s.jsxs)("div", {
        children: [
          o.slice(d * 15, d * 15 + 15).map((g) =>
            (0, s.jsxs)(
              "div",
              {
                className: "bankrow",
                children: [
                  (0, s.jsxs)("button", {
                    className: "textLeft",
                    onClick: () => a("target", {}, [g.id]),
                    children: [
                      (0, s.jsxs)("span", {
                        className: "row meta wrap",
                        children: [
                          fr(e, g),
                          " \xB7 ",
                          Da[g.type],
                          " ",
                          g.sourceNumber,
                          " ",
                          g.tags.map((f) =>
                            (0, s.jsx)(
                              "span",
                              { className: "chip", children: f },
                              f,
                            ),
                          ),
                        ],
                      }),
                      (0, s.jsx)("span", { children: g.stem }),
                    ],
                  }),
                  (0, s.jsx)(xr, {
                    on: () => l(g),
                    active: e.fav.has(g.id),
                  }),
                  (0, s.jsx)("button", {
                    className: "icon",
                    title: "编辑题目",
                    onClick: () => t("edit", g),
                    children: (0, s.jsx)(Ne, {}),
                  }),
                ],
              },
              g.id,
            ),
          ),
          !o.length &&
            (0, s.jsx)(ki, {
              label: "没有匹配的题目",
              action: "清空筛选",
              on: () => p({}),
            }),
        ],
      }),
      m > 1 &&
        (0, s.jsxs)("div", {
          className: "row center",
          children: [
            (0, s.jsx)("button", {
              className: "btn compact",
              disabled: d === 0,
              onClick: () => {
                (u(d - 1), scrollTo(0, 0));
              },
              children: "上一页",
            }),
            (0, s.jsxs)("span", { children: [d + 1, " / ", m] }),
            (0, s.jsx)("button", {
              className: "btn compact",
              disabled: d >= m - 1,
              onClick: () => {
                (u(d + 1), scrollTo(0, 0));
              },
              children: "下一页",
            }),
          ],
        }),
    ],
  });
}
function ki({ label: e, action: t, on: a }) {
  return (0, s.jsxs)("div", {
    className: "empty",
    children: [
      (0, s.jsx)(en, { size: 30 }),
      (0, s.jsx)("p", { children: e }),
      a && (0, s.jsx)("button", { className: "link", onClick: a, children: t }),
    ],
  });
}
function xr({ on: e, active: t }) {
  return (0, s.jsx)("button", {
    className: "icon " + (t ? "starred" : ""),
    "aria-label": t ? "取消收藏" : "收藏题目",
    title: t ? "取消收藏" : "收藏题目",
    "aria-pressed": t,
    onClick: e,
    children: (0, s.jsx)(al, { fill: t ? "currentColor" : "none" }),
  });
}
function EI({ b: e, begin: t, now: a, favorite: l, open: n }) {
  const i = "wrong",
    [u, o] = T.useState({}),
    [m, p] = T.useState(20),
    f = wa(e, i, u);

  return (0, s.jsxs)("div", {
    className: "stack",
    children: [
      (0, s.jsxs)("section", {
        className: "card block stack",
        children: [
          (0, s.jsxs)("div", {
            className: "row between wrap",
            children: [
              s.jsx("h2", { children: "错题本" }),
              (0, s.jsxs)("button", {
                className: "btn primary compact",
                disabled: !f.length,
                onClick: () => t(i, u),
                children: [
                  "重练错题",
                  f.length ? " · " + f.length + " 题" : "",
                ],
              }),
            ],
          }),
          (0, s.jsx)("p", {
            className: "muted",
            children: "答错或点「不会」自动收录，再次答对后移出。",
          }),
          (0, s.jsx)(SimpleFilters, { bank: e, f: u, set: o }),
          (0, s.jsxs)("div", {
            children: [
              f.slice(0, m).map((h) =>
                (0, s.jsxs)(
                  "div",
                  {
                    className: "bankrow",
                    children: [
                      (0, s.jsxs)("button", {
                        className: "textLeft",
                        onClick: () => t(i, {}, [h.id]),
                        children: [
                          (0, s.jsxs)("span", {
                            className: "meta",
                            children: [
                              e.states.get(h.id)?.skipped
                                ? "不会 · "
                                : "答错 · ",
                              fr(e, h),
                              " \xB7 ",
                              Da[h.type],
                              " ",
                              h.sourceNumber,
                              "　",
                              h.tags.join(" / "),
                            ],
                          }),
                          h.stem,
                        ],
                      }),
                      (0, s.jsx)(xr, {
                        on: () => l(h),
                        active: e.fav.has(h.id),
                      }),
                    ],
                  },
                  h.id,
                ),
              ),
              m < f.length &&
                (0, s.jsx)("button", {
                  className: "link",
                  onClick: () => p(m + 20),
                  children: "显示更多",
                }),
              !f.length &&
                (0, s.jsx)(ki, {
                  label: Object.values(u).some(Boolean)
                    ? "当前筛选没有匹配题目"
                    : "还没有错题",

                  on: () =>
                    Object.values(u).some(Boolean) ? o({}) : n("practice"),
                  action: Object.values(u).some(Boolean)
                    ? "清空筛选"
                    : "回到练习",
                }),
            ],
          }),
        ],
      }),
    ],
  });
}
function HI({ b: e, begin: t, now: a }) {
  let [l, n] = (0, T.useState)(!0),
    [i, d] = (0, T.useState)(10),
    u = e.history,
    o = Bx(e, l),
    m = u.length,
    p = u.filter((A) => A.correct).length,
    g = Array.from({ length: 7 }, (A, r) => {
      let c = or(a, 6 - r);
      return {
        label: r === 6 ? "今天" : c.split("-").slice(1).join("/"),
        count: e.all.filter((x) => Xt(x.time) === c).length,
      };
    }),
    f = Math.max(1, ...g.map((A) => A.count)),
    I = 0,
    L = 0;
  for (let A of u) ((L = A.correct ? L + 1 : 0), (I = Math.max(I, L)));
  let h = e.all.slice(-i).reverse();
  return (0, s.jsxs)("div", {
    className: "stack",
    children: [
      (0, s.jsx)("section", {
        className: "card block metrics",
        children: [
          ["累计作答", e.all.length],
          ["正确率", on(p, m)],
          ["已练题目", e.states.size + " / " + e.questions.length],
          ["最高连对", I],
        ].map(([A, r]) =>
          (0, s.jsxs)(
            "div",
            { children: [A, (0, s.jsx)("strong", { children: r })] },
            A,
          ),
        ),
      }),
      (0, s.jsxs)("div", {
        className: "statsGrid",
        children: [
          (0, s.jsxs)("article", {
            className: "card block stack",
            children: [
              (0, s.jsx)("h2", {
                children: "近七天练习",
              }),
              (0, s.jsx)("div", {
                className: "chart",
                children: g.map((A) =>
                  (0, s.jsxs)(
                    "div",
                    {
                      children: [
                        (0, s.jsx)("span", { children: A.count }),
                        (0, s.jsx)("i", {
                          style: { height: Math.max(2, (A.count / f) * 132) },
                        }),
                        (0, s.jsx)("small", { children: A.label }),
                      ],
                    },
                    A.label,
                  ),
                ),
              }),
            ],
          }),
          (0, s.jsxs)("article", {
            className: "card block stack",
            children: [
              (0, s.jsxs)("div", {
                className: "row between wrap",
                children: [
                  (0, s.jsx)("h2", {
                    children: "薄弱知识点",
                  }),
                  (0, s.jsx)("div", {
                    className: "toggle",
                    children: ["标签", "章节"].map((A, r) =>
                      (0, s.jsx)(
                        "button",
                        {
                          className: l === !r ? "on" : "",
                          onClick: () => n(!r),
                          children: A,
                        },
                        A,
                      ),
                    ),
                  }),
                ],
              }),
              o.length
                ? (0, s.jsx)("div", {
                    className: "rankings",
                    children: o.map((A) =>
                      (0, s.jsxs)(
                        "button",
                        {
                          className: "ranking",
                          onClick: () =>
                            t(
                              "target",
                              l
                                ? { tag: A.name }
                                : {
                                    chapter: e.chapters.find(
                                      (r) => r.title === A.name,
                                    )?.id,
                                  },
                            ),
                          children: [
                            (0, s.jsxs)("span", {
                              className: "row between",
                              children: [
                                (0, s.jsx)("b", { children: A.name }),
                                (0, s.jsxs)("small", {
                                  children: [
                                    A.right,
                                    " / ",
                                    A.total,
                                    "　",
                                    on(A.right, A.total),
                                  ],
                                }),
                              ],
                            }),
                            (0, s.jsx)("span", {
                              className: "track",
                              children: (0, s.jsx)("i", {
                                style: { width: on(A.right, A.total) },
                              }),
                            }),
                          ],
                        },
                        A.name,
                      ),
                    ),
                  })
                : (0, s.jsx)(ki, {
                    label: "答题后可查看各知识点的正确率",
                  }),
              !!o.length &&
                (0, s.jsx)("p", {
                  className: "hint",
                  children: "按正确率从低到高排列，点击可专项练习。",
                }),
            ],
          }),
        ],
      }),
      (0, s.jsxs)("section", {
        className: "card block stack",
        children: [
          (0, s.jsx)("h2", { children: "答题记录" }),
          !h.length &&
            (0, s.jsx)(ki, {
              label: "还没有答题记录",
            }),
          h.map((A) => {
            let r = e.map.get(A.qid),
              c = A.version !== Ke(r);
            return (0, s.jsxs)(
              "div",
              {
                className: "record",
                children: [
                  A.correct
                    ? (0, s.jsx)(_t, { className: "good" })
                    : (0, s.jsx)(Pt, { className: "bad" }),
                  (0, s.jsxs)("div", {
                    children: [
                      (0, s.jsxs)("span", {
                        className: "meta",
                        children: [
                          new Date(A.time).toLocaleString("zh-CN"),
                          " \xB7 ",
                          A.correct ? "正确" : "错误",
                          !A.selected.length ? " · 不会" : "",
                          c ? " \xB7 旧版记录，不计入当前正确率" : "",
                        ],
                      }),
                      (0, s.jsx)("p", { children: A.stem || r.stem }),
                      (0, s.jsxs)("span", {
                        className: "muted",
                        children: [
                          "你的答案 ",
                          A.letters || "未作答",
                          "　参考答案 ",
                          A.key,
                        ],
                      }),
                    ],
                  }),
                  (0, s.jsx)("button", {
                    className: "link fixed",
                    onClick: () => t("repeat", {}, [r.id]),
                    children: "再练",
                  }),
                ],
              },
              A.id,
            );
          }),
          e.all.length > i &&
            (0, s.jsx)("button", {
              className: "link",
              onClick: () => d(i + 20),
              children: "加载更多",
            }),
        ],
      }),
    ],
  });
}

function SimpleFilters({ bank, f, set }) {
  const core = bank.id === coreBank.id;
  const scope = core
    ? bank.questions.filter((q) => !f.chapter || q.chapterId === f.chapter)
    : [];
  function topicPicker(label, field, tags) {
    return s.jsx("div", {
      className: "topic-filter",
      children: s.jsx(Zt, {
        label,
        items: [
          ["", "全部" + label],
          ...Array.from(new Set(tags.filter(Boolean)), (tag) => [tag, tag]),
        ],
        value: f[field] || "",
        onChange: (value) =>
          set({
            ...f,
            [field]: value,
            ...(field === "topic" ? { subtopic: "" } : {}),
          }),
      }),
    });
  }
  return s.jsxs("div", {
    className: "simple-filters",
    children: [
      s.jsx(Zt, {
        label: "章节",
        items: [["", "全部章节"], ...bank.chapters.map((c) => [c.id, c.title])],
        value: f.chapter || "",
        onChange: (chapter) => set({ ...f, chapter, topic: "", subtopic: "" }),
      }),
      s.jsx(Zt, {
        label: "题型",
        items: [["", "全部题型"], ...Object.entries(Da)],
        value: f.type || "",
        onChange: (type) => set({ ...f, type }),
      }),
      core &&
        topicPicker(
          "大专题",
          "topic",
          scope.map((q) => q.tags[0]),
        ),
      core &&
        topicPicker(
          "子专题",
          "subtopic",
          scope
            .filter((q) => !f.topic || q.tags[0] === f.topic)
            .map((q) => q.tags[1]),
        ),
    ],
  });
}
function FI({ b: bank, s: session, begin }) {
  const [filter, set] = T.useState({
    chapter: session.f?.chapter || "",
    type: session.f?.type || "",
    topic: session.f?.topic || "",
    subtopic: session.f?.subtopic || "",
  });
  const matches = mu(bank, filter);
  return s.jsxs("div", {
    className: "stack",
    children: [
      s.jsx(SimpleFilters, { bank, f: filter, set }),
      s.jsx("p", {
        className: "muted",
        children:
          "共 " +
          matches.length +
          " 题 · 已答 " +
          matches.filter((q) => bank.states.has(q.id)).length +
          " 题",
      }),
      s.jsx("button", {
        className: "btn primary",
        disabled: !matches.length,
        onClick: () => begin("order", filter),
        children: "继续练习",
      }),
      s.jsx("button", {
        className: "btn",
        onClick: () => begin("order", {}),
        children: "全部题目",
      }),
    ],
  });
}

function GI({ b: e, today: t, run: a, open: l }) {
  let n = t.length;
  return (0, s.jsxs)("section", {
    className: "card goal",
    children: [
      (0, s.jsxs)("div", {
        className: "illustration",
        children: [
          s.jsx("button", { onClick: () => l("sheet"), children: "题库进度" }),

          (0, s.jsxs)("div", {
            className: "big",
            children: [
              (0, s.jsx)("strong", { children: e.states.size }),
              (0, s.jsx)("span", { children: "/" }),
              e.questions.length,
              " 题",
            ],
          }),
          (0, s.jsx)("div", {
            className: "track",
            children: (0, s.jsx)("i", {
              style: {
                width:
                  Math.min(100, (e.states.size / e.questions.length) * 100) +
                  "%",
              },
            }),
          }),
        ],
      }),
      (0, s.jsxs)("div", {
        className: "dailydata",
        children: [
          (0, s.jsxs)("div", {
            children: [
              (0, s.jsx)("span", {
                children: "今日正确率",
              }),
              (0, s.jsx)("strong", {
                children: on(t.filter((i) => i.correct).length, n),
              }),
            ],
          }),
          (0, s.jsxs)("div", {
            children: [
              (0, s.jsx)("span", { children: "连续答对" }),
              (0, s.jsxs)("strong", {
                children: [a, " ", (0, s.jsx)("small", { children: "题" })],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Rx({ s: e, jump: t }) {
  let a = e.queue;
  const [page, setPage] = T.useState(Math.floor(e.index / 50));
  T.useEffect(() => setPage(Math.floor(e.index / 50)), [e.index, e.id]);
  const start = page * 50;
  return (0, s.jsxs)("section", {
    className: "card sheet",
    children: [
      (0, s.jsxs)("div", {
        className: "row between",
        children: [
          (0, s.jsx)("h3", { children: "答题卡" }),
          (0, s.jsxs)("span", {
            className: "muted",
            children: [
              (0, s.jsx)("b", { children: Object.keys(e.answered).length }),
              " / ",
              a.length,
            ],
          }),
        ],
      }),
      a.length > 50 &&
        s.jsxs("div", {
          className: "row between pager",
          children: [
            s.jsx("button", {
              className: "link",
              disabled: !page,
              onClick: () => setPage(page - 1),
              children: "上一页",
            }),
            s.jsx("select", {
              "aria-label": "答题卡范围",
              value: page,
              onChange: (ev) => setPage(+ev.target.value),
              children: Array.from(
                { length: Math.ceil(a.length / 50) },
                (_, j) =>
                  s.jsx(
                    "option",
                    {
                      value: j,
                      children:
                        j * 50 + 1 + " – " + Math.min(a.length, j * 50 + 50),
                    },
                    j,
                  ),
              ),
            }),
            s.jsx("button", {
              className: "link",
              disabled: start + 50 >= a.length,
              onClick: () => setPage(page + 1),
              children: "下一页",
            }),
          ],
        }),
      (0, s.jsx)("div", {
        key: start,
        className: "squares",
        children: a.slice(start, start + 50).map((l, offset) => {
          const n = start + offset;
          let i = e.answered[l];
          return (0, s.jsx)(
            "button",
            {
              onClick: () => t(n),
              className:
                (i ? (i.correct ? "right" : "miss") : "") +
                (n === e.index ? " current" : ""),
              "aria-label":
                "第 " +
                (n + 1) +
                " 题" +
                (i ? (i.correct ? "，答对" : "，答错") : "，未答"),
              "aria-current": n === e.index ? "step" : void 0,
              children: n + 1,
            },
            l,
          );
        }),
      }),
      (0, s.jsxs)("div", {
        className: "legend",
        children: [
          (0, s.jsxs)("span", {
            children: [(0, s.jsx)("i", { className: "right" }), "正确"],
          }),
          (0, s.jsxs)("span", {
            children: [(0, s.jsx)("i", { className: "miss" }), "错误"],
          }),
          (0, s.jsxs)("span", {
            children: [(0, s.jsx)("i", {}), "未答"],
          }),
        ],
      }),
    ],
  });
}
function _I({ value: e }) {
  return e
    ? (0, s.jsx)("div", {
        className: "explain",
        children: e
          .split(/\n+(?=【(?:选项辨析|答题技巧|速记|待核)】)/)
          .map((t, a) => {
            let l = t.match(/^【(选项辨析|答题技巧|速记|待核)】/);
            return (0, s.jsxs)(
              "div",
              {
                className:
                  "why " +
                  (l?.[1] === "答题技巧"
                    ? "skilltip"
                    : l?.[1] === "待核"
                      ? "pending-check"
                      : ""),
                children: [
                  (0, s.jsx)("b", { children: l?.[1] || "解析" }),
                  (0, s.jsx)("p", {
                    children: t.slice(l?.[0].length || 0).trim(),
                  }),
                ],
              },
              a,
            );
          }),
      })
    : (0, s.jsx)("div", {
        className: "explain",
        children: "原题库未提供解析",
      });
}
function PI({
  b: e,
  s: t,
  q: a,
  favorite: l,
  open: n,
  answer: i,
  next: d,
  jump: u,
  select: o,
  again: m,
}) {
  let g = (0, T.useRef)(null);
  (0, T.useEffect)(() => {
    let r = g.current;
    if (!r) return;
    let c = requestAnimationFrame(() => {
      let x = window.matchMedia("(max-width:780px)").matches ? 92 : 25,
        y = r.getBoundingClientRect(),
        D = Math.min(y.top - 15, y.bottom + 95 + x - window.innerHeight);
      D > 0 &&
        window.scrollBy({
          top: D,
          behavior: window.matchMedia("(prefers-reduced-motion:reduce)").matches
            ? "instant"
            : "smooth",
        });
    });
    return () => cancelAnimationFrame(c);
  }, [t.answered[a.id]?.id]);
  let f = t.answered[a.id],
    I = a.type === "multiple",
    L = f ? f.selected : t.selected,
    h = t.index === t.queue.length - 1,
    A = Object.keys(t.answered).length === t.queue.length;
  return (0, s.jsxs)("article", {
    className: "card question",
    children: [
      (0, s.jsxs)("div", {
        className: "row between",
        children: [
          (0, s.jsxs)("div", {
            className: "row qmeta wrap",
            children: [
              (0, s.jsx)("span", { className: "type", children: Da[a.type] }),
              (0, s.jsx)("span", { children: fr(e, a) }),
              (0, s.jsx)("span", { className: "sep" }),
              "第 ",
              a.sourceNumber,
              " 题",
            ],
          }),
          (0, s.jsxs)("div", {
            className: "row tools",
            children: [
              s.jsx(LearnButton,{point:studyFor(e,a),open:n}),
              (0, s.jsx)(xr, { on: () => l(a), active: e.fav.has(a.id) }),
              (0, s.jsx)("button", {
                className: "icon",
                title: "编辑题目",
                "aria-label": "编辑题目",
                onClick: () => n("edit", a),
                children: (0, s.jsx)(Ne, { size: 20 }),
              }),
            ],
          }),
        ],
      }),
      e.id === coreBank.id &&
        a.tags.some((t) => t.includes("待核")) &&
        s.jsx("div", {
          className: "pending-check",
          children: "参考答案待核 · 请以教材和老师讲解为准",
        }),
      (0, s.jsx)("h2", { className: "stem", children: a.stem }),
      (0, s.jsx)("div", {
        className: "options",
        children: a.options.map((r, c) => {
          let x = L.includes(r.id),
            y = a.answerOptionIds.includes(r.id);
          return (0, s.jsxs)(
            "button",
            {
              disabled: !!f,
              "aria-pressed": x,
              className:
                "option " +
                (f
                  ? y
                    ? "correct"
                    : x
                      ? "incorrect"
                      : ""
                  : x
                    ? "selected"
                    : ""),
              onClick: () => o(r.id),
              children: [
                (0, s.jsx)("span", {
                  className: "letter " + (I ? "multi" : ""),
                  children: Sa[c],
                }),
                (0, s.jsx)("span", { children: r.text }),
                f &&
                  y &&
                  (0, s.jsxs)("span", {
                    className: "resulticon",
                    children: [I && !x && "漏选", (0, s.jsx)($a, { size: 20 })],
                  }),
                f && !y && x && (0, s.jsx)(ll, { className: "resulticon" }),
              ],
            },
            r.id,
          );
        }),
      }),
      f &&
        (0, s.jsxs)("section", {
          ref: g,
          "aria-live": "polite",
          className: "feedback " + (f.correct ? "pos" : "neg"),
          children: [
            (0, s.jsxs)("div", {
              className: "row wrap between",
              children: [
                (0, s.jsxs)("strong", {
                  className: "row",
                  children: [
                    f.correct ? (0, s.jsx)(_t, {}) : (0, s.jsx)(Pt, {}),
                    f.correct
                      ? "回答正确"
                      : f.selected.length
                        ? "回答错误"
                        : "已查看答案",
                  ],
                }),
                (0, s.jsxs)("span", {
                  children: [
                    "参考答案 ",
                    (0, s.jsx)("b", { children: f.key }),
                    "　你的答案 ",
                    (0, s.jsx)("b", {
                      children: f.letters || "未作答",
                    }),
                  ],
                }),
              ],
            }),
            !f.correct && s.jsx(LearnButton,{point:studyFor(e,a),open:n,inline:true}),
            (0, s.jsx)(_I, { value: a.explanation }),
            (0, s.jsxs)("div", {
              className: "row wrap between",
              children: [
                (0, s.jsx)("span", {
                  className: "muted",
                  children: a.tags.map((r) => "# " + r).join("　"),
                }),
                (0, s.jsx)("span", {
                  className: "muted",
                  children: f.correct ? "" : "已加入错题本",
                }),
              ],
            }),
          ],
        }),
      (0, s.jsxs)("div", {
        className: "qfoot",
        children: [
          (0, s.jsx)("button", {
            className: "btn",
            disabled: !t.index,
            onClick: () => u(t.index - 1),
            children: "上一题",
          }),
          f
            ? (0, s.jsxs)("button", {
                className: "textbtn",
                onClick: m,
                children: [(0, s.jsx)(nn, { size: 17 }), "再练一次"],
              })
            : (0, s.jsxs)("button", {
                className: "textbtn revealAnswer",
                onClick: () => i([]),
                title: "查看答案，将按不会记录",
                children: [(0, s.jsx)(yi, { size: 18 }), "不会"],
              }),
          I && !f
            ? (0, s.jsx)("button", {
                className: "btn primary",
                disabled: !L.length,
                onClick: () => i(L),
                children: "提交答案",
              })
            : (0, s.jsx)("button", {
                className: "btn primary",
                onClick: d,
                children: A && h ? "练习结果" : h ? "完成练习" : "下一题",
              }),
        ],
      }),
    ],
  });
}
function XI({ children }) {
  return children;
}

function gr({ owner: e, embedded: t = null, signIn: a = "" }) {
  let l = Nx(e, t),
    [n, i] = (0, T.useState)(null),
    [d, u] = (0, T.useState)(!1),
    [o, m, p] = kx(e),
    [g, f] = (0, T.useState)(""),
    [I, L] = (0, T.useState)(0),
    [h, A] = (0, T.useState)(""),
    [r, c] = (0, T.useState)(null),
    [x, y] = (0, T.useState)(""),
    [D, N] = (0, T.useState)(""),
    [B, O] = (0, T.useState)(null),
    [R, F] = (0, T.useState)(Date.now()),
    [ve, rn] = (0, T.useState)(!1),
    Na = "recall-" + e + "-",
    Iu = (0, T.useRef)(!1);
  ((0, T.useEffect)(() => {
    (f(cr(Na + "course", "")),
      t
        ? i(t)
        : fetch("/mayuan.json?v=3", { cache: "no-cache" })
            .then((J) => J.json())
            .then(i)
            .catch(() => u(!0)));
    let b = () => F(Date.now()),
      v = setInterval(b, 15e3);
    return (
      document.addEventListener("visibilitychange", b),
      () => {
        (clearInterval(v), document.removeEventListener("visibilitychange", b));
      }
    );
  }, [Na]),
    (0, T.useEffect)(() => {
      if (!x) return;
      let b = setTimeout(() => y(""), 2200);
      return () => clearTimeout(b);
    }, [x]));
  let dl = (0, T.useMemo)(() => (n && o ? Lx(n, o) : null), [n, o]),
    k = dl?.get(g) || dl?.get(n?.id),
    yu = Na + "round-" + k?.id,
    hu = (0, T.useMemo)(() => {
      if (!k) return null;
      return restorePractice(k, cr(yu));
    }, [k?.id]),
    w = (0, T.useMemo)(() => {
      if (!k || !hu) return null;
      let b = B?.bank === k.id ? B : hu;
      (!b.queue.length || b.queue.some((xe) => !k.map.has(xe))) && (b = Mi(k));
      let v = { ...b.answered };
      if (b.mode === "order") {
        const ids = new Set(b.queue);
        for (const ans of k.history)
          if (ids.has(ans.qid) && b.retry !== ans.qid) v[ans.qid] = ans;
      }
      for (let xe in v)
        (!k.map.has(xe) || v[xe].version !== Ke(k.map.get(xe))) && delete v[xe];
      let J = k.map.get(b.queue[b.index]);
      return {
        ...b,
        answered: v,
        selected:
          b.pickedVersion && b.pickedVersion !== Ke(J) ? [] : b.selected,
      };
    }, [hu, k, B]),
    ne = k?.map.get(w?.queue[w.index]),
    va = ne && w.answered[ne.id];
  if (
    ((0, T.useEffect)(() => {
      ((Iu.current = !1),
        w && gu(yu, w),
        w?.mode === "order" && gu(yu + "-normal", { ...w, answered: {} }));
    }, [w, yu]),
    (0, T.useEffect)(() => {
      function b(v) {
        if (document.getElementById("setup").open || h === "learn") return;
        if (v.key === "Enter" && v.target.closest?.(".learnBtn, .learnInline")) return;
        if (v.key === "Escape") {
          (N(""), h || rn(!1));
          return;
        }
        v.ctrlKey ||
          v.altKey ||
          v.metaKey ||
          v.repeat ||
          h ||
          D ||
          document.getElementById("setup").open ||
          I ||
          !ne ||
          /INPUT|SELECT|TEXTAREA/.test(v.target.tagName) ||
          (v.key === "Enter" &&
            (v.preventDefault(),
            !va && ne.type === "multiple"
              ? w.selected.length && Au(w.selected)
              : Cr()),
          !va &&
            /^[1-9]$/.test(v.key) &&
            ne.options[+v.key - 1] &&
            Ar(ne.options[+v.key - 1].id),
          v.key.toLowerCase() === "f" && Ti(ne));
      }
      return (
        window.addEventListener("keydown", b),
        () => window.removeEventListener("keydown", b)
      );
    }),
    d)
  )
    return (0, s.jsxs)("div", {
      className: "loading",
      children: [
        "题库载入失败",
        (0, s.jsx)("button", {
          className: "link",
          onClick: () => location.reload(),
          children: "重试",
        }),
      ],
    });
  if (!ne)
    return (0, s.jsxs)("div", {
      className: "loading",
      children: [
        (0, s.jsx)("img", {
          alt: "",
          src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NCA0NCIgZmlsbD0ibm9uZSI+CjxyZWN0IHg9IjEiIHk9IjEwIiB3aWR0aD0iMjgiIGhlaWdodD0iMzEiIHJ4PSI3IiB0cmFuc2Zvcm09InJvdGF0ZSgtMTIgMSAxMCkiIGZpbGw9IiM5M2I3ZmYiLz4KPHJlY3QgeD0iMTMiIHk9IjMiIHdpZHRoPSIyOCIgaGVpZ2h0PSIzNCIgcng9IjcuNCIgdHJhbnNmb3JtPSJyb3RhdGUoOSAxMyAzKSIgZmlsbD0iIzM1NjVmNSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIxLjc1Ii8+CjxwYXRoIGQ9Im0xOCAyMSA0LjUgNUwzMiAxNyIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K",
        }),
        "正在载入题库…",
      ],
    });
  let yr = k.history.filter((b) => Xt(b.time) === Xt(R)),
    hr = 0;
  for (let b = k.history.length - 1; b >= 0 && k.history[b].correct; b--) hr++;
  let Hx = wa(k, "wrong", {}).length,
    Ex = Hx,
    Fx = bx(k.all, R),
    Gx = Object.values(w.f || {}).some(Boolean);
  function Ma() {
    (A(""), N(""));
  }
  function Qt(b) {
    (Ma(), L(b), rn(!1), window.scrollTo(0, 0));
  }
  function Be(b, v) {
    if ((b === "edit" && c(v), b === "practice")) {
      Qt(0);
      return;
    }
    (N(""), A(b));
  }
  function Cu(b) {
    (f(b), gu(Na + "course", b), O(null), Qt(0));
  }
  function st(b = "order", v = {}, J = null) {
    const Ee = Mi(k, b, v, J);
    if (b === "order") {
      const prior = cr(yu + "-normal");
      if (
        prior &&
        prior.queue.length === Ee.queue.length &&
        prior.queue.every((id, i) => id === Ee.queue[i])
      )
        Ee.index = prior.index;
    }

    if (!Ee.queue.length) {
      y("没有匹配的题目");
      return;
    }
    (O(Ee), Qt(0));
  }
  function cn(b) {
    (O({ ...w, retry: null, index: b, selected: [] }),
      Ma(),
      window.scrollTo({ top: 0, behavior: "instant" }));
  }
  function Cr() {
    if (w.index + 1 < w.queue.length) {
      cn(w.index + 1);
      return;
    }
    w.queue.findIndex((v) => !w.answered[v]) < 0
      ? Be("finish")
      : Be("unfinished");
  }
  function Ti(b) {
    let v = !k.fav.has(b.id);
    (m(ft("fav", k.id, { qid: b.id, value: v })),
      y(v ? "已加入我的收藏" : "已取消收藏"));
  }
  function Ar(b) {
    va ||
      (ne.type !== "multiple"
        ? Au([b])
        : O({
            ...w,
            pickedVersion: Ke(ne),
            selected: w.selected.includes(b)
              ? w.selected.filter((v) => v !== b)
              : [...w.selected, b],
          }));
  }
  function Au(b) {
    if (Iu.current || va) return;
    Iu.current = !0;
    let v = (xe) =>
        ne.options.map((Ee, ka) => (xe.includes(Ee.id) ? Sa[ka] : "")).join(""),
      J = ft("answer", k.id, {
        qid: ne.id,
        version: Ke(ne),
        stem: ne.stem,
        correct: Ax(ne, b),
        selected: b,
        letters: v(b),
        key: v(ne.answerOptionIds),
        session: w.id,
      });
    (m(J),
      F(Date.now()),
      O({
        ...w,
        retry: null,
        answered: { ...w.answered, [ne.id]: J },
        selected: [],
      }));
  }
  function _x() {
    let b = { ...w.answered };
    (delete b[ne.id],
      O({ ...w, retry: ne.id, answered: b, selected: [] }),
      window.scrollTo(0, 0));
  }

  function Xx(b) {
    (m(ft("edit", k.id, { q: b })), Ma(), y("已保存修改"));
  }
  function Vx({ events: b, rounds: v, active: J, added: xe }) {
    b.length && m(b);
    for (let [Ee, ka] of v) gu(Na + "round-" + Ee, ka);
    (Cu(J),
      O(
        v.has(J)
          ? dl.get(J)
            ? restorePractice(dl.get(J), v.get(J))
            : v.get(J)
          : null,
      ),
      y("备份已合并，新增 " + xe + " 条作答"));
  }
  function Zx(b) {
    (m(pu(b)),
      gu(Na + "round-" + b.id, null),
      Cu(b.id),
      O(Mi({ ...b, states: new Map(), goal: dl.get(b.id)?.goal || 20 })),
      y("已导入 " + b.questions.length + " 道题"));
  }
  let fn = w.queue.filter((b) => w.answered[b] && !w.answered[b].correct),
    pn = Object.keys(w.answered).length,
    Qx = (b) =>
      (0, s.jsxs)(
        "button",
        {
          className: "courseItem",
          onClick: () => Cu(b.id),
          children: [
            (0, s.jsxs)("span", {
              children: [
                b.id === qx.id ? "马克思主义基本原理 · 完整版" : b.title,
                (0, s.jsxs)("small", {
                  children: [
                    "已练 ",
                    b.states.size,
                    " / ",
                    b.questions.length,
                    " 题",
                    b.id === coreBank.id ? " · 34 个专题" : "",
                  ],
                }),
              ],
            }),
            k.id === b.id && (0, s.jsx)($a, { size: 19 }),
          ],
        },
        b.id,
      ),
    Yx = {
      edit: "编辑题目",
      goal: "学习设置",
      filter: "筛选题目",
      sheet: "答题卡",
      import: "导入题库",
      finish: "练习结果",
      unfinished: "还有未答题目",
      bank: "切换题库",
    };

  return (0, s.jsxs)("div", {
    className: ve ? "focused" : "",
    children: [
      (0, s.jsx)("header", {
        children: (0, s.jsxs)("div", {
          className: "shell navbar",
          children: [
            (0, s.jsxs)("button", {
              className: "brand",
              onClick: () => Qt(0),
              children: [
                (0, s.jsx)("img", {
                  src: "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0NCA0NCIgZmlsbD0ibm9uZSI+CjxyZWN0IHg9IjEiIHk9IjEwIiB3aWR0aD0iMjgiIGhlaWdodD0iMzEiIHJ4PSI3IiB0cmFuc2Zvcm09InJvdGF0ZSgtMTIgMSAxMCkiIGZpbGw9IiM5M2I3ZmYiLz4KPHJlY3QgeD0iMTMiIHk9IjMiIHdpZHRoPSIyOCIgaGVpZ2h0PSIzNCIgcng9IjcuNCIgdHJhbnNmb3JtPSJyb3RhdGUoOSAxMyAzKSIgZmlsbD0iIzM1NjVmNSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIxLjc1Ii8+CjxwYXRoIGQ9Im0xOCAyMSA0LjUgNUwzMiAxNyIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K",
                  alt: "",
                }),
                "Recall",
              ],
            }),
            (0, s.jsx)("nav", {
              children: TI.map(([b, v], J) =>
                (0, s.jsxs)(
                  "button",
                  {
                    className: I === J ? "active" : "",
                    onClick: () => Qt(J),
                    children: [
                      (0, s.jsx)(v, { size: 19 }),
                      (0, s.jsx)("span", {
                        className: "full",
                        children: [
                          "刷题练习",
                          "错题本",
                          "我的题库",
                          "学习统计",
                        ][J],
                      }),
                      (0, s.jsx)("span", { className: "short", children: b }),
                      J === 1 && Ex > 0 && (0, s.jsx)("i", {}),
                    ],
                  },
                  J,
                ),
              ),
            }),
            (0, s.jsxs)("div", {
              className: "row topactions",
              children: [
                !mobileApp.standalone && location.protocol !== "file:" &&
                  s.jsx("button", {
                    className: "phone-install",
                    onClick: mobileApp.show,
                    children: "安装应用",
                  }),
                (0, s.jsxs)("button", {
                  className: "flame",
                  onClick: () => Qt(3),
                  children: [
                    (0, s.jsx)(Ci, {
                      size: 21,
                      fill: "#ff9443",
                      stroke: "#ff8529",
                    }),
                    "连续 ",
                    Fx,
                    " 天",
                  ],
                }),
                (0, s.jsx)("span", { className: "bar" }),
                (0, s.jsx)("button", {
                  className: "icon",
                  title: "学习设置",
                  "aria-label": "学习设置",
                  onClick: () => Be("goal"),
                  children: (0, s.jsx)(Si, {}),
                }),
              ],
            }),
          ],
        }),
      }),
      (0, s.jsxs)("main", {
        className: "shell",
        children: [
          (0, s.jsxs)("div", {
            className: "heading row between",
            children: [
              (0, s.jsxs)("button", {
                className: "title",
                title: "切换题库",
                "aria-label": "切换题库，当前为" + k.title,
                onClick: () => Be("bank"),
                children: [
                  (0, s.jsx)("h1", { children: k.title }),
                  (0, s.jsx)(el, { size: 21 }),
                ],
              }),
              !I &&
                (0, s.jsxs)("div", {
                  className: "row modes",
                  children: [
                    w.mode !== "order" &&
                      s.jsx("button", {
                        className: "toolbar",
                        onClick: () => {
                          O(restorePractice(k, cr(yu + "-normal")));
                          Qt(0);
                        },
                        children: "返回刷题",
                      }),

                    (0, s.jsxs)("button", {
                      "aria-label": "筛选题目",
                      className:
                        "toolbar pick-filter " + (Gx ? "filtered" : ""),
                      onClick: () => Be("filter"),
                      children: [(0, s.jsx)(wi, {}), "筛选"],
                    }),
                    (0, s.jsx)("button", {
                      className: "icon focus",
                      title: ve ? "退出专注" : "专注模式",
                      "aria-label": ve ? "退出专注" : "专注模式",
                      onClick: () => rn(!ve),
                      children: ve ? (0, s.jsx)(Li, {}) : (0, s.jsx)(bi, {}),
                    }),
                  ],
                }),
              I === 1 &&
                (0, s.jsx)("button", {
                  className: "btn compact",
                  onClick: () => Qt(0),
                  children: "返回练习",
                }),
            ],
          }),
          I === 0 &&
            (0, s.jsxs)(s.Fragment, {
              children: [
                (0, s.jsxs)("div", {
                  className: "mobilebar",
                  children: [
                    (0, s.jsxs)("button", {
                      onClick: () => Be("sheet"),
                      children: [
                        (0, s.jsx)(Oi, { size: 17 }),
                        "已答 " + pn + " 题",
                      ],
                    }),
                    (0, s.jsxs)("button", {
                      onClick: () => Be("sheet"),
                      children: [
                        (0, s.jsx)(Ba, { size: 17 }),
                        "答题卡 ",
                        w.index + 1,
                        " / ",
                        w.queue.length,
                      ],
                    }),
                  ],
                }),
                (0, s.jsxs)("div", {
                  className: "practice",
                  children: [
                    (0, s.jsxs)("div", {
                      className: "leftcol",
                      children: [
                        (0, s.jsx)(PI, {
                          b: k,
                          s: w,
                          q: ne,
                          favorite: Ti,
                          open: Be,
                          answer: Au,
                          next: Cr,
                          jump: cn,
                          select: Ar,
                          again: _x,
                        }),
                        (0, s.jsxs)("div", {
                          className: "shortcuts",
                          children: [
                            (0, s.jsxs)("span", {
                              children: [
                                [1, 2, 3, 4]
                                  .slice(0, ne.options.length)
                                  .map((b) =>
                                    (0, s.jsx)("kbd", { children: b }, b),
                                  ),
                                " 选择选项",
                              ],
                            }),
                            (0, s.jsxs)("span", {
                              children: [
                                (0, s.jsx)("kbd", { children: "Enter" }),
                                " ",
                                ne.type === "multiple" && !va
                                  ? "提交答案"
                                  : "下一题",
                              ],
                            }),
                            (0, s.jsxs)("span", {
                              children: [
                                (0, s.jsx)("kbd", { children: "F" }),
                                " 收藏",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, s.jsxs)("aside", {
                      children: [
                        (0, s.jsx)(GI, {
                          b: k,
                          today: yr,
                          run: hr,
                          open: Be,
                        }),
                        (0, s.jsx)(Rx, { s: w, jump: cn }),
                        (0, s.jsx)("div", {
                          className: "card quick",
                          children: [
                            ["错题本", tn, "red", Hx, "wrong"],
                            ["我的收藏", al, "gold", k.fav.size, "fav"],
                          ].map(([b, v, J, xe, Ee]) =>
                            (0, s.jsxs)(
                              "button",
                              {
                                onClick: () => {
                                  xe ? st(Ee) : Be(Ee);
                                },
                                children: [
                                  (0, s.jsx)(v, { className: J, size: 20 }),
                                  b,
                                  (0, s.jsx)("small", { children: xe }),
                                ],
                              },
                              Ee,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          I === 1 &&
            (0, s.jsx)(
              EI,
              { b: k, begin: st, now: R, favorite: Ti, open: Be },
              k.id,
            ),
          I === 2 &&
            (0, s.jsx)(zI, { b: k, open: Be, begin: st, favorite: Ti }, k.id),
          I === 3 && (0, s.jsx)(HI, { b: k, begin: st, now: R }, k.id),
          p.includes("等待") || p.includes("暂未")
            ? (0, s.jsx)("div", { className: "syncMsg", children: p })
            : null,
        ],
      }),
      h &&
        (0, s.jsxs)(
          RI,
          {
            title: h === "learn" ? "本题考点" : Yx[h] || (h === "wrong" ? "错题本" : "我的收藏"),
            close: Ma,
            wide: ["edit", "filter"].includes(h),
            children: [
              h === "bank" &&
                (0, s.jsxs)("div", {
                  className: "stack small",
                  children: [
                    [...dl.values()].map(Qx),
                    (0, s.jsxs)("button", {
                      className: "btn primary",
                      onClick: () => Be("import"),
                      children: [(0, s.jsx)(tl, {}), "导入题库"],
                    }),
                  ],
                }),
              h === "edit" &&
                (0, s.jsx)(qI, { b: k, q: r, save: Xx, close: Ma }),
              h === "goal" &&
                (0, s.jsx)(XI, {
                  b: k,
                  open: Be,
                  status: p,
                  children: (0, s.jsx)(vx, {
                    b: k,
                    banks: dl,
                    prefix: Na,
                    s: w,
                    download: pr,
                    get: cr,
                    log: o,
                    restore: Vx,
                    signIn: a,
                    offline: l,
                    owner: e,
                    status: p,
                  }),
                }),
              h === "learn" && s.jsx(LearnCard,{point:studyFor(k,ne),close:Ma,answered:!!va},ne.id),
              h === "sheet" && (0, s.jsx)(Rx, { s: w, jump: cn }),
              h === "filter" && (0, s.jsx)(FI, { b: k, s: w, begin: st }),
              h === "import" && (0, s.jsx)(UI, { banks: dl, save: Zx }),

              h === "unfinished" &&
                (0, s.jsxs)("div", {
                  className: "stack",
                  children: [
                    (0, s.jsxs)("p", {
                      children: [
                        "还有 ",
                        w.queue.length - pn,
                        " 道题未答。跳过的题目不会计入正确率。",
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: "actions",
                      children: [
                        (0, s.jsx)("button", {
                          className: "btn",
                          onClick: () => Be("finish"),
                          children: "查看结果",
                        }),
                        (0, s.jsx)("button", {
                          className: "btn primary",
                          onClick: () =>
                            cn(w.queue.findIndex((b) => !w.answered[b])),
                          children: "继续答题",
                        }),
                      ],
                    }),
                  ],
                }),
              h === "finish" &&
                (0, s.jsxs)("div", {
                  className: "stack",
                  children: [
                    (0, s.jsxs)("div", {
                      className: "summaryStats",
                      children: [
                        (0, s.jsx)("strong", {
                          children: on(pn - fn.length, pn),
                        }),
                        "正确率",
                      ],
                    }),
                    (0, s.jsxs)("p", {
                      className: "center",
                      children: [
                        "答对 ",
                        pn - fn.length,
                        " 题　答错 ",
                        fn.length,
                        " 题　未答 ",
                        w.queue.length - pn,
                        " 题",
                      ],
                    }),
                    s.jsx("button", {
                      className: "btn primary",
                      onClick: () => {
                        if (w.mode === "order") Qt(1);
                        else {
                          O(restorePractice(k, cr(yu + "-normal")));
                          Qt(0);
                        }
                      },
                      children: w.mode === "order" ? "查看错题本" : "返回刷题",
                    }),

                    !!fn.length &&
                      (0, s.jsx)("button", {
                        className: "btn",
                        onClick: () => st("wrong", {}, fn),
                        children: "重练错题",
                      }),
                  ],
                }),
              ["wrong", "fav"].includes(h) &&
                (0, s.jsx)(ki, {
                  label:
                    h === "wrong"
                      ? "答错的题目会自动加入错题本"
                      : "点击题目右上角的星标即可收藏",
                  action: "继续练习",
                  on: Ma,
                }),
            ],
          },
          h,
        ),
      x &&
        (0, s.jsx)("div", {
          role: "status",
          className: "toast",
          children: x,
        }),
    ],
  });
}
