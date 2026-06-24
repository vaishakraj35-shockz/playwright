import type { Locator, Page } from '@playwright/test';
import { loginPracticeLocators } from '../locators/login-practice.locators';

export class LoginPracticePage {
  private readonly page: Page;

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly alertDanger: Locator;
  readonly occupationDropdown: Locator;
  readonly termsCheckbox: Locator;
  readonly modal: Locator;
  readonly modalBody: Locator;
  readonly blinkingPromoLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator(loginPracticeLocators.username);
    this.passwordInput = page.locator(loginPracticeLocators.password);
    this.signInButton = page.locator(loginPracticeLocators.signInButton);
    this.alertDanger = page.locator(loginPracticeLocators.alertDanger);
    this.occupationDropdown = page.locator(loginPracticeLocators.occupationDropdown);
    this.termsCheckbox = page.locator(loginPracticeLocators.termsCheckbox);
    this.modal = page.locator(loginPracticeLocators.modal);
    this.modalBody = page.locator(loginPracticeLocators.modalBody);
    this.blinkingPromoLinks = page.locator(loginPracticeLocators.blinkingPromoLinks);
  }

  async open(): Promise<void> {
    await this.page.goto(loginPracticeLocators.path);
    await this.page.waitForLoadState('domcontentloaded');
    await this.signInButton.waitFor({ state: 'visible' });
  }

  async fillUsername(username: string): Promise<void> {
    await this.usernameInput.fill(username);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async acceptTerms(): Promise<void> {
    await this.termsCheckbox.check();
  }

  async clickSignIn(): Promise<void> {
    await this.signInButton.click();
  }

  async login(username: string, password: string): Promise<void> {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickSignIn();
  }

  async selectUserType(type: 'admin' | 'user'): Promise<void> {
    const selector =
      type === 'admin'
        ? loginPracticeLocators.userTypeAdmin
        : loginPracticeLocators.userTypeUser;
    await this.page.locator(selector).check();
  }

  isAdminSelected(): Promise<boolean> {
    return this.page.locator(loginPracticeLocators.userTypeAdmin).isChecked();
  }

  isUserSelected(): Promise<boolean> {
    return this.page.locator(loginPracticeLocators.userTypeUser).isChecked();
  }

  async selectOccupation(value: string): Promise<void> {
    await this.occupationDropdown.selectOption(value);
  }

  async confirmUserTypeModal(): Promise<void> {
    await this.page.locator(loginPracticeLocators.modalOkayButton).click();
  }

  async cancelUserTypeModal(): Promise<void> {
    await this.page.locator(loginPracticeLocators.modalCancelButton).click();
  }

  documentsRequestLink(): Locator {
    return this.page.locator(loginPracticeLocators.documentsRequestLink);
  }
}
