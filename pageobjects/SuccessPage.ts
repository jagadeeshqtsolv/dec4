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

export class SuccessPage {
  private static readonly L = {
    heading: { strategy: 'css', value: '#content h1, #content h2', actionKind: 'generic' as const },
    continueToMyAccount: { strategy: 'css', value: '#content a.btn-primary', actionKind: 'link' as const }
  } as const;

  constructor(private readonly page: Page) {}

  async clickHeading(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SuccessPage.L.heading));
  }

  async doubleClickHeading(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SuccessPage.L.heading));
  }

  async longPressHeading(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SuccessPage.L.heading));
  }

  async expectHeadingVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, SuccessPage.L.heading), timeoutMs);
  }

  async expectHeadingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SuccessPage.L.heading), timeoutMs);
  }

  async expectHeadingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SuccessPage.L.heading), expected, timeoutMs);
  }

  async expectHeadingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SuccessPage.L.heading), substring, timeoutMs);
  }

  async expectHeadingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SuccessPage.L.heading), value, timeoutMs);
  }

  async expectHeadingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SuccessPage.L.heading), timeoutMs);
  }

  async expectHeadingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SuccessPage.L.heading), timeoutMs);
  }

  async expectHeadingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SuccessPage.L.heading), timeoutMs);
  }

  async expectHeadingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SuccessPage.L.heading), timeoutMs);
  }

  async expectHeadingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SuccessPage.L.heading), timeoutMs);
  }

  async expectHeadingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SuccessPage.L.heading), count, timeoutMs);
  }

  async scrollHeadingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SuccessPage.L.heading));
  }

  async clickContinueToMyAccount(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, SuccessPage.L.continueToMyAccount));
  }

  async doubleClickContinueToMyAccount(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, SuccessPage.L.continueToMyAccount));
  }

  async longPressContinueToMyAccount(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, SuccessPage.L.continueToMyAccount));
  }

  async expectContinueToMyAccountVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, SuccessPage.L.continueToMyAccount), timeoutMs);
  }

  async expectContinueToMyAccountHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, SuccessPage.L.continueToMyAccount), timeoutMs);
  }

  async expectContinueToMyAccountText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, SuccessPage.L.continueToMyAccount), expected, timeoutMs);
  }

  async expectContinueToMyAccountContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, SuccessPage.L.continueToMyAccount), substring, timeoutMs);
  }

  async expectContinueToMyAccountValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, SuccessPage.L.continueToMyAccount), value, timeoutMs);
  }

  async expectContinueToMyAccountEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, SuccessPage.L.continueToMyAccount), timeoutMs);
  }

  async expectContinueToMyAccountDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, SuccessPage.L.continueToMyAccount), timeoutMs);
  }

  async expectContinueToMyAccountChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, SuccessPage.L.continueToMyAccount), timeoutMs);
  }

  async expectContinueToMyAccountUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, SuccessPage.L.continueToMyAccount), timeoutMs);
  }

  async expectContinueToMyAccountFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, SuccessPage.L.continueToMyAccount), timeoutMs);
  }

  async expectContinueToMyAccountCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, SuccessPage.L.continueToMyAccount), count, timeoutMs);
  }

  async scrollContinueToMyAccountIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, SuccessPage.L.continueToMyAccount));
  }

}
