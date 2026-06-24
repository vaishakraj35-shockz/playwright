import type { Page } from '@playwright/test';
import { loginPracticeLocators } from '../locators/login-practice.locators';

export type LoginOutcome = 'success' | 'error';

/**
 * Waits for the site's 2s sign-in handler to finish (redirect or alert).
 */
export async function waitForLoginOutcome(page: Page): Promise<LoginOutcome> {
  const result = await Promise.race([
    page
      .waitForURL(loginPracticeLocators.shopSuccessPath, { timeout: 20_000 })
      .then(() => 'success' as const),
    page
      .locator(loginPracticeLocators.alertDanger)
      .waitFor({ state: 'visible', timeout: 20_000 })
      .then(() => 'error' as const),
  ]);

  return result;
}

export async function getVisibleAlertText(page: Page): Promise<string> {
  const alert = page.locator(loginPracticeLocators.alertDanger);
  await alert.waitFor({ state: 'visible', timeout: 10_000 });
  return (await alert.innerText()).trim();
}
