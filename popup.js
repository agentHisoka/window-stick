// Works in Chrome, Edge, Brave, Opera (chrome.*) and Firefox (browser.*)
const api = globalThis.browser ?? globalThis.chrome;

const getSessions = async () => (await api.storage.local.get("sessions")).sessions || [];
const setSessions = (sessions) => api.storage.local.set({ sessions });
const justClosed = new Set(); // window ids we just closed (browser may still list them for a moment)
const restorable = (url) => /^https?:|^file:|^ftp:/.test(url || "");

function el(tag, props = {}, ...children) {
  const e = Object.assign(document.createElement(tag), props);
  children.forEach((c) => e.append(c));
  return e;
}

async function stashWindow(win, name) {
  const tabs = win.tabs
    .filter((t) => restorable(t.url))
    .map((t) => ({ url: t.url, title: t.title || t.url, pinned: t.pinned }));
  if (!tabs.length) return alert("No restorable tabs in this window.");
  const sessions = await getSessions();
  sessions.unshift({
    id: crypto.randomUUID(),
    name: name || tabs[0].title.slice(0, 40),
    date: Date.now(),
    tabs,
  });
  await setSessions(sessions);
  justClosed.add(win.id);
  render(); // update the lists right away
  await api.windows.remove(win.id); // close only after saving succeeded
  render();
}

async function restoreSession(session, keep) {
  await api.windows.create({ url: session.tabs.map((t) => t.url) });
  if (!keep) {
    await setSessions((await getSessions()).filter((s) => s.id !== session.id));
  }
  render();
}

async function render() {
  const current = await api.windows.getCurrent();
  const all = await api.windows.getAll({ populate: true, windowTypes: ["normal"] });
  const others = all.filter((w) => w.id !== current.id && !justClosed.has(w.id));

  const wBox = document.getElementById("windows");
  wBox.replaceChildren();
  if (!others.length) wBox.append(el("div", { className: "empty", textContent: "No other windows." }));
  others.forEach((w, i) => {
    const input = el("input", { placeholder: `Window ${i + 1} name (optional)` });
    const btn = el("button", { textContent: `Stash ${w.tabs.length} tabs & close` });
    btn.onclick = () => stashWindow(w, input.value.trim());
    wBox.append(el("div", { className: "row" }, input, btn));
  });

  const sBox = document.getElementById("saved");
  sBox.replaceChildren();
  const sessions = await getSessions();
  if (!sessions.length) sBox.append(el("div", { className: "empty", textContent: "Nothing saved yet." }));
  sessions.forEach((s) => {
    const info = el("div", { className: "info" },
      el("div", { className: "name", textContent: s.name, title: s.tabs.map((t) => t.title).join("\n") }),
      el("div", { className: "meta", textContent: `${s.tabs.length} tabs · ${new Date(s.date).toLocaleString()}` }));
    const open = el("button", { textContent: "Restore", title: "Open and remove from saved" });
    open.onclick = () => restoreSession(s, false);
    const copy = el("button", { textContent: "Open (keep)", title: "Open but keep the saved copy" });
    copy.onclick = () => restoreSession(s, true);
    const del = el("button", { textContent: "✕", title: "Delete" });
    let armed = false, timer;
    del.onclick = async () => {
      if (!armed) { // first click: ask for confirmation
        armed = true;
        del.textContent = "Sure?";
        del.style.cssText = "background:#dc2626;color:#fff;border-color:#dc2626";
        timer = setTimeout(() => { armed = false; del.textContent = "✕"; del.style.cssText = ""; }, 3000);
        return;
      }
      clearTimeout(timer); // second click: really delete
      await setSessions((await getSessions()).filter((x) => x.id !== s.id));
      render();
    };
    sBox.append(el("div", { className: "row" }, info, open, copy, del));
  });
}

render();
api.windows.onRemoved.addListener(render); // refresh when any window closes
