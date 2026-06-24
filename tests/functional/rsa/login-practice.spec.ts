import { test, expect } from '@playwright/test';
import { LoginPracticePage } from '../../../src/pages/LoginPracticePage';
import { rsaTestData } from '../../test-data/rsa-users';
import {
  getVisibleAlertText,
  waitForLoginOutcome,
  waitForModalHidden,
  waitForModalVisible,
} from '../../../src/utils';

test.describe('RSA Login Page Practise @regression', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPracticePage(page);
    await loginPage.open();
  });

  test('TC001 - Valid login redirects to shop @smoke', async ({ page }) => {
    const loginPage = new LoginPracticePage(page);

    await loginPage.login(
      rsaTestData.validUser.username,
      rsaTestData.validUser.password,
    );

    const outcome = await waitForLoginOutcome(page);
    expect(outcome).toBe('success');
    await expect(page).toHaveURL(rsaTestData.shopUrlPattern);
  });

  test('TC002 - Invalid password shows error alert', async ({ page }) => {
    const loginPage = new LoginPracticePage(page);

    await loginPage.login(
      rsaTestData.validUser.username,
      rsaTestData.invalidPassword,
    );

    expect(await waitForLoginOutcome(page)).toBe('error');
    const alertText = await getVisibleAlertText(page);
    expect(alertText).toContain(rsaTestData.messages.incorrectCredentials);
    await expect(page).toHaveURL(/loginpagePractise/);
  });

  test('TC003 - Empty credentials show validation alert', async ({ page }) => {
    const loginPage = new LoginPracticePage(page);

    await loginPage.clickSignIn();

    const alertText = await getVisibleAlertText(page);
    expect(alertText).toContain(rsaTestData.messages.emptyCredentials);
    await expect(page).toHaveURL(/loginpagePractise/);
  });

  test('TC004 - Legacy password shows migration message', async ({ page }) => {
    const loginPage = new LoginPracticePage(page);

    await loginPage.login(
      rsaTestData.validUser.username,
      rsaTestData.legacyPassword,
    );

    expect(await waitForLoginOutcome(page)).toBe('error');
    const alertText = await getVisibleAlertText(page);
    expect(alertText).toContain(rsaTestData.messages.legacyPasswordHint);
    await expect(loginPage.signInButton).toHaveValue('Sign In');
  });

  test('TC005 - User radio opens limited-access modal', async ({ page }) => {
    const loginPage = new LoginPracticePage(page);

    await loginPage.selectUserType('user');
    await waitForModalVisible(page);

    await expect(loginPage.modalBody).toContainText(
      rsaTestData.messages.userModalPrompt,
    );
  });

  test('TC006 - Modal cancel reverts selection to Admin', async ({ page }) => {
    const loginPage = new LoginPracticePage(page);

    await loginPage.selectUserType('user');
    await waitForModalVisible(page);
    await loginPage.cancelUserTypeModal();
    await waitForModalHidden(page);

    expect(await loginPage.isAdminSelected()).toBe(true);
    expect(await loginPage.isUserSelected()).toBe(false);
  });

  test('TC007 - Occupation dropdown selects Consultant', async ({ page }) => {
    const loginPage = new LoginPracticePage(page);

    await loginPage.selectOccupation(rsaTestData.occupations.consultant.value);

    await expect(loginPage.occupationDropdown).toHaveValue(
      rsaTestData.occupations.consultant.value,
    );
  });

  test('TC008 - Promo document links are visible with correct URLs @smoke', async ({
    page,
  }) => {
    const loginPage = new LoginPracticePage(page);

    await expect(loginPage.blinkingPromoLinks).toHaveCount(2);
    await expect(loginPage.documentsRequestLink()).toHaveAttribute(
      'href',
      rsaTestData.promoLinks.documentsRequest,
    );
    await expect(
      page.locator(
        `a.blinkingText[href="${rsaTestData.promoLinks.techSmartHire}"]`,
      ),
    ).toBeVisible();
  });
});
