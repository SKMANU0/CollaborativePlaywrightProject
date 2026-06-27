# ParaBank Automation Framework

An enterprise-grade test automation framework built with **Playwright**, **Cucumber BDD**, and **Page Object Model** for testing the ParaBank application.

## 📋 Project Overview

This framework automates the complete user registration and login flow for the ParaBank application, with emphasis on:

- **Dynamic Test Data Generation** - Unique usernames generated for each test run using timestamps
- **Behavior-Driven Development** - Gherkin feature files for readable, maintainable test scenarios
- **Page Object Model** - Centralized locators and methods for scalability
- **Enterprise Logging** - Comprehensive console and file-based logging
- **Screenshot & Video Reporting** - Automatic capture on test failure
- **Assertion Library** - Reusable assertion methods with detailed logging

### Automated Test Scenario

```gherkin
Scenario: Register a new user and login to view account balance
  Given user launches the ParaBank application
  When user registers a new account with valid details
  And user logs in with the newly created account
  Then user should see Accounts Overview page
  And logout link should be visible
  And account balance should be displayed and logged
```

## 🛠 Tech Stack

| Component | Technology |
|-----------|-----------|
| **Automation Framework** | Playwright 1.40.0 |
| **BDD Framework** | Cucumber 9.5.1 |
| **Language** | TypeScript 5.3.3 |
| **Package Manager** | npm |
| **Reporting** | HTML Reports, JSON, Screenshots, Videos |
| **Browser** | Chromium |

## 📁 Folder Structure

```
parabank-automation-framework/
├── features/                      # Cucumber feature files (.feature)
│   └── userRegistrationAndLogin.feature
├── step-definitions/              # Cucumber step definitions (.ts)
│   └── steps.ts
├── pages/                         # Page Object Model classes
│   ├── BasePage.ts               # Base class for all pages
│   ├── RegistrationPage.ts       # Registration page object
│   ├── LoginPage.ts              # Login page object
│   └── index.ts                  # Barrel export
├── utils/                         # Utility functions
│   ├── logger.ts                 # Logging utility with file output
│   ├── helpers.ts                # Common helper functions
│   ├── assertions.ts             # Reusable assertions
│   ├── reporter.ts               # Reporting and screenshot utilities
│   ├── stringUtils.ts            # String manipulation utilities
│   └── index.ts                  # Barrel export
├── config/                        # Configuration files
│   ├── environment.ts            # Environment variables configuration
│   ├── constants.ts              # Test constants and URLs
│   └── index.ts                  # Barrel export
├── fixtures/                      # Playwright fixtures
│   └── baseFixture.ts            # Custom test fixtures
├── test-data/                     # Test data generation
│   └── testDataGenerator.ts      # Dynamic test data utilities
├── playwright.config.ts          # Playwright configuration
├── cucumber.js                   # Cucumber configuration
├── tsconfig.json                 # TypeScript configuration
├── package.json                  # Project dependencies
├── .env                          # Environment variables
├── .gitignore                    # Git ignore rules
├── README.md                     # This file
├── reports/                      # Generated HTML reports
├── screenshots/                  # Failed test screenshots
├── videos/                       # Test execution videos
├── logs/                         # Test execution logs
└── playwright-report/            # Playwright HTML report

```

## 🚀 Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)
- **Git**

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/venkysaikumar/parabank-automation.git
   cd parabank-automation-framework
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables** (optional)
   - Edit `.env` file to modify BASE_URL or other settings
   ```bash
   BASE_URL=https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC
   HEADLESS=true
   SLOW_MO=0
   DEBUG=false
   ```

## 🧪 Execution

### Run Tests using Cucumber (BDD)

```bash
# Execute all features
npx cucumber-js

# Execute with specific feature file
npx cucumber-js features/userRegistrationAndLogin.feature

# Execute with specific scenario
npx cucumber-js features/userRegistrationAndLogin.feature --name "Register a new user"

# Execute with parallel execution
npx cucumber-js --parallel 2
```

### Run Tests using Playwright

```bash
# Execute all tests
npx playwright test

# Execute in headed mode (browser visible)
npx playwright test --headed

# Execute with debug mode
npx playwright test --debug

# Execute specific test file
npx playwright test tests/example.spec.ts
```

### Generate and View Reports

```bash
# View Playwright HTML report
npx playwright show-report

# View Cucumber HTML report (after running tests)
# Open reports/cucumber-report.html in browser
```

## 📊 Report Generation

### Playwright Reports
- **Location**: `playwright-report/index.html`
- **Contents**:
  - Test execution summary
  - Pass/fail status
  - Test duration
  - Screenshots on failure
  - Video recordings on failure

### Cucumber Reports
- **Location**: `reports/cucumber-report.html`
- **Format**: JSON and HTML
- **Contents**:
  - Feature and scenario results
  - Step-by-step execution details
  - Execution time

### Screenshot Captures
- **Location**: `screenshots/`
- **Trigger**: Automatically captured on test failure
- **Naming**: `{testName}-failure-{timestamp}.png`

### Video Recordings
- **Location**: `videos/`
- **Trigger**: Recorded only on test failure
- **Format**: MP4

### Log Files
- **Location**: `logs/`
- **Format**: Daily log files with timestamp
- **Content**: Console output, errors, and detailed execution trace

## 🏗 Framework Design

### Page Object Model (POM)

Each page has a dedicated class extending `BasePage`:

```typescript
class RegistrationPage extends BasePage {
  // Locators
  private readonly firstNameInput = 'input[id="customer.firstName"]';
  
  // Page-specific methods
  async registerNewUser(userData: UserData): Promise<void> {
    await this.fillFirstName(userData.firstName);
    // ...
  }
  
  // No assertions in page objects
  // Assertions are in step definitions
}
```

