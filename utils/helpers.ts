import { Page } from '@playwright/test';
import Logger from './logger';

/**
 * Helper Utility Functions
 * Contains common reusable functions for test execution
 */

export class Helper {
  /**
   * Generate unique username with timestamp
   * Example: venky1719876543
   */
  static generateUniqueUsername(prefix: string = 'user'): string {
    const timestamp = Date.now().toString().slice(-10);
    const username = `${prefix}${timestamp}`;
    Logger.info(`Generated unique username: ${username}`);
    return username;
  }

  /**
   * Generate random password
   */
  static generatePassword(length: number = 12): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < length; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  }

  /**
   * Wait for element to be visible
   */
  static async waitForElement(page: Page, selector: string, timeout: number = 10000): Promise<void> {
    await page.waitForSelector(selector, { timeout });
  }

  /**
   * Extract number/currency from text
   * Example: "Balance: $1,234.56" -> 1234.56
   */
  static extractNumber(text: string): number {
    const match = text.match(/[\d,]+\.?\d*/);
    if (match) {
      return parseFloat(match[0].replace(/,/g, ''));
    }
    return 0;
  }

  /**
   * Take screenshot for reporting
   */
  static async takeScreenshot(page: Page, filename: string): Promise<void> {
    try {
      const screenshotPath = `screenshots/${filename}-${Date.now()}.png`;
      await page.screenshot({ path: screenshotPath });
      Logger.info(`Screenshot saved: ${screenshotPath}`);
    } catch (error) {
      Logger.error(`Failed to take screenshot: ${filename}`, error as Error);
    }
  }
}

export default Helper;
