# Rach & Zach gallery: online handoff

Updated 2026-11-01 (EST). This is the canonical current-state record.
Historical plans and unchecked backlog items are not automatically active work.

## December 3 search exclusion

The December 3 revision applies a noindex header to HTML, redirects and static assets, including photos. The fundraiser also opts out of indexing. Crawlers can read the header on shared URLs, and the sitemap advertises no pages. Guest links retain their existing behavior. See the release PR for the production readback.

## November 1 train arrival countdowns

- Branch `codex/cheer-train-times`, based on deployed main `0585de06af5591997bf83c2f45a2ff57c5cf0a43`.
  Adds Next trains to `/cheer`, with Canal Brooklyn-bound N, 36th Street
  Manhattan-bound N/D, and Atlantic–Barclays uptown Q boards. Each shows the
  next three usable trains, arrival countdowns, and the onward stop prediction
  when provided by MTA. A Train times jump link works on phones.
- New `/api/cheer/arrivals` reads the official NQRW and BDFM GTFS-RT feeds.
  Directional stop IDs were verified against MTA stops.txt; protobuf fields
  follow official GTFS-RT and NYCT schemas. Only assigned trains serving the
  onward destination are shown. Cancelled, skipped, unassigned, departed,
  individually stale, or wrong-direction trips cannot become live countdowns.
- The browser refreshes every 30 seconds while visible and on return to the
  page. Feed age over two minutes hides predictions, including as a page ages.
  Partial outages preserve healthy lines while naming the missing line.
  An empty prediction list is not described as a service suspension.
- `protobufjs` 7.6.5 is promoted from the existing lockfile to a pinned direct
  dependency; no package versions or transitive dependencies changed. No new
  credentials, configuration, database/schema, or authentication changes.
- PASS: Node 24 `npm run verify`: typecheck; lint (0 errors, 16 existing
  warnings); 1,185 unit tests / 17 existing skips; build; search runtime trace;
  54 Chromium tests / 26 existing skips. All ten added unit tests and two
  added browser tests passed. Desktop 1440px/mobile 390px screenshots and
  accessibility checks passed. Real local endpoint returned fresh N/D/Q
  predictions, with arrival and onward stop times. `git diff --check` passed.
- This is the pre-release checkpoint. Required CI/Preview checks and production
  acceptance for this increment are recorded in its PR; use that PR's final
  verification comment for the exact deployed revision, aliases, and live
  checks. Rollback is a revert of this train-times increment.

## November 1 marathon companion

- Authorized release: `codex/marathon-cheer`, based on freshly verified main
  `07a8f6ed82b051bafc542aaef11b1ff0e5775ec0`. Adds the unlisted, noindex
  `/cheer` page for bib 10378, Orange Wave 1, default 09:10 start and 3:25 goal.
  The three stops include exact sidewalk/corner instructions, walking distances,
  map pins, copyable directions, and editable timing saved on each device.
- `/api/cheer/transit` reads only the official MTA public N/D/Q alert feed.
  It filters current/next-three-hour alerts, caches upstream for 60 seconds,
  and labels unavailable or older-than-ten-minute data explicitly. The page
  checks every five minutes while visible. The separate 30-minute personal
  monitor remains outside this application. No live runner tracking is claimed;
  the NYRR app link provides that handoff.
- PASS against the release working tree under Node 24: `npm run verify`
  (Vercel config, typecheck, lint with 0 errors / 16 existing warnings,
  1,175 unit tests / 17 existing skips, production build, search runtime trace,
  52 Chromium tests / 26 existing skips). All 12 new unit and four new browser
  tests passed. Desktop 1440px and mobile 390px screenshots were inspected;
  accessibility, settings persistence, clipboard fallback, timing, and transit
  stale/unavailable states passed. `git diff --check` passed.
- A separate real-feed local integration returned a stale snapshot with its
  actual source timestamp. No alert status or delay duration is invented.
  Native interactive browser access is disabled in this environment; Chromium
  automation and screenshots supplied the browser verification.
