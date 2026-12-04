import type { Locator, Page } from "@playwright/test";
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

export class LogoutPage {
  private static readonly L = {
    heading: { strategy: 'css', value: "div#content h1", actionKind: 'text' as const },
    confirmation: { strategy: 'css', value: "div#content > p", actionKind: 'text' as const },
    continueButton: { strategy: 'css', value: "a.btn.btn-primary, input.btn.btn-primary[type='submit']", actionKind: 'button' as const }
  } as const;

  constructor(private readonly page: Page) {}

  async expectHeadingVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LogoutPage.L.heading), timeoutMs);
  }

  async expectConfirmationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LogoutPage.L.confirmation), substring, timeoutMs);
  }

  async clickContinueToHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LogoutPage.L.continueButton));
  }

  async clickHeading(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LogoutPage.L.heading));
  }

  async doubleClickHeading(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LogoutPage.L.heading));
  }

  async longPressHeading(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LogoutPage.L.heading));
  }

  async expectHeadingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LogoutPage.L.heading), timeoutMs);
  }

  async expectHeadingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LogoutPage.L.heading), expected, timeoutMs);
  }

  async expectHeadingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LogoutPage.L.heading), substring, timeoutMs);
  }

  async expectHeadingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LogoutPage.L.heading), value, timeoutMs);
  }

  async expectHeadingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LogoutPage.L.heading), timeoutMs);
  }

  async expectHeadingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LogoutPage.L.heading), timeoutMs);
  }

  async expectHeadingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LogoutPage.L.heading), timeoutMs);
  }

  async expectHeadingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LogoutPage.L.heading), timeoutMs);
  }

  async expectHeadingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LogoutPage.L.heading), timeoutMs);
  }

  async expectHeadingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LogoutPage.L.heading), count, timeoutMs);
  }

  async scrollHeadingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LogoutPage.L.heading));
  }

  async clickConfirmation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LogoutPage.L.confirmation));
  }

  async doubleClickConfirmation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LogoutPage.L.confirmation));
  }

  async longPressConfirmation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LogoutPage.L.confirmation));
  }

  async expectConfirmationVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LogoutPage.L.confirmation), timeoutMs);
  }

  async expectConfirmationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LogoutPage.L.confirmation), timeoutMs);
  }

  async expectConfirmationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LogoutPage.L.confirmation), expected, timeoutMs);
  }

  async expectConfirmationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LogoutPage.L.confirmation), value, timeoutMs);
  }

  async expectConfirmationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LogoutPage.L.confirmation), timeoutMs);
  }

  async expectConfirmationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LogoutPage.L.confirmation), timeoutMs);
  }

  async expectConfirmationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LogoutPage.L.confirmation), timeoutMs);
  }

  async expectConfirmationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LogoutPage.L.confirmation), timeoutMs);
  }

  async expectConfirmationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LogoutPage.L.confirmation), timeoutMs);
  }

  async expectConfirmationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LogoutPage.L.confirmation), count, timeoutMs);
  }

  async scrollConfirmationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LogoutPage.L.confirmation));
  }

  async clickContinueButton(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LogoutPage.L.continueButton));
  }

  async doubleClickContinueButton(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LogoutPage.L.continueButton));
  }

  async longPressContinueButton(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LogoutPage.L.continueButton));
  }

  async expectContinueButtonVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LogoutPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LogoutPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LogoutPage.L.continueButton), expected, timeoutMs);
  }

  async expectContinueButtonContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LogoutPage.L.continueButton), substring, timeoutMs);
  }

  async expectContinueButtonValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LogoutPage.L.continueButton), value, timeoutMs);
  }

  async expectContinueButtonEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LogoutPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LogoutPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LogoutPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LogoutPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LogoutPage.L.continueButton), timeoutMs);
  }

  async expectContinueButtonCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LogoutPage.L.continueButton), count, timeoutMs);
  }

  async scrollContinueButtonIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LogoutPage.L.continueButton));
  }

}
