import fs from 'fs';
import path from 'path';

/**
 * Logger Utility
 * Provides consistent logging throughout the framework with file output
 */

type LogLevel = 'INFO' | 'ERROR' | 'WARN' | 'DEBUG' | 'TRACE';

export class Logger {
  private static readonly logDir = 'logs';
  private static readonly logFile = path.join('logs', `test-${new Date().toISOString().split('T')[0]}.log`);
  private static logLevel: LogLevel = 'INFO';

  static {
    // Initialize log directory
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  private static getTimestamp(): string {
    return new Date().toISOString();
  }

  private static writeToFile(message: string): void {
    try {
      if (!fs.existsSync(this.logDir)) {
        fs.mkdirSync(this.logDir, { recursive: true });
      }
      fs.appendFileSync(this.logFile, message + '\n');
    } catch (error) {
      console.error(`Failed to write to log file: ${error}`);
    }
  }

  private static formatMessage(level: LogLevel, message: string): string {
    return `[${this.getTimestamp()}] [${level}] ${message}`;
  }

  static setLogLevel(level: LogLevel): void {
    this.logLevel = level;
    this.info(`Log level set to: ${level}`);
  }

  static info(message: string): void {
    const formatted = this.formatMessage('INFO', message);
    console.log(formatted);
    this.writeToFile(formatted);
  }

  static error(message: string, error?: Error): void {
    const formatted = this.formatMessage('ERROR', message);
    console.error(formatted);
    if (error) {
      console.error(error.stack);
      this.writeToFile(`${formatted}\nStack: ${error.stack}`);
    } else {
      this.writeToFile(formatted);
    }
  }

  static warn(message: string): void {
    const formatted = this.formatMessage('WARN', message);
    console.warn(formatted);
    this.writeToFile(formatted);
  }

  static debug(message: string): void {
    if (process.env.DEBUG === 'true') {
      const formatted = this.formatMessage('DEBUG', message);
      console.debug(formatted);
      this.writeToFile(formatted);
    }
  }

  static trace(message: string): void {
    if (process.env.DEBUG === 'true') {
      const formatted = this.formatMessage('TRACE', message);
      console.debug(formatted);
      this.writeToFile(formatted);
    }
  }

  static section(title: string): void {
    const separator = '='.repeat(60);
    const formatted = `\n${separator}\n${this.formatMessage('INFO', title)}\n${separator}\n`;
    console.log(formatted);
    this.writeToFile(`${separator}\n[${this.getTimestamp()}] ${title}\n${separator}`);
  }

  static getLogFile(): string {
    return this.logFile;
  }

  static getLogDir(): string {
    return this.logDir;
  }
}

export default Logger;
