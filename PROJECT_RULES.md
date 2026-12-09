# PROJECT_RULES.md

## Project Identity

### Name and Description

- **Project name:** ADT Pulse for Homebridge (published to npm as `homebridge-adt-pulse`; the monorepo root manifest is named `homebridge-adt-pulse-project`)
- **Description:** Control your ADT Pulse security system and view sensor status through the Home app.
- **Primary languages:** TypeScript
- **Frameworks / runtimes:** Node.js and Homebridge (plugin), Vite + React (custom config UI), Docusaurus with `@cbnventures/docusaurus-preset-nova` (documentation site), orchestrated as npm workspaces by `@cbnventures/nova`
- **Ownership:** Personally authored and owned by Jacky Liang (`mrjackyliang`) under the MIT license. CBN Ventures supports the project by supplying its build tooling and conventions through `@cbnventures/nova` and `@cbnventures/docusaurus-preset-nova`.

### Repository URL

- **URL:** https://github.com/mrjackyliang/homebridge-adt-pulse

## Repository Structure

### Repository Layout

```text
homebridge-adt-pulse/
├── .changelog/                 — Pending changelog fragments recorded through `npm run changelog`
├── .github/                    — Nova-generated workflows, issue templates, and funding file
├── apps/
│   ├── config-ui/              — Plugin's custom config UI (Vite + React frontend)
│   └── docs/                   — Documentation site and project blog (Docusaurus + Nova preset)
├── assets/                     — Project-owned supporting assets outside workspace source
├── conventions/                — Nova-generated coding convention files
├── packages/
│   └── homebridge-adt-pulse/   — The published Homebridge plugin
├── scripts/                    — Root-level Node scripts (link-nova)
├── tests/                      — Root Vitest suites for project-level configuration
├── .env.sample                 — Nova-generated root environment template (`ROOT_` prefix)
├── AGENTS.md / CLAUDE.md       — Nova-generated agent entry points
├── eslint.config.mts           — Root ESLint flat config (lints the root; ignores `apps/**` and `packages/**`)
├── LICENSE                     — MIT license
├── nova.config.json            — Nova project, workspace, artifact, and workflow configuration
├── package.json                — Workspace root manifest and Nova orchestration scripts
├── PROJECT_RULES.md            — This file
├── README.md                   — Nova-generated project overview and badges
├── SPONSOR_EXEMPT              — Usernames exempt from sponsor-gated support
├── tsconfig*.json              — Root TypeScript project references and root type-check projects
├── VISION.md                   — Purpose, marketing copy, and glossary
└── vitest.config.mts           — Root Vitest configuration
```

### Source Structure

Unqualified `src/` paths in the rest of this document refer to `packages/homebridge-adt-pulse/src/` unless a workspace is stated otherwise.

#### `packages/homebridge-adt-pulse/` — the plugin

- `src/lib/` — Plugin runtime: the Homebridge platform and accessories, the ADT Pulse portal driver and MFA workflow, the adapters for third-party services (portal, report sink, release source), portal shape catalogs and anomaly detection, browser fingerprint fabrication, Zod schemas, the regex registry, and shared helpers.
- `src/config-ui/` — Config UI backend that runs inside the Homebridge UI and serves the setup wizard's request handlers.
- `src/cli/` — Command-line entry points: the `repl` and `test-api` troubleshooting tools, the build-time identity and browser-version snapshot generators, and the identity reader they share.
- `src/types/` — Type declarations mirroring `src/`, plus constant unions and the shared contracts (`AlarmPanel`, `ReportSink`, `ReleaseSource`).
- `src/tests/` — Vitest suites mirroring `src/`, with saved portal HTML and CLI identity data under `fixtures/`.
- `bin/` — Published `hap-repl` and `hap-test-api` launchers for the compiled CLI entry points.
- `config.schema.json` — Homebridge plugin schema and custom UI registration.

#### `apps/config-ui/` — the setup wizard and settings frontend

- `src/pages/` — Setup wizard steps and settings screens, plus the setup and settings layout wrappers that `router.tsx` renders.
- `src/components/` — Shared components used by the pages.
- `src/lib/` — Homebridge theme synchronization into the isolated UI.
- `src/styles/` — Isolated CSS and style objects for components and pages.
- `src/assets/` — Logo images.
- `src/types/` — Type declarations mirroring `src/` one file per source file, plus `shared.d.ts` for types used across files.
- `src/tests/` — Vitest suites for components, theme, pages, and type declarations.
- `public/` — Static assets copied into the build.

#### `apps/docs/` — documentation site

- `docs/` — MDX documentation, one folder per sidebar category (see Documentation Structure).
- `blog/` — Project blog posts and `authors.yml`.
- `src/pages/` — Custom (non-MDX) landing route and its assets.
- `src/tests/` — Content and configuration suites (dotenv, frontmatter, links, Markdown tables, terminology, type declarations).
- `src/types/` — Type declarations for the site source.
- `static/` — Favicons, web manifest, robots.txt, images, and thumbnails.

### Key Files

| File                                                    | Purpose                                                       | When to modify                                                  |
|---------------------------------------------------------|---------------------------------------------------------------|-----------------------------------------------------------------|
| `packages/homebridge-adt-pulse/src/index.ts`            | Plugin entry point; registers the platform                    | Almost never                                                    |
| `packages/homebridge-adt-pulse/src/lib/platform.ts`     | Plugin lifecycle, accessory cache, polling                    | Changing lifecycle, polling, or state handling                  |
| `packages/homebridge-adt-pulse/src/lib/api.ts`          | Portal driver (login, status reads, arm/disarm)               | Portal request or scraping changes                              |
| `packages/homebridge-adt-pulse/src/lib/auth.ts`         | MFA workflow and fingerprint enrollment                       | Changing the setup and verification flow                        |
| `packages/homebridge-adt-pulse/src/lib/accessory.ts`    | Device-to-HomeKit mapping                                     | Changing services or characteristics per device type            |
| `packages/homebridge-adt-pulse/src/lib/items.ts`        | Catalogs of known portal shapes                               | A new portal shape becomes documented                           |
| `packages/homebridge-adt-pulse/src/lib/detect.ts`       | Baseline comparison and detect reports                        | Changing what triggers a detect report                          |
| `packages/homebridge-adt-pulse/src/lib/regex.ts`        | Central regex registry for the plugin                         | Adding or changing a portal or parsing pattern                  |
| `packages/homebridge-adt-pulse/src/lib/schema.ts`       | Zod schemas, shared with `apps/config-ui`                     | Config shape or portal response shape changes                   |
| `packages/homebridge-adt-pulse/config.schema.json`      | Homebridge config UI schema + custom UI registration          | Config shape changes; keep in sync with `platformConfig`        |
| `packages/homebridge-adt-pulse/src/config-ui/server.ts` | Config UI backend endpoints                                   | Setup wizard changes                                            |
| `apps/config-ui/src/router.tsx`                         | Chooses the setup vs. settings screen                         | Changing top-level config UI routing                            |
| `apps/docs/docusaurus.config.ts`                        | Docs site configuration                                       | Navbar, footer, preset, or SEO changes                          |
| `nova.config.json`                                      | Nova project, workspace, artifact, and workflow configuration | Identity, workspace, artifact, workflow, or environment changes |
| `package.json` (root)                                   | Workspace root manifest and Nova orchestration scripts        | Adding workspaces, changing root scripts                        |
| `SPONSOR_EXEMPT`                                        | Usernames the sponsor-check workflow exempts                  | Adding or removing an exempt user                               |

## Build and Tooling

### Prerequisites

| Tool       | Version source                                       | Purpose                                                                                   |
|------------|------------------------------------------------------|-------------------------------------------------------------------------------------------|
| Node.js    | Root `package.json` `engines`                        | Runtime shared by every workspace                                                         |
| npm        | Root `package.json` `packageManager`                 | Workspace-aware package manager                                                           |
| Nova CLI   | Root package dependency                              | Orchestrates `dev`, `prod`, `build`, `check`, `deploy`, and `clean` across all workspaces |
| Homebridge | Plugin `package.json` `engines` and development pins | Host platform and local production harness                                                |

### Commands

Run from the repository root:

| Command             | What it does                                                                                                                                                               |
|---------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `npm install`       | Install every workspace's dependencies; `postinstall` runs `scripts/link-nova.mjs`, which npm-links any `@cbnventures/*` package that is already globally linked           |
| `npm run dev`       | Runs each workspace's `dev`: the plugin's TypeScript compiler in watch mode, the config UI's Vite server, and the documentation site's Docusaurus server via Portless      |
| `npm run prod`      | Builds the workspaces, checks the plugin and docs, then starts Homebridge with the compiled plugin and serves the built documentation site                                 |
| `npm run build`     | Builds every workspace in dependency order, then assembles the `homebridge-adt-pulse` and `documentation` artifacts defined in `nova.config.json` under the root `build/`  |
| `npm run check`     | Runs the root lint, config/scripts/tests type-checks, and Vitest suites, plus every workspace's `check`                                                                    |
| `npm run deploy`    | Runs nothing: no workspace defines a `deploy` script, so Nova skips every workspace and reports that none define it. Publishing happens only in `nova-publish-project.yml` |
| `npm run clean`     | Runs each workspace's `clean` (removes `build/`, and clears the Docusaurus cache in `apps/docs`) and removes the root `build/` artifacts                                   |
| `npm run changelog` | `nova utility changelog` — records or releases changelog entries                                                                                                           |
| `npm run recipes`   | `nova utility run-recipes --replace-file` — applies the recipes enabled in `nova.config.json`                                                                              |

Workspace-level scripts worth knowing:

- `packages/homebridge-adt-pulse`: `npm run repl` and `npm run test-api` execute compiled files from `build/`, so build the plugin first. The package's build also snapshots Nova identity and current Stable browser versions as offline fallbacks.
- `apps/docs`: `npm run i18n` (with `i18n:sync`, `i18n:check`, and `i18n:coverage`) runs the `theme-nova i18n` commands.

### Environment Variables

The plugin reads no environment variables at runtime; all runtime configuration comes from the plugin's platform block in Homebridge's `config.json`, validated by the `platformConfig` Zod schema. Every workspace `.env.sample` is generated by Nova from `nova.config.json` and holds only Nova's Node.js and logging settings. Workspace prefixes (`ROOT_`, `UI_`, `DOCS_`, `HAP_`) are declared in `nova.config.json` `environment`.

| Variable                                    | Required | Sensitive | Purpose                                                                                                  |
|---------------------------------------------|----------|-----------|----------------------------------------------------------------------------------------------------------|
| `NODE_ENV`, `LOG_LEVEL`, `LOG_TIME`         | No       | No        | Nova-generated Node.js and Nova CLI logging settings in each `.env.sample`                               |
| `PROJECT_NPM_TOKEN` (GitHub secret)         | No       | Yes       | npm token for `nova-publish-project.yml`; when unset, the workflow publishes with GitHub OIDC            |
| `SGS_PERSONAL_ACCESS_TOKEN` (GitHub secret) | Yes      | Yes       | Token for the sponsor-check workflow                                                                     |
| `SGS_*` (GitHub variables)                  | No       | No        | Sponsor-check settings such as labels, messages, sponsor minimum, and the `SPONSOR_EXEMPT` file location |

## Workspace Rules

### Workspace Inventory

Workspaces, roles, and policies are declared in `nova.config.json` `workspaces`:

- `./` (`homebridge-adt-pulse-project`) — project root, freezable. Owns root tooling, tests, and Nova configuration.
- `packages/homebridge-adt-pulse` (`homebridge-adt-pulse`) — package, distributable. The published Homebridge plugin.
- `apps/config-ui` (`homebridge-adt-pulse-app-config-ui`) — app, trackable. The plugin's custom config UI; shipped inside the plugin artifact, never published on its own.
- `apps/docs` (`homebridge-adt-pulse-docs`) — docs, freezable. The documentation site deployed to GitHub Pages.

### Versioning and Release Model

`nova.config.json` `settings.versionStrategy` is SemVer and `settings.lockStepVersioning` is enabled, so a release bumps the plugin and the config UI together. The root and docs workspaces are freezable and keep the `0.0.0` sentinel. Changelog section order is set by `settings.changelog.workspaceOrder`.

### Manifest and Configuration Rules

- The `homebridge-adt-pulse` artifact in `nova.config.json` `artifacts` defines what ships to npm: the plugin build, the config UI build at `build/config-ui/public`, `bin/`, `config.schema.json`, and the plugin's `package.json`, README, and LICENSE. Update it when a new file must ship.
- `config.schema.json` `customUiPath` points at `./build/config-ui`; keep it aligned with the artifact layout.
- Each workspace lints itself through its own `eslint.config.mts`; the root config ignores `apps/**` and `packages/**`.

### Naming Conventions

| Entity                  | Convention                                                                                                                            | Example                                                                                 |
|-------------------------|---------------------------------------------------------------------------------------------------------------------------------------|-----------------------------------------------------------------------------------------|
| Workspace package names | `homebridge-adt-pulse-` prefix, set in `nova.config.json` `workspaces`                                                                | `homebridge-adt-pulse-docs`, `homebridge-adt-pulse-app-config-ui`                       |
| Classes                 | One class per file, named `Runner`; importers give it a descriptive alias                                                             | `import { Runner as ADTPulseAPI } from './api.js'`                                      |
| Regex patterns          | `LIB_REGEX_PATTERN_` prefix in SCREAMING_SNAKE_CASE, grouped by kind, centralized in `packages/homebridge-adt-pulse/src/lib/regex.ts` | `LIB_REGEX_PATTERN_REQUEST_PATH_KEEP_ALIVE`, `LIB_REGEX_PATTERN_TEXT_ONE_TIME_PASSCODE` |
| Config keys             | camelCase                                                                                                                             | `adtName`, `disableAlarmRingingSwitch`                                                  |

### Do / Don't

**Do:**

- Keep the workspaces' roles separate. `apps/config-ui` imports the plugin's Zod schemas straight from its TypeScript source (not a built or published artifact). Each workspace builds independently; Nova combines the plugin and configuration UI only in the root `build/homebridge-adt-pulse` publication artifact.
- Keep all type definitions in `.d.ts` files under each workspace's `src/types/` — mirrored one-to-one with `src/`, with types used across files in `shared.d.ts`. Inline type annotations in code files are banned (`no-inline-type-annotation`).
- Keep `config.schema.json` and the `platformConfig` Zod schema in sync whenever the config shape changes; both describe the same platform block.
- Route new portal shapes through the catalogs in `src/lib/items.ts` and the baselines in `src/lib/detect.ts` so undocumented shapes keep triggering detect reports.
- Keep third-party API and SDK code behind project-owned adapters so an upstream change touches one place. The ADT Pulse portal stays behind `src/lib/api.ts` and `src/lib/auth.ts`, which the platform and accessories reach only through the `AlarmPanel` contract (`Shared_AlarmPanel`, built by `createAlarmPanel`); the detect report service stays behind `ReportSink` (`src/lib/report-sink.ts`); the npm registry and browser vendor feeds stay behind `ReleaseSource` (`src/lib/release-source.ts`). Portal HTML, element ids, and button labels stay in the portal adapter, which hands the rest of the plugin project-owned shapes such as arm actions. Homebridge and HAP are the plugin host contract and are used directly.

**Don't:**

- Don't assume `apps/config-ui`'s types are workspace-local. Declarations under `src/types/pages/` import Zod schemas directly from `packages/homebridge-adt-pulse/src/lib/schema` via a relative path that npm workspaces does not model as a dependency, so changes to those schemas can silently break the config UI's typecheck.
- Don't add Z-Wave accessory support; it is an explicit non-goal in `VISION.md`, and the documentation (`getting-started/supported-devices.mdx`, `reference/faq.mdx`) tells users so.
- Don't reintroduce a separate plugin debug setting; debug mode activates only when Homebridge debug mode is on.
- Don't throw from API/auth methods for expected failures; they return typed success/failure result objects and callers branch on `success`.

## Architecture and Data

### Architecture

A layered Homebridge platform plugin, with its custom config UI and its documentation site split into their own Nova workspaces:

```text
Homebridge (HAP)
  |
  v
packages/homebridge-adt-pulse/src/index.ts (registers the "ADTPulse" platform)
  |
  v
src/lib/platform.ts (platform)
  lifecycle, accessory cache, state, polling timers
  |
  |--> AlarmPanel contract (Shared_AlarmPanel, built by src/lib/alarm-panel.ts)
  |      `--> src/lib/api.ts (portal driver)
  |             browser-emulated portal session (axios + cookie jar + jsdom)
  |             helpers: fake.ts (fingerprints), regex.ts (patterns),
  |                      items.ts (known shapes), detect.ts (anomaly checks)
  |
  `--> src/lib/accessory.ts (accessories)
         one per device; maps panel state onto HAP services through the
         AlarmPanel contract

Adapters for other third-party services:
  detect.ts --> ReportSink (src/lib/report-sink.ts, ntfy)
  utility.ts / browser-releases.ts --> ReleaseSource (src/lib/release-source.ts,
                                       npm registry + browser vendor feeds)

Homebridge UI (custom config UI, customUiPath: ./build/config-ui)
  |
  v
apps/config-ui (Vite + React; separate workspace) - setup wizard + settings
  imports Zod schemas straight from packages/homebridge-adt-pulse/src/lib/schema
  |
  v
packages/homebridge-adt-pulse/src/config-ui/server.ts (backend request handlers)
  |
  `--> src/lib/auth.ts - MFA login, trusted device, fingerprint

Standalone CLI entry points (src/cli/repl.ts, src/cli/test-api.ts, launched
by bin/hap-repl.mjs and bin/hap-test-api.mjs) drive src/lib/api.ts and
src/lib/auth.ts directly from the terminal.

apps/docs (Docusaurus; independent workspace)
  publishes user-facing documentation; not part of the runtime plugin
```

### Data Flow and Ownership

1. **Registration** - Homebridge loads the plugin and calls `initialize`, which registers the platform class from `src/lib/platform.ts` under the `ADTPulse` platform name.
2. **Config validation** - The platform block from Homebridge's `config.json` is validated with the `platformConfig` Zod schema so misconfigured credentials, modes, or sensors fail fast.
3. **Login** - The portal driver in `src/lib/api.ts` performs a browser-emulated portal login using axios with a cookie jar and fabricated fingerprint components.
4. **Polling** - A synchronize interval (scaled by the `speed` setting) dispatches sync checks and keep-alives, then fetches gateway, panel, and sensor information when the portal reports changes.
5. **Parsing and detection** - Portal responses are parsed with jsdom and the shared regex patterns; parsed shapes are compared against the known catalogs, and unknown shapes are redacted with `removePersonalIdentifiableInformation` and sent as detect reports through the `ReportSink` adapter.
6. **HomeKit updates** - The platform unifies portal devices with the accessory cache (`unifyDevices`, `pollAccessories`), and each accessory from `src/lib/accessory.ts` maps device state and the panel's arm actions onto services and characteristics. Arm/disarm requests flow back through the `AlarmPanel` contract's `setPanelStatus` (implemented by `src/lib/api.ts`), force-arming open sensors when needed.
7. **First-time setup (config UI)** - The frontend walks `/initialize` -> `/get-methods` -> `/request-code` -> `/validate` -> `/generate-config`, calling into `src/config-ui/server.ts`, which uses `src/lib/auth.ts` to complete MFA and produce a config with the device fingerprint.

The portal owns device and panel state; Homebridge's `config.json` owns credentials, the fingerprint, and sensor declarations; Homebridge's accessory cache owns the registered accessories.

### Error Strategy

| Layer                                                                      | Strategy                                                                                                                                                                          |
|----------------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Config validation                                                          | Zod schema check at startup; misconfiguration fails fast with clear messages                                                                                                      |
| API / auth methods                                                         | Return typed `{ success, info }` result objects instead of throwing; callers branch on `success`                                                                                  |
| Portal anomalies                                                           | `detect.ts` compares parsed content to documented baselines; unknown shapes are reported to the author (PII redacted), not crashed on                                             |
| Logging                                                                    | `debugLog` writes through the Homebridge logger and falls back to the console; `stackTracer` prints serialized errors; debug output only appears when Homebridge debug mode is on |
| Config UI server (`packages/homebridge-adt-pulse/src/config-ui/server.ts`) | Request bodies validated with the `configServer*` Zod schemas before any portal request is made                                                                                   |
| Config UI frontend (`apps/config-ui`)                                      | Form input validated with the `configUi*` Zod schemas via react-hook-form; caught errors reported through `console.error`                                                         |
| CLI entry points (`src/cli/`)                                              | May write to the console and set process exit codes (permitted by dedicated lint overrides)                                                                                       |

## Project Guardrails

### Security, Privacy, and Secrets

- Redact personally identifiable information with `removePersonalIdentifiableInformation` before any detect report leaves the user's machine.

### Platform and Domain Rules

<!-- Record rules imposed by the project's platforms or domain. Use fourth-level subsections here when different platforms need separate rules. -->

### Compatibility

- Supported Node.js versions come from the `engines` field of each `package.json`; supported Homebridge versions come from the plugin `package.json` `engines.homebridge`.
- Supported portal regions are the `subdomain` values in the `platformConfig` schema: `portal` (United States) and `portal-ca` (Canada).

## Testing and Verification

### Test Strategy

<!-- Describe what is tested at each layer and which behaviors require regression coverage. -->

### Required Verification

- Before `npm run repl` or `npm run test-api`, build the plugin; both execute compiled files from `build/`.
- For packaging changes, run `npm pack --dry-run --workspace packages/homebridge-adt-pulse` and confirm the tarball contents.

## Documentation and Ownership

### Documentation Structure

- **Framework:** Docusaurus themed by `@cbnventures/docusaurus-preset-nova` (preset identity `lantern`); package versions are owned by `apps/docs/package.json`.
- **Source directory:** `apps/docs`.

`apps/docs/docs/` holds MDX content: the `overview.mdx` landing page (linked from the navbar logo and footer) and one folder per sidebar category:

- `getting-started/` - installation, configuration, portal region, fingerprint retrieval, supported devices
- `configuration/` - advanced options, operational mode, sensors and zones, synchronization speed
- `arming/` - Arm Night, force arming, temperature sensors
- `operations/` - debug mode, detection and privacy, troubleshooting scripts, stale accessories
- `platform-support/` - HOOBS
- `reference/` - config schema, credits, FAQ, terminology

The sidebar (`sidebars.ts`) is fully autogenerated from the `docs/` directory tree; category ordering comes from each folder's `_category_.json`. `apps/docs/blog/` holds the project blog. `src/pages/index.tsx` is the only custom (non-MDX) route. Locales are set by `i18n.locales` in `docusaurus.config.ts`. Search, sitemap, and analytics are configured through the Nova preset's config block in `docusaurus.config.ts`.

### Ownership and Maintenance

- Nova-generated (regenerate through Nova, never hand-edit): `CLAUDE.md`, `AGENTS.md`, `conventions/`, `.github/workflows/`, `.github/ISSUE_TEMPLATE/`, `.github/FUNDING.yml`, `.gitignore`, every `.env.sample`, and every `README.md`. `CHANGELOG.md` release sections are written by `npm run changelog`.
- `nova.config.*.nova-backup.json` snapshots are written by Nova before it mutates `nova.config.json`; don't hand-edit them.
- Every workspace's `build/` is generated output and gitignored.
- Edited directly: workspace source, `config.schema.json`, `SPONSOR_EXEMPT` (created empty by Nova's workflows generator, then maintained by hand), documentation content, `VISION.md`, and this file.
- User-facing behavior, device support, and configuration options are documented in `apps/docs`; update the matching page when they change.

## Publishing and Deployment

### Release Process

- `settings.lockStepVersioning` bumps the plugin and config UI together; review both changelogs after `npm run changelog -- --release`.
- Before release, run `npm pack --dry-run --workspace packages/homebridge-adt-pulse` and confirm the tarball holds the assembled config UI, `bin/`, and `config.schema.json`.
- Publishing a GitHub Release triggers `nova-publish-project.yml`. Manual `workflow_dispatch` runs default to a dry run unless `dry-run` is set to false.

### CI/CD Workflows

| Workflow file                                       | Trigger                                  | What it does                                                                                                                                                                                                                 |
|-----------------------------------------------------|------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `nova-publish-project.yml`                          | Release published, or manual dispatch    | Checks and builds the workspaces, then publishes the plugin to npm.js (token or GitHub OIDC with provenance) and GitHub Packages, and deploys `apps/docs` to GitHub Pages (skipped if Pages isn't enabled on the repository) |
| `nova-check-sponsor-gated-issues-sponsor-check.yml` | Issues opened/closed, issue comments     | Runs the `mrjackyliang/sponsor-gated-support` action; usernames listed in `SPONSOR_EXEMPT` bypass the sponsor requirement                                                                                                    |
| `nova-lock-inactive-issues-lock-inactive.yml`       | Weekly cron (Sunday), or manual dispatch | Runs the `mrjackyliang/lock-inactive-threads` action to lock issues and pull requests inactive for 30+ days                                                                                                                  |

### Environments

| Environment     | URL / Identifier                                     | Purpose                                                                 |
|-----------------|------------------------------------------------------|-------------------------------------------------------------------------|
| npm.js          | https://www.npmjs.com/package/homebridge-adt-pulse   | Public package registry (primary distribution)                          |
| GitHub Packages | `@mrjackyliang/homebridge-adt-pulse`                 | Scoped mirror publish                                                   |
| GitHub Pages    | https://mrjackyliang.github.io/homebridge-adt-pulse/ | Documentation site (`apps/docs`), deployed by the same release workflow |
| Homebridge      | User-installed via npm or the Homebridge Config UI   | Runtime target on end-user machines                                     |

## Additional Project Rules

<!--
Place genuinely repository-specific enforceable rules here under descriptive third-level headings.
Do not create additional second-level sections. Prefer a canonical section above whenever one fits,
move future intentions to VISION.md, and leave historical context to git and the changelog.
-->
