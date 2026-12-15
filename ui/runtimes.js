"use strict";

// The "Runtimes" card of the System page (src/runtimes.rs: list_runtimes, start_runtime_install,
// start_runtime_delete, open_runtime_link): the graphics files beside larp, compared with their
// makers' official ones. Missing or different files can be fetched again; SDL3 and Streamline,
// which larp does not bring, can be added and removed. Loaded by refreshSysCheck() (syscheck.js);
// the jobs use the job panel (source.js) through startExtraJob (mods.js).

const RT = { info: null, error: "", busy: false };

const RT_STATE = {
  verified: ["ok", "rt.verified"],
  // not a fault by itself: a newer larp brings newer files than this launcher knows
  different: ["", "rt.different"],
  missing: ["warn", "rt.missing"],
};

async function loadRuntimes() {
  if (!app.installed) {
    RT.info = null;
    RT.error = "";
    renderRuntimes();
    return;
  }
  if (RT.busy) return;
  RT.busy = true;
  renderRuntimes();
  try {
    RT.info = await invoke("list_runtimes");
    RT.error = "";
  } catch (e) {
    RT.info = null;
    RT.error = errText(e);
  } finally {
    RT.busy = false;
  }
  renderRuntimes();
}

const rtSize = (bytes) => `${new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: bytes < 1e7 ? 1 : 0 }).format(bytes / 1e6)} MB`;

function rtButton(cls, key, act, r) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = cls;
  b.dataset.rtAct = act;
  b.dataset.rtId = r.id;
  setI18n(b, key);
  b.setAttribute("aria-label", `${r.name}: ${b.textContent}`);
  return b;
}

// name, text, state pill, what is wrong and the buttons of one row
function rtRow({ name, version, textKey, pill, problem, buttons }) {
  const li = document.createElement("li");
  li.className = "rt-row";
  const main = document.createElement("div");
  main.className = "rt-main";
  const head = document.createElement("div");
  head.className = "rt-name";
  const strong = document.createElement("strong");
  setRaw(strong, name);
  head.append(strong);
  if (version) {
    const v = document.createElement("span");
    v.className = "muted small";
    setRaw(v, version);
    head.append(v);
  }
  const p = document.createElement("span");
  p.className = `rebar-pill ${pill[0]}`;
  setI18n(p, pill[1]);
  head.append(p);
  const text = document.createElement("div");
  text.className = "muted small";
  setI18n(text, textKey);
  main.append(head, text);
  for (const [key, params] of problem) {
    const why = document.createElement("div");
    why.className = "small rt-problem";
    setI18n(why, key, params);
    main.append(why);
  }
  const acts = document.createElement("div");
  acts.className = "rt-actions";
  acts.append(...buttons);
  li.append(main, acts);
  return li;
}

function rtRuntimeRow(r) {
  const optional = !r.included && !r.removable;
  const problem = [];
  // all files of an optional runtime missing: that is simply "not installed"
  if (r.missing.length && !optional) problem.push(["rt.missing_files", { files: r.missing.join(", ") }]);
  if (r.different.length) problem.push(["rt.different_files", { files: r.different.join(", "), version: r.version }]);
  const buttons = [];
  if (r.state !== "verified") {
    const label = optional ? "rt.install" : r.state === "different" ? "rt.replace" : "rt.repair";
    const b = rtButton(r.included && r.state === "missing" ? "btn small-btn primary" : "btn small-btn", label, "install", r);
    b.title = t("rt.download", { size: rtSize(r.download) });
    buttons.push(b);
  }
  if (r.removable) buttons.push(rtButton("link", "rt.remove", "remove", r));
  buttons.push(rtButton("link", "rt.page", "page", r));
  return rtRow({
    name: r.name,
    version: r.version,
    textKey: `rt.text.${r.id}`,
    pill: optional ? ["", "rt.not_installed"] : RT_STATE[r.state],
    problem,
    buttons,
  });
}

