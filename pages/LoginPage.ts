import { Page } from '@playwright/test';
import BasePage from './BasePage';
import Logger from '../utils/logger';

/**
 * Login Page Object Model
 * Handles all interactions on the ParaBank login page
 */

export class LoginPage extends BasePage {
  // Locators
  private readonly usernameInput = 'input[name="username"]';
  private readonly passwordInput = 'input[name="password"]';
  private readonly loginButton = 'input[value="Log In"]';
  private readonly logoutLink = 'a:has-text("Logout")';
  private readonly welcomeMessage = 'div[class*="welcome"] h1, div:has-text("Welcome")';
  private readonly accountsOverviewHeading = 'text=Accounts Overview';
  private readonly availableBalanceAmount = 'td:has-text("Available Balance") + td';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to login page
   */
  async navigateToLogin(): Promise<void> {
    Logger.info('Navigating to login page');
    await this.goto('/parabank/index.htm');
  }

  /**
   * Fill in username
   */
  async fillUsername(username: string): Promise<void> {
    Logger.info(`Filling username: ${username}`);
    await this.fillInput(this.usernameInput, username);
  }

  /**
   * Fill in password
   */
  async fillPassword(password: string): Promise<void> {
    Logger.info(`Filling password`);
    await this.fillInput(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    Logger.info('Clicking login button');
    await this.click(this.loginButton);
    // Wait for navigation or page update
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Perform login with credentials
   */
  async login(username: string, password: string): Promise<void> {
    Logger.section('Starting Login Process');
    Logger.info(`Logging in with username: ${username}`);
    
    await this.navigateToLogin();
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLoginButton();
    
    Logger.section('Login Complete');
  }

  /**
   * Verify login success by checking if logout link is visible
   */
  async verifyLoginSuccess(): Promise<boolean> {
    Logger.info('Verifying login success');
    try {
      await this.page.waitForSelector(this.logoutLink, { timeout: 10000 });
      Logger.info('Logout link found - login successful');
      return true;
    } catch {
      Logger.warn('Logout link not found - login may have failed');
      return false;
    }
  }

  /**
   * Verify Accounts Overview page is displayed
   */
  async verifyAccountsOverviewPage(): Promise<boolean> {
    Logger.info('Verifying Accounts Overview page');
    try {
      await this.page.waitForSelector(this.accountsOverviewHeading, { timeout: 10000 });
      Logger.info('Accounts Overview page found');
      return true;
    } catch {
      Logger.warn('Accounts Overview page not found');
      return false;
    }
  }

  /**
   * Get account balance
   */
  async getAccountBalance(): Promise<string> {
    Logger.info('Retrieving account balance');
    try {
      const balanceText = await this.getText(this.availableBalanceAmount);
      Logger.section('Account Balance Retrieved');
      Logger.info(`Account Balance: ${balanceText}`);
      return balanceText;
    } catch (error) {
      Logger.error('Failed to retrieve account balance', error as Error);
      throw error;
    }
  }

  /**
   * Check if logout link is visible
   */
  async isLogoutLinkVisible(): Promise<boolean> {
    return this.isElementVisible(this.logoutLink);
  }

  /**
   * Perform logout
   */
  async logout(): Promise<void> {
    Logger.section('Performing Logout');
    Logger.info('Clicking logout link');
    await this.clickByText('Logout');
    await this.page.waitForLoadState('networkidle');
    Logger.info('Logout successful');
  }

  /**
   * Get welcome message text
   */
  async getWelcomeMessage(): Promise<string> {
    Logger.info('Retrieving welcome message');
    try {
      const welcomeText = await this.getText(this.welcomeMessage);
      Logger.info(`Welcome message: ${welcomeText}`);
      return welcomeText;
    } catch (error) {
      Logger.error('Failed to retrieve welcome message', error as Error);
      return '';
    }
  }
}

export default LoginPage;
