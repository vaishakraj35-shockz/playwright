# Playwright Automation Framework (CIBC / ISO20022 CBPR+)

This repository is a TypeScript Playwright framework for UI and workflow validation aligned to CIBC and ISO20022 CBPR+ project needs.

It includes:
- Browser test execution (Chromium, Firefox, WebKit, Chrome)
- Suite-based execution (`cibc` and `cbpr`)
- AI guardrails for code generation
- CI pipeline templates for Azure DevOps
- Space for custom ESLint rules and MCP integrations

---

## 1) Prerequisites

Install these tools first:

- Node.js 20+ (LTS recommended)
- npm (comes with Node.js)
- Git
- Cursor IDE (or VS Code)

Optional but recommended:

- Playwright VS Code/Cursor extension (`ms-playwright.playwright`)

---

## 2) Initial Setup

From project root:

```powershell
npm install
npx playwright install
```

If you need Chrome channel tests:

```powershell
npm run ensure:chrome
```

---

## 3) Environment Configuration

Use `.env.example` as your template.

Current keys:

```env
BASE_URL=http://localhost:3000
CBPR_BASE_URL=http://localhost:3000/cbpr
CBPR_ENV=uat
CBPR_PARTICIPANT_ID=replace-with-participant-id
CBPR_USERNAME=replace-with-username
CBPR_PASSWORD=replace-with-password
```

Suggested flow:
1. Copy `.env.example` to your local environment file (`.env.uat`, `.env.local`, etc.).
2. Replace placeholders with real non-secret values.
3. Keep credentials out of git.

---

## 4) How to Run Tests

### Core commands

```powershell
# all tests using default Playwright config
npm test

# CIBC suite via custom runner
npm run test:cibc

# CBPR suite via custom runner
npm run test:cbpr

# single browser project
npm run test:chromium

# UI mode
npm run test:ui

# headed mode
npm run test:headed

# debug mode
npm run test:debug

# open HTML report
npm run report
```

### Current test file

- `tests/functional/login.spec.ts`

---

## 5) Project Structure

```text
Playwright_Automation/
├─ ai_instructions/
│  ├─ README.md
│  ├─ context-notes/
│  │  └─ framework-architecture.md
│  └─ test-generation/
│     ├─ guardrails.md
│     └─ prompt-template.md
├─ config/
│  └─ launch/
│     ├─ base.config.ts
│     └─ cbpr.setup.ts
├─ eslint-rules/
│  ├─ package.json
│  ├─ index.js
│  └─ rules/
│     ├─ enforce-locator-precedence.js
│     ├─ no-xpath-selectors.js
│     └─ no-direct-playwright-calls-in-tests.js
├─ mcp-servers/
│  └─ (project MCP server implementations go here)
├─ scripts/
│  ├─ ensure-chrome.js
│  ├─ lint-changed.js
│  └─ test-runner.js
├─ src/
│  ├─ pages/
│  │  ├─ LoginPage.ts
│  │  └─ DashboardPage.ts
│  └─ utils/
│     └─ index.ts
├─ tests/
│  ├─ functional/
│  │  └─ login.spec.ts
│  └─ test-data/
│     └─ users.ts
├─ playwright.config.ts
├─ playwright_cbpr.config.ts
├─ set-yaml-cibc.yml
├─ set-yaml-cbpr.yml
├─ tsconfig.json
├─ package.json
└─ README.md
```

---

## 6) Configuration Files Explained

### `playwright.config.ts`
- Default suite config.
- Uses shared base config from `config/launch/base.config.ts`.

### `playwright_cbpr.config.ts`
- CBPR suite config.
- Uses shared base config.
- Uses CBPR-specific setup: `config/launch/cbpr.setup.ts`.

### `config/launch/base.config.ts`
- Centralized Playwright defaults:
  - `testDir`
  - `outputDir`
  - `reporter`
  - retries/workers behavior for CI
  - browser projects

### `config/launch/cbpr.setup.ts`
- Suite setup hook.
- Ensures `CBPR_BASE_URL` has a fallback when not explicitly set.

---

## 7) Scripts and Utilities

