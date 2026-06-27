import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

export const environment = {
  baseURL: process.env.BASE_URL || 'https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC',
  headless: process.env.HEADLESS !== 'false',
  slowMo: parseInt(process.env.SLOW_MO || '0', 10),
};

export default environment;
