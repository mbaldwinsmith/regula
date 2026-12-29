const { useCallback, useEffect, useRef, useState } = React;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

const STORE_KEY = "zc_tracker_v1";
const THEME_KEY = "zc_theme";
const PREFS_KEY = "zc_preferences_v1";
const REMINDER_STATE_KEY = "zc_reminder_state_v1";
const DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const randomId = () => Math.random().toString(36).slice(2, 10);

// Creates the fully-populated shape for a day's log so that downstream code
// never has to guard against missing nested objects.  This makes state updates
// predictable when merging partial edits from the UI.
const blankDay = (date) => ({
  date,
  scripture: "",
  notes: "",
  morning: {
    consecration: false,
    angelus: false,
    benedictus: false,
    breathMinutes: 0,
    jesusPrayerCount: 0,
  },
  midday: { stillness: false, bodyBlessing: false, angelus: false },
  evening: {
    examen: false,
    angelus: false,
    magnificat: false,
    rosaryDecades: 0,
    actOfContrition: false,
    gratitudePrayer: false,
  },
  temptations: { urgesNoted: 0, lapses: 0, victories: 0 },
  weekly: {
    mass: false,
    adoration: false,
    confession: false,
    fasting: false,
    accountability: false,
    sabbath: false,
    service: false,
    direction: false,
  },
  mood: "",
  contextTags: [],
  customMetrics: {},
});

// Weekly anchors represent recurring communal practices that are tracked on a
// simple completed/not-completed basis.
const WEEKLY_ANCHORS = [
  { key: "mass", label: "Sunday Mass" },
  { key: "adoration", label: "Eucharistic adoration" },
  { key: "confession", label: "Confession" },
  { key: "fasting", label: "Fasting / abstinence" },
  { key: "accountability", label: "Accountability check-in" },
  { key: "sabbath", label: "Sabbath rest" },
  { key: "service", label: "Service / mercy outreach" },
  { key: "direction", label: "Spiritual direction check-in" },
];

const WEEKLY_ANCHOR_LABELS = WEEKLY_ANCHORS.reduce((acc, anchor) => {
  acc[anchor.key] = anchor.label;
  return acc;
}, {});

// Mood presets keep the dropdown consistent while letting the UI decorate the
// choice with emoji.
const MOOD_OPTIONS = [
  { value: "joyful", label: "Joyful", emoji: "😊" },
  { value: "grateful", label: "Grateful", emoji: "🙏" },
  { value: "peaceful", label: "Peaceful", emoji: "🕊️" },
  { value: "tender", label: "Tender", emoji: "💗" },
  { value: "wrestling", label: "Wrestling", emoji: "😔" },
  { value: "weary", label: "Weary", emoji: "😴" },
  { value: "hopeful", label: "Hopeful", emoji: "🌅" },
];

// Starter tag suggestions to hint at themes for journaling.
const TAG_SUGGESTIONS = [
  "gratitude",
  "lament",
  "discernment",
  "family",
  "stillness",
  "healing",
  "mercy",
  "service",
  "intercession",
  "rest",
];

// Default reminder configuration that is cloned into per-user preferences.
const DEFAULT_REMINDERS = {
  morning: { enabled: false, time: "07:00", label: "Morning consecration" },
  midday: { enabled: false, time: "12:30", label: "Midday stillness" },
  evening: { enabled: false, time: "21:30", label: "Evening examen" },
};

