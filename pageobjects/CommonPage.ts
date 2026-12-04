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

export class CommonPage {
  private static readonly L = {
    myAccountMenu: { strategy: 'css', value: "a[title='My account']", actionKind: 'link' as const },
    loginLink: { strategy: 'css', value: "a[href*='route=account/login']", actionKind: 'link' as const },
    logoutLink: { strategy: 'css', value: "a[href*='route=account/logout']", actionKind: 'link' as const }
  } as const;

  constructor(private readonly page: Page) {}

  async expectMyAccountMenuVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.myAccountMenu), timeoutMs);
  }

  async clickMyAccountMenu(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.myAccountMenu));
  }

  async clickMyAccountLogin(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.loginLink));
  }

  async clickMyAccountLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.logoutLink));
  }

  async doubleClickMyAccountMenu(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.myAccountMenu));
  }

  async longPressMyAccountMenu(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.myAccountMenu));
  }

  async expectMyAccountMenuHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.myAccountMenu), expected, timeoutMs);
  }

  async expectMyAccountMenuContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.myAccountMenu), substring, timeoutMs);
  }

  async expectMyAccountMenuValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.myAccountMenu), value, timeoutMs);
  }

  async expectMyAccountMenuEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.myAccountMenu), timeoutMs);
  }

  async expectMyAccountMenuCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.myAccountMenu), count, timeoutMs);
  }

  async scrollMyAccountMenuIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.myAccountMenu));
  }

  async clickLoginLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.loginLink));
  }

  async doubleClickLoginLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.loginLink));
  }

  async longPressLoginLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.loginLink));
  }

  async expectLoginLinkVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.loginLink), expected, timeoutMs);
  }

  async expectLoginLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.loginLink), substring, timeoutMs);
  }

  async expectLoginLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.loginLink), value, timeoutMs);
  }

  async expectLoginLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.loginLink), timeoutMs);
  }

  async expectLoginLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.loginLink), count, timeoutMs);
  }

  async scrollLoginLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.loginLink));
  }

  async clickLogoutLink(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.logoutLink));
  }

  async doubleClickLogoutLink(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.logoutLink));
  }

  async longPressLogoutLink(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.logoutLink));
  }

  async expectLogoutLinkVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.logoutLink), timeoutMs);
  }

  async expectLogoutLinkHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.logoutLink), timeoutMs);
  }

  async expectLogoutLinkText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.logoutLink), expected, timeoutMs);
  }

  async expectLogoutLinkContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.logoutLink), substring, timeoutMs);
  }

  async expectLogoutLinkValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.logoutLink), value, timeoutMs);
  }

  async expectLogoutLinkEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.logoutLink), timeoutMs);
  }

  async expectLogoutLinkDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.logoutLink), timeoutMs);
  }

  async expectLogoutLinkChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.logoutLink), timeoutMs);
  }

  async expectLogoutLinkUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.logoutLink), timeoutMs);
  }

  async expectLogoutLinkFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.logoutLink), timeoutMs);
  }

  async expectLogoutLinkCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.logoutLink), count, timeoutMs);
  }

  async scrollLogoutLinkIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.logoutLink));
  }

}