- Released in [PR #36](https://github.com/zachringnight/rachandzach-gallery/pull/36)
  at `0585de06af5591997bf83c2f45a2ff57c5cf0a43`. Production deployment
  `dpl_44KpuP4EJUEF3hBvUM93DkUFHxuN` was READY with apex/www aliases;
  public routes returned 200, anonymous admin gating passed, mobile browser
  smoke passed, and the production error/fatal query was empty at 08:23 EST.
  Its PR verification comment records the dated evidence.
- No schema, database, authentication, source media, dependency, existing route,
  or environment changes. Hotel/contact details are omitted. Rollback is a
  revert of the companion release PR; there is no migration to reverse.

## Release and product state

- Production: <https://rachandzach.com>. `main` auto-deploys to Production;
  every other branch receives a runnable Vercel Preview.
- Application release: `4f68ecf6e659f70bb6f3352bcf7ad2804a79aea6`,
  [PR #34](https://github.com/zachringnight/rachandzach-gallery/pull/34).
  The October 5 NYC snapshot shows $8,770.50 of $10,000, 81 donations,
  and $1,229.50 remaining. Donation and race dates remain October 7 and
  November 1. The approved 53-entry supporter wall is separately dated August 17.
- Last verified deployment before the operating-guide change: docs release
  `b792c279ccd31ebda534fd1df32979fa21aabc9d`, deployment
  `dpl_3NU4oUe1fVLpUv37WWCHF51SjAd9`, READY with apex, www, and project
  aliases on October 5. Public routes returned 200; admin routes redirected
  anonymous visitors; runtime-error queries were empty. Recheck Vercel for
  the current deployment ID rather than treating this dated record as live.
- The 1,721-photo archive and guest routes are public; Production admin routes
  require authentication. Preview has an existing `OPEN_ACCESS` exception;
  Preview responses are not proof of the Production authentication boundary.
  Do not remove or expand that exception without separately authorized review.
  Private originals leave through short-lived signed URLs.
  Gallery text uses `gallery_q`; semantic Moment Search uses `q`.
- Google Drive and Dropbox identifiers are configured in Production and
  Preview (`NEXT_PUBLIC_GOOGLE_DRIVE_CLIENT_ID`, `NEXT_PUBLIC_DROPBOX_APP_KEY`).
  Consent/folder handoffs were verified historically; a completed file transfer
  into a guest account has not been established by those checks.
- Supabase is shared with other products. Change only authorized gallery
  resources after tracing current readers, writers, RLS, and storage policy.

## Operating-guide and CI review

[PR #33](https://github.com/zachringnight/rachandzach-gallery/pull/33) compacts
agent guidance, adds the Claude pointer and PR template, and archives the
historical handoffs. Its review reconciles the branch with the October 5
application release without changing application code or the dependency lockfile.

- Every pull request runs the required `npm run verify` check. Workflow-level
  PR path filters were removed because they could leave documentation-only PRs
  waiting forever for a required check that never started.
- Documentation-only pushes skip the duplicate CI run; scripts and other
  non-Markdown files under `docs/` still trigger verification. The redundant
  preview-branch push trigger is removed. Vercel Preview behavior is unchanged.
- `main` remains protected by `npm run verify` and `Vercel`. Confirm a READY
  Preview for the exact head before merging. PR #33's checks and deployment
  links identify its final tested revision and release outcome.
- PASS on the October 6 review: `npm run verify` under Node 24 completed
  Vercel validation, typecheck, lint (0 errors, 16 existing warnings), 1,163
  unit tests / 17 documented skips, build, ONNX tracing, and 48 Chromium
  tests / 26 documented skips. `git diff --check`, workflow YAML/required-check
  assertions, and byte-for-byte archive checks also passed. The diff against
  current main contains no application, test, dependency, or runtime-config edits.
- No production data, provider credentials, source media, or schema change is
  part of this operating-guide release. Rollback is a revert of PR #33.

## Open work and next actions

- Prioritize a separate dependency security patch. The October 5 audit found
  16 advisories (1 critical, 12 high, 3 moderate), including installed Next
  16.3.1. This review does not alter dependencies or claim those findings fixed.
- The old detached handoff checkout at `4cefe66` is preserved under
  `/Users/zsoskin/Codex/archives/rachandzach-gallery/2026-10-05/handoff-4cefe66`.
  Its recovery branch remains; it had no unique work or stash to rescue.
- Guest-account Drive/Dropbox transfers and the intentional live-database
  test gaps remain unverified. Use safe records and authorized environments
  for any acceptance pass; never equate configuration with completed transfer.

## Read by task

- Release and rollback: `docs/VERCEL_CONFIG.md`, the active PR, and current
  Vercel deployment state. Report deployed commit, aliases, smoke checks, and
  runtime errors separately from local tests.
- Catalog or originals: current import/integrity scripts and
  `docs/FACE_TAGGING_TOOL.md`; source pixels remain immutable.
- Latest detailed release and acceptance history:
  [October 5 state preserved before compaction](archive/ONLINE_HANDOFF_pre-compaction_2026-10-06.md).
- Earlier operating-guide and launch history:
  `docs/archive/AGENTS_pre-token-cleanup_2026-08-26.md`,
  `docs/archive/ONLINE_HANDOFF_pre-token-cleanup_2026-08-26.md`, and
  `docs/archive/HANDOFF_CURRENT_pre-token-cleanup_2026-08-26.md`.

Current code and observed behavior outrank archived prose. Read only the
specific historical section needed; do not load the documentation tree by default.