function renderRuntimes() {
  const info = RT.info;
  $("runtimes").classList.toggle("hidden", !app.installed);
  $("runtimes-recheck").disabled = RT.busy;
  setRaw($("runtimes-error"), RT.error);
  setRaw($("runtimes-dir"), app.os === "linux" ? "bin/" : "bin\\");
  const pill = $("runtimes-pill");
  // a missing file counts; another version and what is optional do not
  const bad = info ? info.runtimes.filter((r) => r.state === "missing" && (r.included || r.removable)).length : 0;
  const [level, key] = RT.busy ? ["busy", "rt.checking"] : !info ? ["warn", "rt.unknown"] : bad ? ["warn", "rt.attention"] : ["ok", "rt.all_ok"];
  pill.className = `rebar-pill ${level}`;
  setI18n(pill, key);
  if (!info) {
    $("runtimes-body").replaceChildren();
    return;
  }
  // the focus stays on the button it was on
  const focus = document.activeElement && document.activeElement.dataset.rtAct ? { ...document.activeElement.dataset } : null;
  const groups = [
    ["rt.group_recommended", info.runtimes.filter((r) => r.recommended).map(rtRuntimeRow)],
    ["rt.group_optional", info.runtimes.filter((r) => !r.recommended).map(rtRuntimeRow)],
  ];
  // the MFG Unlocker is a mod: it is installed on the Mods page
  if (app.hw && app.hw.vendor === "nvidia") {
    const mfg = { id: "mfg-unlocker", name: "MFG Unlocker" };
    groups[1][1].push(rtRow({
      name: mfg.name,
      textKey: "rt.text.mfg",
      pill: info.mfg_unlocker ? ["ok", "rt.installed"] : ["", "rt.not_installed"],
      problem: [],
      buttons: [rtButton("link", "rt.to_mods", "mods", mfg)],
    }));
  }
  $("runtimes-body").replaceChildren(...groups.filter(([, rows]) => rows.length).flatMap(([title, rows]) => {
    const h = document.createElement("h3");
    h.className = "rt-group";
    setI18n(h, title);
    const ul = document.createElement("ul");
    ul.className = "rt-rows";
    ul.append(...rows);
    return [h, ul];
  }));
  if (focus) {
    const b = $("runtimes-body").querySelector(`[data-rt-id="${focus.rtId}"][data-rt-act="${focus.rtAct}"]`);
    if (b) b.focus({ preventScroll: true });
  }
  runtimesRunState();
  renderReadyRow(); // prepare.js
}

// Blocks the job buttons while larp or a job runs.
function runtimesRunState() {
  const block = runBlock();
  for (const b of $("runtimes-body").querySelectorAll('[data-rt-act="install"], [data-rt-act="remove"]')) {
    setBlocked(b, null, block);
    if (b.dataset.rtAct === "remove") continue;
    const r = RT.info && RT.info.runtimes.find((x) => x.id === b.dataset.rtId);
    if (r) b.title = block ? t(block[0]) : t("rt.download", { size: rtSize(r.download) });
  }
}

async function rtClick(e) {
  const b = e.target.closest("[data-rt-act]");
  if (!b || isBlocked(b)) return;
  const act = b.dataset.rtAct;
  if (act === "mods") return showPage("mods", { focus: true });
  if (act === "page") return invoke("open_runtime_link", { id: b.dataset.rtId }).catch((err) => toast(errText(err), true));
  const r = RT.info && RT.info.runtimes.find((x) => x.id === b.dataset.rtId);
  if (!r || runBlock()) return;
  if (act === "install") {
    startExtraJob("start_runtime_install", { id: r.id }, ["job.mod_install", { name: r.name, tag: r.version }]);
  } else if (act === "remove" && !SRC.confirm) {
    if (!(await confirmDialog("rt.remove_title", "rt.remove_text", "rt.remove", { name: r.name }))) return;
    if (runBlock()) return; // something started while the dialog was open
    startExtraJob("start_runtime_delete", { id: r.id }, ["job.mod_delete", { name: r.name }]);
  }
}

function initRuntimes() {
  if (!window.__TAURI__ || !window.__TAURI__.core) return;
  $("runtimes-recheck").addEventListener("click", loadRuntimes);
  $("runtimes-body").addEventListener("click", rtClick);
  $("runtimes-open").addEventListener("click", () => invoke("open_install_folder").catch((e) => toast(errText(e), true)));
  // a language switch: the sizes and labels built from other texts are rebuilt
  new MutationObserver(() => {
    if (!RT.busy) renderRuntimes();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initRuntimes);
else setTimeout(initRuntimes);
