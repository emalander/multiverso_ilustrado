describe("App", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173");
  });
  it("Sould display the title", () => {
    cy.get("h3").contains("Avatares Destacados");
  });
  it("Sould display 'comprar' in third button", () => {
    cy.get(".container-xl.mt-5 > .mt-5 :nth-child(3) > .col-8 > .btn").contains(
      "comprar",
    );
  });
  it("Sould display monster image", () => {
    cy.get(".container-xl.mt-5 > .mt-5 :nth-child(1) > .col-4 > .img-fluid");
  });
});
