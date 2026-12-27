# Signal & noise

Work from `./` with Node 22.12+ and npm. Run `npm ci`, `npx playwright install chromium`, then `npm test`. For manual checks use `npm start` on 127.0.0.1:4173.

The browser entry is `src/app.js`. Keep presentation in `demo/`, sample inputs in `examples/` and behavioral checks in `tests/`. The build recreates `dist/`. Never edit or commit build output, credentials or user uploads.

Keep UTC windows and distinct scales. Reject duplicate timestamps and negative counts. Do not include raw posts, identities or API credentials.

Update the README and capture the real UI with `CAPTURE=1 npm test` after visible changes. Keep relative URLs working under a GitHub Pages project path.
