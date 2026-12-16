# Help coverage audit

Maintainer record, excluded from publishing by `.mintignore`.

## December 16, 2026 · 4.1.0

[Production health](https://quickscout.io/api/health) and the Playwright runs reported `15df504`. Reviewed Strawn from `cc6818f` through that build. The 31 edited pages keep their paths and existing section anchors.

| Reader task | Checked in Strawn |
|---|---|
| Find a well, pause a condition, filter by an area or import a long API list | Filters, Location, search results and footer, project menu, Import and the table and map filter readers |
| Chart matching rows, compare wells at the same age or change columns | Tables toolbar, View, Charts and Type curves |
| Check production by start year, change counties or adjust the map | Place card, Production panel, mini map, Settings, Wells and the label editor |
| Copy an API, check survey calls or review a lease or operator | Well menu, county popup, record cards, expanded history, filings, deals, production and valuation blocks |
| Email a record or sheet, export a lease, find a file or ask with purchased credits | Send, Print map, lease header exports, Files, Ask, SMS instructions and billing |

### Screenshots and publication

Captured and reviewed 24 images from the deployed app. The production walkthroughs block workspace access and unrecognized writes. No email was sent and no credits were spent. The Enterprise guide stays text-only. Public pricing shows plan names and prices.

The Layers capture ends after Wells. The lease export example shows the two buttons alone. Three older lease images exposed a bench row or part of a value. They stay in the repository with the archived screenshots. Only images used in current public guides pass the publication list in `.mintignore`.

### Verification

Mintlify validation and internal link checks passed. The screenshot tests and complete capture check passed. In a clean local preview, all 106 allowed image URLs returned the reviewed files, all 190 other WebP URLs returned 404 and all 15 retired guide paths redirected correctly. Checked the 46 public pages at 1440 and 390 pixels in both themes. Reviewed the label report against the deployed source. Example values, generated labels and browser print commands can fall outside a literal source search.

Before documenting the next build, recheck Watchlist email frequency, additional import formats, satellite monitoring, range sliders, name searches outside the view and filtering from checked rows. Those local changes were outside this deployed revision.

## December 7, 2026 · 4.1.0

QuickScout’s production health endpoint and screenshot runs reported **4.1.0, `cc6818f`**. This review begins at the preceding help audit’s app revision, `ab4e52b`. The release list, deployed controls and Strawn at the production revision were used to distinguish shipped features from work in progress. [App health](https://quickscout.io/api/health)

| Reader task | Guides | Evidence at the deployed revision |
|---|---|---|
| Choose a plan, sign in, open a record, understand a lock or start a trial | Plans, Sign in, Account, Map tour, Records, Exports, Compare, My wells | Public pricing, billing review, access list for layers, tables, card blocks and actions, live signed-out Maps |
| Find an injection permit, compare volumes with its limits, follow disposal water to a lease | Injection and disposal, Layers, Filters, Records | Injection popup and well blocks, injection table and facets, Texas P-18 system card and operator Disposal block |
| Read a production spike or DUC, color a well, see where filtered wells produce | Layers, Operator & field acreage, Drilling timeline | Spike and DUC keys and popups, Wells style panel, Active tracts color control and Layers sections |
| Use Inventory, Drilling odds, Pooling or Heating up with Enterprise access | Enterprise map layers, Layers, Records, Plans | Production feature gates, layer options, tract and bench cards, ranked units, pooling filings and the Heating up timeline |
| Find a company across states, a filing, or a record recently opened | Search, Search results, Operators & Fields, Map tour | Public operator directory, company card and team review, search groups and sorting, Recents and record lookup access |
| Import API numbers or a tract, track a filing or inspect a spill | My Data, Alerts, Records, Well records | Map Import and paste controls, match review and filter action, shared Alerts panel, well and lease compliance blocks |
| Read a production band or valuation across states and use records before downloads finish | Production in view, Place card & Ask, Selected areas, Row cards, Data tables, Map data on this device | Place curve and per-state sources, state reporting-unit economics, decline workbench, server reads for lists and opening records |

### Screenshots and publication

Thirteen screenshots were captured from quickscout.io and visually reviewed. Seven are new: injection options, an injection well’s permit comparison, DUC and production-spike keys, Active tracts color, the import form and a public operator profile. Six replace the previous pricing, Maps overview, Account menu, Layers, place-card entry and production-band captures. The capture times, crops, commit and hashes are in `screenshots/production-captures.json`.

The Enterprise walkthrough is written in text. It directs the reader to controls and source documents without publishing an Enterprise result, ranked list, bench diagram or map. The previous Oklahoma pooling capture and archived workspace imagery are excluded from publication. All 15 former Enterprise help routes redirect to current guides. The strict screenshot check covers the current guide and flags links to the retired imagery.

### Verification

- Mintlify strict validation and the broken-link check passed. Section links were checked against rendered heading targets. Each retired workspace screenshot and the earlier pooling image returned 404 in the local preview.
- All 46 public guides rendered at 1440 × 900 and 390 × 844 in light and dark themes. The browser checked image loading, document overflow and page errors in all 184 combinations. Desktop and phone samples were inspected for legibility.
- The capture-tool tests passed. All 106 reviewed production screenshots matched their hashes and no public image placements were pending. Dynamic wording such as **Colour: Grey** was checked against the captured control.

## November 28, 2026 · 4.0.1

The public health endpoint returned **4.0.1, `ab4e52b`**, matching Strawn `ab4e52bd`. The starting help revision was `2dc3f57` plus the existing working edits in maps/alerts, exports, layers, my-wells, tour, well-labels and tools/ask. A read of the published Filters guide confirmed that readers were still seeing the per-table directions. This refresh is for local review. [App health](https://quickscout.io/api/health) · [Published Filters guide](https://docs.quickscout.io/maps/filters)

### Public guide coverage

The starting navigation had 42 public pages and 153 distinct images in 155 placements. We reviewed the linked images for the control or result they teach. The two new public guides are States and coverage and the CLI. Existing guide addresses and historical fragment targets continue to work. The Enterprise and Workbooks groups retain their hidden navigation and existing URLs.

| Guides reviewed | What a reader can now do or verify | Evidence in Strawn or on production |
|---|---|---|
| Welcome, What’s new, States and coverage, Map tour | Choose a destination or search states, see filing/production limits in Coverage, find the left-rail Filters and Watchlist, and use Select at any height. | Hub and release list, Coverage grid, Power drawer, map chrome, project watchlist |
| Filters, Search, Search results, Data tables | Build a multi-condition filter, change the map look, set conditions aside, save or restore filters, keep an area fixed, and control the extent of a table or search result. Search opens under the field; the full list uses the Search tab. | FiltersCard, LocationPanel, mapOwner, readBack, saved filters, ScopeMenu, SearchFooter, phone filter line |
| Operators and fields, Operator and field layers, Records, Row cards, Compare, Charts, Map data | Filter the operator or field’s wells, read coverage by state, add a condition from a card, compare eligible records, and distinguish server search from downloaded data. | Operator/field state books and cards, compare, table engine, server-first search |
| Layers, Well labels, Map settings, Drilling timeline, Formation tops, Well logs | Find layers for the states in view, inspect pooling and surface owners, go from Settings to Wells for marks and labels, and pick a log by suite and depth. | Layer state catalogue, Analytics visibility, WellMarksLabels, LogsLayerPanel, tract box and pooling cards |
| Production in view, Ask the map | Read the Texas place card’s P10/P50/P90 band, distinguish horizontal and vertical wells, follow counted-whole leases into the production panel, and work with a map answer. | WellsCurve, PlaceListSections, production drawer, map agent |
| Select an area, Exports, Printing, Plats | Select from the standalone control or an owner’s contiguous land, read sources across states, choose export formats for the records held, and print a map or area. W-1 plats and bulk RRC formats identify Texas. | Selected area card and report, area-export/otherStates, PrintStudio, PlatsLayerPanel |
| My Data, My Wells, Well records, Cross-sections, 3D | Follow saved area conditions, reader edits and state-specific availability. A cross-section accepts Texas wells; dedicated 3D access and device rules are called out. | AreaScopePicker, map filter extras, ownRowsAnswer, SectionPicker, subsurface entry gates |
| Alerts in Maps, Alerts, Watchlist (in the tour) | Choose the state and filings that a template offers, read the weekly findings beside the map, and return to a watched record. | AlertComposer, Alerts quick panel, WatchlistDrawer |
| Ask, Files from Ask (formerly Pages) | Use account chat and sources, create or revise an artifact, find its versions and downloads, and share according to its kind. Tables support named recipients. | Ask and Files words, Files viewer, sharing rules, map file cards |
| Dashboard, CLI, Wellbore Builder, Well report | Switch state briefings, run a read-only command, import a bore or survey and save a schematic revision, or print the available report. | Dashboard state specifications, CLI command catalogue and access, production wellbore editor, well report |
| Sign in, Plans, Account, Owner Portal | Distinguish visitor, free and paid entry points. Choose Independent or Company where eligible, use the account review dialog, and enter the reader-facing Owner Portal. | Deployed pricing and Owner Portal entry, entitlements, checkout and account actions |

### Filters checked in the app

On production 4.0.1 we selected Midland County, PIONEER NATURAL RES. USA, INC. and a minimum TD of 9,000 ft. **Only matches** and **Highlight** each showed 3,556 wells at the same camera position. Pausing TD left the county and operator active and raised the count to 5,918. The guide’s two image tabs compare the map at that fixed position. The TD screenshot shows the histogram, the lower bound and the missing-value control.

We also selected Utah and KODA GNB, LLC, then used **Zoom to** to frame the matching wells. The local signed-in checks covered restoring the depth condition, switching tables, the search footer with a held view and county, and phone Clear and Undo. The ignored local comparison gallery (`screenshots/.auth/local-review/index.html`) records the earlier 4.0.0 rehearsal.

### Screenshots

The revised guides use 118 distinct images in 122 placements. We visually reviewed 38 screenshots captured directly from quickscout.io at 4.0.1. Their capture times, revision, dimensions and hashes are in `screenshots/production-captures.json`.

The signed-in captures include the Midland and Utah filters, Search area in the full results, the Texas tract box with **View land record**, and the Texas place card’s two-year production band. Files shows the Show menu. Alerts shows a demonstration search. Wellbore Builder shows public RRC equipment. The CLI capture contains only the help response. The Alerts guide describes the weekly chart in text because the live account's chart contains personal alert activity.

Earlier production screenshots still illustrate controls whose behavior is current. Some have tighter crops to remove a retired rail or toolbar. Examples include lease exports, selected-area actions, well edits, cross-section picks, the production panel, county alerts, 3D, well reports and Owner Portal. The screenshot recipes live in `screenshots/shots/`. Run `live-midland-filter-comparison` to capture the three map states in sequence.

### Validation

- Mintlify build validation and the internal-link check passed. Prior public guide addresses and heading targets were preserved.
- All 44 public guides were checked at 1440 × 900 and 390 × 844 in light and dark mode, covering 176 distinct page, size and theme combinations. The guides with newly embedded production captures were checked again in the same four layouts.
- All three capture-tool tests passed. The strict screenshot check verified 100 reviewed production hashes and every linked image with zero public screenshot markers remaining. The label scan also covers example data, controls whose names include counts, server-provided fields and the hidden guides.

## 2026-11-16: public guides against production

**Scope and evidence.** Reviewed all 42 pages in the public navigation, including the new 3D guide. Changed 34 pages and retained eight after reviewing their instructions against the deployed changes. The 17 hidden Enterprise and Workbooks pages are byte-for-byte unchanged. The starting help revision was `8dcb61b`.

Production `https://quickscout.io/api/health` identified version 3.2.0, commit `fc4a7aa` (`fc4a7aa3` in Strawn). Each new capture checked that revision. The local Strawn checkout was `eb53092b`; its later Lidar layer is excluded. Files, Workbooks, My documents, map Geology/petrophysics and Owner Portal v2 remain unadvertised because they ship dark. Petrophysics in a well card and the Log tab is live and is documented separately from the hidden map layer.

**Status.** The public-guide refresh is complete. All 42 public guides were checked against the deployed source; 73 new annotated screenshots were captured on production and visually reviewed. This includes the signed-in tables, records, selection, exports, logs and 3D views. Six optional illustrations that require saved account data remain text-only; their instructions are included below and in the guides.

### Page coverage

Source shorthand: `M` = `src/app/(app)/maps/`, `P` = `src/app/(app)/(main)/`; `lib/` = `src/lib/`, all in Strawn at the production revision. Source review is evidence of the implemented behavior, not a claim that every authenticated interaction was exercised.

| Guide | Result | What was checked or changed | Main source |
|---|---|---|---|
| `index` | Updated | Current map capture and links to the new tasks. | `M help/anchors.ts; lib/hub/releases.ts` |
| `whats-new` | Updated | November changes, with existing sections retained. | `lib/hub/releases.ts; deployed changes through fc4a7aa` |
| `get-started/sign-in` | Updated | Current account and sign-in destinations. | `P _portal/; lib/hub/places.ts` |
| `get-started/plans` | Updated | Full and Ask access; 3D; current pricing comes from Account. | `lib/account/view.ts; lib/ask/; M subsurface/entry/buttonState.ts` |
| `get-started/billing` | Updated | Review before changes; team signup by email while team checkout is off. | `lib/account/; P billing/` |
| `maps/exports` | Updated | Current toolbar, batched area files and selected-area report. | `M area-export/; selection/report/; data-table/` |
| `maps/printing` | Updated | Area report and landscape PDF workflow. | `M selection/report/; area-export/` |
| `maps/tour` | Updated | Current chrome, phone layout, start drawer and 3D. | `M phone/; help/anchors.ts; subsurface/entry/` |
| `maps/search` | Updated | Current record results and Search tab hand-off. | `M search/; data-table/datasets/search/` |
| `maps/search-results` | Rewritten | Best match, type lists, persistent Filters and map footer. | `M data-table/datasets/search/, especially SearchFooter.tsx` |
| `maps/layers` | Updated | Surface owners, Seismic clicks, Logs choices and current Layers card. | `M layers/; logs/LogsLayerPanel.tsx; surface-owners/` |
| `maps/settings` | Updated | Current Settings capture, card side and popup choices. | `M controls/dropdowns/settings-dropdown.tsx; workspace/mapPrefsStore.ts` |
| `maps/production-panel` | Updated | Current panel; removed obsolete percentile-band description. | `M components/drawer-contexts/production/` |
| `maps/drilling-timeline` | Retained | No guide change needed for the deployed timeline controls. | `M timeline/DrillingTimeline.tsx` |
| `maps/well-labels` | Retained | Settings entry, fields, presets and placement remain current. | `M config/well-labels.ts` |
| `maps/operator-field-layers` | Retained | Layer settings remain distinct from the open record’s Show on map. | `M layers/initialize-operator-polygons-layer.tsx; layers/initialize-field-polygons-layer.tsx` |
| `maps/plats` | Retained | Placement, layer controls and removal still match. | `M plats/` |
| `maps/alerts` | Retained | The shared form and its alert types were checked on production. The detailed server-provided narrowing labels retain the earlier evidence noted below. | `lib/alerts/; P alerts/composer/; see 2026-11-02 audit` |
| `maps/records` | Updated | Expanded Totals, related leases, county New wells, popup and 3D. | `M data-table/inspector/; data-table/datasets/; subsurface/entry/Lease3DVerb.tsx` |
| `maps/selection` | Updated | Owner blocks and holes; well list; producing rings; history; report. | `M selection/; data-table/datasets/selection/; selection/report/` |
| `maps/compare` | Updated | Compare offsets and cumulative Months on production. | `M compare/useCompareOffsets.tsx; data-table/datasets/leases/offsets.ts; data-table/compare/milestones.ts` |
| `maps/my-wells` | Updated | Reader’s values follow records, exports and lease 3D. | `M data-table/datasets/wells/openWell.ts; subsurface/entry/leaseMembers.ts` |
| `maps/my-data` | Retained | Kinds, import, layers and saved data instructions remain current. | `M components/drawer-contexts/my-data/` |
| `maps/subsurface-3d` | New | Area structure and lease views, camera, path evidence and limits. | `M subsurface/entry/; subsurface/scene/chrome/; subsurface/scene/modules/` |
| `maps/well-logs` | Updated | Log types and petrophysics caveats; removed misleading figures image. | `M logs/LogsLayerPanel.tsx; logs/PetroZones.tsx; data-table/inspector/rockWater/` |
| `maps/cross-section` | Updated | Resizable share of the map; link to 3D. | `M xsection/; P prospect/cross-section/` |
| `maps/formation-tops` | Updated | Current Layers terminology and removed stale layer capture. | `M components/drawer-contexts/my-data/TopsHome.tsx; layers/` |
| `maps/depth-records` | Text-only cleanup | Existing record kinds and editing flow remain current; an optional illustration needing saved records was omitted. | `src/app/components/well-record/; M data-table/inspector/report/RecordsBlocks.tsx` |
| `maps/ask-the-map` | Updated | Full access, answer-time map actions and current chat behavior. | `M agent/actions/settle.ts; lib/ask/` |
| `maps/pages` | Updated | Full and credits; current Your pages list, search and sort. | `src/app/(app)/artifacts/ArtifactIndex.tsx; ArtifactChat.tsx; ArtifactViewer.tsx` |
| `maps/data-panel` | Updated | More, Customize tabs, toolbar and Record tab map controls. | `M data-table/; data-table/datasets/record/RecordBand.tsx` |
| `maps/operators-fields` | Updated | Current table opening and card behavior; removed stale captures. | `M data-table/datasets/operators/; data-table/datasets/fields/` |
| `maps/filters` | Updated | Persistent Filters, Table lists and Map shows; saved-filter limits. | `M data-table/engine/mapLinkText.ts; data-table/datasets/record/RecordBand.tsx` |
| `maps/row-cards` | Updated | Lease 3D and Compare offsets; current card instructions. | `M data-table/inspector/; data-table/datasets/leases/` |
| `maps/charts` | Updated | View → Charts and analysis; current table controls. | `M data-table/` |
| `maps/offline` | Updated | Operators server answers; lighter devices; old copy during refresh. | `M data-table/engine/snapshotDb.ts; engine/serverMode.ts; utils/lite-map.ts` |
| `tools/alerts` | Rewritten | One map and side panel, findings windows, history and form. | `P alerts/; lib/alerts/footprint.ts` |
| `tools/well-report` | Retained | Report and download controls remain current. | `P wells/components/well-report/` |
| `tools/wellbore-builder` | Retained | Builder and export instructions remain current. | `P wellbore/` |
| `tools/dashboard` | Rewritten | Texas activity, well profile and personal findings. | `P dashboard/` |
| `tools/ask` | Rewritten | Current Ask page, Full gate, sources, edit/retry and history. | `P ask/; lib/ask/` |
| `owners/overview` | Updated | Production legacy portal; removed marketplace directions. | `P owners/page.tsx; owners/LegacyOwnersPortal.tsx` |

### Screenshots

Seventy-three new annotated WebP images were captured from `https://quickscout.io` at `fc4a7aa`: 13 without an account and 60 after production login. They cover current navigation, Search, filters, tables and exports, record cards, comparison, selected areas and reports, 3D, logs and petrophysics, cross-sections, layers, Alerts, Ask, Dashboard, Your pages and the legacy Owner Portal. Every image was inspected for legible controls, correct callouts, loading states and private data. The signed-out state is identified where it affects the instructions.

`screenshots/production-captures.json` records each reviewed image's URL, commit, capture time, viewport, crop where used, dimensions and SHA-256 hash. Most desktop captures use 1440 CSS pixels across; the comparison close-up uses a narrower window. Phone uses an iPhone device profile at 390 × 844. Images are 2×. Narrow panels have matching display widths to avoid enlarging them in the guide. Callouts point to actual rendered controls and retain their real access state.

Older referenced images were reviewed in contact sheets. Close-ups whose instructional controls still match were retained. Images with obsolete tabs, toolbar labels, card controls, layer names or petrophysics figures were replaced or removed from their guides. Old assets were not deleted. Retained older images are not represented as captures from today's build.

The capture harness now fails on missing required login, no matching recipes, build mismatch, capture failure or cleanup failure. It waits for visible loading placeholders to settle. Annotation targets must fit the crop; badges stay inside it. A successful capture replaces every matching marker and alt text, including shared images. The known-write block includes Ask, account and billing routes. Private layer names, property rows and account details were kept out of frame; the alert form's telephone number uses its example number, identified in the alt text. No account changes, saved fixtures or credit-spending requests were made in this pass.

### Examples kept as written instructions

These six optional illustrations require saved demo data that was not available in the signed-in account. Their sections remain usable as written instructions. Their placeholder markers were removed; they are not unfinished capture recipes.

| Guide | Optional illustration | Reason |
|---|---|---|
| `maps/my-wells` | A saved correction (`correct-a-well-4`) | Would write a well correction to the account. |
| `maps/my-wells` | CSV column mapping (`my-wells-import-map-columns`) | Reaching the mapping screen creates a server-side import. |
| `maps/my-wells` | My Wells layer (`live-my-wells-layers`) | The layer appears after the account has a saved well. |
| `maps/formation-tops` | Saved private picks (`maps-tops-my-data`) | Needs an uploaded or saved set of tops. |
| `maps/depth-records` | Well records card (`maps-depth-records-card`) | Needs saved depth records suitable for a public example. |
| `maps/pages` | Shared page (`pages-view-only`) | Needs a saved and shared page; creating one with Ask spends credits. |

All current read-only production recipes were exercised. A future illustration for these six examples should use an approved demo fixture and its cleanup recipe.

### Verification

- Mintlify validation passed; the internal link check found no broken links.
- The final preview checked 32 page/viewport/theme combinations: 3D, selection, Search results, data tables, well logs, comparison, Alerts and Owner Portal at 1440 × 900 and 390 × 844, in light and dark themes. All images loaded; no page overflow or browser errors were reported. Representative rendered pages were visually reviewed in both themes and widths.
- Three capture-helper tests passed: shared embeds and alt escaping, write blocking versus read requests, and crop-boundary rejection.
- All 73 reviewed image hashes match, every linked local image exists, and `npm run shots:check -- --complete` reports zero pending placements on public pages. Every referenced `live-` image must have a reviewed manifest entry.
- Existing public guide paths and section anchors are retained, including `maps/data-panel#record-tab`. The 17 hidden Enterprise and Workbooks pages are unchanged.
- Label review reported 59 unmatched labels among 3,312 bold spans on 59 pages. These are a review list, not a passing test: 11 are on unchanged hidden Enterprise pages; the rest are dynamic labels/counts, schema or server-provided fields, CSS casing, entity spelling or browser print choices. The main alert form and alert types were checked on production; its detailed narrowing labels retain the November 2 evidence. The obsolete Your pages search label and incorrect free-account Ask guidance found during review were corrected.

No Strawn application changes, dependency changes, commit, push or publication were made.

---

## Earlier audits

These records describe the app and open issues on their dates. The November 28 section records the 4.0.1 review.

## 2026-11-02: `maps/alerts`

**What was checked.** Production strawn `5aeed82` (from `/api/health`), against `maps/alerts` as written for the old three-step editor. `3ded8220` (2026-10-31) replaced that editor with one form on every surface, and an **Alert** button on the record cards. The page is rewritten; strawn's rules are in its `docs/alerts.md`.

- **Filter labels are the server's.** They aren't in strawn's source, so `maps/alerts` lists what the form showed on 2026-11-02, opened on :3004 with writes blocked. That form reads a local prod-data-api (`127.0.0.1:8000`), not `api.quickscout.io`, and templates come from the metrics DB. Its `METRICS_DB_NAME` is `next_postgres` on a private VPC host, and the account's alerts show scheduler runs from that day, so this reads as production's data, though it wasn't confirmed through the deployed API. **Forms in the filing**, the date labels and Rig activity by county then show rig's migration 021 is applied. Re-read them if a template changes.
- **The record table is from the code.** The **Alert** panel was opened on a county's card only. What fields, leases and wells offer comes from `lib/alerts/subject.ts`.
- **Duplicate looks broken, and the page says what it does.** It posts the same template, filters, `min_results`, frequency and preferences under a new name (`toAddRequest`), and `unique_task_configuration` (prod-data-api 238) ignores the name, so an alert with preferences gets a 409 and *An identical alert already exists*. Read from the code. It wasn't run, because that writes to the account. The page should change if the button does.
- **Not updated, and now out of step:** `tools/alerts` still describes the three steps, **Run history**, and the Table and Cards views, and `alerts-page.webp` shows the old page. `/alerts` was rebuilt by the same commit.

**Screenshots, 2026-11-02.** Against :3004 at strawn `8a52528b` plus its working tree. Between that tree and `5aeed82`, alert code differs only in what `useAlertUser` returns.

- `alert-form`, `alert-narrow`, `alert-delivery` and `alert-panel` replace `alert-area`, `alert-source` and `alert-review`. `alerts-drawer` is re-shot.
- **The account's mobile number** shows in the form as **Text to ‹number›**. `maskPhones` swaps it for the form's example number and throws if one remains.
- **The projects an alert belongs to** come off its row in the drawer (`hideAlertProjects`).
- Every frame was looked at. The only non-GET requests were reads, including `user/notifications/preview`, and nothing was saved.

## 2026-10-24 pass

**What was checked.** strawn `d3e054a0` plus its uncommitted tree as of 2026-10-24 15:00, against the 2026-10-22 pass. Two changes reach the help pages, and both are uncommitted in strawn [U]:

- **Area export** [U]. Source: strawn `src/app/(app)/maps/area-export/` (ExportCard, choices, ExportStatusRow, job, area) and `docs/maps-area-export.md`.
  - One **Export** tile on the Selected area card and on the county card opens the Export card: rows by data, format buttons on each row, and one zip with a README. On the Selected area card it replaces `Export ▾`, which never shipped.
  - The land grid and the NAD27 coordinates come from two new prod-data-api routes, `/land/tracts` and `/geo/nad27`, which deploy before strawn. Until they do, the card says *Needs a server update.* and its map files are WGS84. The pages describe the card as it will be once they're deployed.
  - The Wells and Leases tabs' ASCII4, OWX, DRI and Production CSV have no limits now: past one request's ceiling they're written in batches, with progress and **Cancel** in the footer.
- **Synopsis at the foot** [U]. Source: strawn `data-table/inspector/synopsis/synopsis.ts` (`zone: 'foot'`, `movedToFoot`). The block now sits under every other block on well, lease, operator and field cards, including the Permit and Injection layouts. It used to be on top (lease, operator, field) or under the Header (well).

**Pages changed.**
- `maps/exports`:
  - the description, and a fifth card on the front door;
  - four rows in *Find your export*, and the *Watch the footer* step;
  - the Wells and Leases tables lose their Limit column;
  - a new section, *Export an area or a county*: its steps, its rows, *While it's written* and *What's in the zip*;
  - troubleshooting: *An option is greyed out* loses its over-a-limit bullet, *fewer wells* gains two bullets, and *An area's export stopped* is new;
  - *More places to export*.
- `maps/selection`: the **Export** button and the *Export* section, rewritten for the Export card.
- `maps/records`:
  - *Synopsis* says it's at the foot;
  - the well Overview table, the lease Overview list, and the operator and field block lists end on **Synopsis**;
  - the county card gains **Export**, and *Selected areas* mentions it.
- `maps/row-cards` and `maps/operators-fields`: the Synopsis is at the foot.
- `maps/data-panel`: the footer counts off a batched export, with **Cancel**.
- `whats-new`:
  - the intro, and the Synopsis bullet;
  - *Select an area*'s Export bullet;
  - a new section, *Export an area or a county, in one zip*.
- `index`: a task line, and the *Screen and export* sentence.

**Screenshots, 2026-10-24.** Taken against :3004 at strawn `d3e054a0` plus its working tree, as the 10-15 account (session saved 10-22). The images were backed up to the session scratchpad first.
- **New: `selection-export`**, a step in `shots/selection.mjs`, on `maps/selection` and `maps/exports`. It reads `/land/tracts` and `/geo/nad27` from a local prod-data-api: `LOCAL_API=http://127.0.0.1:8000` turns on a fetch rewrite inside the step. Re-take it without `LOCAL_API` once those routes are deployed.
- **Re-taken:**
  - the `selection` walkthrough, because the Export tile has lost its ▾;
  - `lease-card`, `operator-card`, `field-card` and `find-a-record` 1–4, for the Synopsis;
  - `county-card`, for its **Export**;
  - `data-export`, `data-export-leases` and `record-tab-export`, whose limit lines are gone.
- **Looked at and left alone:** `well-card`, `well-card-builder`, `whats-new-map` and `row-card`. In each, the Header or the Wellbore fills the card, and the Synopsis was never in view.

**Verification (2026-10-24).** `npm run validate` passed and `npm run check` found no broken links. `npm run labels` finds the same 44 unmatched labels as on 10-22, none of them on a page changed today.

## 2026-10-22 pass

**What was checked.** strawn `d3e054a0` (2026-10-22) plus its uncommitted tree, against every page written for `150643c9`. Production strawn is still `0e2ad0d6` (2026-10-01), so the whole site still documents the next deploy.

**New page.** `maps/selection` ("Select an area", Records group): Select and Shift-drag; Box, Shape, Wells and Survey; the Selected area card, its blocks, Narrow, Show on map, the Selected area tab, Export, Add an area, Edit outline, Save area, Compare, the tag and Clear. Source: `selection/` (selectHintView, SelectHint, SavedAreasMenu, SelectionTag, SelectionMapVerb, mapShowWords); `data-table/datasets/selection/` (inspector/SelectionCard, blocks, NarrowCard, ExportMenu, exportModel, verbs/); `docs/maps-selection.md`.

**What changed across the site.**
- Every page but `maps/pages`, `tools/alerts`, `tools/ask` and the hidden groups was revised. 199 unmatched bold labels went to 45, all reviewed (below).
- The county card replaces the county drawer: `maps/records#counties`, the place card's **Zoom to county** / **View county** (`ask-the-map`, `tour`), county exports, and its Record tab entry points.
- Select replaces box selection everywhere: `tour`, `records#box-selection` (kept as a span), `data-panel`, `exports`, `compare`, `cross-section`, `alerts`, `whats-new` and `index`.
- The 2026-10-16 labels rule: no More menu on cards, no ⋯ menu on blocks (**Export CSV** / **Save PNG** at a block's foot), Copy icons beside ids, gear buttons now **Options**, sentence-case labels, **Full screen** / **Show map** / **Close the tables**, and table Scope **In view** | **All**.
- The well popup opens **On click** by default, with **More** (Logs, Documents, Land & owners, RRC GIS) and the **Standard** / **Large** / **Extra large** sizes.
- My Wells values are shared with the team (`my-wells` rewritten). `depth-records` is now "Well records", with seven new kinds. Tops and formations are in My Data.
- Map data: the server answers for Wells, Leases, Fields and search until their copies land (Pads and Rigs wait). The **Keep map data on this device** switch was added.
- Every paid tier holds the Enterprise workspace (`plans`, `data-panel`, `records`, `whats-new`). The `enterprise-hold` comment blocks are untouched: releasing them, and un-hiding the Enterprise group, is a decision still to make.
- New sections: `layers#style-wells-by-your-data`, Production units, `offline#answer-from-the-server-instead`, and `my-wells`' "Your values and your team's".

**Labels left unmatched (44), all reviewed.** Templates ("Save *N* changes", "Records · 3", "Other ‹kind› in gray", "How ‹kind› polygons are drawn", "Clear wells"); labels the server defines (DST pressures, alert source names); the browser's print dialog; CSS-uppercased **RESTORED V2**; a page name ("Alerts page"); `&rsquo;` text ("Open the well’s records"); the hidden Enterprise pages (not reviewed this pass).

**Unreferenced images.** `card-production-more`, `chart-download` (both show block ⋯ menus) and `lease-card-claim` (Claim came off the lease card 2026-10-20, "for now"; its shot is still in `shots/start.mjs`).

**Harness.**
- `npx playwright install chromium` was needed (Playwright 1.63).
- The saved :3004 session (2026-09-18) had expired, and a reload sent the account to the dashboard. Signing in again saves the account's cached map workspaces and projects too, and those put its project tile on the rail. `lib.mjs` `authState()` now hands a shot the cookies and Clerk's storage only.
- `shots.mjs` hides the left rail's counts (`button[data-help^="nav."] span[aria-hidden]`), because they are the account's.
- Updated for the app since 10-15:
  - Scope chips; **Full screen** / **Close the tables**.
  - Popups open on click and stay pinned, so a log shot closes it (`data-wp-close`). Logs is under the popup's **More** (`.qs-wp-more-t`).
  - Cards: a block is `[data-block-frame=…]`, not `section[data-section]`. Compare is `aria-pressed`. There is no card **More**: the wellbore builder is at the foot of the Wellbore block, documents come from **Blocks**, **Report** is a link.
  - `… settings` buttons are `… options`. Plat **Zoom to** / **Done**, **Clear all**. Map data's per-row **Repair** / **Remove**.
  - The Operators tab waits for the leases copy (see below).
- New modules and shots:
  - `shots/selection.mjs`: five steps.
  - `county-card` and `card-production-foot` in `cards.mjs`; it replaces `card-production-more` and `chart-download`.
  - `map-data-server-switch` in `search.mjs` and `maps-style-wells` in `chrome.mjs`.

**Screenshots, 2026-10-22.** Against :3004 at strawn `d3e054a0` plus its working tree, as the 10-15 account.
- **Re-taken or new: 144 of 155.** Every one was looked at.
  - `ask.mjs` (23) and `ask-ai` ran with Craig's go-ahead ("Ask and My Wells fine"). They wrote to the account, and each fixture was removed after its shot:
    - one Ask turn, its thread deleted from History;
    - the page `Help demo — Top oil wells in view`, moved to Trash, where it stays 30 days;
    - a Total depth correction on SCOTT #3, back to the RRC;
    - a HELP DEMO #1H well, deleted.
  - `ask-the-view-4` came out without a well's card, so its alt names the follow-up questions only.
  - `pages-link-card` shows the card's name cut to "Help…" by the Ask column's 400 px.
- **Not re-taken:**
  - **Enterprise (8):** they switch the account's active project. Craig said not to run them (2026-10-22).
  - **`lease-card-claim`, `card-production-more`, `chart-download`:** no page uses them.
- `ask.mjs` updated for the app since 10-15:
  - **Well card:** the card's verb is **Edit** (**Edit · 3**).
  - **Editor:** after a save it reads *Your team sees your values*.
  - **Popup:** an own well's popup opens on a click, and the shot waits for its `.qs-wp-bar` placeholders to go.
  - **My Data:** **Open** on the My wells row, **Add well**, **Import wells or records (…)**, the Mine | Team export row, **Close the import**, the grid's **Team** chip, and **My Wells options** in Layers.
  - **Cards and tables:** **Close the card**, **Hide data tables**.
  - **Edit together:** its read, `POST /well-edits/wells/views`, is let through the write block.
  - **Harness fix:** `FIND_MAP` was used without being exported from `lib.mjs`.
- Changed for the next run of the Ask walkthrough (not yet run):
  - **Step 3:** waits for the camera to stop.
  - **Step 4:** re-reads the labels, compares well names without their "#", and opens a ranked well through its popup's **View well**.
  - **Link card:** widens the column (End on its edge) and centres the card.
  - **Viewer:** badge 1 moves right of the access chip.
- Open markers still need a picture:
  - `maps-production-units` (needs prod-data-api's units tiles)
  - `maps-tops-my-data`
  - `my-wells-import-map-columns`
  - `maps-depth-records-card`
  - `pages-view-only`
  - Workbooks and Enterprise
- The cross-section's five wells are four now: at the shot's zoom eight KING wells share KING, E. F. #2R's spot.

**Page fix from the Ask shots.** `ask-the-map` said a click on a numbered label "or the well beside it" opens its card. A ranked well's label takes no click, and a click on a well opens its popup, so step 4 and "What Ask can do" now say so.

**Seen in the Ask answer (app behaviour, not changed):**
- Each named well carried two labels: its rank ("4 CROSS BAR RANCH #3003 · 3.19M bbl") and its mark ("4 COG OPERATING · CROSS BAR RANCH 3003").
- Those labels round volumes (*4.63M bbl*), not the exact figures elsewhere in the app.
- At the default width, the page card in the Ask column cuts its title to "Help…".

**App bug seen while shooting.** With the leases copy not on the device, the Operators tab reads *Could not read the operators in this view — the server engine cannot keep a table built from another temp table (operator_statewide)*. The shots wait for the copy to land. A reader whose browser keeps no copy, or who turned on **Answer from the server**, can't use the Operators tab.

**Verification (2026-10-22).** `npm run validate` passed and `npm run check` found no broken links.

## 2026-10-15 pass

**What was checked.** The sibling `strawn` checkout at `150643c9` (2026-10-15), plus its uncommitted working tree.
**What came before.** The 2026-10-03 audit used `69cf7f04`.

None of `69cf7f04..150643c9` is deployed yet. `origin/main` is `0e2ad0d6` (2026-10-01), so this pass documents the next deploy as a whole.

Workbooks is documented from the `workbooks` branch (worktree `../strawn-workbooks`). Its two guides sit in a hidden navigation group until that branch merges and deploys.

The review compared these with the implementation:
- workflows
- on-screen labels
- access
- persistence
- limits

It does not certify backend responses or deployed behavior.

## Source paths

Source references are in `strawn`, not in this repository:

- Unprefixed app paths start at `src/app/(app)/maps/`.
- `A/` starts at `src/app/(app)/(main)/`.
- `P/` starts at `src/app/(app)/(main)/prospect/`.
- `W/` starts at `src/app/(app)/workbooks/` in `../strawn-workbooks`.
- `src/` and `docs/` start at the app repository root.

[U] marks a statement that rests on uncommitted strawn code. Re-check those against the deploy commit before publishing.

## Every guide

| Guide | Implementation references | Audit result |
|---|---|---|
| `index` | MapsShell.tsx; src/lib/brand/links.ts | Updated: What's new card; tasks for compare, logs and cross-sections; overview re-shot. |
| `whats-new` | (every guide below) | Added: this update's headline changes and a "Where things moved" table. |
| `get-started/sign-in` | MapsShell.tsx; components/auth/PlanLine.tsx | Updated: the plan line, **See plans** / **Billing**, landing on the map. |
| `get-started/plans` | src/lib/auth/entitlements.ts; components/drawer-contexts/registry.ts; utils/map-link.ts | Updated: cards instead of drawers; what a paid plan unlocks from the map; checkout returns to the view; Ask and synopsis credits. |
| `get-started/billing` | A/billing/page.tsx; MapsShell.tsx | Updated: **Profile** → **Billing**. |
| `maps/tour` | MapsShell.tsx; controls/main.control.tsx; controls/command-bar/; controls/components/map-context/; controls/map-controls/ | Rewritten: rail panels, place control at top centre, **Cross section** and Ask column, status bar, compare tray, popup 2a, cards. |
| `maps/search` | controls/search.control.tsx; controls/command-bar/; components/drawer-contexts/search/ | Rewritten: the typeahead's groups, keys and compare verb; the one-line live search; number search opens a Record tab. Results moved to their own page. |
| `maps/search-results` | data-table/datasets/search/ (SearchOverview, SearchLedger, SearchDrill, SearchNames [U], SearchToolbar, SearchFilters); components/drawer-contexts/search/local/searchAreaDraw.ts | Added: type tabs, via lines, Named / Not named [U], drill-down, Filters incl. a drawn area, Sort, **Only these on map**, map↔list. |
| `maps/layers` | controls/dropdowns/layer-dropdown.tsx; components/EntityMark.tsx; layers/entity-map-marks.ts | Updated: record marks; **My Wells**, **Formation tops** and **W-1 plats** rows; the Logs capsule. Settings moved out; `#settings` kept as a stub. |
| `maps/settings` | controls/dropdowns/settings-dropdown.tsx; controls/dropdowns/CardSidePicker.tsx; controls/map-controls/MapStatusOptions.tsx; workspace/wellPopupSizePref.ts [U] | Added: every Settings section, the status bar's parts, popup size [U]. |
| `maps/drilling-timeline` | timeline/ (WhichWellsRow, DrillingTimeline, useTimelinePrefs) | Updated: Wellbore, years, operators in their colours, **Fit**, horizontals as sticks. |
| `maps/well-labels` | controls/well-style/WellStyleModal.tsx; my-wells/editor-rows.tsx | Updated: a My Wells **Map label** replaces the operator's name. |
| `maps/production-panel` | components/drawer-contexts/production/ProductionDrawer.tsx | Added. |
| `maps/operator-field-layers` | components/drawer-contexts/polygon-layers/; docs/maps-polygon-layers.md | Added: Operators and Fields panels, colours, stripes, Add top 5, field measures. |
| `maps/plats` | plats/; data-table/inspector/report/documentsModel.ts | Added: **Add plat**, the Documents Map column, Layers → W-1 plats. |
| `maps/alerts` | A/alerts/composer/ (AlertComposer, AlertQuickPanel, WherePicker, NarrowFields); lib/alerts/; components/drawer-contexts/alerts/; data-table/inspector/verbs/AlertVerb.tsx | Rewritten for the one form and the **Alert** button (2026-11-02). Filter labels read from the live form. |
| `maps/records` | utils/open-map-record.ts; data-table/inspector/ (SoloInspector, PendingCardView, inspectorStore, cardSide, synopsis/); datasets/*/inspector/ | Rewritten as "Record cards": the left drawer's record views were deleted 2026-10-06. Covers card side, Back/Esc, the placeholder, Synopsis, each card's verbs, what still opens in drawers, land. Anchors kept. |
| `maps/compare` | compare/; data-table/compare/; docs/maps-compare.md | Added. |
| `maps/my-wells` | my-wells/ (WellEditor, BulkWellEditor, import/ImportWizard); components/drawer-contexts/my-data/MyWellsHome.tsx; data-table/datasets/wells/ownRows.ts | Added: editor, Add a well, scout-ticket import, grid, export, entry points. |
| `maps/my-data` | components/drawer-contexts/my-data/ | Updated: the My wells row. |
| `maps/well-logs` | layers/initialize-logs-layer.ts; config/published-logs.config.ts; logs/; data-table/inspector/logs/WellLogsBlock.tsx; components/drawer-contexts/published-logs/PublishedLogDrawer.tsx | Added. Regulatory-catalogue sections depend on the catalogue being public in production (see below). |
| `maps/cross-section` | xsection/ (CrossSectionPanel, PickRow, SectionHud, SectionToolItem, RockPicker, FormationAdd, usePickGestures, curves/ [U]) | Added: picking, the panel, flattening, lithology, Pick tops, depth records on a bore. Log tracks and the Zoom foot are [U]. |
| `maps/formation-tops` | layers (formation tops); data-table/inspector (tops section); my-wells/ (Tops tab) | Added. |
| `maps/depth-records` | intervals/IntervalsEditor.tsx; data-table/inspector/intervals/IntervalsBlock.tsx | Added. |
| `maps/ask-the-map` | controls/components/map-context/ (MapContextPill, PlaceHere, PlaceListSections); agent/ (AgentColumn, AgentComposer, AgentThread, StepTrail, MapAgentProvider); layers/agent-layers/AgentLayersChip.tsx; contracts/agent-capabilities.json | Rewritten as "The place card and Ask": the new place card, the docked Ask column, what Ask can do, the Undo row, credits. |
| `maps/pages` | src/app/(app)/artifacts/ (ArtifactViewer, ShareDialog, ArtifactIndex, PublicArtifactView); P/discuss/ArtifactLinkCard.tsx | Added. |
| `maps/workbooks`, `maps/workbooks-share` | W/; maps/workbook/ (branch); design/workbooks/README.md (branch) | Added from the branch; hidden group. `pages#your-pages` must be rewritten when the branch replaces the /artifacts index. |
| `maps/data-panel` | data-table/components/ (DataTableWorkspace, PanelStrip, EntityTabs); data-table/engine/recordTab.ts; data-table/datasets/record/ | Updated: Search, Record, Compare, Log and My wells tabs; `#record-tab`; `c` to compare; selection bars; hover chip [U]. |
| `maps/operators-fields` | data-table/datasets/operators/; data-table/datasets/fields/ | Updated: card blocks and verbs; Show leases / Show wells open a Record tab. |
| `maps/filters` | data-table/components/SavedFilters.tsx; data-table/engine/ | Updated: the session tabs and how they relate to filters. |
| `maps/row-cards` | data-table/inspector/; inspector/production/workbench/byWell/ [U] | Updated: one card with history; layouts where they remain; verbs; By well [U]. |
| `maps/charts` | data-table/components/AnalysisSlot.tsx; data-table/engine/chart/ | Updated: P-4/Frac sample size [U]; Analyze's Compare vs the compare tray. |
| `maps/offline` | local-data/ (MapDataDialog, LocalDataPanel, panelSummary, rowState); data-table/engine/ (storage ceiling, serverSnapshotDb [U]) | Rewritten as "Map data on this device". |
| `maps/exports` | data-table/datasets/wells/export/; data-table/datasets/leases/export/; data-table/datasets/leases/inspector/LeaseCard.tsx | Updated: every export from cards and the Record tab; By well [U]; Production panel and My Wells exports. The drawer routes are gone. |
| `maps/printing` | print/exportPrint.ts | Updated: exports work in Safari. |
| `tools/well-report` | A/wells/[api]/report/; data-table/inspector/verbs.tsx | Updated: **Report** on the card. |
| `tools/wellbore-builder` | A/wellbore/; data-table/datasets/wells/inspector/ | Updated: card **More** → **Open in the wellbore builder**. |
| `tools/alerts`, `tools/dashboard`, `tools/ask` | A/alerts/; A/dashboard/; A/ask/ | Reviewed: unchanged since the 2026-10-03 audit. |
| `owners/overview` | A/owners/; data-table/datasets/leases/inspector/LeaseCard.tsx | Updated: claim from the lease card's **More**. |
| `enterprise/well-logs` | P/uploads/; P/cross-section/ | Updated: map cross-section vs Prospect's; picks shared with the org and shown on Maps. |
| Other `enterprise/*` | (see the 2026-10-03 audit) | Not re-reviewed; hidden. |

## Before publishing

1. **Deploy first.** Publish this repository only after strawn deploys. Confirm what is live with `https://quickscout.io/api/health`.
2. **Uncommitted strawn work.** Re-check every [U] statement against the deploy commit: search follow-ups, popup size, By well, the hover chip, server-answered P-4/Frac, cross-section log tracks.
3. **Migrations behind documented features.** Confirm these are applied in production:
   - 214 and 215 (My Wells)
   - 228 (card synopsis)
   - 229 (search set tiles)
4. **The regulatory log catalogue.** It was preview-only in production at the time of writing.
   - Until it is public, `maps/well-logs#regulatory-logs-in-the-viewer` and the catalogue lines on that page and in `get-started/plans` promise more than production shows.
   - Either gate them or confirm the flip.
5. **Plat overlays.** Confirm the plat renderer is configured in production. The app can answer "Plat overlays are not set up on this server yet".
6. **Workbooks.** Keep its group hidden until the branch merges. At merge:
   - rewrite `maps/pages#your-pages`
   - capture its screenshots
   - unhide it
7. **Labels.** Run `npm run labels` and review what it lists.

## Screenshots

There are 157 images. Three aren't referenced from any page: `card-production-more`, `chart-download` and `lease-card-claim`. The drawer-era images were removed: `well-drawer`, `lease-drawer`, `lease-export-production`, `operator-wells-export` and `offline-copies`.

**How they were captured.** Against `next dev` on :3004, signed in as the shots account (Enterprise tier, no project).

- **Layout.** Shots live in `screenshots/shots/<group>.mjs`, with shared helpers in `screenshots/lib.mjs`.
- **Walkthroughs.** These are `steps` shots: one page, a badge per step.
- **Annotations.** Orange rings and badges, provisional until the in-app Help pointer is designed. They point through strawn's `data-help` anchors (`src/app/(app)/maps/help/anchors.ts`) wherever one exists.

**Privacy handling.** Every frame was looked at.

- **Kept out of frame:**
  - the account's My Data layers, hidden in the page
  - its own and its org's logs: the Logs layer runs with **Mine & my org** off
  - its My Wells corrections: lists are filtered to the Help demo items
  - its email: masked
  - the left rail's own counts, where a shot is cropped
- **Enterprise-only controls** (Watch, Deal draft, bulk project actions) are greyed out, as most readers see them.
- **`profile-plan-line`** shows the account's company plan. The account can't show an individual plan's **Billing** or **See plans**.

**Writes.** None reached the account except labelled fixtures that the shots themselves created and removed:

- two Ask threads, deleted
- a HELP DEMO well, deleted
- a correction on SCOTT #3, reverted
- one page, "Help demo — Top oil wells in view", in the account's Trash: the server keeps a trashed page for 30 days, and there is no purge

`screenshots/.auth/fixtures.json` is empty.

**Markers still open:**

| Marker | Why it's open |
|---|---|
| `maps-depth-records-card` | No records to show without creating one |
| `pages-view-only` | Needs a signed-out session and a public share |
| The Workbooks markers | The branch isn't merged |
| `enterprise-log`, `enterprise-deal-curate` | No demo fixtures |

## Verification (2026-10-15)

- `npm run validate`: strict Mintlify validation passed.
- `npm run check`: no broken links.
- `npm run labels`: 2,911 bold labels on 57 pages; 68 not found literally.
  - The 68 were reviewed by hand. They are built from templates ("Export leases as CSV", "Compare *N* wells"), come from the browser's print dialog, or sit in text split across elements.
- Every shot module loads, with 161 unique shot names.
- strawn after adding the anchors:
  - `npm run typecheck`: clean.
  - `npx eslint` on the changed files: no errors.
  - `npm run test:maps`: 3,344 tests passed, including the new `help/__tests__/anchors.test.ts`.
