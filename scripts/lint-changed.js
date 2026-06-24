'use strict';

const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const JS_TS_FILE_PATTERN = /\.(cjs|mjs|js|jsx|ts|tsx)$/i;

function run(command, args, options = {}) {
  return spawnSync(command, args, {
    stdio: 'pipe',
    encoding: 'utf8',
    ...options,
  });
}

function getTargetBranchRef() {
  const raw = process.env.SYSTEM_PULLREQUEST_TARGETBRANCH || '';
  if (!raw) return '';

  if (raw.startsWith('refs/heads/')) {
    return `origin/${raw.replace('refs/heads/', '')}`;
  }
  return raw;
}

function resolveChangedFiles() {
  const targetBranch = getTargetBranchRef();
  const diffArgs = targetBranch
    ? ['diff', '--name-only', '--diff-filter=ACMRT', `${targetBranch}...HEAD`]
    : ['diff', '--name-only', '--diff-filter=ACMRT', 'HEAD~1'];

  let result = run('git', diffArgs);
  if (result.status !== 0 && targetBranch) {
    result = run('git', ['diff', '--name-only', '--diff-filter=ACMRT', 'HEAD~1']);
  }

  if (result.status !== 0) {
    process.stderr.write(
      `[lint-changed] Unable to compute changed files.\n${result.stderr || result.stdout}\n`,
    );
    process.exit(result.status || 1);
  }

  return result.stdout
    .split(/\r?\n/)
    .map((f) => f.trim())
    .filter(Boolean)
    .filter((f) => !f.includes('node_modules'))
    .filter((f) => JS_TS_FILE_PATTERN.test(f));
}

function hasEslintConfig() {
  const configCandidates = [
    'eslint.config.js',
    'eslint.config.mjs',
    'eslint.config.cjs',
    '.eslintrc',
    '.eslintrc.js',
    '.eslintrc.cjs',
    '.eslintrc.json',
    '.eslintrc.yaml',
    '.eslintrc.yml',
  ];

  return configCandidates.some((entry) => fs.existsSync(path.join(process.cwd(), entry)));
}

function main() {
  if (!hasEslintConfig()) {
    process.stdout.write('[lint-changed] No ESLint config found. Skipping lint step.\n');
    return;
  }

  const files = resolveChangedFiles();
  if (files.length === 0) {
    process.stdout.write('[lint-changed] No changed JS/TS files to lint.\n');
    return;
  }

  process.stdout.write(`[lint-changed] Linting ${files.length} changed file(s).\n`);
  const lint = spawnSync('npx', ['eslint', ...files], {
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });

  if (lint.status !== 0) {
    process.exit(lint.status || 1);
  }
}

main();
