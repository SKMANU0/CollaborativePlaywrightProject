import Logger from '../utils/logger';

/**
 * Dynamic Test Data Generation
 * Generates unique and reusable test data for each test run
 */

export class TestDataGenerator {
  /**
   * Generate random string of specific length
   */
  private static generateRandomString(length: number): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Generate random number
   */
  private static generateRandomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Generate unique username with timestamp
   */
  static generateUsername(prefix: string = 'user'): string {
    const timestamp = Date.now().toString().slice(-8);
    const randomNum = this.generateRandomNumber(100, 999);
    const username = `${prefix}${timestamp}${randomNum}`;
    Logger.info(`Generated unique username: ${username}`);
    return username;
  }

  /**
   * Generate strong password
   */
  static generatePassword(length: number = 12): string {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*';
    
    const allChars = uppercase + lowercase + numbers + special;
    
    let password = '';
    password += uppercase[this.generateRandomNumber(0, uppercase.length - 1)];
    password += lowercase[this.generateRandomNumber(0, lowercase.length - 1)];
    password += numbers[this.generateRandomNumber(0, numbers.length - 1)];
    
    for (let i = password.length; i < length; i++) {
      password += allChars[this.generateRandomNumber(0, allChars.length - 1)];
    }
    
    Logger.info('Generated strong password');
    return password;
  }

  /**
   * Generate valid SSN
   */
  static generateSSN(): string {
    const part1 = this.generateRandomNumber(100, 999);
    const part2 = this.generateRandomNumber(10, 99);
    const part3 = this.generateRandomNumber(1000, 9999);
    return `${part1}-${part2}-${part3}`;
  }

  /**
   * Generate valid ZIP code
   */
  static generateZIPCode(): string {
    return this.generateRandomNumber(10000, 99999).toString();
  }

  /**
   * Generate phone number
   */
  static generatePhoneNumber(): string {
    const areaCode = this.generateRandomNumber(200, 999);
    const exchange = this.generateRandomNumber(200, 999);
    const number = this.generateRandomNumber(1000, 9999);
    return `${areaCode}-${exchange}-${number}`;
  }

  /**
   * Get complete test user data with random values
   */
  static getRandomUserData() {
    return {
      firstName: `Test${this.generateRandomString(3).toUpperCase()}`,
      lastName: `User${this.generateRandomString(3).toUpperCase()}`,
      address: `${this.generateRandomNumber(100, 9999)} Test Street`,
      city: `TestCity${this.generateRandomNumber(1, 100)}`,
      state: this.generateRandomString(2).toUpperCase(),
      zipCode: this.generateZIPCode(),
      phoneNumber: this.generatePhoneNumber(),
      ssn: this.generateSSN(),
      username: this.generateUsername('test'),
      password: this.generatePassword(),
    };
  }

  /**
   * Get predefined test user data
   */
  static getPredefinedUserData(userIndex: number = 1) {
    const predefinedUsers = [
      {
        firstName: 'John',
        lastName: 'Doe',
        address: '123 Main Street',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        phoneNumber: '212-555-1234',
        ssn: '123-45-6789',
        username: this.generateUsername('john'),
        password: this.generatePassword(),
      },
      {
        firstName: 'Jane',
        lastName: 'Smith',
        address: '456 Oak Avenue',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        phoneNumber: '213-555-5678',
        ssn: '987-65-4321',
        username: this.generateUsername('jane'),
        password: this.generatePassword(),
      },
      {
        firstName: 'Bob',
        lastName: 'Johnson',
        address: '789 Pine Road',
        city: 'Chicago',
        state: 'IL',
        zipCode: '60601',
        phoneNumber: '312-555-9012',
        ssn: '456-78-9012',
        username: this.generateUsername('bob'),
        password: this.generatePassword(),
      },
    ];

    return predefinedUsers[userIndex % predefinedUsers.length];
  }
}

export default TestDataGenerator;
