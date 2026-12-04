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

export class CommonPage {
  private static readonly L = {
    myAccountMenu: { strategy: 'role', value: 'My account', role: 'link', actionKind: 'link' as const },
    myAccountLogin: { strategy: 'css', value: 'a[href*="route=account/login"]', actionKind: 'link' as const },
    myAccountLogout: { strategy: 'css', value: 'a[href*="route=account/logout"]', actionKind: 'link' as const }
  } as const;

  constructor(private readonly page: Page) {}

  async clickMyAccountMenu(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.myAccountMenu));
  }

  async doubleClickMyAccountMenu(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.myAccountMenu));
  }

  async longPressMyAccountMenu(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.myAccountMenu));
  }

  async expectMyAccountMenuVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.myAccountMenu), timeoutMs);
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

  async clickMyAccountLogin(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.myAccountLogin));
  }

  async doubleClickMyAccountLogin(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.myAccountLogin));
  }

  async longPressMyAccountLogin(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.myAccountLogin));
  }

  async expectMyAccountLoginVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.myAccountLogin), timeoutMs);
  }

  async expectMyAccountLoginHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.myAccountLogin), timeoutMs);
  }

  async expectMyAccountLoginText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.myAccountLogin), expected, timeoutMs);
  }

  async expectMyAccountLoginContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.myAccountLogin), substring, timeoutMs);
  }

  async expectMyAccountLoginValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.myAccountLogin), value, timeoutMs);
  }

  async expectMyAccountLoginEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.myAccountLogin), timeoutMs);
  }

  async expectMyAccountLoginDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.myAccountLogin), timeoutMs);
  }

  async expectMyAccountLoginChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.myAccountLogin), timeoutMs);
  }

  async expectMyAccountLoginUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.myAccountLogin), timeoutMs);
  }

  async expectMyAccountLoginFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.myAccountLogin), timeoutMs);
  }

  async expectMyAccountLoginCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.myAccountLogin), count, timeoutMs);
  }

  async scrollMyAccountLoginIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.myAccountLogin));
  }

  async clickMyAccountLogout(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, CommonPage.L.myAccountLogout));
  }

  async doubleClickMyAccountLogout(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, CommonPage.L.myAccountLogout));
  }

  async longPressMyAccountLogout(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, CommonPage.L.myAccountLogout));
  }

  async expectMyAccountLogoutVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, CommonPage.L.myAccountLogout), timeoutMs);
  }

  async expectMyAccountLogoutHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, CommonPage.L.myAccountLogout), timeoutMs);
  }

  async expectMyAccountLogoutText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, CommonPage.L.myAccountLogout), expected, timeoutMs);
  }

  async expectMyAccountLogoutContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, CommonPage.L.myAccountLogout), substring, timeoutMs);
  }

  async expectMyAccountLogoutValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, CommonPage.L.myAccountLogout), value, timeoutMs);
  }

  async expectMyAccountLogoutEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, CommonPage.L.myAccountLogout), timeoutMs);
  }

  async expectMyAccountLogoutDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, CommonPage.L.myAccountLogout), timeoutMs);
  }

  async expectMyAccountLogoutChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, CommonPage.L.myAccountLogout), timeoutMs);
  }

  async expectMyAccountLogoutUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, CommonPage.L.myAccountLogout), timeoutMs);
  }

  async expectMyAccountLogoutFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, CommonPage.L.myAccountLogout), timeoutMs);
  }

  async expectMyAccountLogoutCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, CommonPage.L.myAccountLogout), count, timeoutMs);
  }

  async scrollMyAccountLogoutIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, CommonPage.L.myAccountLogout));
  }

}
