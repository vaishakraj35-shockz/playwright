import type { FullConfig } from '@playwright/test';

export default async function globalSetup(_config: FullConfig) {
  if (!process.env.CBPR_BASE_URL) {
    process.env.CBPR_BASE_URL = 'http://localhost:3000/cbpr';
  }
}
