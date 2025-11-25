@All @AiExpert
Feature: AI Expert smoke

  Scenario: Launch app for AI Expert smoke test
    Given the app is launched
    When I wait for 5 seconds
    Then the app should still be running
