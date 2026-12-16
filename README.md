# QuickScout Help

User documentation for QuickScout, published with [Mintlify](https://mintlify.com). This repository contains public help content and capture tooling, never app code.

## Preview and validate

```bash
npm install
npm run dev -- --port 3333 --no-open
npm run validate
npm run check
npm run shots:test
npm run shots:check
```

Reuse an existing preview if one is running. Strict validation must finish without warnings or errors; the link check must find no broken internal links. Also review changed pages at desktop and narrow widths.

With the preview running on port 3333, `npm run preview:check` checks five representative guides at desktop and phone widths, in light and dark themes. Pass page paths to check other guides, for example `npm run preview:check -- maps/tour maps/compare`. It checks loaded images, horizontal overflow and browser errors, and saves full-page images under ignored `screenshots/.auth/preview/` for visual review. These are screenshots of the help site, not replacements for app captures.

## Keep guides useful

- Start with the task, required access and shortest path to a result. Use the app's exact button labels.
- Keep paragraphs short. Put optional controls after the main steps; use tables for comparisons and accordions for troubleshooting.
- Read the deployed commit from `https://quickscout.io/api/health`, then verify behavior at that revision in the sibling `strawn` app. Local HEAD may include unreleased changes. Code is the source of truth; internal design documents and API contracts can lag implementation.
- Check sign-in and plan gates, defaults, limits, saved settings and failure messages. Don't imply planned features are available.
- Keep existing page paths and section anchors when editing: the app and customers link to them.
- Add new pages to `docs.json` and link them from the related task guide.
- Refresh screenshots only when they change what a reader needs to recognize. Review every image before committing it.

`AUDIT.md` records page coverage, source locations and verification gaps. It is a maintainer file, excluded from the published site. Update it when a feature or guide changes.

## Enterprise map guides

The current Enterprise guide is `maps/enterprise-layers.mdx`. Document the controls, the path from a tract to its record, and where a reader can find a filed source. Keep maps, rankings, bench diagrams, predictions, case details and customer examples from Enterprise out of public screenshots. A public price can identify the plan. Keep even locked Enterprise features and partial values behind menus out of frame.

The former workspace at `/prospect` has been retired for readers. The old `/enterprise/*` help addresses redirect to their current guides in `docs.json`. The archived guides and screenshots stay in the repository. By default `.mintignore` excludes everything in `images/`. After checking the whole screenshot, add its exact path as a sorted `!images/…` exception. Remove that exception with the last public link. `npm run shots:check` checks both directions. Check the redirects and the direct image URLs in the local preview when changing these rules.

## Screenshots

`screenshots/shots.mjs` captures the running app with Playwright and writes WebP images at 2× resolution. Controls are opened by their accessible button names. Use production for public guides. The default run selects the production, mapChanges, mapTools, publicTools, accountEntry and wellLayers modules. They cover Maps, Filters, multi-state records and account tools. Set `SHOTS_EMBED=0` to inspect captures before updating their MDX placements. Select a historical module explicitly to reproduce an older walkthrough.

```bash
npx playwright install chromium
npm run shots:login
SHOTS_MODULE=production EXPECT_COMMIT=15df504 npm run shots -- live-layers live-logs-options live-phone
SHOTS_MODULE=mapChanges EXPECT_COMMIT=15df504 npm run shots -- live-filters-tree
SHOTS_MODULE=mapTools EXPECT_COMMIT=15df504 npm run shots -- live-map-settings live-place-history live-well-menu live-table-options
SHOTS_MODULE=wellLayers EXPECT_COMMIT=15df504 npm run shots -- live-spike-key live-injection-options live-import-list
SHOTS_MODULE=publicTools EXPECT_COMMIT=15df504 npm run shots -- live-public-operator
```

Sign-in allows ten minutes by default. Run `npm run shots:login -- --wait` to keep the window open until you finish signing in.

Replace `EXPECT_COMMIT` with the production revision being reviewed. The runner checks `/api/health` before opening the browser and fails on a different build, no matching shot names, a missing required session, a failed capture or failed cleanup. A walkthrough name runs all its steps. Selecting one of its step names also runs the whole walkthrough.

Without `BASE_URL`, captures use `https://quickscout.io`. A local app can be selected with `BASE_URL=http://localhost:3004`; it has a separate login and must not be used as evidence of what has shipped. Login sessions, per-run capture records and failure images live in ignored `screenshots/.auth/`. Never commit them. `AUDIT.md` records the production walkthroughs exercised and any examples deliberately left as written instructions.

A `{/* screenshot: <name> — note */}` marker is replaced with a `<Frame>` when its capture succeeds, on every page that uses it. Later runs replace the image and update its alt text everywhere. Instructions must stand on their own. If an optional image requires unavailable demo data, keep the section text-only and record that decision in `AUDIT.md`; never invent the interface or its data.

Review every image at its published size for accurate callouts, legible text, loading states and private data. After review, record its URL, deployed commit, capture time, viewport, crop, dimensions and SHA-256 hash in `screenshots/production-captures.json`, using the corresponding ignored `capture-*.json` record. `npm run shots:check` verifies the reviewed hashes and linked image files and reports remaining markers. `npm run shots:check -- --complete` also fails if any public screenshot placement remains pending.

### Annotated walkthroughs

A shot's `annotate` list draws a ring and, when space allows, a numbered badge on each control it names, just before the capture. On a walkthrough page, a numbered badge matches its step. Use a ring alone when a badge would cover useful information. Point at controls through the app's help anchors (`data-help="…"`, listed in strawn's `src/app/(app)/maps/help/anchors.ts` and mirrored as `H` in `screenshots/lib.mjs`): the in-app Help points at the same ones, so a guide and the app agree. Rename an anchor in both repositories together.

Annotations must fit inside the captured crop. The helper rejects a missing or clipped target and keeps its badges inside the image. Also check that badges leave nearby labels and figures readable. Change the crop or callout placement when it fails; do not redraw the app to make a screenshot fit. Access controls retain their actual state. Phone captures use a phone device profile, since a narrow desktop browser does not show the phone UI.

### Writes and demo fixtures

The capture script blocks saved map-workspace reads and writes. When `EXPECT_COMMIT` pins a build, the runner permits known read-only POST requests and blocks unrecognized application writes. The current production walkthroughs read the app without saving fixtures or spending Ask credits. Historical demo recipes declare any fixture writes they need.

A picture that needs something saved in the account (a well of your own, a correction, an Ask answer, a published page) makes it inside its own shot and takes it away again in the shot's `after`: the shot lets only that route through the write block (`allowWrites`), names what it makes **Help demo — …** (a well: lease *HELP DEMO*), and records it in `screenshots/.auth/fixtures.json` until it is gone. A run that dies part-way leaves the record behind: remove what it lists by hand (a trashed page stays in the account's Trash for 30 days). Ask turns use the account's credits, so the Ask shots spend one turn per run.

Keep account email, property rows, uploaded filenames, private layer names and projects out of frame. The Import walkthrough types example API numbers and stops before submitting the list.

## Labels

```bash
npm run labels
```

lists every **bold** label on a page that the app's source (`../strawn`, or `STRAWN_DIR`) does not contain: a renamed button, a typo, or bold that was never a label. Run it after editing pages and before publishing; it is a report for review, not a gate.

Inspect new images for loading placeholders, clipped controls and private data. If capture fails, remove an obsolete image from its guide until it can be replaced; document the gap in `AUDIT.md`.

## Layout

- `docs.json`: site configuration and navigation.
- `get-started/`, `maps/`, `tools/`, `owners/`: current MDX guides. `enterprise/` preserves the retired workspace guides.
- `images/`: reviewed screenshots.
- `logo/`, `favicon.svg`: brand assets.
- `AUDIT.md`: maintainer coverage and verification record.
