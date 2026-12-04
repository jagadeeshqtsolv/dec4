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

export class LogoutPage {
  private static readonly L = {
    heading: { strategy: 'css', value: '#content h1, #content h2', actionKind: 'generic' as const },
    confirmation: { strategy: 'css', value: '#content p', actionKind: 'generic' as const },
    continueToHome: { strategy: 'css', value: '#content a.btn-primary', actionKind: 'link' as const }
  } as const;

  constructor(private readonly page: Page) {}

  async clickHeading(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LogoutPage.L.heading));
  }

  async doubleClickHeading(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LogoutPage.L.heading));
  }

  async longPressHeading(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LogoutPage.L.heading));
  }

  async expectHeadingVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LogoutPage.L.heading), timeoutMs);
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

  async expectConfirmationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LogoutPage.L.confirmation), substring, timeoutMs);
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

  async clickContinueToHome(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, LogoutPage.L.continueToHome));
  }

  async doubleClickContinueToHome(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, LogoutPage.L.continueToHome));
  }

  async longPressContinueToHome(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, LogoutPage.L.continueToHome));
  }

  async expectContinueToHomeVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, LogoutPage.L.continueToHome), timeoutMs);
  }

  async expectContinueToHomeHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, LogoutPage.L.continueToHome), timeoutMs);
  }

  async expectContinueToHomeText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, LogoutPage.L.continueToHome), expected, timeoutMs);
  }

  async expectContinueToHomeContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, LogoutPage.L.continueToHome), substring, timeoutMs);
  }

  async expectContinueToHomeValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, LogoutPage.L.continueToHome), value, timeoutMs);
  }

  async expectContinueToHomeEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, LogoutPage.L.continueToHome), timeoutMs);
  }

  async expectContinueToHomeDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, LogoutPage.L.continueToHome), timeoutMs);
  }

  async expectContinueToHomeChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, LogoutPage.L.continueToHome), timeoutMs);
  }

  async expectContinueToHomeUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, LogoutPage.L.continueToHome), timeoutMs);
  }

  async expectContinueToHomeFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, LogoutPage.L.continueToHome), timeoutMs);
  }

  async expectContinueToHomeCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, LogoutPage.L.continueToHome), count, timeoutMs);
  }

  async scrollContinueToHomeIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, LogoutPage.L.continueToHome));
  }

}
