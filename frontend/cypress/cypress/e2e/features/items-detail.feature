Feature: Items detail
  As a user
  I want to see the home page

  Scenario: I see the item detail screen
    When I open path "/"
    Then I scroll to "Fashion"
    Then I click on "Fashion-0" item
    Then I see item with id "detail-title"
    Then I see item with id "upload-image"
    Then I see item with id "detail-upload-box"
    Then I select an image
    Then I select option 0 if available
    Then I click "Generate Image" button
    Then I see text "Crafting"
    Then I see generated image
