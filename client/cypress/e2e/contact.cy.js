describe("contact form", () => {
  it("shows the updated home page for the CI/CD update", () => {
    cy.visit("/");
    cy.contains("h1", "Hi, I'm Anton Ang");
    cy.contains("This portfolio brings together my projects, education, services, and ways to get in touch.");
    cy.screenshot("home-after-ci-update");
  });

  it("validates required details before sending", () => {
    cy.visit("/contact");
    cy.get('button[type="submit"]').click();

    cy.get('input[name="firstname"]').should(($input) => {
      expect($input[0].validity.valid).to.equal(false);
    });
    cy.get('textarea[name="message"]').should(($input) => {
      expect($input[0].validity.valid).to.equal(false);
    });
    cy.screenshot("contact-form-validation");
  });

  it("submits the form and displays a success message", () => {
    cy.intercept("POST", "/api/contacts", {
      statusCode: 201,
      body: {
        _id: "test-contact",
        firstname: "Anton",
        lastname: "Ang",
        email: "anton@example.com",
        message: "Hello from Cypress",
      },
    }).as("createContact");

    cy.visit("/contact");
    cy.get('input[name="firstname"]').type("Anton");
    cy.get('input[name="lastname"]').type("Ang");
    cy.get('input[name="email"]').type("anton@example.com");
    cy.get('textarea[name="message"]').type("Hello from Cypress");
    cy.get('button[type="submit"]').click();

    cy.wait("@createContact").its("request.body").should("deep.equal", {
      firstname: "Anton",
      lastname: "Ang",
      email: "anton@example.com",
      message: "Hello from Cypress",
    });
    cy.get('[role="status"]').should("contain.text", "Thanks!");
    cy.screenshot("contact-form-submitted");
  });
});
