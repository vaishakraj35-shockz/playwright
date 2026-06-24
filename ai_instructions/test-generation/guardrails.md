# Test Generation Guardrails

Apply these rules whenever generating or modifying Playwright code.

## Must-follow rules

1. Do not place page object logic directly inside spec files.
2. Do not add XPath selectors unless explicitly requested.
3. Do not use `waitForTimeout`; prefer explicit waiting via locators/expectations.
4. Prefer role/label/test-id locator strategies before fallback CSS selectors.
5. Keep assertions in specs unless the assertion is a reusable business verification.
6. Use TypeScript and existing project conventions (imports, naming, async/await).

## File placement

- New tests -> `tests/functional/<domain>/`.
- New component/page interaction helpers -> `src/lib/components/<domain>/`.
- New high-level flow orchestration -> `src/ui-models/`.
- New test data/API setup helpers -> `src/lib/apiHelpers/`.

## Review checklist before final output

- Is the scenario implemented with reusable layers (spec -> model -> component)?
- Are selectors stable and readable?
- Is duplicated logic extracted?
- Does the code avoid prohibited patterns?
