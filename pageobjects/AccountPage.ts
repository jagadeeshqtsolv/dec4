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

export class AccountPage {
  private static readonly L = {
    heading: { strategy: 'css', value: "div#content h2:first-child", actionKind: 'text' as const },
    editAccountInformation: { strategy: 'css', value: "a[href*='route=account/edit']", actionKind: 'link' as const },
    changeYourPassword: { strategy: 'css', value: "a[href*='route=account/password']", actionKind: 'link' as const },
    modifyAddressBookEntries: { strategy: 'css', value: "a[href*='route=account/address']", actionKind: 'link' as const }
  } as const;

  constructor(private readonly page: Page) {}

  async expectHeadingVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AccountPage.L.heading), timeoutMs);
  }

  async expectEditAccountInformationVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AccountPage.L.editAccountInformation), timeoutMs);
  }

  async expectChangeYourPasswordVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AccountPage.L.changeYourPassword), timeoutMs);
  }

  async expectHeadingContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AccountPage.L.heading), substring, timeoutMs);
  }

  async expectModifyAddressBookEntriesVisible(timeoutMs = 30_000): Promise<void> {
    await expectVisible(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), timeoutMs);
  }

  async clickHeading(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AccountPage.L.heading));
  }

  async doubleClickHeading(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AccountPage.L.heading));
  }

  async longPressHeading(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AccountPage.L.heading));
  }

  async expectHeadingHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AccountPage.L.heading), timeoutMs);
  }

  async expectHeadingText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AccountPage.L.heading), expected, timeoutMs);
  }

  async expectHeadingValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AccountPage.L.heading), value, timeoutMs);
  }

  async expectHeadingEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AccountPage.L.heading), timeoutMs);
  }

  async expectHeadingDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AccountPage.L.heading), timeoutMs);
  }

  async expectHeadingChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AccountPage.L.heading), timeoutMs);
  }

  async expectHeadingUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AccountPage.L.heading), timeoutMs);
  }

  async expectHeadingFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AccountPage.L.heading), timeoutMs);
  }

  async expectHeadingCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AccountPage.L.heading), count, timeoutMs);
  }

  async scrollHeadingIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AccountPage.L.heading));
  }

  async clickEditAccountInformation(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AccountPage.L.editAccountInformation));
  }

  async doubleClickEditAccountInformation(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AccountPage.L.editAccountInformation));
  }

  async longPressEditAccountInformation(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AccountPage.L.editAccountInformation));
  }

  async expectEditAccountInformationHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AccountPage.L.editAccountInformation), timeoutMs);
  }

  async expectEditAccountInformationText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AccountPage.L.editAccountInformation), expected, timeoutMs);
  }

  async expectEditAccountInformationContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AccountPage.L.editAccountInformation), substring, timeoutMs);
  }

  async expectEditAccountInformationValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AccountPage.L.editAccountInformation), value, timeoutMs);
  }

  async expectEditAccountInformationEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AccountPage.L.editAccountInformation), timeoutMs);
  }

  async expectEditAccountInformationDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AccountPage.L.editAccountInformation), timeoutMs);
  }

  async expectEditAccountInformationChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AccountPage.L.editAccountInformation), timeoutMs);
  }

  async expectEditAccountInformationUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AccountPage.L.editAccountInformation), timeoutMs);
  }

  async expectEditAccountInformationFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AccountPage.L.editAccountInformation), timeoutMs);
  }

  async expectEditAccountInformationCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AccountPage.L.editAccountInformation), count, timeoutMs);
  }

  async scrollEditAccountInformationIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AccountPage.L.editAccountInformation));
  }

  async clickChangeYourPassword(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AccountPage.L.changeYourPassword));
  }

  async doubleClickChangeYourPassword(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AccountPage.L.changeYourPassword));
  }

  async longPressChangeYourPassword(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AccountPage.L.changeYourPassword));
  }

  async expectChangeYourPasswordHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AccountPage.L.changeYourPassword), timeoutMs);
  }

  async expectChangeYourPasswordText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AccountPage.L.changeYourPassword), expected, timeoutMs);
  }

  async expectChangeYourPasswordContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AccountPage.L.changeYourPassword), substring, timeoutMs);
  }

  async expectChangeYourPasswordValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AccountPage.L.changeYourPassword), value, timeoutMs);
  }

  async expectChangeYourPasswordEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AccountPage.L.changeYourPassword), timeoutMs);
  }

  async expectChangeYourPasswordDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AccountPage.L.changeYourPassword), timeoutMs);
  }

  async expectChangeYourPasswordChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AccountPage.L.changeYourPassword), timeoutMs);
  }

  async expectChangeYourPasswordUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AccountPage.L.changeYourPassword), timeoutMs);
  }

  async expectChangeYourPasswordFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AccountPage.L.changeYourPassword), timeoutMs);
  }

  async expectChangeYourPasswordCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AccountPage.L.changeYourPassword), count, timeoutMs);
  }

  async scrollChangeYourPasswordIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AccountPage.L.changeYourPassword));
  }

  async clickModifyAddressBookEntries(): Promise<void> {
    await clickWhenVisible(webLocator(this.page, AccountPage.L.modifyAddressBookEntries));
  }

  async doubleClickModifyAddressBookEntries(): Promise<void> {
    await doubleClickWhenVisible(webLocator(this.page, AccountPage.L.modifyAddressBookEntries));
  }

  async longPressModifyAddressBookEntries(): Promise<void> {
    await longPressWhenVisible(webLocator(this.page, AccountPage.L.modifyAddressBookEntries));
  }

  async expectModifyAddressBookEntriesHidden(timeoutMs = 30_000): Promise<void> {
    await expectHidden(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), timeoutMs);
  }

  async expectModifyAddressBookEntriesText(expected: string, timeoutMs = 30_000): Promise<void> {
    await expectText(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), expected, timeoutMs);
  }

  async expectModifyAddressBookEntriesContainsText(substring: string, timeoutMs = 30_000): Promise<void> {
    await expectContainsText(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), substring, timeoutMs);
  }

  async expectModifyAddressBookEntriesValue(value: string, timeoutMs = 30_000): Promise<void> {
    await expectValue(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), value, timeoutMs);
  }

  async expectModifyAddressBookEntriesEnabled(timeoutMs = 30_000): Promise<void> {
    await expectEnabled(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), timeoutMs);
  }

  async expectModifyAddressBookEntriesDisabled(timeoutMs = 30_000): Promise<void> {
    await expectDisabled(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), timeoutMs);
  }

  async expectModifyAddressBookEntriesChecked(timeoutMs = 30_000): Promise<void> {
    await expectChecked(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), timeoutMs);
  }

  async expectModifyAddressBookEntriesUnchecked(timeoutMs = 30_000): Promise<void> {
    await expectUnchecked(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), timeoutMs);
  }

  async expectModifyAddressBookEntriesFocused(timeoutMs = 30_000): Promise<void> {
    await expectFocused(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), timeoutMs);
  }

  async expectModifyAddressBookEntriesCount(count: number, timeoutMs = 30_000): Promise<void> {
    await expectCount(webLocator(this.page, AccountPage.L.modifyAddressBookEntries), count, timeoutMs);
  }

  async scrollModifyAddressBookEntriesIntoView(): Promise<void> {
    await scrollIntoViewWhenVisible(webLocator(this.page, AccountPage.L.modifyAddressBookEntries));
  }

}
