@All @Login
Feature: Login smoke

  @English
  Scenario: Launch app for login smoke test
    Given the app is launched
    When I wait for 5 seconds
    Then the app should still be running
