describe('Admin User Create Test', () => {
    it('passes', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/')
        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('admin123')
        cy.contains('button', 'Login').click()
        cy.url().should('include', '/web/index.php/dashboard')

        // Leave Application Steps//
        cy.get('a[href="/web/index.php/leave/viewLeaveModule"]').click()
        cy.wait(2000);
        cy.get('div.oxd-date-wrapper > div.oxd-date-input > i.oxd-icon').eq(0).clear().type('2026-28-01{enter}')
        cy.get('div.oxd-date-wrapper > div.oxd-date-input > i.oxd-icon').eq(1).click().clear().type('2026-28-01{enter}')





    })
})
