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

  test('Register with all fields empty and Privacy Policy unchecked shows field errors and privacy warning', { tag: ["@negative","@regression","@P0","@case-af7bd16a-e740-47fa-9777-db77a75de4bf"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Click — Click Continue with all fields empty', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert visible — Wait for alert', async () => {
      await registerPage.expectAlertDangerVisible();
    });
    await test.step('Assert contains — Assert privacy policy warning', async () => {
      await registerPage.expectAlertDangerContainsText('Warning: You must agree to the Privacy Policy!');
    });
    await test.step('Assert contains — Assert First Name required/length error', async () => {
      await registerPage.expectTextDangerContainsText('First Name must be between 1 and 32 characters!');
    });
    await test.step('Assert contains — Assert Last Name required/length error', async () => {
      await registerPage.expectTextDangerContainsText('Last Name must be between 1 and 32 characters!');
    });
    await test.step('Assert contains — Assert Email required/format error', async () => {
      await registerPage.expectTextDangerContainsText('E-Mail Address does not appear to be valid!');
    });
    await test.step('Assert contains — Assert Telephone required/length error', async () => {
      await registerPage.expectTextDangerContainsText('Telephone must be between 3 and 32 characters!');
    });
    await test.step('Assert contains — Assert Password required/length error', async () => {
      await registerPage.expectTextDangerContainsText('Password must be between 4 and 20 characters!');
    });
  });


  test('Register with valid inputs but without accepting Privacy Policy shows warning only', { tag: ["@negative","@regression","@P0","@case-04e5c27d-a2b2-4d72-82b8-4d9c32cde891"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Fill — Enter First Name', async () => {
      await registerPage.fillFirstName(testData.registerWithValidInputsButWithoutAcceptingPrivacyPolicyShowsWarningOnly.enterFirstName);
    });
    await test.step('Fill — Enter Last Name', async () => {
      await registerPage.fillLastName(testData.registerWithValidInputsButWithoutAcceptingPrivacyPolicyShowsWarningOnly.enterLastName);
    });
    await test.step('Fill — Enter Email', async () => {
      await registerPage.fillEmail(testData.registerWithValidInputsButWithoutAcceptingPrivacyPolicyShowsWarningOnly.enterEmail);
    });
    await test.step('Fill — Enter Telephone', async () => {
      await registerPage.fillTelephone(testData.registerWithValidInputsButWithoutAcceptingPrivacyPolicyShowsWarningOnly.enterTelephone);
    });
    await test.step('Fill — Enter Password', async () => {
      await registerPage.fillPassword(testData.registerWithValidInputsButWithoutAcceptingPrivacyPolicyShowsWarningOnly.enterPassword);
    });
    await test.step('Fill — Enter Confirm Password', async () => {
      await registerPage.fillConfirmPassword(testData.registerWithValidInputsButWithoutAcceptingPrivacyPolicyShowsWarningOnly.enterConfirmPassword);
    });
    await test.step('Click — Click Continue without checking Privacy Policy', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert visible — Wait for alert', async () => {
      await registerPage.expectAlertDangerVisible();
    });
    await test.step('Assert contains — Assert privacy policy warning displayed', async () => {
      await registerPage.expectAlertDangerContainsText('Warning: You must agree to the Privacy Policy!');
    });
  });


  test('Register with already registered email shows duplicate email warning', { tag: ["@negative","@regression","@P0","@case-2af2fffd-8472-4c2f-ad12-e676e783737f"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Fill — Enter First Name', async () => {
      await registerPage.fillFirstName(testData.registerWithAlreadyRegisteredEmailShowsDuplicateEmailWarning.enterFirstName);
    });
    await test.step('Fill — Enter Last Name', async () => {
      await registerPage.fillLastName(testData.registerWithAlreadyRegisteredEmailShowsDuplicateEmailWarning.enterLastName);
    });
    await test.step('Fill — Enter existing Email', async () => {
      await registerPage.fillEmail(testData.registerWithAlreadyRegisteredEmailShowsDuplicateEmailWarning.enterExistingEmail);
    });
    await test.step('Fill — Enter Telephone', async () => {
      await registerPage.fillTelephone(testData.registerWithAlreadyRegisteredEmailShowsDuplicateEmailWarning.enterTelephone);
    });
    await test.step('Fill — Enter Password', async () => {
      await registerPage.fillPassword(testData.registerWithAlreadyRegisteredEmailShowsDuplicateEmailWarning.enterPassword);
    });
    await test.step('Fill — Enter Confirm Password', async () => {
      await registerPage.fillConfirmPassword(testData.registerWithAlreadyRegisteredEmailShowsDuplicateEmailWarning.enterConfirmPassword);
    });
    await test.step('Check — Check Privacy Policy', async () => {
      await registerPage.checkPrivacyPolicy();
    });
    await test.step('Click — Click Continue', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert visible — Wait for duplicate email warning', async () => {
      await registerPage.expectAlertDangerVisible();
    });
    await test.step('Assert contains — Assert duplicate email warning', async () => {
      await registerPage.expectAlertDangerContainsText('Warning: E-Mail Address is already registered!');
    });
  });


  test('Register with invalid email format shows email validation error', { tag: ["@negative","@regression","@P1","@case-41cf330a-e184-48a0-854a-eccc015e8624"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Fill — Enter First Name', async () => {
      await registerPage.fillFirstName(testData.registerWithInvalidEmailFormatShowsEmailValidationError.enterFirstName);
    });
    await test.step('Fill — Enter Last Name', async () => {
      await registerPage.fillLastName(testData.registerWithInvalidEmailFormatShowsEmailValidationError.enterLastName);
    });
    await test.step('Fill — Enter invalid Email', async () => {
      await registerPage.fillEmail(testData.registerWithInvalidEmailFormatShowsEmailValidationError.enterInvalidEmail);
    });
    await test.step('Fill — Enter Telephone', async () => {
      await registerPage.fillTelephone(testData.registerWithInvalidEmailFormatShowsEmailValidationError.enterTelephone);
    });
    await test.step('Fill — Enter Password', async () => {
      await registerPage.fillPassword(testData.registerWithInvalidEmailFormatShowsEmailValidationError.enterPassword);
    });
    await test.step('Fill — Enter Confirm Password', async () => {
      await registerPage.fillConfirmPassword(testData.registerWithInvalidEmailFormatShowsEmailValidationError.enterConfirmPassword);
    });
    await test.step('Check — Check Privacy Policy', async () => {
      await registerPage.checkPrivacyPolicy();
    });
    await test.step('Click — Click Continue', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert contains — Assert email format error', async () => {
      await registerPage.expectTextDangerContainsText('E-Mail Address does not appear to be valid!');
    });
  });


  test('Register with password and confirm mismatch shows mismatch error', { tag: ["@negative","@regression","@P1","@case-6950a85d-e482-4d2f-90b7-4de960e4e072"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Fill — Enter First Name', async () => {
      await registerPage.fillFirstName(testData.registerWithPasswordAndConfirmMismatchShowsMismatchError.enterFirstName);
    });
    await test.step('Fill — Enter Last Name', async () => {
      await registerPage.fillLastName(testData.registerWithPasswordAndConfirmMismatchShowsMismatchError.enterLastName);
    });
    await test.step('Fill — Enter Email', async () => {
      await registerPage.fillEmail(testData.registerWithPasswordAndConfirmMismatchShowsMismatchError.enterEmail);
    });
    await test.step('Fill — Enter Telephone', async () => {
      await registerPage.fillTelephone(testData.registerWithPasswordAndConfirmMismatchShowsMismatchError.enterTelephone);
    });
    await test.step('Fill — Enter Password', async () => {
      await registerPage.fillPassword(testData.registerWithPasswordAndConfirmMismatchShowsMismatchError.enterPassword);
    });
    await test.step('Fill — Enter non-matching Confirm Password', async () => {
      await registerPage.fillConfirmPassword(testData.registerWithPasswordAndConfirmMismatchShowsMismatchError.enterNonMatchingConfirmPassword);
    });
    await test.step('Check — Check Privacy Policy', async () => {
      await registerPage.checkPrivacyPolicy();
    });
    await test.step('Click — Click Continue', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert contains — Assert password confirm mismatch error', async () => {
      await registerPage.expectTextDangerContainsText('Password confirmation does not match password!');
    });
  });


  test('Register with too short password shows length error', { tag: ["@negative","@regression","@P1","@case-5dd30ac2-ee15-4cd0-8a49-47aa02284d9c"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Fill — Enter First Name', async () => {
      await registerPage.fillFirstName(testData.registerWithTooShortPasswordShowsLengthError.enterFirstName);
    });
    await test.step('Fill — Enter Last Name', async () => {
      await registerPage.fillLastName(testData.registerWithTooShortPasswordShowsLengthError.enterLastName);
    });
    await test.step('Fill — Enter Email', async () => {
      await registerPage.fillEmail(testData.registerWithTooShortPasswordShowsLengthError.enterEmail);
    });
    await test.step('Fill — Enter Telephone', async () => {
      await registerPage.fillTelephone(testData.registerWithTooShortPasswordShowsLengthError.enterTelephone);
    });
    await test.step('Fill — Enter short Password', async () => {
      await registerPage.fillPassword(testData.registerWithTooShortPasswordShowsLengthError.enterShortPassword);
    });
    await test.step('Fill — Enter matching short Confirm Password', async () => {
      await registerPage.fillConfirmPassword(testData.registerWithTooShortPasswordShowsLengthError.enterMatchingShortConfirmPassword);
    });
    await test.step('Check — Check Privacy Policy', async () => {
      await registerPage.checkPrivacyPolicy();
    });
    await test.step('Click — Click Continue', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert contains — Assert password length error', async () => {
      await registerPage.expectTextDangerContainsText('Password must be between 4 and 20 characters!');
    });
  });


  test('Register with First Name and Last Name exceeding max length shows respective errors', { tag: ["@negative","@regression","@P1","@case-755ed8fb-8562-4bfe-add1-0e5b1f328cd2"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Fill — Enter overly long First Name', async () => {
      await registerPage.fillFirstName(testData.registerWithFirstNameAndLastNameExceedingMaxLengthShowsRespectiveErrors.enterOverlyLongFirstName);
    });
    await test.step('Fill — Enter overly long Last Name', async () => {
      await registerPage.fillLastName(testData.registerWithFirstNameAndLastNameExceedingMaxLengthShowsRespectiveErrors.enterOverlyLongLastName);
    });
    await test.step('Fill — Enter Email', async () => {
      await registerPage.fillEmail(testData.registerWithFirstNameAndLastNameExceedingMaxLengthShowsRespectiveErrors.enterEmail);
    });
    await test.step('Fill — Enter Telephone', async () => {
      await registerPage.fillTelephone(testData.registerWithFirstNameAndLastNameExceedingMaxLengthShowsRespectiveErrors.enterTelephone);
    });
    await test.step('Fill — Enter Password', async () => {
      await registerPage.fillPassword(testData.registerWithFirstNameAndLastNameExceedingMaxLengthShowsRespectiveErrors.enterPassword);
    });
    await test.step('Fill — Enter Confirm Password', async () => {
      await registerPage.fillConfirmPassword(testData.registerWithFirstNameAndLastNameExceedingMaxLengthShowsRespectiveErrors.enterConfirmPassword);
    });
    await test.step('Check — Check Privacy Policy', async () => {
      await registerPage.checkPrivacyPolicy();
    });
    await test.step('Click — Click Continue', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert contains — Assert First Name length error', async () => {
      await registerPage.expectTextDangerContainsText('First Name must be between 1 and 32 characters!');
    });
    await test.step('Assert contains — Assert Last Name length error', async () => {
      await registerPage.expectTextDangerContainsText('Last Name must be between 1 and 32 characters!');
    });
  });


  test('Register with telephone too short shows telephone length error', { tag: ["@negative","@regression","@P2","@case-9d72624d-3775-4850-b3ed-25066765956a"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Fill — Enter First Name', async () => {
      await registerPage.fillFirstName(testData.registerWithTelephoneTooShortShowsTelephoneLengthError.enterFirstName);
    });
    await test.step('Fill — Enter Last Name', async () => {
      await registerPage.fillLastName(testData.registerWithTelephoneTooShortShowsTelephoneLengthError.enterLastName);
    });
    await test.step('Fill — Enter Email', async () => {
      await registerPage.fillEmail(testData.registerWithTelephoneTooShortShowsTelephoneLengthError.enterEmail);
    });
    await test.step('Fill — Enter too short Telephone', async () => {
      await registerPage.fillTelephone(testData.registerWithTelephoneTooShortShowsTelephoneLengthError.enterTooShortTelephone);
    });
    await test.step('Fill — Enter Password', async () => {
      await registerPage.fillPassword(testData.registerWithTelephoneTooShortShowsTelephoneLengthError.enterPassword);
    });
    await test.step('Fill — Enter Confirm Password', async () => {
      await registerPage.fillConfirmPassword(testData.registerWithTelephoneTooShortShowsTelephoneLengthError.enterConfirmPassword);
    });
    await test.step('Check — Check Privacy Policy', async () => {
      await registerPage.checkPrivacyPolicy();
    });
    await test.step('Click — Click Continue', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert contains — Assert telephone length error', async () => {
      await registerPage.expectTextDangerContainsText('Telephone must be between 3 and 32 characters!');
    });
  });


  test('Register with telephone empty (others valid) shows telephone required/length error', { tag: ["@negative","@regression","@P2","@case-30e6e216-d6d2-4f24-92c3-fbf4e1cc96b0"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Fill — Enter First Name', async () => {
      await registerPage.fillFirstName(testData.registerWithTelephoneEmptyOthersValidShowsTelephoneRequiredLengthError.enterFirstName);
    });
    await test.step('Fill — Enter Last Name', async () => {
      await registerPage.fillLastName(testData.registerWithTelephoneEmptyOthersValidShowsTelephoneRequiredLengthError.enterLastName);
    });
    await test.step('Fill — Enter Email', async () => {
      await registerPage.fillEmail(testData.registerWithTelephoneEmptyOthersValidShowsTelephoneRequiredLengthError.enterEmail);
    });
    await test.step('Fill — Leave Telephone empty', async () => {
      await registerPage.fillTelephone('');
    });
    await test.step('Fill — Enter Password', async () => {
      await registerPage.fillPassword(testData.registerWithTelephoneEmptyOthersValidShowsTelephoneRequiredLengthError.enterPassword);
    });
    await test.step('Fill — Enter Confirm Password', async () => {
      await registerPage.fillConfirmPassword(testData.registerWithTelephoneEmptyOthersValidShowsTelephoneRequiredLengthError.enterConfirmPassword);
    });
    await test.step('Check — Check Privacy Policy', async () => {
      await registerPage.checkPrivacyPolicy();
    });
    await test.step('Click — Click Continue', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert contains — Assert telephone required/length error', async () => {
      await registerPage.expectTextDangerContainsText('Telephone must be between 3 and 32 characters!');
    });
  });


  test('Register with email longer than 96 characters shows email length error', { tag: ["@negative","@regression","@P2","@case-9a5f8713-1bd5-489e-a03d-371cc2fc6e07"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Fill — Enter First Name', async () => {
      await registerPage.fillFirstName(testData.registerWithEmailLongerThan96CharactersShowsEmailLengthError.enterFirstName);
    });
    await test.step('Fill — Enter Last Name', async () => {
      await registerPage.fillLastName(testData.registerWithEmailLongerThan96CharactersShowsEmailLengthError.enterLastName);
    });
    await test.step('Fill — Enter overly long Email (>96 chars)', async () => {
      await registerPage.fillEmail(testData.registerWithEmailLongerThan96CharactersShowsEmailLengthError.enterOverlyLongEmail96Chars);
    });
    await test.step('Fill — Enter Telephone', async () => {
      await registerPage.fillTelephone(testData.registerWithEmailLongerThan96CharactersShowsEmailLengthError.enterTelephone);
    });
    await test.step('Fill — Enter Password', async () => {
      await registerPage.fillPassword(testData.registerWithEmailLongerThan96CharactersShowsEmailLengthError.enterPassword);
    });
    await test.step('Fill — Enter Confirm Password', async () => {
      await registerPage.fillConfirmPassword(testData.registerWithEmailLongerThan96CharactersShowsEmailLengthError.enterConfirmPassword);
    });
    await test.step('Check — Check Privacy Policy', async () => {
      await registerPage.checkPrivacyPolicy();
    });
    await test.step('Click — Click Continue', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert contains — Assert email length error', async () => {
      await registerPage.expectTextDangerContainsText('E-Mail Address must be between 0 and 96 characters!');
    });
  });


  test('Login with incorrect password shows invalid credentials warning', { tag: ["@negative","@regression","@P0","@case-0ef8aa7c-2ad7-451a-bf65-1ce492f33dab"] }, async ({ page, homePage, loginPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Login page', async () => {
      await homePage.clickLoginLink();
    });
    await test.step('Fill — Enter valid email', async () => {
      await loginPage.fillEmail(testData.loginWithIncorrectPasswordShowsInvalidCredentialsWarning.enterValidEmail);
    });
    await test.step('Fill — Enter incorrect password', async () => {
      await loginPage.fillPassword(testData.loginWithIncorrectPasswordShowsInvalidCredentialsWarning.enterIncorrectPassword);
    });
    await test.step('Click — Click Login', async () => {
      await loginPage.clickLoginButton();
    });
    await test.step('Assert visible — Wait for credentials warning', async () => {
      await loginPage.expectAlertDangerVisible();
    });
    await test.step('Assert contains — Assert invalid credentials warning', async () => {
      await loginPage.expectAlertDangerContainsText('Warning: No match for E-Mail Address and/or Password.');
    });
  });


  test('Login with unregistered email shows invalid credentials warning', { tag: ["@negative","@regression","@P1","@case-703a8a84-c012-455d-946b-b29334003d89"] }, async ({ page, homePage, loginPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Login page', async () => {
      await homePage.clickLoginLink();
    });
    await test.step('Fill — Enter unregistered email', async () => {
      await loginPage.fillEmail(testData.loginWithUnregisteredEmailShowsInvalidCredentialsWarning.enterUnregisteredEmail);
    });
    await test.step('Fill — Enter any password', async () => {
      await loginPage.fillPassword(testData.loginWithUnregisteredEmailShowsInvalidCredentialsWarning.enterAnyPassword);
    });
    await test.step('Click — Click Login', async () => {
      await loginPage.clickLoginButton();
    });
    await test.step('Assert visible — Wait for credentials warning', async () => {
      await loginPage.expectAlertDangerVisible();
    });
    await test.step('Assert contains — Assert invalid credentials warning', async () => {
      await loginPage.expectAlertDangerContainsText('Warning: No match for E-Mail Address and/or Password.');
    });
  });


  test('Login with empty email and password shows invalid credentials warning', { tag: ["@negative","@regression","@P1","@case-a86b6cd9-59fc-4bec-9f96-8320f7d8abab"] }, async ({ page, homePage, loginPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Login page', async () => {
      await homePage.clickLoginLink();
    });
    await test.step('Fill — Clear Email field', async () => {
      await loginPage.fillEmail('');
    });
    await test.step('Fill — Clear Password field', async () => {
      await loginPage.fillPassword('');
    });
    await test.step('Click — Click Login with empty fields', async () => {
      await loginPage.clickLoginButton();
    });
    await test.step('Assert visible — Wait for credentials warning', async () => {
      await loginPage.expectAlertDangerVisible();
    });
    await test.step('Assert contains — Assert invalid credentials warning', async () => {
      await loginPage.expectAlertDangerContainsText('Warning: No match for E-Mail Address and/or Password.');
    });
  });


  test('Directly accessing My Account page when not logged in redirects to Login', { tag: ["@negative","@regression","@P1","@case-5e5fb3c9-e388-48ee-95f7-c9961263a33d"] }, async ({ page, loginPage }) => {
    await test.step('Open — Open My Account page directly', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=account/account');
    });
    await test.step('Assert visible — Wait for login page content', async () => {
      await loginPage.expectContentVisible();
    });
    await test.step('Assert contains — Assert Returning Customer section present', async () => {
      await loginPage.expectReturningCustomerHeadingContainsText('Returning Customer');
    });
  });


  test('Directly accessing Order History when not logged in redirects to Login', { tag: ["@negative","@regression","@P2","@case-f276e316-2a57-4852-afcd-6741d610eccd"] }, async ({ page, loginPage }) => {
    await test.step('Open — Open Order History page directly', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=account/order');
    });
    await test.step('Assert visible — Wait for login page content', async () => {
      await loginPage.expectContentVisible();
    });
    await test.step('Assert contains — Assert Returning Customer section present', async () => {
      await loginPage.expectReturningCustomerHeadingContainsText('Returning Customer');
    });
  });


  test('Login attempt with SQL injection-like input shows invalid credentials warning', { tag: ["@negative","@regression","@P2","@case-1768df01-3445-48ea-9861-d61f1ed6655e"] }, async ({ page, homePage, loginPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Login page', async () => {
      await homePage.clickLoginLink();
    });
    await test.step('Fill — Enter SQLi-like email', async () => {
      await loginPage.fillEmail(testData.loginAttemptWithSqlInjectionLikeInputShowsInvalidCredentialsWarning.enterSqliLikeEmail);
    });
    await test.step('Fill — Enter SQLi-like password', async () => {
      await loginPage.fillPassword(testData.loginAttemptWithSqlInjectionLikeInputShowsInvalidCredentialsWarning.enterSqliLikePassword);
    });
    await test.step('Click — Click Login', async () => {
      await loginPage.clickLoginButton();
    });
    await test.step('Assert visible — Wait for credentials warning', async () => {
      await loginPage.expectAlertDangerVisible();
    });
    await test.step('Assert contains — Assert invalid credentials warning', async () => {
      await loginPage.expectAlertDangerContainsText('Warning: No match for E-Mail Address and/or Password.');
    });
  });


  test('Register with confirm password empty shows mismatch error', { tag: ["@negative","@regression","@P2","@case-0d8e33d1-e1b8-41fa-93d6-be09f344b49c"] }, async ({ page, homePage, registerPage }) => {
    await test.step('Open — Open homepage', async () => {
      await page.goto('https://ecommerce-playground.lambdatest.io/');
    });
    await test.step('Click — Open My Account menu', async () => {
      await homePage.clickMyAccountMenu();
    });
    await test.step('Click — Go to Register page', async () => {
      await homePage.clickRegisterLink();
    });
    await test.step('Fill — Enter First Name', async () => {
      await registerPage.fillFirstName(testData.registerWithConfirmPasswordEmptyShowsMismatchError.enterFirstName);
    });
    await test.step('Fill — Enter Last Name', async () => {
      await registerPage.fillLastName(testData.registerWithConfirmPasswordEmptyShowsMismatchError.enterLastName);
    });
    await test.step('Fill — Enter Email', async () => {
      await registerPage.fillEmail(testData.registerWithConfirmPasswordEmptyShowsMismatchError.enterEmail);
    });
    await test.step('Fill — Enter Telephone', async () => {
      await registerPage.fillTelephone(testData.registerWithConfirmPasswordEmptyShowsMismatchError.enterTelephone);
    });
    await test.step('Fill — Enter Password', async () => {
      await registerPage.fillPassword(testData.registerWithConfirmPasswordEmptyShowsMismatchError.enterPassword);
    });
    await test.step('Fill — Leave Confirm Password empty', async () => {
      await registerPage.fillConfirmPassword('');
    });
    await test.step('Check — Check Privacy Policy', async () => {
      await registerPage.checkPrivacyPolicy();
    });
    await test.step('Click — Click Continue', async () => {
      await registerPage.clickContinue();
    });
    await test.step('Assert contains — Assert password confirm mismatch error', async () => {
      await registerPage.expectTextDangerContainsText('Password confirmation does not match password!');
    });
  });
