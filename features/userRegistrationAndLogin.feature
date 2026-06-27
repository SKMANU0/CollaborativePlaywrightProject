Feature: User Registration and Login with Account Balance Verification

  Scenario: Register a new user and login to view account balance
    Given user launches the ParaBank application
    When user registers a new account with valid details
    And user logs in with the newly created account
    Then user should see Accounts Overview page
    And logout link should be visible
    And account balance should be displayed and logged
