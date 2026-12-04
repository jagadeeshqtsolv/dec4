import type { Page } from "@playwright/test";
import {
  checkWhenVisible,
  clearWhenVisible,
  clickOpensNewPage,
  clickWhenVisible,
  closePage,
  doubleClickWhenVisible,
  expectChecked,
  expectContainsText,
  expectCount,
  expectCountGreaterThan,
  expectDisabled,
  expectEnabled,
  expectFocused,
  expectHidden,
  expectPageTitle,
  expectSelected,
  expectText,
  expectUnchecked,
  expectValue,
  expectVisible,
  fill,
  fillWhenVisible,
  getTextWhenVisible,
  goBack,
  hoverWhenVisible,
  longPressWhenVisible,
  navigateTo,
  scrollIntoView,
  scrollIntoViewWhenVisible,
  selectOptionWhenVisible,
  takeScreenshot,
  typeTextWhenVisible,
  uncheckWhenVisible,
  waitForHidden,
  waitForNewPage,
  waitForVisible,
  waitMs,
  webLocator,
} from "../support/web-actions";

export class LoginPage {
  private static readonly L = {
    heading: { strategy: 'css', value: '#content h1, #content h2', actionKind: 'generic' as const },
    continueToRegister: { strategy: 'css', value: '#content a.btn-primary', actionKind: 'link' as const },
    loginEmail: { strategy: 'css', value: '#input-email', actionKind: 'textbox' as const },
    loginPassword: { strategy: 'css', value: '#input-password', actionKind: 'textbox' as const },
    loginSubmit: { strategy: 'css', value: 'input[type="submit"][value="Login"]', actionKind: 'button' as const }
  } as const;

  constructor(private readonly page: Page) {}

  async clickHeading(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LoginPage.L.heading));
  }

  async doubleClickHeading(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LoginPage.L.heading));
  }

  async longPressHeading(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LoginPage.L.heading));
  }

  async expectHeadingVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.heading), timeoutMs);
  }

  async expectHeadingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.heading), timeoutMs);
  }

  async expectHeadingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.heading), expected, timeoutMs);
  }

  async expectHeadingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.heading), substring, timeoutMs);
  }

  async expectHeadingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.heading), value, timeoutMs);
  }

  async expectHeadingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.heading), timeoutMs);
  }

  async expectHeadingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.heading), timeoutMs);
  }

  async expectHeadingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.heading), timeoutMs);
  }

  async expectHeadingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.heading), timeoutMs);
  }

  async expectHeadingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.heading), timeoutMs);
  }

  async expectHeadingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.heading), count, timeoutMs);
  }

  async scrollHeadingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.heading));
  }

  async clickContinueToRegister(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LoginPage.L.continueToRegister));
  }

  async doubleClickContinueToRegister(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LoginPage.L.continueToRegister));
  }

  async longPressContinueToRegister(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LoginPage.L.continueToRegister));
  }

  async expectContinueToRegisterVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.continueToRegister), timeoutMs);
  }

  async expectContinueToRegisterHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.continueToRegister), timeoutMs);
  }

  async expectContinueToRegisterText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.continueToRegister), expected, timeoutMs);
  }

  async expectContinueToRegisterContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.continueToRegister), substring, timeoutMs);
  }

  async expectContinueToRegisterValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.continueToRegister), value, timeoutMs);
  }

  async expectContinueToRegisterEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.continueToRegister), timeoutMs);
  }

  async expectContinueToRegisterDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.continueToRegister), timeoutMs);
  }

  async expectContinueToRegisterChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.continueToRegister), timeoutMs);
  }

  async expectContinueToRegisterUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.continueToRegister), timeoutMs);
  }

  async expectContinueToRegisterFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.continueToRegister), timeoutMs);
  }

  async expectContinueToRegisterCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.continueToRegister), count, timeoutMs);
  }

  async scrollContinueToRegisterIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.continueToRegister));
  }

  async fillLoginEmail(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.loginEmail), value);
  }

  async clearLoginEmail(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, LoginPage.L.loginEmail));
  }

  async typeTextLoginEmail(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, LoginPage.L.loginEmail), value);
  }

  async expectLoginEmailVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.loginEmail), timeoutMs);
  }

  async expectLoginEmailHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.loginEmail), timeoutMs);
  }

  async expectLoginEmailText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.loginEmail), expected, timeoutMs);
  }

  async expectLoginEmailContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.loginEmail), substring, timeoutMs);
  }

  async expectLoginEmailValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.loginEmail), value, timeoutMs);
  }

  async expectLoginEmailEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.loginEmail), timeoutMs);
  }

  async expectLoginEmailDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.loginEmail), timeoutMs);
  }

  async expectLoginEmailChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.loginEmail), timeoutMs);
  }

  async expectLoginEmailUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.loginEmail), timeoutMs);
  }

  async expectLoginEmailFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.loginEmail), timeoutMs);
  }

  async expectLoginEmailCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.loginEmail), count, timeoutMs);
  }

  async scrollLoginEmailIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.loginEmail));
  }

  async fillLoginPassword(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.loginPassword), value);
  }

  async clearLoginPassword(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, LoginPage.L.loginPassword));
  }

  async typeTextLoginPassword(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, LoginPage.L.loginPassword), value);
  }

  async expectLoginPasswordVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.loginPassword), timeoutMs);
  }

  async expectLoginPasswordHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.loginPassword), timeoutMs);
  }

  async expectLoginPasswordText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.loginPassword), expected, timeoutMs);
  }

  async expectLoginPasswordContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.loginPassword), substring, timeoutMs);
  }

  async expectLoginPasswordValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.loginPassword), value, timeoutMs);
  }

  async expectLoginPasswordEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.loginPassword), timeoutMs);
  }

  async expectLoginPasswordDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.loginPassword), timeoutMs);
  }

  async expectLoginPasswordChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.loginPassword), timeoutMs);
  }

  async expectLoginPasswordUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.loginPassword), timeoutMs);
  }

  async expectLoginPasswordFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.loginPassword), timeoutMs);
  }

  async expectLoginPasswordCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.loginPassword), count, timeoutMs);
  }

  async scrollLoginPasswordIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.loginPassword));
  }

  async clickLoginSubmit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LoginPage.L.loginSubmit));
  }

  async doubleClickLoginSubmit(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LoginPage.L.loginSubmit));
  }

  async longPressLoginSubmit(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LoginPage.L.loginSubmit));
  }

  async expectLoginSubmitVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.loginSubmit), timeoutMs);
  }

  async expectLoginSubmitHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.loginSubmit), timeoutMs);
  }

  async expectLoginSubmitText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.loginSubmit), expected, timeoutMs);
  }

  async expectLoginSubmitContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.loginSubmit), substring, timeoutMs);
  }

  async expectLoginSubmitValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.loginSubmit), value, timeoutMs);
  }

  async expectLoginSubmitEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.loginSubmit), timeoutMs);
  }

  async expectLoginSubmitDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.loginSubmit), timeoutMs);
  }

  async expectLoginSubmitChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.loginSubmit), timeoutMs);
  }

  async expectLoginSubmitUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.loginSubmit), timeoutMs);
  }

  async expectLoginSubmitFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.loginSubmit), timeoutMs);
  }

  async expectLoginSubmitCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.loginSubmit), count, timeoutMs);
  }

  async scrollLoginSubmitIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.loginSubmit));
  }

}
