describe('Admin User Create Test', () => {
    it('passes', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/')
        cy.get('input[name="username"]').type('Admin')
        cy.get('input[name="password"]').type('admin123')
        cy.contains('button', 'Login').click()
        cy.url().should('include', '/web/index.php/dashboard')

        // Leave Application Steps//
        cy.get('a[href="/web/index.php/leave/viewLeaveModule"]').click()
        cy.wait(2000)
        cy.contains('a', 'My Leave').click()
        cy.wait(2000)
        // Open calendar
        cy.get('i.bi-calendar').eq(0).click()
        cy.contains('.oxd-calendar-date', '1').click()
        cy.wait(2000)
        cy.get('i.bi-calendar').eq(1).click()
        cy.contains('.oxd-calendar-date', '31').click()
        cy.wait(2000)

        cy.get('div.oxd-select-text-input').eq(0).click()
        cy.get('i.--clear').click()

        // // click options by index
        // cy.get('.oxd-select-dropdown .oxd-select-option').eq(1).click() // Scheduled
        // cy.get('.oxd-select-dropdown .oxd-select-option').eq(2).click() // Taken

        // // close
        // cy.get('body').click(0, 0)
        // cy.wait(2000)
    })
})