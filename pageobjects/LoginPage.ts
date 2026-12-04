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
    emailInput: { strategy: 'css', value: '#input-email', actionKind: 'textbox' as const },
    passwordInput: { strategy: 'css', value: '#input-password', actionKind: 'textbox' as const },
    loginButton: { strategy: 'css', value: 'input[value="Login"]', actionKind: 'button' as const },
    alertDanger: { strategy: 'css', value: '.alert-danger', actionKind: 'generic' as const },
    contentContainer: { strategy: 'css', value: '#content', actionKind: 'generic' as const },
    returningCustomerHeading: { strategy: 'role', value: 'Returning Customer', role: 'heading', actionKind: 'generic' as const }
  } as const;

  constructor(private readonly page: Page) {}

  async fillEmailInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.emailInput), value);
  }

  async clearEmailInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, LoginPage.L.emailInput));
  }

  async typeTextEmailInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, LoginPage.L.emailInput), value);
  }

  async expectEmailInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.emailInput), expected, timeoutMs);
  }

  async expectEmailInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.emailInput), substring, timeoutMs);
  }

  async expectEmailInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.emailInput), value, timeoutMs);
  }

  async expectEmailInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.emailInput), count, timeoutMs);
  }

  async scrollEmailInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.emailInput));
  }

  async fillPasswordInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.passwordInput), value);
  }

  async clearPasswordInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, LoginPage.L.passwordInput));
  }

  async typeTextPasswordInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, LoginPage.L.passwordInput), value);
  }

  async expectPasswordInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.passwordInput), expected, timeoutMs);
  }

  async expectPasswordInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.passwordInput), substring, timeoutMs);
  }

  async expectPasswordInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.passwordInput), value, timeoutMs);
  }

  async expectPasswordInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.passwordInput), count, timeoutMs);
  }

  async scrollPasswordInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.passwordInput));
  }

  async clickLoginButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LoginPage.L.loginButton));
  }

  async doubleClickLoginButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LoginPage.L.loginButton));
  }

  async longPressLoginButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LoginPage.L.loginButton));
  }

  async expectLoginButtonVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.loginButton), expected, timeoutMs);
  }

  async expectLoginButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.loginButton), substring, timeoutMs);
  }

  async expectLoginButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.loginButton), value, timeoutMs);
  }

  async expectLoginButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.loginButton), timeoutMs);
  }

  async expectLoginButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.loginButton), count, timeoutMs);
  }

  async scrollLoginButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.loginButton));
  }

  async clickAlertDanger(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LoginPage.L.alertDanger));
  }

  async doubleClickAlertDanger(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LoginPage.L.alertDanger));
  }

  async longPressAlertDanger(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LoginPage.L.alertDanger));
  }

  async expectAlertDangerVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.alertDanger), expected, timeoutMs);
  }

  async expectAlertDangerContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.alertDanger), substring, timeoutMs);
  }

  async expectAlertDangerValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.alertDanger), value, timeoutMs);
  }

  async expectAlertDangerEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.alertDanger), count, timeoutMs);
  }

  async scrollAlertDangerIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.alertDanger));
  }

  async clickContentContainer(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LoginPage.L.contentContainer));
  }

  async doubleClickContentContainer(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LoginPage.L.contentContainer));
  }

  async longPressContentContainer(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LoginPage.L.contentContainer));
  }

  async expectContentContainerVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.contentContainer), timeoutMs);
  }

  async expectContentContainerHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.contentContainer), timeoutMs);
  }

  async expectContentContainerText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.contentContainer), expected, timeoutMs);
  }

  async expectContentContainerContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.contentContainer), substring, timeoutMs);
  }

  async expectContentContainerValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.contentContainer), value, timeoutMs);
  }

  async expectContentContainerEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.contentContainer), timeoutMs);
  }

  async expectContentContainerDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.contentContainer), timeoutMs);
  }

  async expectContentContainerChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.contentContainer), timeoutMs);
  }

  async expectContentContainerUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.contentContainer), timeoutMs);
  }

  async expectContentContainerFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.contentContainer), timeoutMs);
  }

  async expectContentContainerCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.contentContainer), count, timeoutMs);
  }

  async scrollContentContainerIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.contentContainer));
  }

  async clickReturningCustomerHeading(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LoginPage.L.returningCustomerHeading));
  }

  async doubleClickReturningCustomerHeading(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LoginPage.L.returningCustomerHeading));
  }

  async longPressReturningCustomerHeading(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LoginPage.L.returningCustomerHeading));
  }

  async expectReturningCustomerHeadingVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.returningCustomerHeading), timeoutMs);
  }

  async expectReturningCustomerHeadingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LoginPage.L.returningCustomerHeading), timeoutMs);
  }

  async expectReturningCustomerHeadingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LoginPage.L.returningCustomerHeading), expected, timeoutMs);
  }

  async expectReturningCustomerHeadingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.returningCustomerHeading), substring, timeoutMs);
  }

  async expectReturningCustomerHeadingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LoginPage.L.returningCustomerHeading), value, timeoutMs);
  }

  async expectReturningCustomerHeadingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LoginPage.L.returningCustomerHeading), timeoutMs);
  }

  async expectReturningCustomerHeadingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LoginPage.L.returningCustomerHeading), timeoutMs);
  }

  async expectReturningCustomerHeadingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LoginPage.L.returningCustomerHeading), timeoutMs);
  }

  async expectReturningCustomerHeadingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LoginPage.L.returningCustomerHeading), timeoutMs);
  }

  async expectReturningCustomerHeadingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LoginPage.L.returningCustomerHeading), timeoutMs);
  }

  async expectReturningCustomerHeadingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LoginPage.L.returningCustomerHeading), count, timeoutMs);
  }

  async scrollReturningCustomerHeadingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LoginPage.L.returningCustomerHeading));
  }

  // MISSING METHODS BELOW

  async expectHeadingVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.returningCustomerHeading), timeoutMs);
  }

  async expectHeadingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LoginPage.L.returningCustomerHeading), substring, timeoutMs);
  }

  async clickContinueToRegister(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LoginPage.L.contentContainer));
  }

  async fillLoginEmail(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.emailInput), value);
  }

  async fillLoginPassword(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.passwordInput), value);
  }

  async clickLoginSubmit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LoginPage.L.loginButton));
  }

  async fillEmail(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.emailInput), value);
  }

  async fillPassword(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, LoginPage.L.passwordInput), value);
  }

  async expectContentVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LoginPage.L.contentContainer), timeoutMs);
  }

}
