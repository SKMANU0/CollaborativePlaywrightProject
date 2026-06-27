import { Page } from '@playwright/test';
import BasePage from './BasePage';
import Logger from '../utils/logger';
import { URLS } from '../config/constants';

/**
 * Registration Page Object Model
 * Handles all interactions on the ParaBank registration page
 */

export class RegistrationPage extends BasePage {
  // Locators
  private readonly firstNameInput = 'input[id="customer.firstName"]';
  private readonly lastNameInput = 'input[id="customer.lastName"]';
  private readonly addressInput = 'input[id="customer.address.street"]';
  private readonly cityInput = 'input[id="customer.address.city"]';
  private readonly stateInput = 'input[id="customer.address.state"]';
  private readonly zipCodeInput = 'input[id="customer.address.zipCode"]';
  private readonly phoneInput = 'input[id="customer.phoneNumber"]';
  private readonly ssnInput = 'input[id="customer.ssn"]';
  private readonly usernameInput = 'input[id="customer.username"]';
  private readonly passwordInput = 'input[id="customer.password"]';
  private readonly confirmPasswordInput = 'input[id="repeatedPassword"]';
  private readonly registerButton = 'input[value="Register"]';
  private readonly successMessage = 'text=Your account was created successfully';
  private readonly logoutLink = 'a:has-text("Logout")';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to registration page
   */
  async navigateToRegistration(): Promise<void> {
    Logger.info('Navigating to registration page');
    await this.goto(URLS.REGISTER_URL);
  }

  /**
   * Fill in first name
   */
  async fillFirstName(firstName: string): Promise<void> {
    Logger.info(`Filling first name: ${firstName}`);
    await this.fillInput(this.firstNameInput, firstName);
  }

  /**
   * Fill in last name
   */
  async fillLastName(lastName: string): Promise<void> {
    Logger.info(`Filling last name: ${lastName}`);
    await this.fillInput(this.lastNameInput, lastName);
  }

  /**
   * Fill in address
   */
  async fillAddress(address: string): Promise<void> {
    Logger.info(`Filling address: ${address}`);
    await this.fillInput(this.addressInput, address);
  }

  /**
   * Fill in city
   */
  async fillCity(city: string): Promise<void> {
    Logger.info(`Filling city: ${city}`);
    await this.fillInput(this.cityInput, city);
  }

  /**
   * Fill in state
   */
  async fillState(state: string): Promise<void> {
    Logger.info(`Filling state: ${state}`);
    await this.fillInput(this.stateInput, state);
  }

  /**
   * Fill in zip code
   */
  async fillZipCode(zipCode: string): Promise<void> {
    Logger.info(`Filling zip code: ${zipCode}`);
    await this.fillInput(this.zipCodeInput, zipCode);
  }

  /**
   * Fill in phone number
   */
  async fillPhoneNumber(phone: string): Promise<void> {
    Logger.info(`Filling phone number: ${phone}`);
    await this.fillInput(this.phoneInput, phone);
  }

  /**
   * Fill in SSN
   */
  async fillSSN(ssn: string): Promise<void> {
    Logger.info(`Filling SSN: ${ssn}`);
    await this.fillInput(this.ssnInput, ssn);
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
   * Fill in confirm password
   */
  async fillConfirmPassword(password: string): Promise<void> {
    Logger.info(`Filling confirm password`);
    await this.fillInput(this.confirmPasswordInput, password);
  }

  /**
   * Click register button
   */
  async clickRegisterButton(): Promise<void> {
    Logger.info('Clicking register button');
    await this.click(this.registerButton);
    // Wait for page to load after form submission
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(2000); // Additional wait for success message to appear
  }

  /**
   * Register with all details
   */
  async registerNewUser(userData: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    phoneNumber: string;
    ssn: string;
    username: string;
    password: string;
  }): Promise<void> {
    Logger.section('Starting Registration Process');
    
    await this.navigateToRegistration();
    await this.fillFirstName(userData.firstName);
    await this.fillLastName(userData.lastName);
    await this.fillAddress(userData.address);
    await this.fillCity(userData.city);
    await this.fillState(userData.state);
    await this.fillZipCode(userData.zipCode);
    await this.fillPhoneNumber(userData.phoneNumber);
    await this.fillSSN(userData.ssn);
    await this.fillUsername(userData.username);
    await this.fillPassword(userData.password);
    await this.fillConfirmPassword(userData.password);
    
    Logger.info('All registration fields filled');
    
    await this.clickRegisterButton();
    
    Logger.section('Registration Complete');
  }

  /**
   * Verify registration success
   */
  async verifyRegistrationSuccess(): Promise<boolean> {
    Logger.info('Verifying registration success message');
    try {
      await this.page.waitForSelector(`text=Your account was created successfully`, { timeout: 10000 });
      Logger.info('Registration success message found');
      return true;
    } catch {
      Logger.warn('Registration success message not found');
      return false;
    }
  }

  /**
   * Check if logout link is visible (indicates successful login after registration)
   */
  async isLogoutLinkVisible(): Promise<boolean> {
    return this.isElementVisible(this.logoutLink);
  }
}

export default RegistrationPage;