**Benefits**:
- Centralized locator management
- Easy maintenance when UI changes
- Reusable methods across tests
- Clear separation of concerns

### BDD with Cucumber

Feature files describe behavior in Gherkin language:

```gherkin
Feature: User Registration
  Scenario: Register successfully
    Given user launches application
    When user registers with valid details
    Then registration should succeed
```

Step definitions implement the scenarios:

```typescript
When('user registers with valid details', async () => {
  // Implementation
});
```

**Benefits**:
- Non-technical stakeholders can understand tests
- Living documentation
- Easy to add new scenarios

### Dynamic Test Data

Test data is generated automatically:

```typescript
const username = Helper.generateUniqueUsername('parabank');
// Result: parabank1719876543
```

**Benefits**:
- Tests can run multiple times without conflicts
- No hardcoded usernames
- Secure and realistic test scenarios

### Comprehensive Logging

All actions are logged to console and file:

```
[2024-01-15T10:30:45.123Z] [INFO] Navigating to registration page
[2024-01-15T10:30:46.456Z] [INFO] Filling username: parabank1719876543
[2024-01-15T10:30:47.789Z] [ERROR] Failed to find element
```

Log files are saved in `logs/` directory for later review.

## ⚙️ Configuration

### Environment Variables (.env)

```bash
# Base URL for the application
BASE_URL=https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC

# Run in headless mode (no UI)
HEADLESS=true

# Slow down execution (ms)
SLOW_MO=0

# Enable debug logging
DEBUG=false
```

### Playwright Config (playwright.config.ts)

- **Browser**: Chromium
- **Timeout**: 30 seconds per test
- **Retries**: 0 (no retries by default)
- **Screenshots**: On failure only
- **Videos**: On failure only
- **Traces**: On first retry

### Cucumber Config (cucumber.js)

- **Parallel execution**: 2 workers
- **Reports**: HTML and JSON
- **Format**: Progress bar with detailed output

## 📝 Assertions

Reusable assertion methods with detailed logging:

```typescript
// Assert element is visible
await Assertions.assertElementVisible(page, selector);

// Assert text on page
await Assertions.assertTextOnPage(page, 'Welcome');

// Assert URL contains
await Assertions.assertURLContains(page, '/accounts');
```

All assertions log their status to console and file.

## 📊 Test Cases Documentation

See [TestCases.xlsx](./TestCases.xlsx) for complete test case documentation including:

- Test case IDs
- Scenario descriptions
- Expected results
- Pass/fail criteria
- Automation status (Automated / Not Automated)
- Positive and negative scenarios

## 🔍 Debugging

### Debug Mode

Enable debug logging in `.env`:

```bash
DEBUG=true
```

### Playwright Inspector

Debug tests interactively:

```bash
npx playwright test --debug
```

This opens the Playwright Inspector where you can:
- Step through code
- Inspect elements
- View network requests
- Check page state

### View Logs

```bash
# View latest logs
cat logs/test-*.log

# Follow logs in real-time (on Mac/Linux)
tail -f logs/test-*.log
```

## 🎯 Assumptions

1. **ParaBank Application**: Assumes the application is accessible at the configured URL
2. **Browser Support**: Currently configured for Chromium only
3. **Username Availability**: Generated usernames are assumed to be unique (timestamp-based)
4. **Network Connectivity**: Tests assume stable internet connection
5. **Test Isolation**: Each test is isolated and doesn't depend on previous tests
6. **Headless Execution**: Configured for headless mode by default for CI/CD
7. **Screenshot Storage**: Assumes `screenshots/` directory is writable
8. **Test Data**: All test data is generated dynamically; no pre-existing data needed

## 🚀 Future Improvements

### Phase 2
- [ ] Add mobile browser support (Safari, Firefox)
- [ ] Implement test parallelization
- [ ] Add performance benchmarking
- [ ] Create API testing integration
- [ ] Add accessibility testing (axe-core)

### Phase 3
- [ ] Integration with CI/CD pipeline (GitHub Actions, Jenkins)
- [ ] Cloud browser testing (BrowserStack, SauceLabs)
- [ ] AI-powered test generation
- [ ] Test impact analysis
- [ ] Machine learning for flaky test detection

### Phase 4
- [ ] Dashboard for test metrics
- [ ] Slack/Email notifications
- [ ] Advanced reporting with trends
- [ ] Test data management portal
- [ ] Visual regression testing

## 🐛 Troubleshooting

### Issue: Tests timeout
**Solution**: Increase timeout in `playwright.config.ts`

### Issue: Cannot find element
**Solution**: 
- Check if element exists in page
- Use `npx playwright test --debug` to inspect
- Verify locator is correct

### Issue: Dynamic username already exists
**Solution**: This shouldn't happen as usernames use timestamps. Verify test data cleanup.

### Issue: Screenshot not captured
**Solution**: Ensure `screenshots/` directory exists and is writable

## 📚 Resources

- [Playwright Documentation](https://playwright.dev)
- [Cucumber Documentation](https://cucumber.io)
- [Gherkin Syntax](https://cucumber.io/docs/gherkin/reference/)
- [TypeScript Documentation](https://www.typescriptlang.org)

## 👤 Author

SDET (Senior Development Engineer in Test)

## 📄 License

MIT License - See LICENSE file for details

## 📧 Support

For issues and questions, please create an issue in the GitHub repository.

---

**Last Updated**: January 2024  
**Framework Version**: 1.0.0  
**Status**: Production Ready ✅
