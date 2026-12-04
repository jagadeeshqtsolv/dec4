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
    heading: { strategy: 'css', value: '#content h1, #content h2', actionKind: 'generic' as const },
    firstName: { strategy: 'css', value: '#input-firstname', actionKind: 'textbox' as const },
    lastName: { strategy: 'css', value: '#input-lastname', actionKind: 'textbox' as const },
    email: { strategy: 'css', value: '#input-email', actionKind: 'textbox' as const },
    telephone: { strategy: 'css', value: '#input-telephone', actionKind: 'textbox' as const },
    password: { strategy: 'css', value: '#input-password', actionKind: 'textbox' as const },
    confirmPassword: { strategy: 'css', value: '#input-confirm', actionKind: 'textbox' as const },
    agreePrivacyPolicy: { strategy: 'css', value: 'input[name="agree"]', actionKind: 'checkbox' as const },
    continueSubmit: { strategy: 'css', value: 'input[type="submit"][value="Continue"]', actionKind: 'button' as const }
  } as const;

  constructor(private readonly page: Page) {}
  async checkAgreePrivacyPolicy(): Promise<void> {
    await checkWhenVisible(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy));
  }

  async clickHeading(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, RegisterPage.L.heading));
  }

  async doubleClickHeading(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, RegisterPage.L.heading));
  }

  async longPressHeading(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, RegisterPage.L.heading));
  }

  async expectHeadingVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.heading), timeoutMs);
  }

  async expectHeadingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.heading), timeoutMs);
  }

  async expectHeadingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.heading), expected, timeoutMs);
  }

  async expectHeadingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.heading), substring, timeoutMs);
  }

  async expectHeadingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.heading), value, timeoutMs);
  }

  async expectHeadingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.heading), timeoutMs);
  }

  async expectHeadingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.heading), timeoutMs);
  }

  async expectHeadingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.heading), timeoutMs);
  }

  async expectHeadingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.heading), timeoutMs);
  }

  async expectHeadingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.heading), timeoutMs);
  }

  async expectHeadingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.heading), count, timeoutMs);
  }

  async scrollHeadingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.heading));
  }

  async fillFirstName(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.firstName), value);
  }

  async clearFirstName(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.firstName));
  }

  async typeTextFirstName(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.firstName), value);
  }

  async expectFirstNameVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.firstName), timeoutMs);
  }

  async expectFirstNameHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.firstName), timeoutMs);
  }

  async expectFirstNameText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.firstName), expected, timeoutMs);
  }

  async expectFirstNameContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.firstName), substring, timeoutMs);
  }

  async expectFirstNameValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.firstName), value, timeoutMs);
  }

  async expectFirstNameEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.firstName), timeoutMs);
  }

  async expectFirstNameDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.firstName), timeoutMs);
  }

  async expectFirstNameChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.firstName), timeoutMs);
  }

  async expectFirstNameUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.firstName), timeoutMs);
  }

  async expectFirstNameFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.firstName), timeoutMs);
  }

  async expectFirstNameCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.firstName), count, timeoutMs);
  }

  async scrollFirstNameIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.firstName));
  }

  async fillLastName(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.lastName), value);
  }

  async clearLastName(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.lastName));
  }

  async typeTextLastName(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.lastName), value);
  }

  async expectLastNameVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.lastName), timeoutMs);
  }

  async expectLastNameHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.lastName), timeoutMs);
  }

  async expectLastNameText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.lastName), expected, timeoutMs);
  }

  async expectLastNameContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.lastName), substring, timeoutMs);
  }

  async expectLastNameValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.lastName), value, timeoutMs);
  }

  async expectLastNameEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.lastName), timeoutMs);
  }

  async expectLastNameDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.lastName), timeoutMs);
  }

  async expectLastNameChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.lastName), timeoutMs);
  }

  async expectLastNameUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.lastName), timeoutMs);
  }

  async expectLastNameFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.lastName), timeoutMs);
  }

  async expectLastNameCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.lastName), count, timeoutMs);
  }

  async scrollLastNameIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.lastName));
  }

  async fillEmail(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.email), value);
  }

  async clearEmail(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.email));
  }

  async typeTextEmail(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.email), value);
  }

  async expectEmailVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.email), timeoutMs);
  }

  async expectEmailHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.email), timeoutMs);
  }

  async expectEmailText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.email), expected, timeoutMs);
  }

  async expectEmailContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.email), substring, timeoutMs);
  }

  async expectEmailValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.email), value, timeoutMs);
  }

  async expectEmailEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.email), timeoutMs);
  }

  async expectEmailDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.email), timeoutMs);
  }

  async expectEmailChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.email), timeoutMs);
  }

  async expectEmailUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.email), timeoutMs);
  }

  async expectEmailFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.email), timeoutMs);
  }

  async expectEmailCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.email), count, timeoutMs);
  }

  async scrollEmailIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.email));
  }

  async fillTelephone(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.telephone), value);
  }

  async clearTelephone(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.telephone));
  }

  async typeTextTelephone(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.telephone), value);
  }

  async expectTelephoneVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.telephone), timeoutMs);
  }

  async expectTelephoneHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.telephone), timeoutMs);
  }

  async expectTelephoneText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.telephone), expected, timeoutMs);
  }

  async expectTelephoneContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.telephone), substring, timeoutMs);
  }

  async expectTelephoneValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.telephone), value, timeoutMs);
  }

  async expectTelephoneEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.telephone), timeoutMs);
  }

  async expectTelephoneDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.telephone), timeoutMs);
  }

  async expectTelephoneChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.telephone), timeoutMs);
  }

  async expectTelephoneUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.telephone), timeoutMs);
  }

  async expectTelephoneFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.telephone), timeoutMs);
  }

  async expectTelephoneCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.telephone), count, timeoutMs);
  }

  async scrollTelephoneIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.telephone));
  }

  async fillPassword(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.password), value);
  }

  async clearPassword(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.password));
  }

  async typeTextPassword(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.password), value);
  }

  async expectPasswordVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.password), timeoutMs);
  }

  async expectPasswordHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.password), timeoutMs);
  }

  async expectPasswordText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.password), expected, timeoutMs);
  }

  async expectPasswordContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.password), substring, timeoutMs);
  }

  async expectPasswordValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.password), value, timeoutMs);
  }

  async expectPasswordEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.password), timeoutMs);
  }

  async expectPasswordDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.password), timeoutMs);
  }

  async expectPasswordChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.password), timeoutMs);
  }

  async expectPasswordUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.password), timeoutMs);
  }

  async expectPasswordFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.password), timeoutMs);
  }

  async expectPasswordCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.password), count, timeoutMs);
  }

  async scrollPasswordIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.password));
  }

  async fillConfirmPassword(value: string): Promise<void> {
    await fillWhenVisible(webLocator(this.page, RegisterPage.L.confirmPassword), value);
  }

  async clearConfirmPassword(): Promise<void> {
    await clearWhenVisible(webLocator(this.page, RegisterPage.L.confirmPassword));
  }

  async typeTextConfirmPassword(value: string): Promise<void> {
    await typeTextWhenVisible(webLocator(this.page, RegisterPage.L.confirmPassword), value);
  }

  async expectConfirmPasswordVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.confirmPassword), timeoutMs);
  }

  async expectConfirmPasswordHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.confirmPassword), timeoutMs);
  }

  async expectConfirmPasswordText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.confirmPassword), expected, timeoutMs);
  }

  async expectConfirmPasswordContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.confirmPassword), substring, timeoutMs);
  }

  async expectConfirmPasswordValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.confirmPassword), value, timeoutMs);
  }

  async expectConfirmPasswordEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.confirmPassword), timeoutMs);
  }

  async expectConfirmPasswordDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.confirmPassword), timeoutMs);
  }

  async expectConfirmPasswordChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.confirmPassword), timeoutMs);
  }

  async expectConfirmPasswordUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.confirmPassword), timeoutMs);
  }

  async expectConfirmPasswordFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.confirmPassword), timeoutMs);
  }

  async expectConfirmPasswordCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.confirmPassword), count, timeoutMs);
  }

  async scrollConfirmPasswordIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.confirmPassword));
  }

  async uncheckAgreePrivacyPolicy(): Promise<void> {
    await uncheckWhenVisible(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy));
  }

  async expectAgreePrivacyPolicyVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), timeoutMs);
  }

  async expectAgreePrivacyPolicyHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), timeoutMs);
  }

  async expectAgreePrivacyPolicyText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), expected, timeoutMs);
  }

  async expectAgreePrivacyPolicyContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), substring, timeoutMs);
  }

  async expectAgreePrivacyPolicyValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), value, timeoutMs);
  }

  async expectAgreePrivacyPolicyEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), timeoutMs);
  }

  async expectAgreePrivacyPolicyDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), timeoutMs);
  }

  async expectAgreePrivacyPolicyChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), timeoutMs);
  }

  async expectAgreePrivacyPolicyUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), timeoutMs);
  }

  async expectAgreePrivacyPolicyFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), timeoutMs);
  }

  async expectAgreePrivacyPolicyCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy), count, timeoutMs);
  }

  async scrollAgreePrivacyPolicyIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.agreePrivacyPolicy));
  }

  async clickContinueSubmit(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, RegisterPage.L.continueSubmit));
  }

  async doubleClickContinueSubmit(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, RegisterPage.L.continueSubmit));
  }

  async longPressContinueSubmit(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, RegisterPage.L.continueSubmit));
  }

  async expectContinueSubmitVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, RegisterPage.L.continueSubmit), timeoutMs);
  }

  async expectContinueSubmitHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, RegisterPage.L.continueSubmit), timeoutMs);
  }

  async expectContinueSubmitText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, RegisterPage.L.continueSubmit), expected, timeoutMs);
  }

  async expectContinueSubmitContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, RegisterPage.L.continueSubmit), substring, timeoutMs);
  }

  async expectContinueSubmitValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, RegisterPage.L.continueSubmit), value, timeoutMs);
  }

  async expectContinueSubmitEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, RegisterPage.L.continueSubmit), timeoutMs);
  }

  async expectContinueSubmitDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, RegisterPage.L.continueSubmit), timeoutMs);
  }

  async expectContinueSubmitChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, RegisterPage.L.continueSubmit), timeoutMs);
  }

  async expectContinueSubmitUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, RegisterPage.L.continueSubmit), timeoutMs);
  }

  async expectContinueSubmitFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, RegisterPage.L.continueSubmit), timeoutMs);
  }

  async expectContinueSubmitCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, RegisterPage.L.continueSubmit), count, timeoutMs);
  }

  async scrollContinueSubmitIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, RegisterPage.L.continueSubmit));
  }

}
