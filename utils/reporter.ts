import { Page } from '@playwright/test';
import Logger from './logger';
import fs from 'fs';
import path from 'path';

/**
 * Reporting Utility
 * Handles screenshots, videos, and report generation
 */

export class Reporter {
  private static readonly screenshotDir = 'screenshots';
  private static readonly videoDir = 'videos';
  private static readonly reportDir = 'reports';
  private static readonly logsDir = 'logs';

  /**
   * Initialize report directories
   */
  static initializeDirectories(): void {
    const dirs = [this.screenshotDir, this.videoDir, this.reportDir, this.logsDir];
    
    dirs.forEach((dir) => {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
        Logger.info(`Created directory: ${dir}`);
      }
    });
  }

  /**
   * Take screenshot on failure
   */
  static async captureScreenshot(page: Page, testName: string, scenario: string = 'failure'): Promise<string> {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `${testName}-${scenario}-${timestamp}.png`;
      const filepath = path.join(this.screenshotDir, filename);

      if (!fs.existsSync(this.screenshotDir)) {
        fs.mkdirSync(this.screenshotDir, { recursive: true });
      }

      await page.screenshot({ path: filepath, fullPage: true });
      Logger.info(`Screenshot captured: ${filepath}`);
      return filepath;
    } catch (error) {
      Logger.error(`Failed to capture screenshot for ${testName}`, error as Error);
      return '';
    }
  }

  /**
   * Save page HTML for debugging
   */
  static async capturePageHTML(page: Page, testName: string): Promise<string> {
    try {
      const html = await page.content();
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `${testName}-${timestamp}.html`;
      const filepath = path.join(this.reportDir, filename);

      if (!fs.existsSync(this.reportDir)) {
        fs.mkdirSync(this.reportDir, { recursive: true });
      }

      fs.writeFileSync(filepath, html);
      Logger.info(`Page HTML captured: ${filepath}`);
      return filepath;
    } catch (error) {
      Logger.error(`Failed to capture page HTML for ${testName}`, error as Error);
      return '';
    }
  }

  /**
   * Generate test summary report
   */
  static generateTestSummary(
    testName: string,
    status: 'PASSED' | 'FAILED',
    duration: number,
    screenshotPath?: string
  ): void {
    const timestamp = new Date().toISOString();
    const summary = `
========================================
Test Summary Report
========================================
Test Name:    ${testName}
Status:       ${status}
Timestamp:    ${timestamp}
Duration:     ${duration}ms
Screenshot:   ${screenshotPath || 'N/A'}
========================================
    `;

    Logger.info(summary);

    // Also save to file
    try {
      const logFile = path.join(this.logsDir, 'test-summary.log');
      if (!fs.existsSync(this.logsDir)) {
        fs.mkdirSync(this.logsDir, { recursive: true });
      }
      fs.appendFileSync(logFile, summary + '\n');
    } catch (error) {
      Logger.error('Failed to write test summary to file', error as Error);
    }
  }

  /**
   * Clear old reports and screenshots
   */
  static clearOldReports(daysOld: number = 7): void {
    const dirs = [this.screenshotDir, this.reportDir, this.logsDir];
    const cutoffTime = Date.now() - daysOld * 24 * 60 * 60 * 1000;

    dirs.forEach((dir) => {
      if (fs.existsSync(dir)) {
        const files = fs.readdirSync(dir);
        files.forEach((file) => {
          const filepath = path.join(dir, file);
          const stats = fs.statSync(filepath);
          if (stats.mtimeMs < cutoffTime) {
            fs.unlinkSync(filepath);
            Logger.info(`Deleted old file: ${filepath}`);
          }
        });
      }
    });
  }

  /**
   * Get list of all reports
   */
  static getReportsList(): string[] {
    try {
      if (!fs.existsSync(this.reportDir)) {
        return [];
      }
      return fs.readdirSync(this.reportDir).map((file) => path.join(this.reportDir, file));
    } catch (error) {
      Logger.error('Failed to get reports list', error as Error);
      return [];
    }
  }

  /**
   * Get screenshot directory path
   */
  static getScreenshotDir(): string {
    return this.screenshotDir;
  }

  /**
   * Get video directory path
   */
  static getVideoDir(): string {
    return this.videoDir;
  }

  /**
   * Get reports directory path
   */
  static getReportsDir(): string {
    return this.reportDir;
  }
}

export default Reporter;
