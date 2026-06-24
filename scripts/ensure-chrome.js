/**
 * Ensures Google Chrome is available for Playwright's `channel: 'chrome'` project.
 * Installs via `npx playwright install chrome` when missing; on Windows also tries winget.
 */
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

function chromePaths() {
  const platform = process.platform;
  if (platform === 'win32') {
    const programFiles = process.env.ProgramFiles || 'C:\\Program Files';
    const programFilesX86 = process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)';
    const localAppData = process.env.LOCALAPPDATA || '';
    return [
      path.join(programFiles, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(programFilesX86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(localAppData, 'Google', 'Chrome', 'Application', 'chrome.exe'),
    ];
  }
  if (platform === 'darwin') {
    return ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  }
  return [
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium-browser',
  ];
}

function isChromeInstalled() {
  return chromePaths().some((p) => fs.existsSync(p));
}

function run(command) {
  console.log(`> ${command}`);
  execSync(command, { stdio: 'inherit', cwd: path.resolve(__dirname, '..') });
}

function installWithPlaywright() {
  console.log('Installing Google Chrome for Playwright...');
  run('npx playwright install chrome');
}

function installWithWinget() {
  if (process.platform !== 'win32') return false;
  try {
    execSync('winget --version', { stdio: 'ignore' });
  } catch {
    return false;
  }
  console.log('Installing Google Chrome via winget...');
  run(
    'winget install Google.Chrome --accept-package-agreements --accept-source-agreements'
  );
  return true;
}

function main() {
  if (isChromeInstalled()) {
    console.log('Google Chrome is already installed.');
    return;
  }

  console.log('Google Chrome was not found. Attempting install...');
  installWithPlaywright();

  if (!isChromeInstalled() && process.platform === 'win32') {
    installWithWinget();
  }

  if (!isChromeInstalled()) {
    console.error(
      [
        'Google Chrome could not be installed automatically.',
        'Install manually from https://www.google.com/chrome/ and re-run:',
        '  npm run test:chrome:headed',
      ].join('\n')
    );
    process.exit(1);
  }

  console.log('Google Chrome is ready.');
}

main();
