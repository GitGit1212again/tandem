// All data lives in one localStorage key on this device. Nothing is sent anywhere.

const KEY = "tandem.open.v1";
const APP = "tandem-open";

function defaults() {
  return {
    version: 1,
    app: APP,
    active: null, // "me" | "support"
    setup: {
      done: false,
      myName: "",
      supportName: "", // blank = doing this on your own
      pronoun: "they", // how the support person's pages refer to you: they | she | he
      startDate: "",
      windowTime: "",
      checkinTime: "",
      decisionDate: "",
      loopWord: "",
      flashWord: "",
      askAgainWords: "I'm wanting to ask again.",
      moreOf: ["", "", ""],
      pinHash: "",
    },
    supportSeen: false,
    supportHelps: "",
    me: {
      ticks: {},      // "w3:2" -> true
      ladder: [],     // {id, rating, text, started, under25}
      sessions: [],   // {id, date, rung, expected, ratings:[], peak, end, compulsion, learned, kind}
      daily: {},      // "YYYY-MM-DD" -> {woke, sleep, grounding, moved, delayed, skipped, gaveIn, windowMin}
      sheets: {},     // sheetId -> [entries]
      script: "",
    },
    support: { ticks: {} },
    together: { checkins: [], talks: [] },
  };
}

function merge(base, saved) {
  if (Array.isArray(base) || typeof base !== "object" || base === null) return saved === undefined ? base : saved;
  const out = { ...base };
  for (const k of Object.keys(saved || {})) out[k] = k in base ? merge(base[k], saved[k]) : saved[k];
  return out;
}

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? merge(defaults(), JSON.parse(raw)) : defaults();
  } catch {
    return defaults();
  }
}

export function getState() {
  return state;
}

export function update(fn, { silent = false } = {}) {
  fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage full or blocked: the session still works, it just won't persist
  }
  if (!silent) listeners.forEach(l => l());
}

export function onChange(fn) {
  listeners.add(fn);
}

export function day(key) {
  const d = state.me.daily;
  if (!d[key]) d[key] = { woke: "", sleep: "", grounding: false, moved: false, delayed: 0, skipped: 0, gaveIn: 0, windowMin: 0 };
  return d[key];
}

// True when nobody is set up as a support person: the app drops every two-person screen.
export function isSolo() {
  return !String(state.setup.supportName || "").trim();
}

// The setup code carries only what the support person needs. Worksheets, ladder and logs never go in it.
export function makeShareCode() {
  const s = state.setup;
  const share = {
    t: APP, myName: s.myName, supportName: s.supportName, pronoun: s.pronoun, startDate: s.startDate,
    checkinTime: s.checkinTime, loopWord: s.loopWord, flashWord: s.flashWord,
    askAgainWords: s.askAgainWords, moreOf: s.moreOf,
  };
  return btoa(unescape(encodeURIComponent(JSON.stringify(share))));
}

export function applyShareCode(code) {
  const data = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
  if (data.t !== APP) throw new Error("Not a Tandem setup code");
  update(st => {
    for (const k of ["myName", "supportName", "pronoun", "startDate", "checkinTime", "loopWord", "flashWord", "askAgainWords", "moreOf"]) {
      if (k in data) st.setup[k] = data[k];
    }
    st.setup.done = true;
  });
}

export function backupText() {
  return JSON.stringify(state);
}

export function restoreBackup(text) {
  const data = JSON.parse(text);
  if (data.app !== APP || data.version !== 1) throw new Error("Not a Tandem backup");
  state = merge(defaults(), data);
  update(() => {});
}