// Baseline preference state that can be merged with persisted data or export
// files.
const DEFAULT_PREFERENCES = {
  onboardingComplete: false,
  showGuidedPrompts: true,
  customMetrics: [],
  reminders: DEFAULT_REMINDERS,
  allowNotifications: false,
  spotlightIndex: 0,
  tomorrowPlan: "",
};
const normalizeDay = (input = {}) => ({
  date: input.date || todayISO(),
  scripture: input.scripture ?? "",
  notes: input.notes ?? "",
  morning: {
    consecration: input.morning?.consecration ?? false,
    angelus: input.morning?.angelus ?? false,
    benedictus: input.morning?.benedictus ?? false,
    breathMinutes: input.morning?.breathMinutes ?? 0,
    jesusPrayerCount: input.morning?.jesusPrayerCount ?? 0,
  },
  midday: {
    stillness: input.midday?.stillness ?? false,
    bodyBlessing: input.midday?.bodyBlessing ?? false,
    angelus: input.midday?.angelus ?? false,
  },
  evening: {
    examen: input.evening?.examen ?? false,
    angelus: input.evening?.angelus ?? false,
    magnificat: input.evening?.magnificat ?? false,
    rosaryDecades: input.evening?.rosaryDecades ?? 0,
    actOfContrition: input.evening?.actOfContrition ?? false,
    gratitudePrayer: input.evening?.gratitudePrayer ?? false,
  },
  temptations: {
    urgesNoted: input.temptations?.urgesNoted ?? 0,
    lapses: input.temptations?.lapses ?? 0,
    victories: input.temptations?.victories ?? 0,
  },
  weekly: {
    mass: input.weekly?.mass ?? false,
    adoration: input.weekly?.adoration ?? false,
    confession: input.weekly?.confession ?? false,
    fasting: input.weekly?.fasting ?? false,
    accountability: input.weekly?.accountability ?? false,
    sabbath: input.weekly?.sabbath ?? false,
    service: input.weekly?.service ?? false,
    direction: input.weekly?.direction ?? false,
  },
  mood: input.mood ?? "",
  contextTags: Array.isArray(input.contextTags) ? input.contextTags : [],
  customMetrics: input.customMetrics ?? {},
});
function sanitizeReminder(reminder, fallback) {
  const base = fallback || { enabled: false, time: "00:00", label: "" };
  if (!reminder || typeof reminder !== "object") {
    return { ...base };
  }
  return {
    enabled: Boolean(reminder.enabled),
    time: typeof reminder.time === "string" ? reminder.time : base.time,
    label: typeof reminder.label === "string" ? reminder.label : base.label,
  };
}

