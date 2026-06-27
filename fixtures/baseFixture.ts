import { test as baseTest, Page } from '@playwright/test';
import Logger from '../utils/logger';

/**
 * Custom Playwright Fixture
 * Provides initialized page and utilities for all tests
 */

export const test = baseTest.extend<{
  loggedInPage: Page;
}>({
  loggedInPage: async ({ page }, use) => {
    Logger.section('Test Setup');
    Logger.info('Initializing page fixture');
    
    // Navigate to base URL
    await page.goto('/');
    
    // Use the page
    await use(page);
    
    // Cleanup
    Logger.section('Test Teardown');
    Logger.info('Closing page');
  },
});

export const expect = baseTest.expect;
export default test;
