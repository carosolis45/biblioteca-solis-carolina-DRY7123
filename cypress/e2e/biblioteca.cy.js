describe('Biblioteca Lecturas para Todos - E2E', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('debe mostrar el catálogo de libros con el banner', () => {
    cy.contains('Catálogo de libros').should('be.visible');
    cy.contains('Don Quijote de la Mancha').should('be.visible');
    cy.contains('Mostrando 34 de 36 libros').should('be.visible');
  });

  it('debe filtrar los libros por género', () => {
    cy.get('select').select('Ciencia ficción');
    cy.contains('Fahrenheit 451').should('be.visible');
    cy.contains('1984').should('be.visible');
    cy.contains('Don Quijote de la Mancha').should('not.exist');
  });

  it('debe mostrar los prestatarios al hacer clic en "Ver préstamos actuales"', () => {
    cy.contains('1984')
      .closest('article')
      .contains('Ver préstamos actuales')
      .click();
    cy.contains('Camila Rojas').should('be.visible');
  });

  it('debe navegar a la página de usuarios y mostrar sus préstamos', () => {
    cy.contains('Usuarios').click();
    cy.url().should('include', '/usuarios');
    cy.contains('Camila Rojas').should('be.visible');
    cy.contains('Diego Fuentes').should('be.visible');
  });

  it('debe mostrar la página 404 para rutas no existentes', () => {
    cy.visit('/ruta-inexistente');
    cy.contains('404').should('be.visible');
    cy.contains('Página no encontrada').should('be.visible');
  });
});