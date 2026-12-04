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

export class HomePage {
  private static readonly L = {
    myAccountMenu: { strategy: 'css', value: "a[title='My account']", actionKind: 'link' as const },
    registerLink: { strategy: 'css', value: "a[href*='route=account/register']", actionKind: 'link' as const },
    loginLink: { strategy: 'css', value: "a[href*='route=account/login']", actionKind: 'link' as const }
  } as const;

  constructor(private readonly page: Page) {}

  async clickMyAccountMenu(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.myAccountMenu));
  }

  async doubleClickMyAccountMenu(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.myAccountMenu));
  }

  async longPressMyAccountMenu(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.myAccountMenu));
  }

  async expectMyAccountMenuVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.myAccountMenu), expected, timeoutMs);
  }

  async expectMyAccountMenuContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.myAccountMenu), substring, timeoutMs);
  }

  async expectMyAccountMenuValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.myAccountMenu), value, timeoutMs);
  }

  async expectMyAccountMenuEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.myAccountMenu), count, timeoutMs);
  }

  async scrollMyAccountMenuIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.myAccountMenu));
  }

  async clickRegisterLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.registerLink));
  }

  async doubleClickRegisterLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.registerLink));
  }

  async longPressRegisterLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.registerLink));
  }

  async expectRegisterLinkVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.registerLink), timeoutMs);
  }

  async expectRegisterLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.registerLink), timeoutMs);
  }

  async expectRegisterLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.registerLink), expected, timeoutMs);
  }

  async expectRegisterLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.registerLink), substring, timeoutMs);
  }

  async expectRegisterLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.registerLink), value, timeoutMs);
  }

  async expectRegisterLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.registerLink), timeoutMs);
  }

  async expectRegisterLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.registerLink), timeoutMs);
  }

  async expectRegisterLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.registerLink), timeoutMs);
  }

  async expectRegisterLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.registerLink), timeoutMs);
  }

  async expectRegisterLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.registerLink), timeoutMs);
  }

  async expectRegisterLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.registerLink), count, timeoutMs);
  }

  async scrollRegisterLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.registerLink));
  }

  async clickLoginLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, HomePage.L.loginLink));
  }

  async doubleClickLoginLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, HomePage.L.loginLink));
  }

  async longPressLoginLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, HomePage.L.loginLink));
  }

  async expectLoginLinkVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, HomePage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, HomePage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, HomePage.L.loginLink), expected, timeoutMs);
  }

  async expectLoginLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, HomePage.L.loginLink), substring, timeoutMs);
  }

  async expectLoginLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, HomePage.L.loginLink), value, timeoutMs);
  }

  async expectLoginLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, HomePage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, HomePage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, HomePage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, HomePage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, HomePage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, HomePage.L.loginLink), count, timeoutMs);
  }

  async scrollLoginLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, HomePage.L.loginLink));
  }

}
