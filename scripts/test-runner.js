'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const suiteArg = process.argv.find((arg) => arg.startsWith('--suite='));
const suite = suiteArg ? suiteArg.split('=')[1] : 'cibc';
const passthroughArgs = process.argv.filter((arg) => !arg.startsWith('--suite='));

const suiteToConfig = {
  cibc: 'playwright.config.ts',
  cbpr: 'playwright_cbpr.config.ts',
};

if (!suiteToConfig[suite]) {
  process.stderr.write(
    `[test-runner] Unsupported suite "${suite}". Use one of: ${Object.keys(suiteToConfig).join(', ')}.\n`,
  );
  process.exit(1);
}

const outputDir = path.join(process.cwd(), 'tests', 'test-results');
fs.mkdirSync(outputDir, { recursive: true });

const junitOutputFile = path.join(outputDir, 'junit.xml');
const configFile = suiteToConfig[suite];
const args = ['playwright', 'test', '-c', configFile, '--reporter=line,junit', ...passthroughArgs];

process.stdout.write(`[test-runner] Running suite "${suite}" with config "${configFile}".\n`);

const run = spawnSync('npx', args, {
  stdio: 'inherit',
  shell: process.platform === 'win32',
  env: {
    ...process.env,
    PLAYWRIGHT_JUNIT_OUTPUT_FILE: junitOutputFile,
  },
});

if (run.status !== 0) {
  process.exit(run.status || 1);
}
