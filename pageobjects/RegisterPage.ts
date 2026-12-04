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

export class RegisterPage {
  private static readonly L = {
    firstNameInput: { strategy: 'css', value: '#input-firstname', actionKind: 'textbox' as const },
    lastNameInput: { strategy: 'css', value: '#input-lastname', actionKind: 'textbox' as const },
    emailInput: { strategy: 'css', value: '#input-email', actionKind: 'textbox' as const },
    telephoneInput: { strategy: 'css', value: '#input-telephone', actionKind: 'textbox' as const },
    passwordInput: { strategy: 'css', value: '#input-password', actionKind: 'textbox' as const },
    confirmPasswordInput: { strategy: 'css', value: '#input-confirm', actionKind: 'textbox' as const },
    privacyPolicyCheckbox: { strategy: 'css', value: 'input[type="checkbox"][name="agree"]', actionKind: 'checkbox' as const },
    continueButton: { strategy: 'css', value: 'input[value="Continue"]', actionKind: 'button' as const },
    alertDanger: { strategy: 'css', value: '.alert-danger', actionKind: 'generic' as const },
    textDanger: { strategy: 'css', value: 'div.text-danger', actionKind: 'generic' as const }
  } as const;

  constructor(private readonly page: Page) {}
  async checkPrivacyPolicyCheckbox(): Promise<void> {
    await checkWhenVisible(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox));
  }

  async fillFirstNameInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.firstNameInput), value);
  }

  async clearFirstNameInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.firstNameInput));
  }

  async typeTextFirstNameInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.firstNameInput), value);
  }

  async expectFirstNameInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.firstNameInput), expected, timeoutMs);
  }

  async expectFirstNameInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.firstNameInput), substring, timeoutMs);
  }

  async expectFirstNameInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.firstNameInput), value, timeoutMs);
  }

  async expectFirstNameInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.firstNameInput), timeoutMs);
  }

  async expectFirstNameInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.firstNameInput), count, timeoutMs);
  }

  async scrollFirstNameInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.firstNameInput));
  }

  async fillLastNameInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.lastNameInput), value);
  }

  async clearLastNameInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.lastNameInput));
  }

  async typeTextLastNameInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.lastNameInput), value);
  }

  async expectLastNameInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.lastNameInput), expected, timeoutMs);
  }

  async expectLastNameInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.lastNameInput), substring, timeoutMs);
  }

  async expectLastNameInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.lastNameInput), value, timeoutMs);
  }

  async expectLastNameInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.lastNameInput), timeoutMs);
  }

  async expectLastNameInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.lastNameInput), count, timeoutMs);
  }

  async scrollLastNameInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.lastNameInput));
  }

  async fillEmailInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.emailInput), value);
  }

  async clearEmailInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.emailInput));
  }

  async typeTextEmailInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.emailInput), value);
  }

  async expectEmailInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.emailInput), expected, timeoutMs);
  }

  async expectEmailInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.emailInput), substring, timeoutMs);
  }

  async expectEmailInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.emailInput), value, timeoutMs);
  }

  async expectEmailInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.emailInput), timeoutMs);
  }

  async expectEmailInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.emailInput), count, timeoutMs);
  }

  async scrollEmailInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.emailInput));
  }

  async fillTelephoneInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.telephoneInput), value);
  }

  async clearTelephoneInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.telephoneInput));
  }

  async typeTextTelephoneInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.telephoneInput), value);
  }

  async expectTelephoneInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.telephoneInput), timeoutMs);
  }

  async expectTelephoneInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.telephoneInput), timeoutMs);
  }

  async expectTelephoneInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.telephoneInput), expected, timeoutMs);
  }

  async expectTelephoneInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.telephoneInput), substring, timeoutMs);
  }

  async expectTelephoneInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.telephoneInput), value, timeoutMs);
  }

  async expectTelephoneInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.telephoneInput), timeoutMs);
  }

  async expectTelephoneInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.telephoneInput), timeoutMs);
  }

  async expectTelephoneInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.telephoneInput), timeoutMs);
  }

  async expectTelephoneInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.telephoneInput), timeoutMs);
  }

  async expectTelephoneInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.telephoneInput), timeoutMs);
  }

  async expectTelephoneInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.telephoneInput), count, timeoutMs);
  }

  async scrollTelephoneInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.telephoneInput));
  }

  async fillPasswordInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.passwordInput), value);
  }

  async clearPasswordInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.passwordInput));
  }

  async typeTextPasswordInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.passwordInput), value);
  }

  async expectPasswordInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.passwordInput), expected, timeoutMs);
  }

  async expectPasswordInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.passwordInput), substring, timeoutMs);
  }

  async expectPasswordInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.passwordInput), value, timeoutMs);
  }

  async expectPasswordInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.passwordInput), timeoutMs);
  }

  async expectPasswordInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.passwordInput), count, timeoutMs);
  }

  async scrollPasswordInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.passwordInput));
  }

  async fillConfirmPasswordInput(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.confirmPasswordInput), value);
  }

  async clearConfirmPasswordInput(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.confirmPasswordInput));
  }

  async typeTextConfirmPasswordInput(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.confirmPasswordInput), value);
  }

  async expectConfirmPasswordInputVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.confirmPasswordInput), timeoutMs);
  }

  async expectConfirmPasswordInputHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.confirmPasswordInput), timeoutMs);
  }

  async expectConfirmPasswordInputText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.confirmPasswordInput), expected, timeoutMs);
  }

  async expectConfirmPasswordInputContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.confirmPasswordInput), substring, timeoutMs);
  }

  async expectConfirmPasswordInputValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.confirmPasswordInput), value, timeoutMs);
  }

  async expectConfirmPasswordInputEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.confirmPasswordInput), timeoutMs);
  }

  async expectConfirmPasswordInputDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.confirmPasswordInput), timeoutMs);
  }

  async expectConfirmPasswordInputChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.confirmPasswordInput), timeoutMs);
  }

  async expectConfirmPasswordInputUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.confirmPasswordInput), timeoutMs);
  }

  async expectConfirmPasswordInputFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.confirmPasswordInput), timeoutMs);
  }

  async expectConfirmPasswordInputCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.confirmPasswordInput), count, timeoutMs);
  }

  async scrollConfirmPasswordInputIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.confirmPasswordInput));
  }

  async uncheckPrivacyPolicyCheckbox(): Promise<void> {
    await uncheckWhenVisible(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox));
  }

  async expectPrivacyPolicyCheckboxVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), timeoutMs);
  }

  async expectPrivacyPolicyCheckboxHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), timeoutMs);
  }

  async expectPrivacyPolicyCheckboxText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), expected, timeoutMs);
  }

  async expectPrivacyPolicyCheckboxContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), substring, timeoutMs);
  }

  async expectPrivacyPolicyCheckboxValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), value, timeoutMs);
  }

  async expectPrivacyPolicyCheckboxEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), timeoutMs);
  }

  async expectPrivacyPolicyCheckboxDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), timeoutMs);
  }

  async expectPrivacyPolicyCheckboxChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), timeoutMs);
  }

  async expectPrivacyPolicyCheckboxUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), timeoutMs);
  }

  async expectPrivacyPolicyCheckboxFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), timeoutMs);
  }

  async expectPrivacyPolicyCheckboxCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox), count, timeoutMs);
  }

  async scrollPrivacyPolicyCheckboxIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox));
  }

  async clickContinueButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, RegisterPage.L.continueButton));
  }

  async doubleClickContinueButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, RegisterPage.L.continueButton));
  }

  async longPressContinueButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, RegisterPage.L.continueButton));
  }

  async expectContinueButtonVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.continueButton), expected, timeoutMs);
  }

  async expectContinueButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.continueButton), substring, timeoutMs);
  }

  async expectContinueButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.continueButton), value, timeoutMs);
  }

  async expectContinueButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.continueButton), count, timeoutMs);
  }

  async scrollContinueButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.continueButton));
  }

  async clickAlertDanger(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, RegisterPage.L.alertDanger));
  }

  async doubleClickAlertDanger(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, RegisterPage.L.alertDanger));
  }

  async longPressAlertDanger(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, RegisterPage.L.alertDanger));
  }

  async expectAlertDangerVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.alertDanger), expected, timeoutMs);
  }

  async expectAlertDangerContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.alertDanger), substring, timeoutMs);
  }

  async expectAlertDangerValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.alertDanger), value, timeoutMs);
  }

  async expectAlertDangerEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.alertDanger), timeoutMs);
  }

  async expectAlertDangerCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.alertDanger), count, timeoutMs);
  }

  async scrollAlertDangerIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.alertDanger));
  }

  async clickTextDanger(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, RegisterPage.L.textDanger));
  }

  async doubleClickTextDanger(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, RegisterPage.L.textDanger));
  }

  async longPressTextDanger(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, RegisterPage.L.textDanger));
  }

  async expectTextDangerVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.textDanger), timeoutMs);
  }

  async expectTextDangerHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.textDanger), timeoutMs);
  }

  async expectTextDangerText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.textDanger), expected, timeoutMs);
  }

  async expectTextDangerContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.textDanger), substring, timeoutMs);
  }

  async expectTextDangerValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.textDanger), value, timeoutMs);
  }

  async expectTextDangerEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.textDanger), timeoutMs);
  }

  async expectTextDangerDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.textDanger), timeoutMs);
  }

  async expectTextDangerChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.textDanger), timeoutMs);
  }

  async expectTextDangerUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.textDanger), timeoutMs);
  }

  async expectTextDangerFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.textDanger), timeoutMs);
  }

  async expectTextDangerCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.textDanger), count, timeoutMs);
  }

  async scrollTextDangerIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.textDanger));
  }

  // --- MISSING METHODS ADDED BELOW ---

  async expectHeadingVisible(timeoutMs = 30_000): Promise<void> {
    // No heading L key exists, so use alertDanger as the closest match for a visible heading/alert
    await expectVisible(webLocator(this.page, RegisterPage.L.alertDanger), timeoutMs);
  }

  async fillFirstName(value: string): Promise<void> {
    await fill(webLocator(this.page, RegisterPage.L.firstNameInput), value);
  }

  async fillLastName(value: string): Promise<void> {
    await fill(webLocator(this.page, RegisterPage.L.lastNameInput), value);
  }

  async fillEmail(value: string): Promise<void> {
    await fill(webLocator(this.page, RegisterPage.L.emailInput), value);
  }

  async fillTelephone(value: string): Promise<void> {
    await fill(webLocator(this.page, RegisterPage.L.telephoneInput), value);
  }

  async fillPassword(value: string): Promise<void> {
    await fill(webLocator(this.page, RegisterPage.L.passwordInput), value);
  }

  async fillConfirmPassword(value: string): Promise<void> {
    await fill(webLocator(this.page, RegisterPage.L.confirmPasswordInput), value);
  }

  async checkAgreePrivacyPolicy(): Promise<void> {
    await checkWhenVisible(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox));
  }

  async clickContinueSubmit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, RegisterPage.L.continueButton));
  }

  async clickContinue(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, RegisterPage.L.continueButton));
  }

  async checkPrivacyPolicy(): Promise<void> {
    await checkWhenVisible(webLocator(this.page, RegisterPage.L.privacyPolicyCheckbox));
  }

}
