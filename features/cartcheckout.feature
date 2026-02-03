Feature: Validate Cart N Checkout UI testcases

  @build
  Scenario: Validate Address fields on Order page
    Given User navigates to HomePage
    When Signin with Valid "local-already@hpeb0oyu.mailosaur.net" and "test1234"
    Then I should be on the HomePage
    When I search with "milk" and add first item to cart
    Then I should see the item in the cart
    And I navigate to Order throgh CartLogo from HomePage
    And I enter "" value in "first name" field in address section
    And I enter "" value in "last name" field in address section
    And I enter "" value in "street address" field in address section
    And I validate "error message" for "first name" field in address section
    And I validate "error message" for "last name" field in address section
    And I validate "error message" for "street address" field in address section

  @end-end
  Scenario: End-End place of order with saved address and saved card details
    Given I "call before order" NoofOrders API with customer GUID "557-134-1746206179424" and "no validation"
    Given User navigates to HomePage
    When Signin with Valid "small-college@hv4zqr1m.mailosaur.net" and "test1234"
    When I search with "eggs" and add first item to cart
    And I navigate to Order throgh CartLogo from HomePage
    And I place order with 'saved address' and 'saved card' details
    #on UI
    And I validate the order is placed successfully
    #on APIs
    And I call Order History API with customer GUID "557-134-1746206179424"
    Then I validate the order history API response with "UI order confirmation" page
    When I "call after order" NoofOrders API with customer GUID "557-134-1746206179424" and "validate total orders increased by 1"
    #And I validate the order is present in the order history page

  @cookies
  Scenario: Validate Order History page testcases with cookies
    Given I setup cookies for the user ""

  @api
  Scenario: Validate api
    When I "call before order" NoofOrders API with customer GUID "557-134-1746206179424" and "no validation"
