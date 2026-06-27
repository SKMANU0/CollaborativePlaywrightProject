/**
 * Logger Utility
 * Provides consistent logging throughout the framework
 */

export class Logger {
  private static getTimestamp(): string {
    return new Date().toISOString();
  }

  static info(message: string): void {
    console.log(`[${this.getTimestamp()}] [INFO] ${message}`);
  }

  static error(message: string, error?: Error): void {
    console.error(`[${this.getTimestamp()}] [ERROR] ${message}`);
    if (error) {
      console.error(error);
    }
  }

  static warn(message: string): void {
    console.warn(`[${this.getTimestamp()}] [WARN] ${message}`);
  }

  static debug(message: string): void {
    if (process.env.DEBUG === 'true') {
      console.debug(`[${this.getTimestamp()}] [DEBUG] ${message}`);
    }
  }

  static section(title: string): void {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`[${this.getTimestamp()}] ${title}`);
    console.log(`${'='.repeat(60)}\n`);
  }
}

export default Logger;
