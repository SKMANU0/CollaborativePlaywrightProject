/**
 * Application Constants and Test Data
 */

export const URLS = {
  BASE_URL: 'https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC',
  REGISTER_URL: 'https://parabank.parasoft.com/parabank/register.htm',
  LOGIN_URL: 'https://parabank.parasoft.com/parabank/index.htm',
};

export const TIMEOUTS = {
  SHORT: 5000,
  MEDIUM: 10000,
  LONG: 30000,
};

export const TEST_USERS = {
  FIRST_NAME: 'Test',
  LAST_NAME: 'User',
  ADDRESS: '123 Test Street',
  CITY: 'Test City',
  STATE: 'TC',
  ZIP_CODE: '12345',
  PHONE: '1234567890',
  SSN: '123456789',
};

export const MESSAGES = {
  REGISTRATION_SUCCESS: 'Your account was created successfully',
  LOGIN_SUCCESS: 'You are now logged in',
  LOGOUT_SUCCESS: 'You have successfully logged out',
};

export default {
  URLS,
  TIMEOUTS,
  TEST_USERS,
  MESSAGES,
};
