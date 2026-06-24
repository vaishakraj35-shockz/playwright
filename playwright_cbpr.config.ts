import { defineConfig, type PlaywrightTestConfig } from '@playwright/test';
import { createBaseConfig } from './config/launch/base.config';

const config: PlaywrightTestConfig = {
  ...createBaseConfig(),
  use: {
    ...createBaseConfig().use,
    baseURL: process.env.CBPR_BASE_URL ?? 'http://localhost:3000/cbpr',
  },
  globalSetup: './config/launch/cbpr.setup.ts',
};

export default defineConfig(config);
