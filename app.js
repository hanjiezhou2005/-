// Phone support for the portable Recall bundle. No external account or sync endpoint.
const mobileApp = (() => {
  const android = !!window.RecallAndroid;
  const standalone =
    android ||
    navigator.standalone ||
    matchMedia("(display-mode: standalone)").matches;
  let promptEvent;
  const ready = (async () => {
    if (android) return "已内置题库 · 可离线使用";
    if (location.protocol === "file:") return "离线文件已载入";
    try {
      await navigator.serviceWorker.register("./sw.js", {
        scope: "./",
        updateViaCache: "none",
      });
      await navigator.serviceWorker.ready;
      if (await caches.match(new URL("./", location.href)))
        return "离线就绪 · 可断网重新打开";
    } catch {}
    return "离线缓存不可用，请下载离线版";
  })();
  const panel = document.getElementById("setup");
  const install = panel.querySelector("#prompt");
  ready.then((v) => (panel.querySelector("output").textContent = v));
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    promptEvent = e;
    install.hidden = false;
  });
  install.onclick = async () => {
    const event = promptEvent;
    install.hidden = true;
    promptEvent = null;
    if (event) await event.prompt();
  };
  window.addEventListener("appinstalled", () => panel.close());
  document.addEventListener(
    "pointerdown",
    () => navigator.storage?.persist?.().catch(() => {}),
    { once: true },
  );
  function show() {
    panel.showModal();
  }
  function back() {
    if (panel.open) {
      panel.close();
      return true;
    }
    const close = document.querySelector(".dialogHead button");
    if (close) {
      close.click();
      return true;
    }
    const first = document.querySelector("nav button");
    if (first && !first.classList.contains("active")) {
      first.click();
      return true;
    }
    return false;
  }
  // Hold a local restore point separate from the live event database.
  async function snapshot(value) {
    const db = await new Promise((resolve, reject) => {
      const req = indexedDB.open("recall-snapshots", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("copies");
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction("copies", value ? "readwrite" : "readonly");
        const store = tx.objectStore("copies");
        const req = value
          ? store.put(value, "previous")
          : store.get("previous");
        tx.oncomplete = () => resolve(req.result);
        tx.onabort = () => reject(tx.error);
      });
    } finally {
      db.close();
    }
  }
  return { android, standalone, ready, show, back, snapshot };
})();
