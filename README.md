<p align="center"><img src="icon-192.png" width="92" alt="A golden shoot beneath a cloister arch"></p>
<h1 align="center">Regula</h1>
<p align="center"><em>The Cloister Edition · A personal rule of life</em></p>
<p align="center">
<img src="https://img.shields.io/badge/PWA-offline-235647" alt="Offline PWA">
<img src="https://img.shields.io/badge/journal-on_device-815c24" alt="On-device journal">
<img src="https://img.shields.io/badge/React-18-235647" alt="React 18">
</p>

Regula makes room for prayer in an ordinary day. Begin with a moment of stillness, return at midday, and look back over the evening. A lighter day can be as simple as one practice. You can close a prayer session without recording anything.

![Regula on desktop](review/today-1366.png)

[Mobile view](review/today-412.png) · [Review and release checks](review/README.md)

## Find your rhythm

- **Today** opens at the current prayer period. Choose another period or date whenever you need it. After a late finish, use the previous-day arrow before logging.
- **Pray** offers quiet time, a hidden clock, optional chimes, the Jesus Prayer, Rosary mysteries and daily reading suggestions. External links need a connection.
- **Journal** holds your Examen, reflections, Scripture notes, moods and tags. Turn on **Via Felicitatis** in Rule for a reflection on each day’s precept, from Attention on Sunday to Love on Saturday. Search across years or save one day’s notes for spiritual direction.
- **Rhythms** opens a calendar. Gentle mode keeps numerical comparisons out of view unless you choose them.
- **Rule** lets you hide practices, pause a commitment, select a season of life, plan tomorrow or keep a private backup.

## Pray with the companion apps

Join the [Angelus](https://angelus.live/), follow a [33-day consecration](https://consecration.live/) or pray the [Chanted Mysteries of the Rosary](https://mbaldwinsmith.github.io/rosary/). Regula opens the set for the date you selected.

The Scripture seed in Today and Pray opens the selected passage directly in Empyreum’s WEB British edition. Pray also retains the ESV reading.

For further reading, explore [Empyreum](https://www.empyreum.live/), the [Kathisma Psalter](https://mbaldwinsmith.github.io/kathisma_psalter/) and [CORE](https://mbaldwinsmith.github.io/core/). These links open in a new tab and leave your practice record unchanged.

## Start and safeguard your journal

Open the app online once and allow installation to finish before going offline. Use the browser’s install or add-to-home-screen option if available. After a release, close existing tabs and reopen to activate the update. Reminders work while the app is active. Phones may delay chimes when locked.

Records stay in this browser profile on this site. They are **unencrypted**. People with access to the profile and scripts on the same origin can access them. Clearing site data, losing the device or changing origin can leave you without your journal.

Use **Rule → Export JSON** before upgrading or switching devices. Store the download privately. It includes hidden entries and settings. Import previews matching dates and keeps your existing days unless you explicitly replace them. Restore settings to bring across custom practice names. CSV is for spreadsheets only. The text export contains just one date’s reflection and Scripture notes.

## Local development

Use a recent Node.js LTS release. Run these commands from the repository root.

```sh
npm ci
npm run build
python3 -m http.server 8080
```

Open [localhost](http://localhost:8080/). For browser tests, install Chromium with `npx playwright-core install chromium` or set `CHROMIUM` to an installed executable, then run `npm test`. Tests use temporary browser contexts and synthetic records.

The React entry point is `src/app.jsx`. Source modules cover readings, storage, prayer, journal and settings. Edit those and `src/styles.css`, then rebuild. The build prepares the local runtime, fonts, icons, compiled JavaScript and CSS, and content-versioned service worker. Commit the generated files together. Serve the repository root over HTTPS for installation.

Empyreum links use the pinned WEB British verse index. If the edition changes, update the snapshot and index digest in `scripts/empyreum.cjs`, run `node scripts/empyreum.cjs` and rebuild. The generated map ships with Regula, so selecting a date makes no network request.

Local runtime and font licences accompany their files in [assets](assets/). No third-party script, analytics service or account is required by the app.