function sanitizeReminders(reminders) {
  return {
    morning: sanitizeReminder(reminders?.morning, DEFAULT_REMINDERS.morning),
    midday: sanitizeReminder(reminders?.midday, DEFAULT_REMINDERS.midday),
    evening: sanitizeReminder(reminders?.evening, DEFAULT_REMINDERS.evening),
  };
}
function loadReminderState() {
  try {
    const raw = localStorage.getItem(REMINDER_STATE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function saveReminderState(state) {
  try {
    localStorage.setItem(REMINDER_STATE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Unable to persist reminder state", e);
  }
}

// Parses HH:MM strings into Date objects anchored to today.
function parseReminderTime(timeStr) {
  if (!timeStr || typeof timeStr !== "string") return null;
  const parts = timeStr.split(":");
  if (parts.length < 2) return null;
  const hours = Number(parts[0]);
  const minutes = Number(parts[1]);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  const d = new Date();
  d.setHours(hours, minutes, 0, 0);
  return d;
}

// Handles the lightweight local reminder system and optional web notifications.
function useReminders(reminders, allowNotifications) {
  const [activeReminder, setActiveReminder] = useState(null);

  useEffect(() => {
    if (!reminders) return undefined;
    let mounted = true;
    const checkReminders = async () => {
      const now = new Date();
      const state = loadReminderState();
      const entries = Object.entries(reminders);
      for (const [id, reminder] of entries) {
        if (!reminder?.enabled) continue;
        const scheduled = parseReminderTime(reminder.time);
        if (!scheduled) continue;
        if (now.getTime() < scheduled.getTime()) continue;
        const diff = now.getTime() - scheduled.getTime();
        if (diff > 45 * 60 * 1000) continue;
        const dayKey = todayISO();
        const record = state[id] || {};
        if (record.done === dayKey) continue;
        if (record.snoozedUntil && now.getTime() < record.snoozedUntil)
          continue;

        if (allowNotifications && typeof Notification !== "undefined") {
          if (Notification.permission === "granted") {
            if (record.notified !== dayKey) {
              try {
                new Notification("Regula", { body: "Prayer reminder" });
                saveReminderState({
                  ...state,
                  [id]: { ...record, notified: dayKey },
                });
              } catch {}
            }
          }
        }

        if (mounted) {
          setActiveReminder({ id, ...reminder, scheduled });
        }
        break;
      }
    };

    checkReminders();
    const interval = window.setInterval(checkReminders, 60 * 1000);
    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, [reminders, allowNotifications]);

  const markReminderDone = useCallback((id) => {
    const state = loadReminderState();
    state[id] = { ...(state[id] || {}), done: todayISO(), snoozedUntil: null };
    saveReminderState(state);
    setActiveReminder((prev) => (prev?.id === id ? null : prev));
  }, []);

  const snoozeReminder = useCallback((id, minutes = 10) => {
    const state = loadReminderState();
    const until = Date.now() + minutes * 60 * 1000;
    state[id] = { ...(state[id] || {}), snoozedUntil: until };
    saveReminderState(state);
    setActiveReminder((prev) => (prev?.id === id ? null : prev));
  }, []);

  const requestNotifications = useCallback(async () => {
    if (typeof Notification === "undefined") return false;
    if (Notification.permission === "granted") return true;
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }, []);

  return {
    activeReminder,
    markReminderDone,
    snoozeReminder,
    requestNotifications,
  };
}
const pad = (n) => String(n).padStart(2, "0");
const ymd = (d) =>
  [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join("-");
const todayISO = () => ymd(new Date());
const local = (d) => new Date(d + "T12:00:00");
const validDate = (d) =>
  DATE_KEY_REGEX.test(d) && ymd(local(d)) === d && d >= "1000-01-01";
const shift = (d, n) => {
  const x = local(d);
  x.setDate(x.getDate() + n);
  return ymd(x);
};
const week = (d) => shift(d, -local(d).getDay());
const fmt = (d, opts = { day: "numeric", month: "short", year: "numeric" }) =>
  local(d).toLocaleDateString("en-GB", opts);
const periods = ["morning", "midday", "evening"];
const seasonNames = [
  "Ordinary",
  "Busy",
  "Rest",
  "Retreat",
  "Penitential",
  "Festal",
];
const frequencies = ["Daily", "Weekly", "Monthly", "Occasional", "Seasonal"];
const practices = {
  morning: {
    consecration: "Morning consecration",
    angelus: "Angelus",
    benedictus: "Benedictus",
    breathMinutes: "Breath meditation (min)",
    jesusPrayerCount: "Jesus Prayer",
  },
  midday: {
    stillness: "Stillness pause",
    angelus: "Angelus",
    bodyBlessing: "Body blessing",
  },
  evening: {
    examen: "Examen",
    angelus: "Angelus",
    magnificat: "Magnificat",
    rosaryDecades: "Rosary decades",
    actOfContrition: "Act of Contrition",
    gratitudePrayer: "Gratitude prayer",
  },
  weekly: WEEKLY_ANCHOR_LABELS,
  temptations: {
    urgesNoted: "Urges noted",
    lapses: "Lapses",
    victories: "Victories",
  },
};
const defaults = {
  ...DEFAULT_PREFERENCES,
  gentle: true,
  sensitive: false,
  hidden: [],
  season: "Ordinary",
  theme: "system",
  compact: false,
  precepts: false,
  chime: false,
  wake: false,
  hideTime: false,
};
const hasPractice = (d) =>
  periods.some((k) => Object.values(d[k]).some(Boolean));
const isEntry = (d) =>
  hasPractice(d) ||
  !!(
    d.notes.trim() ||
    d.scripture.trim() ||
    d.contextTags.length ||
    d.mood ||
    Object.keys(d.customMetrics).length ||
    Object.values(d.temptations).some(Boolean)
  );
const record = (o) => o !== null && typeof o === "object" && !Array.isArray(o);
function check(ok, why = "Invalid backup format") {
  if (!ok) throw Error(why);
}
function parseDays(raw) {
  check(record(raw));
  const out = {};
  for (const [date, value] of Object.entries(raw)) {
    check(
      validDate(date) && record(value) && (!value.date || date === value.date),
      "Invalid date or record",
    );
    const shape = blankDay(date);
    check(
      Object.keys(value).some((k) => k !== "date" && Object.hasOwn(shape, k)),
      "Empty record",
    );
    for (const [k, x] of Object.entries(value)) {
      check(Object.hasOwn(shape, k), "Unknown daily field");
      if (k === "contextTags")
        check(Array.isArray(x) && x.every((t) => typeof t === "string"));
      else if (record(shape[k])) {
        check(record(x));
        for (const [field, n] of Object.entries(x)) {
          if (k === "customMetrics")
            check(Number.isFinite(n) && !(field in Object.prototype));
          else
            check(
              Object.hasOwn(shape[k], field) &&
                typeof n === typeof shape[k][field] &&
                (typeof n === "boolean" || (Number.isFinite(n) && n >= 0)),
            );
        }
      } else check(typeof x === "string");
    }
    out[date] = normalizeDay({ ...value, date });
  }
  return out;
}
function parsePrefs(raw) {
  check(record(raw));
  const p = { ...defaults, ...raw };
  for (const g of periods)
    if (p.reminders?.[g]?.time === "")
      p.reminders[g] = { ...DEFAULT_REMINDERS[g], enabled: false };
  for (const k of Object.keys(defaults))
    check(typeof p[k] === typeof defaults[k]);
  check(
    Array.isArray(p.hidden) &&
      p.hidden.every((x) => typeof x === "string") &&
      Array.isArray(p.customMetrics) &&
      seasonNames.includes(p.season) &&
      ["system", "dark", "light"].includes(p.theme),
  );
  check(
    typeof p.spotlightIndex === "number" &&
      Number.isInteger(p.spotlightIndex) &&
      p.spotlightIndex >= 0,
  );
  check(record(p.reminders));
  for (const r of Object.values(p.reminders))
    check(
      record(r) &&
        typeof r.enabled === "boolean" &&
        /^([01]\d|2[0-3]):[0-5]\d$/.test(r.time) &&
        (!r.label || typeof r.label === "string"),
    );
  const ids = new Set();
  for (const m of p.customMetrics) {
    check(
      record(m) &&
        typeof m.id === "string" &&
        m.id &&
        !(m.id in Object.prototype) &&
        !ids.has(m.id) &&
        typeof m.name === "string" &&
        (!m.unit || typeof m.unit === "string") &&
        (!m.frequency || frequencies.includes(m.frequency)) &&
        (!m.season || seasonNames.includes(m.season)),
    );
    ids.add(m.id);
  }
  return { ...p, reminders: sanitizeReminders(p.reminders) };
}
function readBackup(raw) {
  check(record(raw));
  const wrapped = Object.hasOwn(raw, "data");
  if (wrapped)
    check([undefined, 1, 2, 3].includes(raw.version), "Unsupported version");
  const data = parseDays(wrapped ? raw.data : raw);
  check(Object.keys(data).length || (wrapped && raw.preferences), "No records");
  return {
    data,
    prefs: wrapped && raw.preferences ? parsePrefs(raw.preferences) : null,
  };
}
function download(value, ext = "json") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([ext === "json" ? JSON.stringify(value) : value], {
      type:
        ext === "csv"
          ? "text/csv"
          : ext === "txt"
            ? "text/plain"
            : "application/json",
    }),
  );
  a.download = "regula-" + todayISO() + "." + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function csv(data, metrics) {
  const groups = Object.keys(practices);
  const rows = [
    [
      "Date",
      "Notes",
      "Scripture",
      "Mood",
      "Tags",
      ...groups.flatMap((g) =>
        Object.keys(practices[g]).map((k) => g + "." + k),
      ),
      ...metrics.map((m) => m.name),
    ],
  ];
  for (const d of Object.values(data).sort((a, b) =>
    a.date.localeCompare(b.date),
  ))
    rows.push([
      d.date,
      d.notes,
      d.scripture,
      d.mood,
      d.contextTags.join(", "),
      ...groups.flatMap((g) => Object.keys(practices[g]).map((k) => d[g][k])),
      ...metrics.map((m) => d.customMetrics[m.id] ?? ""),
    ]);
  return rows
    .map((row) =>
      row
        .map(
          (v) =>
            '"' +
            (typeof v === "string" && /^\s*[=+@-]/.test(v) ? "'" : "") +
            String(v).replaceAll('"', '""') +
            '"',
        )
        .join(","),
    )
    .join("\r\n");
}
function initial() {
  let raw, settings;
  try {
    raw = localStorage.getItem(STORE_KEY);
    settings = localStorage.getItem(PREFS_KEY);
    const parsed = JSON.parse(settings ?? "{}");
    check(record(parsed));
    const theme = localStorage.getItem(THEME_KEY) || "system";
    return {
      raw,
      settings,
      data: parseDays(JSON.parse(raw ?? "{}")),
      prefs: parsePrefs({ theme, ...parsed }),
    };
  } catch {
    return { failed: true, raw, settings };
  }
}
function useStore(start) {
  const [state, set] = useState(start);
  const [error, warn] = useState("");
  useEffect(() => {
    function stale(event) {
      if ([null, STORE_KEY, PREFS_KEY].includes(event.key))
        warn(
          "Storage changed in another tab. Reload to see the latest version. Export any edits you need to keep first.",
        );
    }
    window.addEventListener("storage", stale);
    return () => window.removeEventListener("storage", stale);
  }, []);
  const previous = useRef(start);
  const saved = useRef([start.raw, start.settings]);
  const backup = () =>
    download({
      version: 3,
      exportedAt: new Date().toISOString(),
      data: state.data,
      preferences: state.prefs,
    });
  function commit(data, prefs) {
    const keys = [STORE_KEY, PREFS_KEY];
    const next = [
      !error && data === state.data ? saved.current[0] : JSON.stringify(data),
      !error && prefs === state.prefs
        ? saved.current[1]
        : JSON.stringify(prefs),
    ];
    previous.current = state;
    set({ data, prefs });
    try {
      check(keys.every((k, i) => localStorage.getItem(k) === saved.current[i]));
      let wrote = false;
      try {
        if (next[0] !== saved.current[0]) {
          localStorage.setItem(keys[0], next[0]);
          wrote = true;
        }
        if (next[1] !== saved.current[1])
          localStorage.setItem(keys[1], next[1]);
      } catch (e) {
        if (wrote) {
          if (saved.current[0] === null) localStorage.removeItem(keys[0]);
          else localStorage.setItem(keys[0], saved.current[0]);
        }
        throw e;
      }
      saved.current = next;
      warn("");
      return true;
    } catch {
      warn(
        "Changes are only in this tab. Storage may be full or another tab has changed Regula. Download a rescue copy before reloading.",
      );
    }
  }
  useEffect(() => {
    if (!error) return;
    function stop(e) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener("beforeunload", stop);
    return () => window.removeEventListener("beforeunload", stop);
  }, [error]);
  return {
    ...state,
    error,
    backup,
    commit,
    change: (patch) => commit(state.data, { ...state.prefs, ...patch }),
    write: (data) => commit(data, state.prefs),
    undo: () => commit(previous.current.data, previous.current.prefs),
    canUndo: state !== start,
  };
}
