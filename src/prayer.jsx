const TIMER_KEY = "regula_session";
const secondsAt = (s, now) =>
  Math.floor(Math.max(0, s.elapsed + (s.start ? now - s.start : 0)) / 1000);
function usePrayer(prefs) {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(TIMER_KEY));
    } catch {
      return null;
    }
  });
  const [now, tick] = useState(Date.now);
  const [awake, setAwake] = useState(false);
  const [failed, fail] = useState(false);
  const running = !!session?.start;
  const seconds = session ? secondsAt(session, now) : 0;
  const ended = !!session?.target && seconds >= session.target;
  function save(s) {
    tick(Date.now());
    setSession(s);
    try {
      if (s) sessionStorage.setItem(TIMER_KEY, JSON.stringify(s));
      else sessionStorage.removeItem(TIMER_KEY);
      fail(false);
    } catch {
      fail(true);
    }
  }
  useEffect(() => {
    if (!running) return;
    const update = () => tick(Date.now());
    const id = setInterval(update, 500);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", update);
    };
  }, [running]);
  useEffect(() => {
    if (!running || !prefs.wake) return;
    let disposed = false,
      lock;
    async function request() {
      if (document.hidden) return;
      try {
        const result = await navigator.wakeLock.request("screen");
        if (disposed) {
          result.release();
          return;
        }
        lock = result;
        setAwake(true);
        result.addEventListener("release", () => {
          if (!disposed) setAwake(false);
        });
      } catch {
        setAwake(false);
      }
    }
    request();
    document.addEventListener("visibilitychange", request);
    return () => {
      disposed = true;
      lock?.release();
      setAwake(false);
      document.removeEventListener("visibilitychange", request);
    };
  }, [running, prefs.wake]);
  useEffect(() => {
    if (ended && running) {
      save({ ...session, start: 0, elapsed: session.target * 1000 });
      if (prefs.chime) playChime();
    }
  }, [ended, running]);
  return { session, running, ended, seconds, awake, failed, save };
}
function Companion({ href, children }) {
  return (
    <a
      className="companion"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span aria-hidden="true"> ↗︎</span>
      <span className="visuallyHidden"> (opens in a new tab)</span>
    </a>
  );
}
function PassageLink({ seed }) {
  return (
    <Companion href={seed.empyreum}>
      Read {seed.reference} in Empyreum (WEB British)
    </Companion>
  );
}
function Prayer({ ctx, timer }) {
  const { date, prefs: p, change, day, field, data, write } = ctx;
  const { session: s, running, ended, seconds, awake, save } = timer;
  const [minutes, setMinutes] = useState(0);
  const [note, setNote] = useState("");
  const [focus, focusOn] = useState(!!s);
  const [guide, setGuide] = useState(0);
  const [silent, setSilent] = useState(!!s?.silent);
  const mystery = getRosaryMysteryForDate(date);
  const seed = getScriptureSeedSuggestion(date);
  const cat = getCatechismSuggestion(date);
  const spot =
    PRACTICE_SPOTLIGHTS[p.spotlightIndex % PRACTICE_SPOTLIGHTS.length];
  const remaining = s?.target ? Math.max(0, s.target - seconds) : seconds;
  const elapsed = s?.target ? Math.min(seconds, s.target) : seconds;
  const logging = Math.floor(elapsed / 60);
  const heading = useRef();
  function start() {
    if (p.chime) playChime();
    setNote("");
    save({ date, start: Date.now(), elapsed: 0, target: 60 * minutes, silent });
    focusOn(true);
    heading.current?.focus();
  }
  function finish(log) {
    if (log) {
      const d = data[s.date] || blankDay(s.date);
      write({
        ...data,
        [s.date]: {
          ...d,
          morning: {
            ...d.morning,
            breathMinutes: d.morning.breathMinutes + logging,
          },
        },
      });
    }
    if (p.chime && !ended) playChime();
    save(null);
    focusOn(false);
    setNote(
      log
        ? "Added " + logging + " min to " + fmt(s.date) + "."
        : "Session closed without recording.",
    );
    heading.current?.focus();
  }
  const tips = [
    JESUS_PRAYER_TOOLTIP,
    BREATHE_MEDITATION_TOOLTIP,
    STILLNESS_PAUSE_TOOLTIP,
    BODY_BLESSING_TOOLTIP,
    GRATITUDE_PRAYER_TOOLTIP,
  ];
  return (
    <div className="columns">
      <section className={"panel timer " + (s && focus ? "still" : "")}>
        <h2 tabIndex="-1" ref={heading}>
          Quiet prayer
        </h2>
        <p role="status">
          {s
            ? (ended ? "Time complete" : running ? "In prayer" : "Paused") +
              " · " +
              fmt(s.date)
            : note}
        </p>
        {!s ? (
          <>
            <p>Rest in silence with Christ.</p>
            <label>
              Duration
              <select
                value={minutes}
                onChange={(e) => setMinutes(+e.target.value)}
              >
                <option value="0">Open ended</option>
                {[1, 3, 5, 10, 15, 20, 30, 45, 60].map((n) => (
                  <option key={n} value={n}>
                    {n} minutes
                  </option>
                ))}
              </select>
            </label>
            <Toggle
              label="Pray without a record"
              value={silent}
              set={setSilent}
            />
            <Toggle
              label="Opening and closing chimes"
              value={p.chime}
              set={(chime) => change({ chime })}
            />
            <Toggle
              label="Keep screen awake"
              value={p.wake}
              set={(wake) => change({ wake })}
            />
          </>
        ) : null}
        <Toggle
          label="Hide clock"
          value={p.hideTime}
          set={(hideTime) => change({ hideTime })}
        />
        {!s ? (
          <button className="primary wide" onClick={start}>
            Begin prayer
          </button>
        ) : (
          <>
            <div className="clock" aria-live="off">
              {p.hideTime ? (
                <img src="assets/mark.svg" alt="" />
              ) : (
                pad(Math.floor(remaining / 60)) + ":" + pad(remaining % 60)
              )}
            </div>
            {timer.failed && (
              <p role="alert">Session will be lost on reload.</p>
            )}
            {p.wake && running && (
              <small>{awake ? "Screen awake" : "Screen may lock"}</small>
            )}
            <div className="actions">
              {!ended && (
                <button
                  className="primary"
                  onClick={() =>
                    save(
                      running
                        ? {
                            ...s,
                            elapsed: s.elapsed + Date.now() - s.start,
                            start: 0,
                          }
                        : { ...s, start: Date.now() },
                    )
                  }
                >
                  {running ? "Pause" : "Resume"}
                </button>
              )}
              <button onClick={() => finish(false)}>
                {s.silent ? "Finish" : "Finish without logging"}
              </button>
              {!s.silent && logging > 0 && (
                <button className="primary" onClick={() => finish(true)}>
                  Log {logging} min &amp; finish
                </button>
              )}
              <button onClick={() => focusOn(!focus)}>
                {focus ? "Show prayer aids" : "Quiet view"}
              </button>
            </div>
            {!s.silent && !logging && (
              <small>Logging is available after one full minute.</small>
            )}
          </>
        )}
      </section>
      {(!s || !focus) && (
        <>
          <section className="panel">
            <h2>Prayer aids</h2>
            <p>{tips[guide]}</p>
            <button onClick={() => setGuide((guide + 1) % tips.length)}>
              Next prayer aid
            </button>
            <Counter
              label="Jesus Prayer"
              value={day.morning.jesusPrayerCount}
              set={(v) => field("morning", "jesusPrayerCount", v)}
            />
            <h2>{mystery.title}</h2>
            <p>{mystery.meditation}</p>
            <ol>
              {mystery.decades.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
            <Companion href={mystery.chant}>
              Chanted Rosary · {mystery.title}
            </Companion>
            <Counter
              label="Rosary decades"
              value={day.evening.rosaryDecades}
              set={(v) => field("evening", "rosaryDecades", v)}
            />
          </section>
          <section className="panel">
            <h2>Scripture seed</h2>
            <a href={seed.url} target="_blank" rel="noreferrer">
              {seed.reference} (ESV) ↗︎
            </a>
            <p>Reflection · {seed.focus}</p>
            <details>
              <summary>Lectio divina</summary>
              {LECTIO_PROMPTS.map((x) => (
                <p key={x}>{x}</p>
              ))}
            </details>
            <PassageLink seed={seed} />
            <Companion href={companions.psalter}>
              Pray the Kathisma Psalter
            </Companion>
            <h3>Catechism · editorial reflection</h3>
            <strong>{cat.title}</strong>
            <p>{cat.summary}</p>
            <Companion href={companions.catechesis}>
              Explore the faith with CORE
            </Companion>
            <small>
              Personal reading suggestions. External readings require a
              connection.
            </small>
          </section>
          <section className="panel">
            <h2>{spot.title}</h2>
            <p>{spot.body}</p>
            <button
              onClick={() =>
                change({
                  spotlightIndex:
                    (p.spotlightIndex + 1) % PRACTICE_SPOTLIGHTS.length,
                })
              }
            >
              Another practice
            </button>
            <h3>Prayer links</h3>
            {Object.entries({
              Angelus: companions.angelus,
              "Consecration · 33-day preparation": companions.consecration,
              "Act of Marian consecration": MARIAN_CONSECRATION_URL,
              Benedictus: BENEDICTUS_PRAYER_URL,
              Magnificat: MAGNIFICAT_PRAYER_URL,
              "Act of Contrition": ACT_OF_CONTRITION_URL,
            }).map(([name, url]) => (
              <Companion key={name} href={url}>
                {name}
              </Companion>
            ))}
          </section>
        </>
      )}
    </div>
  );
}
