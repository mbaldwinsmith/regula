const { chromium } = require("playwright-core");
const http = require("http"),
  fs = require("fs"),
  assert = require("node:assert/strict");
const server = http.createServer((req, res) => {
  const file = new URL(req.url, "http://localhost").pathname.slice(1);
  if (file === "sibling/sw.js") {
    res.setHeader("Content-Type", "text/javascript");
    return res.end("/* sibling */");
  }
  if (!file.startsWith("regula/")) return res.end("ok");
  const path = file.slice(7) || "index.html";
  if (!fs.existsSync(path) || !fs.statSync(path).isFile()) {
    res.statusCode = 404;
    return res.end();
  }
  res.setHeader(
    "Content-Type",
    {
      html: "text/html",
      js: "text/javascript",
      css: "text/css",
      svg: "image/svg+xml",
      woff2: "font/woff2",
      png: "image/png",
      json: "application/json",
    }[path.split(".").pop()] || "text/plain",
  );
  res.end(fs.readFileSync(path));
});
async function run() {
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const root = "http://127.0.0.1:" + server.address().port + "/";
  const url = root + "regula/";
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM,
    args: ["--no-sandbox", "--no-proxy-server"],
  });
  try {
    const issues = [],
      errors = [];
    for (const width of [412, 1366, 320, 360, 390, 768, 1920, 683]) {
      const c = await b.newContext({
        viewport: { width, height: 860 },
        locale: "en-GB",
        timezoneId: "Europe/London",
        hasTouch: width < 600,
        reducedMotion: "reduce",
        colorScheme: [360, 1366].includes(width) ? "dark" : "light",
      });
      const a = await c.newPage();
      a.setDefaultTimeout(4500);
      a.on("pageerror", (e) => errors.push(e.message));
      await a.goto(root);
      await a.evaluate(async () => {
        await caches.open("sibling");
        await navigator.serviceWorker.register("/sibling/sw.js");
        localStorage.setItem("other", "keep");
      });
      await a.goto(url);
      const button = (name) => a.getByRole("button", { name, exact: true });
      const nav = (name) =>
        a
          .locator("nav")
          .getByRole("button", { name: new RegExp("^" + name) })
          .click();
      const label = (name) => a.getByLabel(name, { exact: true });
      await a.waitForSelector("h1");
      await a.evaluate(async () => {
        await navigator.serviceWorker.ready;
        await document.fonts.ready;
      });
      await a.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
      for (const page of ["Today", "Pray", "Journal", "Rhythms", "Rule"]) {
        await nav(page);
        const overflow = await a.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        );
        if (overflow > 0) issues.push({ width, page, overflow });
        if ([412, 1366].includes(width)) {
          const result = await a.evaluate(async () =>
            (
              await axe.run(document, {
                runOnly: {
                  type: "tag",
                  values: [
                    "wcag2a",
                    "wcag2aa",
                    "wcag21a",
                    "wcag21aa",
                    "wcag22aa",
                  ],
                },
              })
            ).violations.map((x) => [
              x.id,
              x.nodes[0].target,
              x.nodes[0].failureSummary,
            ]),
          );
          if (result.length) issues.push({ width, page, result });
        }
      }
      console.log("layout", width);
      if (width !== 412 && width !== 1366) {
        await c.close();
        continue;
      }
      const links = {
        angelus: "https://angelus.live/",
        consecration: "https://consecration.live/",
        psalter: "https://mbaldwinsmith.github.io/kathisma_psalter/",

        catechesis: "https://mbaldwinsmith.github.io/core/",
      };
      const rosary = "https://mbaldwinsmith.github.io/rosary/#s";
      await nav("Pray");
      const today = await label("Selected date").inputValue();
      const passage = a.locator(
        'a[href^="https://www.empyreum.live/#v1/edition:eng-webbe/"]',
      );
      const dailyLinks = await a.evaluate(() =>
        Array.from({ length: 366 }, (_, i) => {
          const seed = getScriptureSeedSuggestion(shift("2028-01-01", i));
          return [seed.reference, seed.empyreum];
        }),
      );
      for (const [ref, url] of dailyLinks) {
        assert.match(
          url,
          /^https:\/\/www\.empyreum\.live\/#v1\/edition:eng-webbe\/snapshot:[a-f0-9]{64}\/(?:v\/segment:[a-f0-9]{32}|r\/segment:[a-f0-9]{32}\/segment:[a-f0-9]{32})$/,
        );
        assert.equal(url.includes("/r/"), ref.includes("-"));
      }
      assert.deepEqual(dailyLinks[365], dailyLinks[0]);
      for (const [date, idx] of [
        ["2028-01-01", 0],
        ["2028-02-29", 59],
        ["2028-12-30", 364],
        ["2028-12-31", 365],
      ]) {
        await label("Selected date").fill(date);
        assert.equal(await passage.getAttribute("href"), dailyLinks[idx][1]);
        await nav("Daily");
        assert.equal(await passage.getAttribute("href"), dailyLinks[idx][1]);
        await nav("Pray");
      }
      await label("Selected date").fill(today);
      console.log("Empyreum calendar and both passage links pass", width);
      for (const url of Object.values(links))
        assert.equal(
          await a
            .locator(
              'a[href="' + url + '"][target="_blank"][rel~="noreferrer"]',
            )
            .count(),
          1,
        );
      for (const [day, set] of [3, 0, 2, 3, 1, 2, 0].entries()) {
        await label("Selected date").fill("2026-03-" + (22 + day));
        assert.equal(
          await a.locator('a[href^="' + rosary + '"]').getAttribute("href"),
          rosary + set,
        );
      }
      await label("Selected date").fill(today);
      await nav("Today");
      await button("Evening").click();
      assert.equal(await a.locator('a[href^="' + rosary + '"]').count(), 1);
      await button("Lighter day").click();
      assert.equal(await a.locator("a.companion").count(), 0);
      await button("Show full day").click();
      await nav("Rule");
      console.log(
        "companion destinations and seven-day Rosary rotation pass",
        width,
      );
      const approved = [
        ["Attention", "Where was I truly present today?"],
        ["Non-attachment", "What was I willing to release?"],
        ["Discipline", "What small act of faithfulness did I undertake?"],
        ["Humility", "Where did I allow myself to receive?"],
        ["Hospitality", "Whom did I make room for?"],
        ["Joy", "Where did I encounter unexpected delight?"],
        ["Love", "How did I give myself for another?"],
      ];
      await a.getByLabel(/Via Felicitatis/).check();
      await nav("Journal");
      const original = await label("Selected date").inputValue();
      for (const [i, [name, question]] of approved.entries()) {
        await label("Selected date").fill("2026-03-" + (22 + i));
        await a
          .getByText("Via Felicitatis · " + name, { exact: true })
          .waitFor();
        await a.getByText(question, { exact: true }).waitFor();
        await button("Another prompt").click();
      }
      await label("Selected date").fill(original);
      await nav("Rule");
      await a.getByLabel(/Via Felicitatis/).uncheck();
      await nav("Journal");
      assert.equal(await a.getByText(/Via Felicitatis/).count(), 0);
      console.log("seven reflections and opt-out pass", width);
      await nav("Today");
      await button("Morning").click();
      await label("Morning consecration").check();
      const d = await label("Selected date").inputValue();
      await a.getByText("Weekly anchors", { exact: true }).click();
      await label("Sunday Mass").check();
      await nav("Journal");
      await a
        .getByRole("textbox", { name: "Journal entry" })
        .fill("Test reflection ✨");
      await nav("Rule");
      const download = a.waitForEvent("download");
      await button("Export JSON").click();
      const path = await (await download).path();
      const saved = JSON.parse(fs.readFileSync(path, "utf8"));
      assert.deepEqual(Object.keys(saved.data), [d]);
      assert(saved.data[d].weekly.mass && saved.data[d].morning.consecration);
      await nav("Journal");
      await a.getByRole("textbox", { name: "Journal entry" }).fill("new text");
      await nav("Rule");
      await label("Import JSON").setInputFiles(path);
      await a.getByText("Review import").waitFor();
      await button("Cancel").click();
      await label("Import JSON").setInputFiles(path);
      await a.getByLabel(/Replace entire/).check();
      await button("Confirm import").click();
      await nav("Journal");
      assert.equal(
        await a.getByRole("textbox", { name: "Journal entry" }).inputValue(),
        "Test reflection ✨",
      );
      await button("Undo").click();
      assert.equal(
        await a.getByRole("textbox", { name: "Journal entry" }).inputValue(),
        "new text",
      );
      await c.setOffline(true);
      await a.reload();
      await nav("Journal");
      assert.equal(
        await a.getByRole("textbox", { name: "Journal entry" }).inputValue(),
        "new text",
      );
      await c.setOffline(false);
      await nav("Pray");
      await a.getByRole("combobox", { name: "Duration" }).selectOption("20");
      await button("Begin prayer").click();
      await a.evaluate(() => {
        let s = JSON.parse(sessionStorage.regula_session);
        s.start -= 1200000;
        sessionStorage.regula_session = JSON.stringify(s);
      });
      await a.reload();
      await nav("Pray");
      await button("Log 20 min & finish").click();
      assert.equal(
        await a.evaluate(
          (d) =>
            JSON.parse(localStorage.zc_tracker_v1)[d].morning.breathMinutes,
          d,
        ),
        20,
      );
      await nav("Rule");
      a.on("dialog", (x) =>
        x.accept(x.type() === "prompt" ? "ERASE" : undefined),
      );
      await a.getByText("Remove local data", { exact: true }).click();
      await Promise.all([
        a.waitForEvent("load"),
        button("Erase Regula data").click(),
      ]);
      assert(
        await a.evaluate(
          async () =>
            !localStorage.zc_tracker_v1 &&
            localStorage.other === "keep" &&
            (await caches.has("sibling")) &&
            (await navigator.serviceWorker.getRegistrations()).some((r) =>
              r.scope.endsWith("/sibling/"),
            ),
        ),
      );
      assert(
        await a.evaluate(
          () =>
            shift("2026-03-29", 1) === "2026-03-30" &&
            shift("2026-10-25", 1) === "2026-10-26" &&
            ymd(new Date("2026-06-01T23:30:00Z")) === "2026-06-02",
        ),
      );
      await a.evaluate(() => {
        const days = {};
        for (let i = 0; i < 1826; i++) {
          const date = shift("2020-01-01", i);
          days[date] = { ...blankDay(date), notes: "sample " + i };
        }
        localStorage.zc_tracker_v1 = JSON.stringify(days);
      });
      await a.reload();
      await nav("Journal");
      await a.locator("input[type=search]").fill("sample 0");
      await a.getByText("1 entry", { exact: true }).waitFor();
      assert(
        await a.evaluate(() => {
          const legacy = {
            version: 2,
            data: {
              "2025-10-26": { notes: "legacy", morning: { angelus: true } },
            },
            preferences: {
              customMetrics: [
                { name: "Stillness", unit: "min", id: "still-1" },
              ],
            },
          };
          const restored = readBackup(legacy);
          if (
            !restored.data["2025-10-26"].morning.angelus ||
            restored.prefs.customMetrics[0].unit !== "min"
          )
            return false;
          for (const invalid of [
            { version: 99, data: legacy.data },
            { "2025-02-30": { notes: "bad" } },
            { "2025-03-03": { notes: {} } },
          ]) {
            try {
              readBackup(invalid);
              return false;
            } catch {}
          }
          return true;
        }),
      );
      await a.evaluate(() => {
        localStorage.zc_tracker_v1 = "broken";
      });
      await a.reload();
      await button("Download raw recovery copy").waitFor();
      assert.equal(
        await a.evaluate(() => localStorage.zc_tracker_v1),
        "broken",
      );
      const fail = await c.newPage();
      await fail.goto(url);
      await fail.evaluate(() => {
        localStorage.removeItem(STORE_KEY);
        localStorage.removeItem(PREFS_KEY);
      });
      await fail.reload();
      await fail.evaluate(() => {
        Storage.prototype.setItem = () => {
          throw Error("quota");
        };
      });
      await fail.locator(".daily input[type=checkbox]").first().click();
      await fail
        .getByText("Rescue JSON", { exact: true })
        .waitFor({ timeout: 4000 });
      assert.equal(
        await fail.evaluate(() => localStorage.getItem(STORE_KEY)),
        null,
      );
      console.log("journeys pass", width);
      await c.close();
    }
    console.log(JSON.stringify({ issues, errors }, null, 2));
    assert.equal(issues.length + errors.length, 0);
  } finally {
    await b.close();
  }
}
run()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => server.close());
