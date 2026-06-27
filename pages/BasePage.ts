import { Page, Locator } from '@playwright/test';
import Logger from '../utils/logger';

/**
 * Base Page Object Model
 * All page objects should inherit from this class
 * Provides common methods and utilities
 */

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigate to a specific URL or path
   */
  async goto(url: string): Promise<void> {
    Logger.info(`Navigating to: ${url}`);
    await this.page.goto(url);
  }

  /**
   * Fill text in an input field
   */
  async fillInput(selector: string, text: string): Promise<void> {
    Logger.info(`Filling input [${selector}] with text: ${text}`);
    await this.page.fill(selector, text);
  }

  /**
   * Click on an element
   */
  async click(selector: string): Promise<void> {
    Logger.info(`Clicking element: ${selector}`);
    await this.page.click(selector);
  }

  /**
   * Get text from an element
   */
  async getText(selector: string): Promise<string> {
    const text = await this.page.textContent(selector);
    Logger.info(`Retrieved text from [${selector}]: ${text}`);
    return text || '';
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(selector: string): Promise<boolean> {
    try {
      const visible = await this.page.isVisible(selector);
      Logger.info(`Element [${selector}] visibility: ${visible}`);
      return visible;
    } catch {
      Logger.warn(`Element [${selector}] not found`);
      return false;
    }
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector: string, timeout: number = 10000): Promise<void> {
    Logger.info(`Waiting for element: ${selector}`);
    await this.page.waitForSelector(selector, { timeout });
  }

  /**
   * Get current page URL
   */
  async getCurrentURL(): Promise<string> {
    const url = this.page.url();
    Logger.info(`Current URL: ${url}`);
    return url;
  }

  /**
   * Take screenshot
   */
  async takeScreenshot(filename: string): Promise<void> {
    const timestamp = Date.now();
    const path = `screenshots/${filename}-${timestamp}.png`;
    Logger.info(`Taking screenshot: ${path}`);
    await this.page.screenshot({ path });
  }

  /**
   * Fill form field using label
   */
  async fillByLabel(label: string, value: string): Promise<void> {
    Logger.info(`Filling field with label "${label}" with value: ${value}`);
    const input = await this.page.locator(`label:has-text("${label}") + input, label:has-text("${label}") ~ input`).first();
    await input.fill(value);
  }

  /**
   * Click button by text
   */
  async clickByText(text: string): Promise<void> {
    Logger.info(`Clicking button with text: ${text}`);
    await this.page.click(`button:has-text("${text}"), a:has-text("${text}")`);
  }
}

export default BasePage;
