Feature: Home page
  As a user
  I want to see the home page

  Scenario: I see the home page
    When I open path "/"
    Then I see text "Craft Your Perfect Vibe. Effortless AI Photo Magic."
    Then I see text "Kids App Suggest"
    Then I scroll to "Fashion"
    Then I scroll to "Man"
    Then I see text "Man"

