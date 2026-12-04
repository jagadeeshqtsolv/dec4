import { test, expect } from '@support/fixtures';
import env from '@support/env';
import testData from '@testdata/test-data.json';


test('Register new account, verify account dashboard, logout, then login with same credentials', { tag: ["@e2e","@regression","@P0","@case-cf9a9318-e0a8-4fd3-b633-da7ae4ea7126"] }, async ({ page, commonPage, loginPage, registerPage, successPage, accountPage, logoutPage }) => {
  await test.step('Open — Open LambdaTest Ecommerce Playground', async () => {
    await page.goto(env.baseURL);
  });

  await test.step('Assert visible — Top navigation — My Account menu', async () => {
    await commonPage.expectMyAccountMenuVisible();
  });

  await test.step('Click — Open My Account dropdown', async () => {
    await commonPage.clickMyAccountMenu();
  });

  await test.step('Click — Select Login from My Account dropdown', async () => {
    await commonPage.clickMyAccountLogin();
  });

  await test.step('Assert visible — Account Login page heading', async () => {
    await loginPage.expectHeadingVisible();
  });

  await test.step('Assert contains — Verify Account Login heading text', async () => {
    await loginPage.expectHeadingContainsText('Account Login');
  });

  await test.step('Click — New Customer — Continue to Register Account', async () => {
    await loginPage.clickContinueToRegister();
  });

  await test.step('Assert visible — Register Account page heading', async () => {
    await registerPage.expectHeadingVisible();
  });

  await test.step('Fill — First Name', async () => {
    await registerPage.fillFirstName(testData.registerNewAccountVerifyAccountDashboardLogoutThenLoginWithSameCredentials.firstName);
  });

  await test.step('Fill — Last Name', async () => {
    await registerPage.fillLastName(testData.registerNewAccountVerifyAccountDashboardLogoutThenLoginWithSameCredentials.lastName);
  });

  await test.step('Fill — E-Mail', async () => {
    await registerPage.fillEmail(testData.registerNewAccountVerifyAccountDashboardLogoutThenLoginWithSameCredentials.eMail);
  });

  await test.step('Fill — Telephone', async () => {
    await registerPage.fillTelephone(testData.registerNewAccountVerifyAccountDashboardLogoutThenLoginWithSameCredentials.telephone);
  });

  await test.step('Fill — Password', async () => {
    await registerPage.fillPassword(testData.registerNewAccountVerifyAccountDashboardLogoutThenLoginWithSameCredentials.password);
  });

  await test.step('Fill — Password Confirm', async () => {
    await registerPage.fillConfirmPassword(testData.registerNewAccountVerifyAccountDashboardLogoutThenLoginWithSameCredentials.passwordConfirm);
  });

  await test.step('Check — Agree to Privacy Policy', async () => {
    await registerPage.checkAgreePrivacyPolicy();
  });

  await test.step('Click — Submit registration (Continue)', async () => {
    await registerPage.clickContinueSubmit();
  });

  await test.step('Assert visible — Success page — Account created heading', async () => {
    await successPage.expectHeadingVisible();
  });

  await test.step('Assert contains — Verify success message heading', async () => {
    await successPage.expectHeadingContainsText('Your Account Has Been Created!');
  });

  await test.step('Click — Continue to My Account dashboard', async () => {
    await successPage.clickContinueToMyAccount();
  });

  await test.step('Assert visible — My Account page heading', async () => {
    await accountPage.expectHeadingVisible();
  });

  await test.step('Assert visible — Dashboard option — Edit your account information', async () => {
    await accountPage.expectEditAccountInformationVisible();
  });

  await test.step('Assert visible — Dashboard option — Change your password', async () => {
    await accountPage.expectChangeYourPasswordVisible();
  });

  await test.step('Click — Open My Account dropdown to logout', async () => {
    await commonPage.clickMyAccountMenu();
  });

  await test.step('Click — Logout from dropdown', async () => {
    await commonPage.clickMyAccountLogout();
  });

  await test.step('Assert visible — Account Logout page heading', async () => {
    await logoutPage.expectHeadingVisible();
  });

  await test.step('Assert contains — Verify logout confirmation message', async () => {
    await logoutPage.expectConfirmationContainsText('You have been logged off your account');
  });

  await test.step('Click — Continue to return to homepage', async () => {
    await logoutPage.clickContinueToHome();
  });

  await test.step('Assert visible — Homepage — My Account menu visible', async () => {
    await commonPage.expectMyAccountMenuVisible();
  });

  await test.step('Click — Open My Account dropdown', async () => {
    await commonPage.clickMyAccountMenu();
  });

  await test.step('Click — Select Login from My Account dropdown', async () => {
    await commonPage.clickMyAccountLogin();
  });

  await test.step('Assert visible — Account Login page heading', async () => {
    await loginPage.expectHeadingVisible();
  });

  await test.step('Fill — Login email', async () => {
    await loginPage.fillLoginEmail(testData.registerNewAccountVerifyAccountDashboardLogoutThenLoginWithSameCredentials.loginEmail);
  });

  await test.step('Fill — Login password', async () => {
    await loginPage.fillLoginPassword(testData.registerNewAccountVerifyAccountDashboardLogoutThenLoginWithSameCredentials.loginPassword);
  });

  await test.step('Click — Submit login', async () => {
    await loginPage.clickLoginSubmit();
  });

  await test.step('Assert visible — My Account page after successful login', async () => {
    await accountPage.expectHeadingVisible();
  });

  await test.step('Assert contains — Verify redirected to My Account', async () => {
    await accountPage.expectHeadingContainsText('My Account');
  });

  await test.step('Assert visible — Dashboard option — Modify your address book entries', async () => {
    await accountPage.expectModifyAddressBookEntriesVisible();
  });
});
