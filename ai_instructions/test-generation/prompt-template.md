# Prompt Template for Cursor

Use this template when asking Cursor to generate framework code:

```
Read:
- ai_instructions/context-notes/framework-architecture.md
- ai_instructions/test-generation/guardrails.md

Task:
- [Describe test scenario or feature]

Requirements:
- Keep spec logic in tests/functional/<domain>/*.spec.ts
- Put reusable interactions in src/lib/components/<domain>/
- Put flow orchestration in src/ui-models/ if needed
- Avoid XPath and waitForTimeout
- Prefer role/label/test-id locators

Output:
- Create or update files in the correct folders
- Include brief rationale for locator and abstraction choices
```
