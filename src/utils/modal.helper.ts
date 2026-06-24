import type { Page } from '@playwright/test';
import { loginPracticeLocators } from '../locators/login-practice.locators';

export async function waitForModalVisible(page: Page): Promise<void> {
  const modal = page.locator(loginPracticeLocators.modal);
  await modal.waitFor({ state: 'visible', timeout: 10_000 });
  await modal.locator('.modal-body').waitFor({ state: 'visible' });
}

export async function waitForModalHidden(page: Page): Promise<void> {
  await page.locator(loginPracticeLocators.modal).waitFor({
    state: 'hidden',
    timeout: 10_000,
  });
}
