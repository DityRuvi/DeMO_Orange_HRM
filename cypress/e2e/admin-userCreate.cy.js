describe ('Admin User Create Test', () => {
    it('passes', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    cy.contains('button', 'Login').click()
    cy.url().should('include', '/web/index.php/dashboard' )
    
    // Admin User Creation Steps//
    cy.get('a[href="/web/index.php/admin/viewAdminModule"]').click()
    cy.wait(2000);
    cy.get('div.orangehrm-header-container button').contains('Add').click()
    cy.get('div.oxd-select-text-input').eq(0).click()
    cy.get('div[role="option"]').contains('ESS').click()
    cy.get('div.oxd-select-text-input').eq(1).click()
    cy.get('div[role="option"]').contains('Enabled').click()
    
    // Select Employee Name from Autocomplete Dropdown //
    cy.get('div.oxd-autocomplete-text-input input').clear().type('Timothy Lewis Amiano')
    cy.get('div[role="listbox"]').should('be.visible')
    cy.get('div[role="option"]').contains('Timothy Lewis Amiano').click()
    
    // Fill in Username and Password Fields //
    cy.get('div.oxd-input-group > div > input.oxd-input').eq(0).click().clear().type('minda@mail.com')
    cy.get('div.oxd-input-group > div > input.oxd-input').eq(1).click().clear().type('Qa1234567')
    cy.get('div.oxd-input-group > div > input.oxd-input').eq(2).click().clear().type('Qa1234567')
    cy.get('button.oxd-button--secondary').contains('Save').click()
    cy.wait(2000);

   })
   })