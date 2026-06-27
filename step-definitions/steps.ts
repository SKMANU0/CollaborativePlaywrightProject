import { Given, When, Then, Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { expect, Page, Browser, BrowserContext } from '@playwright/test';
import { chromium } from '@playwright/test';
import RegistrationPage from '../pages/RegistrationPage';
import LoginPage from '../pages/LoginPage';
import Logger from '../utils/logger';
import Helper from '../utils/helpers';
import { TEST_USERS } from '../config/constants';

setDefaultTimeout(30000);

/**
 * Cucumber Step Definitions
 * Implementation of BDD scenarios
 */

interface TestWorld {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  registrationPage?: RegistrationPage;
  loginPage?: LoginPage;
  testUsername?: string;
  testPassword?: string;
  testEmail?: string;
  accountBalance?: string;
}

const world: TestWorld = {};

Before(async function () {
  Logger.section('Test Scenario Start');
  world.browser = await chromium.launch({ headless: false });
  world.context = await world.browser.newContext();
  world.page = await world.context.newPage();
  world.registrationPage = new RegistrationPage(world.page);
  world.loginPage = new LoginPage(world.page);
});

After(async function () {
  Logger.section('Test Scenario End');
  if (world.page) {
    await world.page.close();
  }
  if (world.context) {
    await world.context.close();
  }
  if (world.browser) {
    await world.browser.close();
  }
});

/**
 * GIVEN Steps
 */

Given('user launches the ParaBank application', async function () {
  Logger.section('Step: User Launches Application');
  Logger.info('Opening ParaBank application');
  
  if (!world.page) {
    throw new Error('Page not initialized');
  }
  
  await world.page.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');
  Logger.info('ParaBank application loaded successfully');
  
  // Verify page loaded
  const pageTitle = await world.page.title();
  expect(pageTitle).toBeTruthy();
  Logger.info(`Page title: ${pageTitle}`);
});

/**
 * WHEN Steps
 */

When('user registers a new account with valid details', async function () {
  Logger.section('Step: Register New Account');
  
  if (!world.registrationPage) {
    throw new Error('RegistrationPage not initialized');
  }
  
  // Generate unique test data
  world.testUsername = Helper.generateUniqueUsername('parabank');
  world.testPassword = Helper.generatePassword();
  
  Logger.info(`Generated test credentials - Username: ${world.testUsername}, Password: ${world.testPassword}`);
  
  const userData = {
    firstName: TEST_USERS.FIRST_NAME,
    lastName: TEST_USERS.LAST_NAME,
    address: TEST_USERS.ADDRESS,
    city: TEST_USERS.CITY,
    state: TEST_USERS.STATE,
    zipCode: TEST_USERS.ZIP_CODE,
    phoneNumber: TEST_USERS.PHONE,
    ssn: TEST_USERS.SSN,
    username: world.testUsername,
    password: world.testPassword,
  };
  
  await world.registrationPage.registerNewUser(userData);
  
  // Verify registration was successful
  const isRegistrationSuccess = await world.registrationPage.verifyRegistrationSuccess();
  expect(isRegistrationSuccess).toBeTruthy();
  Logger.info('Registration verification passed');
  
  // User is automatically logged in after registration
  Logger.info('User is automatically logged in after successful registration');
});

When('user navigates to view account balance', async function () {
  Logger.section('Step: Navigate to Accounts Overview');
  
  if (!world.loginPage || !world.page) {
    throw new Error('LoginPage or Page not initialized');
  }
  
  // User is already logged in from registration, navigate to Accounts Overview
  await world.loginPage.navigateToAccountsOverview();
  Logger.info('Navigated to Accounts Overview');
});

/**
 * THEN Steps
 */

Then('user should see Accounts Overview page', async function () {
  Logger.section('Step: Verify Accounts Overview');
  
  if (!world.loginPage) {
    throw new Error('LoginPage not initialized');
  }
  
  const isAccountsOverviewVisible = await world.loginPage.verifyAccountsOverviewPage();
  expect(isAccountsOverviewVisible).toBeTruthy();
  Logger.info('Accounts Overview page verified');
});

Then('logout link should be visible', async function () {
  Logger.section('Step: Verify Logout Link');
  
  if (!world.loginPage) {
    throw new Error('LoginPage not initialized');
  }
  
  const isLogoutVisible = await world.loginPage.isLogoutLinkVisible();
  expect(isLogoutVisible).toBeTruthy();
  Logger.info('Logout link verified as visible');
});

Then('account balance should be displayed and logged', async function () {
  Logger.section('Step: Retrieve and Log Account Balance');
  
  if (!world.loginPage) {
    throw new Error('LoginPage not initialized');
  }
  
  try {
    // Get individual account balance
    const accountBalance = await world.loginPage.getAccountBalance();
    expect(accountBalance).toBeTruthy();
    world.accountBalance = accountBalance;
    
    // Get total balance
    const totalBalance = await world.loginPage.getTotalBalance();
    expect(totalBalance).toBeTruthy();
    
    // Log balance to console prominently
    Logger.section('ACCOUNT BALANCE INFORMATION');
    console.log(`\n${'*'.repeat(60)}`);
    console.log(`Account Balance: ${world.accountBalance}`);
    console.log(`Total Balance: ${totalBalance}`);
    console.log(`${'*'.repeat(60)}\n`);
    
    Logger.info('Account balance displayed and logged successfully');
  } catch (error) {
    Logger.error('Failed to retrieve account balance', error as Error);
    throw error;
  }
});

export { world };
