describe("Login Test", () => {
  it("Should login successfully", () => {
    cy.allure().step("Open login page");
    cy.visit("https://example.com");

    cy.allure().step("Enter username");
    cy.get("#username").type("admin");

    cy.allure().step("Enter password");
    cy.get("#password").type("123456");

    cy.allure().step("Click login");
    cy.get("button[type=submit]").click();
  });
});
