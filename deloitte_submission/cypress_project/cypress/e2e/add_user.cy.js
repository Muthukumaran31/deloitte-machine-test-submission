describe('User Management - Add User Flow', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('Should add a new user successfully', () => {
    cy.contains('Add User').click()

    cy.get('input[name="name"]').type('John Doe')
    cy.get('input[name="email"]').type('john.doe@example.com')
    cy.get('select[name="role"]').select('Admin')

    cy.contains('Submit').click()

    // Assertion: Verify new user appears in list
    cy.contains('td', 'John Doe').should('be.visible')
    cy.contains('td', 'john.doe@example.com').should('be.visible')
  })

  it('Should show validation for required fields', () => {
    cy.contains('Add User').click()
    cy.contains('Submit').click()
    cy.contains('Name is required').should('be.visible')
    cy.contains('Email is required').should('be.visible')
  })
})