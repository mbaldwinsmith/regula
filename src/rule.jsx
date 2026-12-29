function Backup({ ctx }) {
  const { prefs, data, backup, commit, error } = ctx;
  const [file, preview] = useState(null),
    [message, say] = useState("");
  const [replace, overwrite] = useState(false),
    [settings, restore] = useState(false);
  async function load(e) {
    const f = e.target.files[0];
    e.target.value = "";
    preview(null);
    say("");
    overwrite(false);
    restore(false);
    if (!f) return;
    try {
      check(f.size <= 32 * 1024 * 1024);
      const contents = readBackup(JSON.parse(await f.text()));
      preview(contents);
    } catch {
      say(
        "Cannot read this Regula backup. Check its format, dates, fields and size (32 MB maximum). Nothing imported.",
      );
    }
  }
  const conflicts = file ? Object.keys(file.data).filter((d) => data[d]) : [];
  function apply() {
    const incoming = { ...file.data };
    if (!replace) for (const d of conflicts) delete incoming[d];
    const count = Object.keys(incoming).length;
    const persisted = commit(
      { ...data, ...incoming },
      settings ? file.prefs : prefs,
    );
    say(
      !persisted
        ? "Import is only in memory. Download a rescue copy before reloading."
        : count + " dates imported. Undo is available until the next edit.",
    );
    preview(null);
  }
  function clear() {
    if (
      !confirm(
        "Remove all Regula records, settings and the current prayer session from this browser? Save a private JSON backup first.",
      )
    )
      return;
    if (prompt("Type ERASE to confirm permanent removal.") !== "ERASE") return;
    try {
      for (const k of [STORE_KEY, PREFS_KEY, THEME_KEY, REMINDER_STATE_KEY])
        localStorage.removeItem(k);
      sessionStorage.removeItem(TIMER_KEY);
      location.reload();
    } catch {
      say("Removal incomplete. Check browser storage.");
    }
  }
  return (
    <section className="panel" id="backup">
      <h2>Privacy &amp; backups</h2>
      <p>
        Records stay in this browser. They are unencrypted and accessible to
        anyone using this profile and to scripts sharing this site origin.
        Clearing browser data can erase them.
      </p>
      <p>
        Keep downloads private. Both include sensitive entries even when hidden.
        JSON restores records and settings. CSV is a spreadsheet copy only.
      </p>
      <div className="actions">
        <button className="primary" onClick={backup}>
          Export JSON
        </button>
        <button onClick={() => download(csv(data, prefs.customMetrics), "csv")}>
          Export CSV
        </button>
      </div>
      <label>
        Import JSON
        <input type="file" accept=".json,application/json" onChange={load} />
      </label>
      {file && (
        <div>
          <h3>Review import</h3>
          <p>
            {Object.keys(file.data).length} dates · {conflicts.length} already
            here.
          </p>
          {conflicts.length > 0 && (
            <>
              <details>
                <summary>Matching dates</summary>
                {conflicts.join(", ")}
              </details>
              <Toggle
                label="Replace entire matching days, including notes"
                value={replace}
                set={overwrite}
              />
            </>
          )}
          {file.prefs && (
            <Toggle
              label="Restore settings and personal practice names (replaces current list)"
              value={settings}
              set={restore}
            />
          )}
          <p>
            Export a copy first. Keep existing days by leaving replacement off.
            Custom records need their matching practice names to appear.
          </p>
          <div className="actions">
            <button onClick={() => preview(null)}>Cancel</button>
            <button className="primary" disabled={!!error} onClick={apply}>
              Confirm import
            </button>
          </div>
        </div>
      )}
      <p role="status">{message}</p>
      <details>
        <summary>Remove local data</summary>
        <p>
          This removes Regula records on this origin. Backups and other open
          tabs may retain copies.
        </p>
        <button onClick={clear}>Erase Regula data</button>
      </details>
    </section>
  );
}
function Personal({ ctx }) {
  const { prefs: p, change } = ctx;
  const [name, set] = useState(""),
    [unit, units] = useState(""),
    [freq, frequency] = useState("Daily");
  const [season, choose] = useState(p.season);
  function add(e) {
    e.preventDefault();
    if (!name.trim()) return;
    change({
      customMetrics: [
        ...p.customMetrics,
        {
          name: name.trim(),
          id: randomId(),
          unit: unit.trim(),
          frequency: freq,
          season,
        },
      ],
    });
    set("");
    units("");
  }
  return (
    <section className="panel">
      <h2>Personal practices</h2>
      <p>
        Weekly and monthly practices stay visible until you log them. Occasional
        practices stay folded. Pausing or archiving keeps past records.
      </p>
      {p.customMetrics.map((m) => {
        const edit = (patch) =>
          change({
            customMetrics: p.customMetrics.map((x) =>
              x.id === m.id ? { ...x, ...patch } : x,
            ),
          });
        return (
          <details key={m.id}>
            <summary>
              {m.name} ·{" "}
              {m.archived
                ? "Archived"
                : m.paused
                  ? "Paused"
                  : m.frequency || "Daily"}
            </summary>
            <label>
              Name
              <input
                value={m.name}
                onChange={(e) => edit({ name: e.target.value })}
              />
            </label>
            <label>
              Unit
              <input
                value={m.unit || ""}
                onChange={(e) => edit({ unit: e.target.value })}
              />
            </label>
            <Select
              label="Schedule"
              list={frequencies}
              value={m.frequency || "Daily"}
              set={(frequency) =>
                edit({ frequency, season: m.season || p.season })
              }
            />
            {m.frequency === "Seasonal" && (
              <Select
                label="Show during"
                list={seasonNames}
                value={m.season || p.season}
                set={(season) => edit({ season })}
              />
            )}
            <Toggle
              label="Pause"
              value={!!m.paused}
              set={(paused) => edit({ paused })}
            />
            <Toggle
              label="Archive"
              value={!!m.archived}
              set={(archived) => edit({ archived })}
            />
          </details>
        );
      })}
      <form onSubmit={add}>
        <label>
          Practice or resolution
          <input
            required
            maxLength={80}
            value={name}
            onChange={(e) => set(e.target.value)}
          />
        </label>
        <label>
          Unit (optional)
          <input
            maxLength={30}
            value={unit}
            onChange={(e) => units(e.target.value)}
          />
        </label>
        <Select
          label="Frequency"
          list={frequencies}
          value={freq}
          set={frequency}
        />
        {freq === "Seasonal" && (
          <Select
            label="Show during"
            list={seasonNames}
            value={season}
            set={choose}
          />
        )}
        <button className="primary">Add practice</button>
      </form>
    </section>
  );
}
function Rule({ ctx, reminders }) {
  const { prefs: p, change } = ctx;
  const [notice, say] = useState("");
  return (
    <div className="columns">
      <section className="panel">
        <h2>My rule of life</h2>
        <p>
          Choose what helps you today. You can change any of these choices
          without losing past entries.
        </p>
        <Select
          label="Season of life"
          list={seasonNames}
          value={p.season}
          set={(season) => change({ season })}
        />
        <p>Seasons bring your matching personal practices into view.</p>
        <Select
          label="Appearance"
          list={["system", "light", "dark"]}
          value={p.theme}
          set={(theme) => change({ theme })}
        />
        <Toggle
          label="Gentle mode · hide comparisons"
          value={p.gentle}
          set={(gentle) => change({ gentle })}
        />
        <Toggle
          label="Lighter day · show one practice"
          value={p.compact}
          set={(compact) => change({ compact })}
        />
        <Toggle
          label="Guided journal prompts"
          value={p.showGuidedPrompts}
          set={(showGuidedPrompts) => change({ showGuidedPrompts })}
        />
        <Toggle
          label="Via Felicitatis · daily precept and reflection"
          value={p.precepts}
          set={(precepts) => change({ precepts })}
        />
        <Toggle
          label="Temptation tracker in Journal"
          value={p.sensitive}
          set={(sensitive) => change({ sensitive })}
        />
        <h3>Visible practices</h3>
        {[...periods, "weekly"].map((g) => (
          <details key={g}>
            <summary>{cap(g)}</summary>
            {Object.entries(practices[g]).map(([k, label]) => {
              const id = g + "." + k;
              return (
                <Toggle
                  key={k}
                  label={label}
                  value={!p.hidden.includes(id)}
                  set={(v) =>
                    change({
                      hidden: v
                        ? p.hidden.filter((x) => x !== id)
                        : [...p.hidden, id],
                    })
                  }
                />
              );
            })}
          </details>
        ))}
      </section>
      <Backup ctx={ctx} />
      <Personal ctx={ctx} />
      <section className="panel">
        <h2>Reminders</h2>
        <p>
          Local reminders work while Regula is open and active. They may be
          delayed in the background.
        </p>
        {periods.map((g) => {
          const r = p.reminders[g],
            edit = (x) =>
              change({ reminders: { ...p.reminders, [g]: { ...r, ...x } } });
          return (
            <div key={g}>
              <Toggle
                label={r.label || cap(g)}
                value={r.enabled}
                set={(enabled) => edit({ enabled })}
              />
              {r.enabled && (
                <label>
                  {cap(g)} time
                  <input
                    type="time"
                    required
                    value={r.time}
                    onChange={(e) =>
                      e.target.value && edit({ time: e.target.value })
                    }
                  />
                </label>
              )}
            </div>
          );
        })}
        <button
          onClick={async () => {
            if (p.allowNotifications) {
              change({ allowNotifications: false });
              say("");
              return;
            }
            try {
              if (await reminders.requestNotifications()) {
                change({ allowNotifications: true });
                say("");
                return;
              }
            } catch {}
            say("Browser alerts unavailable. In-app reminders still work.");
          }}
        >
          {p.allowNotifications ? "Disable" : "Enable"} device alerts
        </button>
        <p role="status">{notice}</p>
        <label>
          Plan for tomorrow
          <textarea
            value={p.tomorrowPlan}
            onChange={(e) => change({ tomorrowPlan: e.target.value })}
          />
        </label>
      </section>
    </div>
  );
}
