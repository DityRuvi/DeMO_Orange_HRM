describe ('Admin User Create Test', () => {
    it('passes', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')
    cy.get('input[name="username"]').type('Admin')
    cy.get('input[name="password"]').type('admin123')
    cy.contains('button', 'Login').click()
    cy.url().should('include', '/web/index.php/dashboard' )
    
    

});



})