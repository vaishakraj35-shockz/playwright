import type { PlaywrightTestConfig, Project } from '@playwright/test';
import { devices } from '@playwright/test';

type BaseConfigOptions = {
  testDir?: string;
  outputDir?: string;
  projects?: Project[];
};

const defaultProjects: Project[] = [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
  {
    name: 'chrome',
    use: { ...devices['Desktop Chrome'], channel: 'chrome' },
  },
];

export function createBaseConfig(
  options: BaseConfigOptions = {},
): PlaywrightTestConfig {
  return {
    testDir: options.testDir ?? './tests/functional',
    outputDir: options.outputDir ?? './tests/test-results',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: 'html',
    use: {
      trace: 'on-first-retry',
      baseURL:
        process.env.BASE_URL ?? 'https://rahulshettyacademy.com',
    },
    projects: options.projects ?? defaultProjects,
  };
}
