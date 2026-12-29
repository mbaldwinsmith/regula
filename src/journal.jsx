// Local Sunday through Saturday, following the original precept rotation.
const precepts = [
  {
    name: "Attention",
    question: "Where was I truly present today?",
  },
  {
    name: "Non-attachment",
    question: "What was I willing to release?",
  },
  {
    name: "Discipline",
    question: "What small act of faithfulness did I undertake?",
  },
  {
    name: "Humility",
    question: "Where did I allow myself to receive?",
  },
  {
    name: "Hospitality",
    question: "Whom did I make room for?",
  },
  {
    name: "Joy",
    question: "Where did I encounter unexpected delight?",
  },
  {
    name: "Love",
    question: "How did I give myself for another?",
  },
];
function visibleEntry(d, p) {
  return isEntry(p.sensitive ? d : { ...d, temptations: {} });
}
function Journal({ ctx }) {
  const { data, date, day, patch, prefs: p, field, pick } = ctx;
  const [query, search] = useState("");
  const [limit, more] = useState(8);
  const [tag, setTag] = useState("");
  const [prompt, next] = useState(0);
  const [anniversary, only] = useState(false);
  const tags = day.contextTags;
  const precept = precepts[local(date).getDay()];
  function toggle(t) {
    if (t)
      patch({
        contextTags: tags.includes(t)
          ? tags.filter((x) => x !== t)
          : [...tags, t],
      });
  }
  const matches = Object.values(data)
    .filter(
      (d) =>
        visibleEntry(d, p) &&
        (!anniversary || d.date.slice(5) === date.slice(5)) &&
        [d.date, d.notes, d.scripture, d.mood, ...d.contextTags]
          .join(" ")
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => b.date.localeCompare(a.date));
  return (
    <div className="columns">
      <section className="panel">
        <h2>Reflection</h2>
        {p.precepts && (!p.showGuidedPrompts || prompt === 0) && (
          <div aria-live="polite">
            <p className="eyebrow">Via Felicitatis · {precept.name}</p>
            <p className="reading">{precept.question}</p>
          </div>
        )}
        {p.showGuidedPrompts && (
          <>
            {p.precepts && prompt === 0 ? null : (
              <p className="reading">
                {JOURNAL_PROMPTS[p.precepts ? prompt - 1 : prompt]}
              </p>
            )}
            <button
              onClick={() =>
                next(
                  (prompt + 1) % (JOURNAL_PROMPTS.length + Number(p.precepts)),
                )
              }
            >
              Another prompt
            </button>
            <details>
              <summary>Examen</summary>
              {EXAMEN_PROMPTS.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </details>
          </>
        )}
        <label>
          Journal entry
          <textarea
            rows="6"
            value={day.notes}
            onChange={(e) => patch({ notes: e.target.value })}
          />
        </label>
        <label>
          Scripture notes
          <textarea
            rows="2"
            value={day.scripture}
            onChange={(e) => patch({ scripture: e.target.value })}
          />
        </label>
        <small>
          {ctx.error
            ? "Unsaved. Use Rescue JSON above."
            : "Autosaved in this browser, unencrypted. Anyone with access to this profile may read it."}
        </small>
        <label>
          Mood
          <select
            value={day.mood}
            onChange={(e) => patch({ mood: e.target.value })}
          >
            <option value="">Unrecorded</option>
            {MOOD_OPTIONS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
        </label>
        <h3>Tags</h3>
        <div className="actions">
          {[...new Set([...tags, ...TAG_SUGGESTIONS])].map((t) => (
            <button
              key={t}
              aria-pressed={tags.includes(t)}
              onClick={() => toggle(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!tags.includes(tag.trim())) toggle(tag.trim());
            setTag("");
          }}
        >
          <label>
            New tag
            <input value={tag} onChange={(e) => setTag(e.target.value)} />
          </label>
          <button>Add tag</button>
        </form>
        <details>
          <summary>Prepare for spiritual direction</summary>
          <p>
            Save a private text copy of this date’s journal and Scripture notes
            only. The file is unencrypted.
          </p>
          <button
            disabled={!day.notes && !day.scripture}
            onClick={() =>
              download(
                [fmt(date), day.notes, day.scripture].join("\n\n"),
                "txt",
              )
            }
          >
            Save selected notes
          </button>
        </details>
        {p.sensitive && (
          <details>
            <summary>Temptation tracker</summary>
            {Object.entries(practices.temptations).map(([k, name]) => (
              <Counter
                key={k}
                label={name}
                value={day.temptations[k]}
                set={(n) => field("temptations", k, n)}
              />
            ))}
          </details>
        )}
      </section>
      <section className="panel">
        <h2>Earlier entries</h2>
        <label>
          Search dates, words, tags or moods
          <input
            type="search"
            value={query}
            onChange={(e) => {
              search(e.target.value);
              more(8);
            }}
          />
        </label>
        <Toggle
          label="On this day across years"
          value={anniversary}
          set={only}
        />
        <p role="status">
          {matches.length} {matches.length === 1 ? "entry" : "entries"}
        </p>
        {matches.slice(0, limit).map((d) => (
          <button
            className="entry"
            key={d.date}
            onClick={() => pick(d.date, "Journal")}
          >
            <strong>
              {fmt(d.date)} · {d.date === date ? "Selected" : "Open"}
            </strong>
            <span>
              {(
                d.notes ||
                d.scripture ||
                d.mood ||
                d.contextTags.join(", ") ||
                "Practice record"
              ).slice(0, 100)}
            </span>
          </button>
        ))}
        {matches.length > limit && (
          <button onClick={() => more(limit + 12)}>Show more</button>
        )}
      </section>
    </div>
  );
}
function Calendar({ ctx }) {
  const { date, data, pick, prefs } = ctx;
  const [month, set] = useState(date.slice(0, 7) + "-01");
  useEffect(() => set(date.slice(0, 7) + "-01"), [date]);
  const offset = local(month).getDay(),
    end = local(month);
  end.setMonth(end.getMonth() + 1);
  end.setDate(0);
  return (
    <section className="panel">
      <div className="between">
        <button
          aria-label="Previous month"
          disabled={month === "1000-01-01"}
          onClick={() => set(shift(month, -1).slice(0, 7) + "-01")}
        >
          ‹
        </button>
        <h2 aria-live="polite">
          {fmt(month, { month: "long", year: "numeric" })}
        </h2>
        <button
          aria-label="Next month"
          disabled={month === "9999-12-01"}
          onClick={() => set(shift(ymd(end), 1))}
        >
          ›
        </button>
      </div>
      <div className="calendar">
        {Array.from("SMTWTFS").map((l, i) => (
          <span key={i}>{l}</span>
        ))}
        {Array.from({ length: end.getDate() }, (_, i) => {
          const d = shift(month, i),
            logged = data[d] && visibleEntry(data[d], prefs);
          return (
            <button
              key={d}
              style={i ? {} : { gridColumnStart: offset + 1 }}
              aria-label={fmt(d) + (logged ? ", entry" : ", unrecorded")}
              aria-pressed={d === date}
              className={logged ? "dot" : ""}
              onClick={() => pick(d, "Today")}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <small>
        Dots mark daily entries. Choose a date to open its practices. Weekly
        anchors are shown separately.
      </small>
    </section>
  );
}
function Trends({ ctx }) {
  const { date, data, prefs: p } = ctx;
  const [metric, select] = useState("morning.breathMinutes");
  const [weekly, set] = useState(false);
  const options = [...periods, "customMetrics"].flatMap((g) =>
    Object.entries(
      g === "customMetrics"
        ? Object.fromEntries(
            p.customMetrics.map((m) => [
              m.id,
              m.name + (m.unit ? " (" + m.unit + ")" : ""),
            ]),
          )
        : practices[g],
    ).map(([k, label]) => ({
      id: g + "." + k,
      label: (g === "customMetrics" ? "Personal" : g) + " · " + label,
      get: (d) => d[g][k],
    })),
  );
  const active = options.find((m) => m.id === metric) || options[0];
  const records = Object.values(data);
  const total = records.reduce((n, d) => n + Number(active.get(d) || 0), 0);
  const points = Array.from({ length: 7 }, (_, i) => {
    const start = shift(weekly ? week(date) : date, (i - 6) * (weekly ? 7 : 1));
    const values = Array.from(
      { length: weekly ? 7 : 1 },
      (_, j) => data[shift(start, j)],
    ).filter((d) => d && hasPracticeOrMetric(d, active));
    return {
      start,
      value: values.length
        ? values.reduce((sum, d) => sum + Number(active.get(d)), 0)
        : null,
    };
  });
  function hasPracticeOrMetric(d, m) {
    return (
      (m.get(d) !== undefined && m.get(d) !== false && m.get(d) !== 0) ||
      (m.id.startsWith("customMetrics.") && m.get(d) === 0)
    );
  }
  const max = Math.max(1, ...points.map((x) => Math.abs(x.value)));
  const mood = MOOD_OPTIONS.map((m) => [
    m.label,
    records.filter((d) => d.mood === m.value).length,
  ]).filter((x) => x[1]);
  const tagCounts = new Map();
  for (const d of records)
    for (const t of d.contextTags)
      tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
  const anchors = WEEKLY_ANCHORS.map((a) => [
    a.label,
    new Set(records.filter((d) => d.weekly[a.key]).map((d) => week(d.date)))
      .size,
  ]).filter((x) => x[1]);
  return (
    <section className="panel">
      <h2>Practice history</h2>
      <label>
        Practice
        <select value={active.id} onChange={(e) => select(e.target.value)}>
          {options.map((m) => (
            <option value={m.id} key={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </label>
      <Toggle label="Group by week from Sunday" value={weekly} set={set} />
      <p>
        Seven {weekly ? "weeks" : "days"} through the selected{" "}
        {weekly ? "week" : "day"}. A dash means unrecorded.
      </p>
      {points.map((x) => (
        <div className="bar" key={x.start}>
          <span>{fmt(x.start, { day: "numeric", month: "short" })}</span>
          <i style={{ width: (100 * Math.abs(x.value)) / max + "%" }} />
          <strong>{x.value === null ? "—" : +x.value.toFixed(3)}</strong>
        </div>
      ))}
      <p>All dates · {+total.toFixed(3)} recorded</p>
      {[
        [anchors, "Weekly anchors · distinct weeks"],
        [mood, "Moods · all dates"],
        [
          [...tagCounts].sort((a, b) => b[1] - a[1]).slice(0, 10),
          "Frequent tags",
        ],
      ].map(([list, title]) =>
        list.length ? (
          <details key={title}>
            <summary>{title}</summary>
            {list.map(([label, n]) => (
              <p key={label}>
                {label} · {n}
              </p>
            ))}
          </details>
        ) : null,
      )}
    </section>
  );
}
function Rhythms({ ctx }) {
  return (
    <div className="columns">
      <Calendar ctx={ctx} />
      {ctx.prefs.gentle ? (
        <section className="panel">
          <h2>Gentle mode</h2>
          <p>Comparisons are hidden. Your entries are still here.</p>
          <button onClick={() => ctx.change({ gentle: false })}>
            Show practice history
          </button>
        </section>
      ) : (
        <Trends ctx={ctx} />
      )}
    </div>
  );
}
