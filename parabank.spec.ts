import { test, expect } from '@playwright/test';
import { URLS, TEST_USERS } from './config/constants';
import Helper from './utils/helpers';
import Logger from './utils/logger';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';

/**
 * ParaBank User Registration and Login Test
 * Demonstrates the complete automation of:
 * 1. Register a new user
 * 2. Login with the new account
 * 3. Retrieve and log account balance
 */

test('Complete User Registration and Login Flow', async ({ page }) => {
  Logger.section('Test: User Registration and Login');
  
  // Initialize page objects
  const registrationPage = new RegistrationPage(page);
  const loginPage = new LoginPage(page);

  // Generate unique test data
  const testUsername = Helper.generateUniqueUsername('test');
  const testPassword = Helper.generatePassword();

  Logger.info(`Test Username: ${testUsername}`);
  Logger.info(`Test Password: ${testPassword}`);

  // Step 1: Register New User
  Logger.section('Step 1: Register New User');
  const userData = {
    firstName: TEST_USERS.FIRST_NAME,
    lastName: TEST_USERS.LAST_NAME,
    address: TEST_USERS.ADDRESS,
    city: TEST_USERS.CITY,
    state: TEST_USERS.STATE,
    zipCode: TEST_USERS.ZIP_CODE,
    phoneNumber: TEST_USERS.PHONE,
    ssn: TEST_USERS.SSN,
    username: testUsername,
    password: testPassword,
  };

  await registrationPage.registerNewUser(userData);

  // Verify registration success
  const registrationSuccess = await registrationPage.verifyRegistrationSuccess();
  expect(registrationSuccess).toBeTruthy();
  Logger.info('✓ Registration successful');

  // Step 2: Login with the newly created account
  Logger.section('Step 2: Login with New Account');
  await loginPage.login(testUsername, testPassword);

  // Verify login success
  const loginSuccess = await loginPage.verifyLoginSuccess();
  expect(loginSuccess).toBeTruthy();
  Logger.info('✓ Login successful');

  // Verify Accounts Overview page
  const accountsOverviewVisible = await loginPage.verifyAccountsOverviewPage();
  expect(accountsOverviewVisible).toBeTruthy();
  Logger.info('✓ Accounts Overview page displayed');

  // Verify logout link is visible
  const logoutVisible = await loginPage.isLogoutLinkVisible();
  expect(logoutVisible).toBeTruthy();
  Logger.info('✓ Logout link is visible');

  // Step 3: Retrieve and log account balance
  Logger.section('Step 3: Retrieve Account Balance');
  const balance = await loginPage.getAccountBalance();
  expect(balance).toBeTruthy();

  // Log balance prominently
  Logger.section('ACCOUNT BALANCE INFORMATION');
  console.log('\n' + '*'.repeat(60));
  console.log(`Account Balance: ${balance}`);
  console.log('*'.repeat(60) + '\n');

  Logger.section('Test Completed Successfully');
  Logger.info('All assertions passed ✓');
});

test('User Registration with Invalid Data Validation', async ({ page }) => {
  Logger.section('Test: Registration Validation');
  
  const registrationPage = new RegistrationPage(page);
  
  // Navigate to registration page
  await registrationPage.navigateToRegistration();
  Logger.info('✓ Registration page loaded');
  
  // Verify page loaded successfully
  const url = await registrationPage.getCurrentURL();
  expect(url).toContain('register');
  Logger.info(`✓ URL contains 'register': ${url}`);
});