### `scripts/test-runner.js`
Custom suite runner.

Supported suites:
- `--suite=cibc` -> `playwright.config.ts`
- `--suite=cbpr` -> `playwright_cbpr.config.ts`

Also exports JUnit XML to:
- `tests/test-results/junit.xml`

### `scripts/lint-changed.js`
- Lints only changed JS/TS files in PR context.
- Skips lint step if ESLint config is not yet present.

### `src/utils/`
- Shared framework utility helpers belong here.
- Keep this folder for reusable pure functions (formatting, parsers, helpers).

---

## 8) AI Instructions and Guardrails

All AI generation rules are inside `ai_instructions/`.

Start with:
- `ai_instructions/context-notes/framework-architecture.md`
- `ai_instructions/test-generation/guardrails.md`
- `ai_instructions/test-generation/prompt-template.md`

Use this before asking Cursor to generate code, so output follows project architecture instead of generic patterns.

---

## 9) MCP Servers: What They Handle

`mcp-servers/` is reserved for project-specific Model Context Protocol integrations.

Typical use cases:
- Azure DevOps integration (work items, test plans, pipelines)
- Test management tools (for example Zephyr Scale)
- External enterprise APIs used by test workflows

Recommended approach:
1. Add one folder per MCP server implementation under `mcp-servers/`.
2. Keep secrets in environment variables, never in source.
3. Register servers in your Cursor MCP settings for local usage.

---

## 10) Azure DevOps Pipeline Templates

Root templates:
- `set-yaml-cibc.yml`
- `set-yaml-cbpr.yml`

Both templates:
1. Trigger on PRs
2. Install dependencies (`npm ci`)
3. Lint changed files (`node scripts/lint-changed.js`)
4. Run tests via custom runner (`scripts/test-runner.js`)
5. Publish JUnit result from `tests/test-results/junit.xml`

---

## 11) ESLint Custom Rules Plugin

The custom plugin scaffold is in `eslint-rules/`.

Current placeholder rules:
- `enforce-locator-precedence`
- `no-xpath-selectors`
- `no-direct-playwright-calls-in-tests`

Use this area to implement enforcement for your team coding standards.

---

## 12) Contribution Workflow

Recommended process:

1. Pull latest code
2. Create feature branch
3. Update env values locally
4. Implement tests/pages/utils
5. Run:
   - `npm run lint:changed`
   - `npm test` (or suite-specific command)
6. Commit and open PR

---

## 13) Troubleshooting

### `git` not recognized
Install Git and restart terminal/IDE.

### No tests found
Confirm specs are under `tests/functional/` and named `*.spec.ts`.

### Browsers missing
Run:

```powershell
npx playwright install
```

### JUnit file missing in CI
Use runner script (`scripts/test-runner.js`) so `PLAYWRIGHT_JUNIT_OUTPUT_FILE` is set.

### Lint step skipped
`scripts/lint-changed.js` skips if no ESLint config is present. Add `eslint.config.js` (or `.eslintrc*`) to enable linting.

---

## 14) Next Recommended Enhancements

- Add real app-aligned locator strategy docs
- Add domain page objects under `src/pages/` or `src/lib/components/`
- Add CBPR test scenarios under `tests/functional/cbpr/`
- Add `eslint.config.js` and enforce custom rules
- Add concrete MCP server implementations under `mcp-servers/`

# Playwright Automation Framework

