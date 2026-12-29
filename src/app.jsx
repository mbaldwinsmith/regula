const cap = (s) => s[0].toUpperCase() + s.slice(1);
const paths = {
  Today: "M3 20h18M5 15a7 7 0 0 1 14 0M2 15h20M12 2v2M3 6l2 2M21 6l-2 2",
  Pray: "M5 21V10Q5 5 12 2Q19 5 19 10V21ZM12 8v9M9 11h6",
  Journal: "M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21",
  Rhythms: "M3 6h18v15H3ZM7 3v5M17 3v5M3 11h18M8 16h1M14 16h1",
  Rule: "M3 6h6M13 6h8M3 12h11M18 12h3M3 18h3M10 18h11M9 4v4h4V4ZM14 10v4h4v-4ZM6 16v4h4v-4Z",
};
function Icon({ name }) {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Toggle({ label, value, set }) {
  return (
    <label className="toggle">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => set(e.target.checked)}
      />
    </label>
  );
}
function Select({ label, value, set, list }) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => set(e.target.value)}>
        {list.map((x) => (
          <option key={x} value={x}>
            {cap(x)}
          </option>
        ))}
      </select>
    </label>
  );
}
function Counter({ label, value, set }) {
  return (
    <div className="counter">
      <span>{label}</span>
      <div>
        <button
          disabled={!value}
          aria-label={"Decrease " + label}
          onClick={() => set(Math.max(0, value - 1))}
        >
          −
        </button>
        <input
          type="number"
          inputMode="numeric"
          aria-label={label}
          min="0"
          max="9999999"
          value={value}
          onFocus={(e) => e.target.select()}
          onChange={(e) => set(clamp(Math.floor(+e.target.value), 0, 9999999))}
        />
        <button
          aria-label={"Increase " + label}
          disabled={value >= 9999999}
          onClick={() => set(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
const subtitles = [
  "Awakening in Christ",
  "Re-centring on Christ",
  "Resting in Christ",
];
function Today({ ctx, period, setPeriod }) {
  const { day, date, field, write, prefs: p, change, data, pick } = ctx;
  const start = week(date);
  const end = shift(start, 6);
  const weekly = Object.values(data).filter(
    (d) => d.date >= start && d.date <= end,
  );
  function toggleWeekly(k, v) {
    if (v) return field("weekly", k, true);
    const next = { ...data };
    for (const d of weekly)
      if (d.weekly[k])
        next[d.date] = { ...d, weekly: { ...d.weekly, [k]: false } };
    write(next);
  }
  const visible = (g) =>
    Object.entries(practices[g]).filter(
      ([k]) => !p.hidden.includes(g + "." + k),
    );
  const rows = visible(period);
  const metrics = p.customMetrics.filter(
    (m) =>
      !m.archived &&
      !m.paused &&
      (m.frequency !== "Seasonal" || m.season === p.season),
  );
  const seed = getScriptureSeedSuggestion(date);
  return (
    <div className="columns home">
      <div className="stack">
        <section className="panel daily">
          <div className="segments">
            {periods.map((g) => (
              <button
                key={g}
                aria-pressed={period === g}
                onClick={() => setPeriod(g)}
              >
                {cap(g)}
              </button>
            ))}
          </div>
          <div className="between periodHeading">
            <h2>{subtitles[periods.indexOf(period)]}</h2>
            <button onClick={() => change({ compact: !p.compact })}>
              {p.compact ? "Show full day" : "Lighter day"}
            </button>
          </div>
          {!rows.length && (
            <p>
              All practices paused here.{" "}
              <button onClick={() => pick(date, "Rule")}>Edit rule</button>
            </p>
          )}
          {rows.slice(0, p.compact ? 1 : undefined).map(([key, label]) => {
            const Component =
              typeof day[period][key] === "boolean" ? Toggle : Counter;
            return (
              <Component
                key={key}
                label={label}
                value={day[period][key]}
                set={(v) => field(period, key, v)}
              />
            );
          })}
          <div className="actions">
            <button className="primary" onClick={() => pick(date, "Pray")}>
              <Icon name="Pray" /> Begin prayer
            </button>
            <small>Tracking is optional.</small>
          </div>
          {!p.compact && (
            <div className="companions">
              {rows.some(([k]) => k === "consecration") && (
                <Companion href={companions.consecration}>
                  33-day Consecration
                </Companion>
              )}
              {rows.some(([k]) => k === "angelus") && (
                <Companion href={companions.angelus}>
                  Pray the Angelus
                </Companion>
              )}
              {rows.some(([k]) => k === "rosaryDecades") && (
                <Companion href={getRosaryMysteryForDate(date).chant}>
                  Chanted Rosary
                </Companion>
              )}
            </div>
          )}
        </section>
        {!p.compact && metrics.length > 0 && (
          <section className="panel">
            <h2>Personal practices</h2>
            {metrics.map((m) => {
              const folded =
                m.frequency === "Occasional" ||
                (m.frequency === "Weekly"
                  ? weekly
                  : m.frequency === "Monthly"
                    ? Object.values(data).filter(
                        (d) => d.date.slice(0, 7) === date.slice(0, 7),
                      )
                    : []
                ).some((d) => d.customMetrics[m.id] > 0);
              const row = (
                <label key={m.id}>
                  {m.name} {m.unit && "(" + m.unit + ")"}
                  <input
                    type="number"
                    step="any"
                    value={day.customMetrics[m.id] ?? ""}
                    onChange={(e) => {
                      const copy = { ...day.customMetrics };
                      if (e.target.value === "") delete copy[m.id];
                      else copy[m.id] = Number(e.target.value);
                      ctx.patch({ customMetrics: copy });
                    }}
                  />
                </label>
              );
              return folded ? (
                <details key={m.id}>
                  <summary>
                    {m.name} · {m.frequency}
                  </summary>
                  {row}
                </details>
              ) : (
                row
              );
            })}
          </section>
        )}
      </div>
      <div className="stack">
        <section className="panel seed">
          <div className="eyebrow">Scripture seed</div>
          <h2>{seed.reference}</h2>
          <p className="reading">Reflection · {seed.focus}</p>
          {!p.compact && (
            <Companion href={companions.scripture}>
              Explore Scripture in Empyreum
            </Companion>
          )}
          <button onClick={() => pick(date, "Journal")}>
            <Icon name="Journal" /> Write a reflection
          </button>
        </section>
        {!p.compact && visible("weekly").length > 0 && (
          <section className="panel">
            <details>
              <summary>Weekly anchors</summary>
              <p>
                {fmt(start)} – {fmt(shift(start, 6))} · one record per week
              </p>
              {visible("weekly").map(([k, label]) => (
                <Toggle
                  key={k}
                  label={label}
                  value={weekly.some((d) => d.weekly[k])}
                  set={(v) => toggleWeekly(k, v)}
                />
              ))}
            </details>
          </section>
        )}
        <small>
          Choose what fits today. Tracking and reminders are optional.
          Personalise them in Rule.
        </small>
      </div>
    </div>
  );
}
function DatePicker({ date, pick }) {
  return (
    <div className="datebar">
      <button
        aria-label="Previous day"
        disabled={date === "1000-01-01"}
        onClick={() => pick(shift(date, -1))}
      >
        ‹
      </button>
      <input
        type="date"
        min="1000-01-01"
        max="9999-12-31"
        aria-label="Selected date"
        value={date}
        onChange={(e) => validDate(e.target.value) && pick(e.target.value)}
      />
      <button
        aria-label="Next day"
        disabled={date === "9999-12-31"}
        onClick={() => pick(shift(date, 1))}
      >
        ›
      </button>
      <button onClick={() => pick(todayISO())}>Today</button>
    </div>
  );
}
function currentPeriod() {
  const h = new Date().getHours();
  return h < 4 || h >= 17 ? "evening" : h < 12 ? "morning" : "midday";
}
function App({ start }) {
  const store = useStore(start);
  const { data, prefs: p, write, undo, backup, error } = store;
  const [page, go] = useState("Today"),
    [date, setDate] = useState(todayISO),
    [period, setPeriod] = useState(currentPeriod);
  const [now, refresh] = useState(todayISO);
  const heading = useRef();
  const timer = usePrayer(p);
  const reminders = useReminders(p.reminders, p.allowNotifications);
  const active = reminders.activeReminder;
  useEffect(() => {
    const update = () => refresh(todayISO());
    function reveal(e) {
      if (e.target.tagName !== "TEXTAREA") return;
      const box = e.target.getBoundingClientRect();
      if (box.top < 80 || box.bottom > window.innerHeight - 94)
        e.target.scrollIntoView({ block: "center" });
    }
    document.addEventListener("focusin", reveal);
    const id = setInterval(update, 30000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(id);
      document.removeEventListener("focusin", reveal);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = p.theme;
  }, [p.theme]);
  function pick(d, where) {
    setDate(d);
    if (where) {
      go(where);
      window.scrollTo(0, 0);
      requestAnimationFrame(() =>
        heading.current?.focus({ preventScroll: true }),
      );
    }
  }
  const day = data[date] || blankDay(date);
  function patch(x) {
    write({ ...data, [date]: { ...day, ...x } });
  }
  const ctx = {
    ...store,
    date,
    day,
    pick,
    patch,
    field: (g, k, v) => patch({ [g]: { ...day[g], [k]: v } }),
  };
  const title =
    page === "Today"
      ? fmt(date, { weekday: "long", month: "long", day: "numeric" })
      : page;
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header>
        <div className="brand">
          <img alt="" src="assets/mark.svg" />
          Regula
        </div>
        <nav aria-label="Main">
          {Object.keys(paths).map((name) => (
            <button
              key={name}
              aria-current={name === page ? "page" : undefined}
              onClick={() => pick(date, name)}
            >
              <Icon name={name} />
              {name === "Today" && date !== now ? "Daily" : name}
              {name === "Pray" && timer.session && (
                <span className="onair" aria-hidden="true" />
              )}
            </button>
          ))}
        </nav>
        <div className="save">
          <small role="status">
            {error ? "Unsaved" : store.canUndo ? "Saved locally" : "On device"}
          </small>
          <button disabled={!store.canUndo} onClick={undo}>
            Undo
          </button>
        </div>
      </header>
      <main id="main" tabIndex="-1">
        {error && (
          <div className="notice failure" role="alert">
            {error} <button onClick={backup}>Rescue JSON</button>
          </div>
        )}
        {active && p.reminders[active.id].enabled && !timer.running && (
          <aside className="notice">
            {active.label}{" "}
            <button onClick={() => reminders.snoozeReminder(active.id)}>
              Snooze 10 min
            </button>{" "}
            <button onClick={() => reminders.markReminderDone(active.id)}>
              Dismiss
            </button>
          </aside>
        )}
        <div className="hero">
          <div className="eyebrow">{"My rule · " + p.season}</div>
          <h1 tabIndex="-1" ref={heading}>
            {title}
          </h1>
        </div>
        {page !== "Rule" && (
          <div className="dateLine">
            <DatePicker date={date} pick={pick} />
            {date !== now && (
              <strong role="status">
                Editing {fmt(date)} ·{" "}
                <button onClick={() => pick(now)}>Return to today</button>
              </strong>
            )}
            {timer.session && page !== "Pray" && (
              <button onClick={() => pick(timer.session.date, "Pray")}>
                Return to prayer
              </button>
            )}
          </div>
        )}
        {page === "Today" ? (
          <Today {...{ ctx, period, setPeriod }} />
        ) : page === "Pray" ? (
          <Prayer {...{ ctx, timer }} />
        ) : page === "Journal" ? (
          <Journal key={date} ctx={ctx} />
        ) : page === "Rule" ? (
          <Rule {...{ ctx, reminders }} />
        ) : (
          <Rhythms ctx={ctx} />
        )}
        <footer>
          Regula <span>✧</span> The Cloister Edition
        </footer>
      </main>
    </>
  );
}
const start = initial();
ReactDOM.createRoot(document.getElementById("root")).render(
  start.failed ? (
    <main>
      <h1>Storage unavailable</h1>
      <p>
        Regula could not read your local records. No changes were made. Save any
        available raw data privately before trying another browser or restoring
        a backup.
      </p>
      <button onClick={() => download(start)}>
        Download raw recovery copy
      </button>
    </main>
  ) : (
    <App start={start} />
  ),
);
if ("serviceWorker" in navigator)
  navigator.serviceWorker
    .register("./sw.js")
    .catch(() => console.warn("Offline installation unavailable"));
