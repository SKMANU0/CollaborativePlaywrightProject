/**
 * String Utilities
 * Common string manipulation functions
 */

export class StringUtils {
  /**
   * Extract number from string
   * Example: "$1,234.56" -> 1234.56
   */
  static extractNumber(text: string): number {
    const match = text.match(/[\d,]+\.?\d*/);
    if (match) {
      return parseFloat(match[0].replace(/,/g, ''));
    }
    return 0;
  }

  /**
   * Extract all numbers from string
   */
  static extractAllNumbers(text: string): number[] {
    const matches = text.match(/[\d,]+\.?\d*/g) || [];
    return matches.map((match) => parseFloat(match.replace(/,/g, '')));
  }

  /**
   * Format number to currency
   */
  static formatCurrency(amount: number, currency: string = 'USD'): string {
    const formatter = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    });
    return formatter.format(amount);
  }

  /**
   * Capitalize first letter
   */
  static capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  /**
   * Title case
   */
  static titleCase(text: string): string {
    return text
      .split(' ')
      .map((word) => this.capitalize(word))
      .join(' ');
  }

  /**
   * Remove special characters
   */
  static removeSpecialCharacters(text: string): string {
    return text.replace(/[^a-zA-Z0-9\s]/g, '');
  }

  /**
   * Generate random string
   */
  static generateRandomString(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Trim whitespace from string
   */
  static trimWhitespace(text: string): string {
    return text.trim();
  }

  /**
   * Split string by delimiter and trim each part
   */
  static splitAndTrim(text: string, delimiter: string = ','): string[] {
    return text.split(delimiter).map((part) => part.trim());
  }
}

export default StringUtils;
