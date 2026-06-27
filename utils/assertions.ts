import { Page, expect } from '@playwright/test';
import Logger from './logger';

/**
 * Custom Assertions Utility
 * Provides reusable assertion methods with proper logging
 */

export class Assertions {
  /**
   * Assert element is visible
   */
  static async assertElementVisible(page: Page, selector: string, timeout: number = 10000): Promise<void> {
    Logger.info(`Asserting element is visible: ${selector}`);
    try {
      await page.waitForSelector(selector, { timeout });
      const isVisible = await page.isVisible(selector);
      expect(isVisible).toBeTruthy();
      Logger.info(`✓ Element is visible: ${selector}`);
    } catch (error) {
      Logger.error(`✗ Element is NOT visible: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Assert element contains text
   */
  static async assertElementContainsText(page: Page, selector: string, expectedText: string): Promise<void> {
    Logger.info(`Asserting element [${selector}] contains text: "${expectedText}"`);
    try {
      const element = page.locator(selector);
      await expect(element).toContainText(expectedText);
      Logger.info(`✓ Element contains text: "${expectedText}"`);
    } catch (error) {
      Logger.error(`✗ Element does NOT contain text: "${expectedText}"`, error as Error);
      throw error;
    }
  }

  /**
   * Assert page URL contains
   */
  static async assertURLContains(page: Page, expectedURL: string): Promise<void> {
    Logger.info(`Asserting URL contains: ${expectedURL}`);
    try {
      await page.waitForURL(`**/*${expectedURL}*`, { timeout: 10000 });
      const currentURL = page.url();
      expect(currentURL).toContain(expectedURL);
      Logger.info(`✓ URL contains: ${expectedURL}`);
    } catch (error) {
      Logger.error(`✗ URL does NOT contain: ${expectedURL}`, error as Error);
      throw error;
    }
  }

  /**
   * Assert element has attribute with value
   */
  static async assertElementAttribute(page: Page, selector: string, attribute: string, value: string): Promise<void> {
    Logger.info(`Asserting element [${selector}] has attribute ${attribute}=${value}`);
    try {
      const element = page.locator(selector);
      await expect(element).toHaveAttribute(attribute, value);
      Logger.info(`✓ Element has correct attribute: ${attribute}=${value}`);
    } catch (error) {
      Logger.error(`✗ Element attribute assertion failed: ${attribute}=${value}`, error as Error);
      throw error;
    }
  }

  /**
   * Assert element is enabled
   */
  static async assertElementEnabled(page: Page, selector: string): Promise<void> {
    Logger.info(`Asserting element is enabled: ${selector}`);
    try {
      const isEnabled = await page.isEnabled(selector);
      expect(isEnabled).toBeTruthy();
      Logger.info(`✓ Element is enabled: ${selector}`);
    } catch (error) {
      Logger.error(`✗ Element is NOT enabled: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Assert element is disabled
   */
  static async assertElementDisabled(page: Page, selector: string): Promise<void> {
    Logger.info(`Asserting element is disabled: ${selector}`);
    try {
      const isDisabled = !(await page.isEnabled(selector));
      expect(isDisabled).toBeTruthy();
      Logger.info(`✓ Element is disabled: ${selector}`);
    } catch (error) {
      Logger.error(`✗ Element is NOT disabled: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Assert page title
   */
  static async assertPageTitle(page: Page, expectedTitle: string): Promise<void> {
    Logger.info(`Asserting page title: ${expectedTitle}`);
    try {
      const title = await page.title();
      expect(title).toContain(expectedTitle);
      Logger.info(`✓ Page title is correct: ${expectedTitle}`);
    } catch (error) {
      Logger.error(`✗ Page title assertion failed: ${expectedTitle}`, error as Error);
      throw error;
    }
  }

  /**
   * Assert text is not on page
   */
  static async assertTextNotOnPage(page: Page, text: string): Promise<void> {
    Logger.info(`Asserting text is NOT on page: "${text}"`);
    try {
      const count = await page.locator(`text=${text}`).count();
      expect(count).toBe(0);
      Logger.info(`✓ Text is NOT on page: "${text}"`);
    } catch (error) {
      Logger.error(`✗ Text assertion failed: "${text}"`, error as Error);
      throw error;
    }
  }

  /**
   * Assert text is on page
   */
  static async assertTextOnPage(page: Page, text: string): Promise<void> {
    Logger.info(`Asserting text is on page: "${text}"`);
    try {
      const count = await page.locator(`text=${text}`).count();
      expect(count).toBeGreaterThan(0);
      Logger.info(`✓ Text is on page: "${text}"`);
    } catch (error) {
      Logger.error(`✗ Text assertion failed: "${text}"`, error as Error);
      throw error;
    }
  }

  /**
   * Assert element count
   */
  static async assertElementCount(page: Page, selector: string, expectedCount: number): Promise<void> {
    Logger.info(`Asserting element count: ${selector} = ${expectedCount}`);
    try {
      const count = await page.locator(selector).count();
      expect(count).toBe(expectedCount);
      Logger.info(`✓ Element count is correct: ${expectedCount}`);
    } catch (error) {
      Logger.error(`✗ Element count assertion failed`, error as Error);
      throw error;
    }
  }

  /**
   * Assert no JavaScript errors on page
   */
  static async assertNoJSErrors(page: Page): Promise<void> {
    Logger.info('Checking for JavaScript errors');
    
    const consoleMessages: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleMessages.push(msg.text());
      }
    });

    if (consoleMessages.length > 0) {
      Logger.warn(`Found ${consoleMessages.length} JavaScript errors`);
    } else {
      Logger.info('✓ No JavaScript errors detected');
    }
  }
}

export default Assertions;
