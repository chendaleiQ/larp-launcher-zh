"use strict";

// The screen the game opens on and its output size (Start page; src/screen.rs: screens,
// screen_set). Shown on Windows with more than one screen, or while the chosen one is not
// connected. Nothing here writes larp's settings: the size counts for starts on that screen.

const SCREEN = {
  list: [], // [{ id, name, width, height, primary, hdr_on, sizes, auto }]
  chosen: null, // { id, name, resolution? } or null: automatic
};

const screenSame = (a, b) => a.toLowerCase() === b.toLowerCase();
const screenName = (s) => s.name || t("screen.unnamed");
const screenNow = () => SCREEN.chosen && SCREEN.list.find((s) => screenSame(s.id, SCREEN.chosen.id));

function screenOption(value, text) {
  const o = document.createElement("option");
  o.value = value;
  o.textContent = text;
  return o;
}

function renderScreen() {
  const { list, chosen } = SCREEN;
  const now = screenNow();
  $("screen-block").classList.toggle("hidden", list.length < 2 && !(chosen && !now));

  const sel = $("screen-select");
  sel.replaceChildren(screenOption("", t("screen.auto")));
  for (const s of list) {
    const text = `${screenName(s)} · ${s.width}x${s.height}`;
    sel.append(screenOption(s.id, s.primary ? `${text} (${t("screen.main")})` : text));
  }
  if (chosen && !now) sel.append(screenOption(chosen.id, t("screen.missing", { name: screenName(chosen) })));
  sel.value = now ? now.id : chosen ? chosen.id : "";

  const size = $("screen-size");
  $("screen-size-field").classList.toggle("hidden", !now || !now.sizes.length);
  if (now) {
    const auto = /^\d/.test(now.auto) ? t("screen.size_auto", { size: now.auto }) : t("screen.size_auto_plain");
    size.replaceChildren(screenOption("", auto), ...now.sizes.map((v) => screenOption(v, v)));
    size.value = now.sizes.includes(chosen.resolution) ? chosen.resolution : "";
  }

  let note = "";
  if (chosen && !now) note = t("screen.missing_note");
  else if (now && !now.sizes.length) note = t("screen.no_size");
  else if (now) note = t("screen.note");
  $("screen-note").textContent = note;
}

async function screenLoad() {
  try {
    const r = await invoke("screens");
    // an open list is not rebuilt under the mouse
    if (JSON.stringify([r.screens, r.chosen]) === JSON.stringify([SCREEN.list, SCREEN.chosen])) return;
    SCREEN.list = r.screens;
    SCREEN.chosen = r.chosen;
    renderScreen();
  } catch (e) {
    console.error(e);
  }
}

async function screenStore(choice) {
  const before = SCREEN.chosen;
  SCREEN.chosen = choice;
  renderScreen();
  try {
    await invoke("screen_set", { choice });
  } catch (e) {
    SCREEN.chosen = before;
    renderScreen();
    toast(errText(e), true);
  }
}

function initScreen() {
  $("screen-select").addEventListener("change", (e) => {
    const id = e.target.value;
    if (SCREEN.chosen && screenSame(id, SCREEN.chosen.id)) return;
    const s = SCREEN.list.find((x) => x.id === id);
    screenStore(s ? { id: s.id, name: s.name } : null);
  });
  $("screen-size").addEventListener("change", (e) => {
    const s = screenNow();
    if (s) screenStore({ id: s.id, name: s.name, ...(e.target.value && { resolution: e.target.value }) });
  });
  // a screen connected or switched on meanwhile
  window.addEventListener("focus", screenLoad);
  screenLoad();
}
