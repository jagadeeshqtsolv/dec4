import { test, expect } from '@playwright/test';
import { HomePage } from '../pageobjects/HomePage';
import { RegisterPage } from '../pageobjects/RegisterPage';
import { LoginPage } from '../pageobjects/LoginPage';

// Negative test cases for User Registration & Login

test.describe('User Registration & Login - Negative Scenarios', () => {
  test('Registration fails with existing email', async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);
    await home.goto();
    await home.clickRegister();
    await register.register('existing@example.com', 'Password123!', 'Password123!');
    await expect(register.getErrorMessage()).toContain('Email already exists');
  });

  test('Registration fails with invalid email format', async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);
    await home.goto();
    await home.clickRegister();
    await register.register('invalid-email', 'Password123!', 'Password123!');
    await expect(register.getErrorMessage()).toContain('Invalid email');
  });

  test('Registration fails with weak password', async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);
    await home.goto();
    await home.clickRegister();
    await register.register('newuser@example.com', '123', '123');
    await expect(register.getErrorMessage()).toContain('Password is too weak');
  });

  test('Registration fails with mismatched passwords', async ({ page }) => {
    const home = new HomePage(page);
    const register = new RegisterPage(page);
    await home.goto();
    await home.clickRegister();
    await register.register('newuser2@example.com', 'Password123!', 'Password321!');
    await expect(register.getErrorMessage()).toContain('Passwords do not match');
  });

  test('Login fails with incorrect password', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    await home.goto();
    await home.clickLogin();
    await login.login('existing@example.com', 'WrongPassword!');
    await expect(login.getErrorMessage()).toContain('Invalid credentials');
  });

  test('Login fails with unregistered email', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    await home.goto();
    await home.clickLogin();
    await login.login('notregistered@example.com', 'Password123!');
    await expect(login.getErrorMessage()).toContain('User not found');
  });
});