End-to-end UI test framework built with [Playwright Test](https://playwright.dev/). This document explains how to set up the project from scratch, how the folders are organized, how to run tests, and how supporting tooling (Git, MCP, AI instructions) fits together.

---

## Table of contents

1. [Prerequisites](#prerequisites)
2. [Setup from scratch](#setup-from-scratch)
3. [Verify your installation](#verify-your-installation)
4. [Folder structure](#folder-structure)
5. [Running tests](#running-tests)
6. [Writing tests](#writing-tests)
7. [Editor autocomplete and snippets](#editor-autocomplete-and-snippets)
8. [Configuration](#configuration)
9. [Understanding `.gitignore`](#understanding-gitignore)
10. [MCP servers](#mcp-servers)
11. [AI instructions](#ai-instructions)
12. [Scripts, CI, and other folders](#scripts-ci-and-other-folders)
13. [Troubleshooting](#troubleshooting)
14. [Useful links](#useful-links)

---

## Prerequisites

Install these **before** cloning or running tests.

| Tool | Purpose | How to install |
|------|---------|----------------|
| **Git** | Clone the repo, branch, pull requests | [https://git-scm.com/downloads](https://git-scm.com/downloads) |
| **Node.js (LTS)** | Runtime for Playwright and npm | [https://nodejs.org/](https://nodejs.org/) or `winget install OpenJS.NodeJS.LTS` |
| **npm** | Installs dependencies (bundled with Node.js) | Included with Node.js |
| **Code editor** | Write and debug tests | [VS Code](https://code.visualstudio.com/) or [Cursor](https://cursor.com/) |

**Recommended (optional)**

| Tool | Purpose |
|------|---------|
| [Playwright VS Code extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) | **Required for autocomplete**, run/debug, Pick Locator |
| [Cursor](https://cursor.com/) | AI-assisted test authoring with MCP support |

### Windows note

After installing Node.js, **close and reopen** your terminal (or restart the editor) so `npm` and `node` are on your `PATH`.

Verify:

```powershell
node -v    # e.g. v24.x.x
npm -v     # e.g. 11.x.x
where.exe npm
```

`where.exe npm` should point to something like `C:\Program Files\nodejs\npm.cmd`.

If you only see Cursor’s bundled `node` and `npm` is missing, install Node.js from [nodejs.org](https://nodejs.org/) and restart the terminal.

---

## Setup from scratch

### 1. Clone the repository

```powershell
git clone <your-repo-url>
cd Playwright_Automation
```

### 2. Install Node dependencies

```powershell
npm install
```

This installs `@playwright/test` and other packages listed in `package.json`.

### 3. Install browsers (first time only)

Browsers are downloaded separately from npm packages:

```powershell
npx playwright install
```

To install only Chromium (faster for local smoke runs):

```powershell
npx playwright install chromium
```

### 4. (Optional) Environment variables

If your team uses secrets or URLs per environment, add a `.env` file at the project root (never commit real secrets). Uncomment the `dotenv` block in `playwright.config.ts` when you wire that up.

---

## Verify your installation

Run the sample tests in `tests/functional/common/`:

```powershell
npx playwright test --project=chromium
```

You should see **2 passed**. If that works, your environment is ready.

---

## Folder structure

```
Playwright_Automation/
├── .github/workflows/zephyr-test-creation/   # CI workflows (e.g. Zephyr integration)
├── ai_instructions/                          # Prompts and context for AI tools
│   ├── context-notes/
│   ├── test-generation/
│   └── migration/
├── config/
│   ├── launch/                               # Launch / environment profiles (planned)
│   └── reporters/                            # Custom reporter config (planned)
├── docs/                                     # Team documentation beyond this README
├── download/                                 # Downloaded assets (exports, fixtures files)
├── eslint-rules/rules/                       # Custom ESLint rules for test code
├── mcp-servers/
│   ├── ado-custom/                           # Azure DevOps MCP integration (planned)
│   └── zephyr-scale/                         # Zephyr Scale test management MCP (planned)
├── playwright-report/                        # HTML report output (generated, gitignored)
├── scripts/                                  # Helper shell/Node scripts (install, seed, etc.)
├── src/                                      # Shared framework code (not test specs)
│   ├── ui-models/                            # Page / screen models
│   └── lib/
│       ├── apiHelpers/                       # API helpers for setup/teardown
│       ├── utils/                            # Shared utilities
│       ├── setup/                            # Global setup, fixtures, hooks
│       └── components/
│           ├── common/                       # Reusable UI components (selectors, actions)
│           ├── billing/
│           └── dashboard/
├── tests/
│   ├── functional/                           # All E2E specs (see playwright.config.ts)
│   │   ├── billing/
│   │   ├── reporting/
│   │   ├── claims/
│   │   ├── point-of-sale/
│   │   ├── patient/
│   │   └── common/                           # Cross-cutting / smoke tests
│   └── test-results/                         # Traces, screenshots, videos (generated)
├── playwright.config.ts                      # Main Playwright configuration
├── package.json
├── .gitignore
└── README.md                                 # This file
```

### Where things go

| You want to… | Put it in… |
|--------------|------------|
| Add a test for Billing | `tests/functional/billing/*.spec.ts` |
| Add a shared smoke test | `tests/functional/common/` |
| Add a page object / screen model | `src/ui-models/` or `src/lib/components/<area>/` |
| Add API setup for a test | `src/lib/apiHelpers/` |
| Add a one-off automation script | `scripts/` |
| Document a process for the team | `docs/` |
| Guide an AI assistant | `ai_instructions/` |

---

## Running tests

All commands assume you are in the project root (`Playwright_Automation`).

### Basic commands

| Command | What it does |
|---------|----------------|
| `npm test` | Run all tests (all browser projects) |
| `npm run test:chromium` | Run tests only in Chromium |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run test:headed` | Run with visible browser windows (all projects) |
| `npm run test:chrome:headed` | Run in **Google Chrome**, headed; installs Chrome if missing |
| `npm run ensure:chrome` | Check for Google Chrome and install if not found |
| `npm run test:debug` | Run in debug mode (step through) |
| `npm run report` | Open the last HTML report |
| `npm run codegen` | Launch Playwright Codegen (record actions) |

Equivalent using `npx` directly:

```powershell
npx playwright test
npx playwright test --project=chromium
npx playwright test --ui
npx playwright test tests/functional/billing
npx playwright test --grep "login"
npx playwright show-report
```

### Run in Google Chrome (headed)

Uses the installed **Google Chrome** app (not Playwright’s bundled Chromium). Before the run, `scripts/ensure-chrome.js` checks common install paths; if Chrome is missing it runs `npx playwright install chrome` and on Windows may fall back to `winget install Google.Chrome`.

```powershell
npm run test:chrome:headed
```

Run a single spec in headed Chrome:

```powershell
npm run ensure:chrome
npx playwright test tests/functional/common/example.spec.ts --project=chrome --headed
```

### Run a single file or folder

```powershell
npx playwright test tests/functional/common/example.spec.ts
npx playwright test tests/functional/billing
```

### View results

- **Terminal**: pass/fail summary after each run.
- **HTML report**: generated under `playwright-report/` → open with `npm run report` or `npx playwright show-report`.
- **Artifacts** (traces, screenshots): under `tests/test-results/` when configured (e.g. `trace: 'on-first-retry'` in config).

---

## Writing tests

### File naming

- Use `*.spec.ts` (or `*.spec.js`) under `tests/functional/<domain>/`.
- Example: `tests/functional/billing/invoice-payment.spec.ts`.

### Sample spec

See `tests/functional/common/example.spec.ts` for a minimal Playwright test.

### Recommended pattern

1. **Spec** (`tests/functional/...`) — scenario steps and assertions only.
2. **Page / component** (`src/lib/components/...`) — locators and user actions.
3. **UI model** (`src/ui-models/`) — higher-level flows composed from components.
4. **API helper** (`src/lib/apiHelpers/`) — create data via API before UI steps.

Keep tests readable; push duplication into `src/`.

---

## Editor autocomplete and snippets

The framework is set up so **Cursor / VS Code suggest Playwright APIs and code blocks** while you type tests.

### One-time editor setup

1. Open this project folder in **Cursor** or **VS Code**.
2. When prompted, click **Install Recommended Extensions** (or install [Playwright Test for VS Code](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) manually).
3. If asked to use the **workspace TypeScript version**, choose **Allow** (uses `typescript` from `node_modules`).
4. Run `npm install` so `tsconfig.json` and types resolve correctly.

Files that power IntelliSense:

| File | Purpose |
|------|---------|
| [`tsconfig.json`](tsconfig.json) | Type-checking and autocomplete for `tests/` and `src/` |
| [`.vscode/settings.json`](.vscode/settings.json) | Enables snippets, string suggestions, Playwright extension defaults |
| [`.vscode/playwright.code-snippets`](.vscode/playwright.code-snippets) | Team snippet shortcuts (see below) |
| [`.vscode/extensions.json`](.vscode/extensions.json) | Recommends the Playwright extension to every teammate |

### What you get while typing

- **`page.`** → autocomplete for `goto`, `getByRole`, `locator`, etc.
- **`expect(`** → assertion helpers with parameter hints
- **`test.`** → `describe`, `beforeEach`, `step`, and more
- **String literals** in locators → improved suggestions when `editor.quickSuggestions.strings` is on

### Snippet shortcuts (type prefix + Tab)

In a `*.spec.ts` file, type the prefix and press **Tab** to insert a code block:

| Prefix | Inserts |
|--------|---------|
| `pwtest` | Full `test('...', async ({ page }) => { ... })` block |
| `pwdescribe` | `test.describe` with `beforeEach` and one test |
| `pwbefore` | `test.beforeEach` hook |
| `pwimport` | `import { test, expect } from '@playwright/test'` |
| `pwexpect` | `expect(...).toBeVisible()` by role |
| `pwclick` | `getByRole(...).click()` |
| `pwfill` | `getByLabel(...).fill()` |
| `pwgoto` | `await page.goto('...')` |
| `pwstep` | `await test.step('...', async () => { })` |

Example: in a new spec file, type `pwimport` → Tab, then `pwtest` → Tab, then fill in the test name and URL.

### Pick Locator (from the extension)

1. Open the Command Palette (`Ctrl+Shift+P`).
2. Run **Playwright: Pick Locator**.
3. Click an element in the browser — the locator is copied for paste into your test.

### AI suggestions in Cursor

For natural-language test generation, add notes under `ai_instructions/test-generation/` and reference them in chat. Snippets and TypeScript IntelliSense still apply to the generated code.

### Troubleshooting autocomplete

| Issue | Fix |
|-------|-----|
| No suggestions on `page.` | Install Playwright extension; reload window (`Ctrl+Shift+P` → **Developer: Reload Window**) |
| “Select TypeScript version” | Choose **Use Workspace Version** |
| Snippets do not appear | Confirm file is `*.spec.ts` and `editor.suggest.showSnippets` is true in settings |
| Red squiggles but tests run | Run `npm install`; ensure `tsconfig.json` is at project root |

---

## Configuration

### `playwright.config.ts`

Main settings today:

| Setting | Value | Meaning |
|---------|--------|---------|
| `testDir` | `./tests/functional` | Only specs under `functional/` run |
| `outputDir` | `./tests/test-results` | Failure artifacts saved here |
| `reporter` | `html` | HTML report → `playwright-report/` |
| `projects` | chromium, firefox, webkit, **chrome** | One run per browser; `chrome` uses installed Google Chrome |

Edit this file to add `baseURL`, timeouts, custom reporters, or `webServer` for local apps.

### `config/` (planned)

- `config/launch/` — environment-specific launch options (dev, QA, staging).
- `config/reporters/` — split reporter config when you add JUnit, Azure, Zephyr, etc.

---

## Understanding `.gitignore`

`.gitignore` tells Git **which files not to commit**. Generated and local-only files should never be pushed—they bloat the repo and may leak secrets.

### What we ignore

| Pattern | Why |
|---------|-----|
| `node_modules/` | Recreated with `npm install` |
| `/tests/test-results/*` | Screenshots, traces, videos from test runs |
| `/playwright-report/*` | Generated HTML reports |
| `/playwright/.cache/`, `/playwright/.auth/` | Playwright cache and saved auth state |
| `blob-report/` | Blob report artifacts |

### Keeping generated folders out of Git

Git does not track empty directories. This framework ignores generated artifacts completely (`tests/test-results/`, `playwright-report/`) and creates those folders during test runs when needed.

### What you should commit

- Source: `tests/`, `src/`, `playwright.config.ts`, `package.json`, `package-lock.json`
- Docs: `README.md`, `docs/`, `ai_instructions/`
- Framework scaffolding: workflow templates under `.github/`

### What you should not commit

- `node_modules/`
- Local `.env` with passwords or API keys
- Report and result artifacts (unless your team explicitly wants them in CI artifacts only)

---

## MCP servers

### What is MCP?

**MCP (Model Context Protocol)** is an open standard that lets AI tools (e.g. Cursor, Claude Desktop) connect to **external systems** through small **servers** that expose tools and data.

In this framework, `mcp-servers/` is reserved for **project-specific MCP servers** that help automation engineers:

| Folder | Intended purpose |
|--------|------------------|
| `mcp-servers/ado-custom/` | Azure DevOps — work items, test plans, pipelines, repos |
| `mcp-servers/zephyr-scale/` | Zephyr Scale — test cases, cycles, execution status |

These folders are **scaffolding** today. When implemented, each server will be a small Node (or other) package that your editor runs and registers in MCP settings.

### Using MCP with Cursor (when servers are added)

1. Implement or copy the server into `mcp-servers/<name>/`.
2. Open **Cursor Settings → MCP** (or edit `.cursor/mcp.json` in your user/project config).
3. Add a server entry, for example:

```json
{
  "mcpServers": {
    "ado-custom": {
      "command": "node",
      "args": ["./mcp-servers/ado-custom/index.js"],
      "env": {
        "ADO_ORG": "your-org",
        "ADO_PAT": "<use env var, never commit PAT>"
      }
    }
  }
}
```

4. Restart Cursor. The agent can then call ADO/Zephyr tools while writing or updating tests.

**Security:** Store tokens in environment variables or secret stores—never commit PATs or API keys.

---

## AI instructions

The `ai_instructions/` folder holds **markdown and prompt files** that guide AI assistants (Cursor, Copilot, etc.) so generated tests match team standards.

| Subfolder | Typical content |
|-----------|-----------------|
| `context-notes/` | App domain glossary, URLs, roles, business rules |
| `test-generation/` | Templates: naming, tags, structure, assertion style |
| `migration/` | Notes for migrating from Selenium/Cypress/manual cases |

### How peers should use it

1. Add or update files when conventions change (e.g. “always tag billing tests with `@billing`”).
2. Reference these files in Cursor rules (`.cursor/rules`) or paste relevant sections into chat when generating tests.
3. Keep instructions **short and factual**—they are read on every AI request.

Example prompt for a peer:

> Read `ai_instructions/test-generation/billing.md` and create a spec in `tests/functional/billing/` for paying an invoice.

---

## Scripts, CI, and other folders

| Folder | Purpose |
|--------|---------|
| `scripts/` | Maintenance scripts (e.g. bulk tag Zephyr cases, download fixtures). Run with `node scripts/<name>.js`. |
| `.github/workflows/zephyr-test-creation/` | GitHub Actions for CI (e.g. run tests, publish results to Zephyr). Add workflow YAML here when ready. |
| `eslint-rules/rules/` | Custom ESLint rules to enforce locator style, no `page.waitForTimeout`, etc. |
| `docs/` | Runbooks, architecture diagrams, environment URLs. |

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| `npm` is not recognized | Install Node.js LTS; restart terminal |
| `Executable doesn't exist` / browser missing | Run `npx playwright install` |
| Tests not found | Specs must live under `tests/functional/` and end with `.spec.ts` |
| Wrong Node version in terminal | Ensure `C:\Program Files\nodejs` is before other Node paths in `PATH` |
| Empty folder missing after clone | Create the folder locally if needed; generated folders are recreated automatically after test runs |
| Report folder huge locally | Safe to delete `playwright-report/` and `tests/test-results/`; they regenerate on run |

---

## Useful links

- [Playwright Test docs](https://playwright.dev/docs/intro)
- [Playwright configuration](https://playwright.dev/docs/test-configuration)
- [Best practices](https://playwright.dev/docs/best-practices)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [Node.js downloads](https://nodejs.org/)

---

## Quick reference (copy-paste)

```powershell
# First-time setup
git clone <repo-url>
cd Playwright_Automation
npm install
npx playwright install

# Daily workflow
npm test
npm run test:chromium
npm run test:ui
npm run report
```

For questions about conventions or MCP/Zephyr setup, check `docs/` and `ai_instructions/` or ask the framework maintainers.
