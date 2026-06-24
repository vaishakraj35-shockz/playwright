# Framework Architecture Notes

## Directory responsibilities

- `tests/functional/<domain>/` -> spec files only (`*.spec.ts`).
- `src/lib/components/<domain>/` -> reusable page/component interaction methods.
- `src/ui-models/` -> higher-level flows composed from component methods.
- `src/lib/apiHelpers/` -> API setup/teardown helpers for test data.
- `config/launch/` -> shared and suite-specific Playwright configuration logic.

## Test design expectations

- Keep specs scenario-focused and readable.
- Move repeated UI interactions into `src/lib/components`.
- Move multi-step business flows into `src/ui-models`.
- Prefer deterministic locators and avoid brittle selectors.

## Configuration notes

- Default execution uses `playwright.config.ts`, which relies on `config/launch/base.config.ts`.
- CBPR+ suite uses `playwright_cbpr.config.ts` with `config/launch/cbpr.setup.ts`.
