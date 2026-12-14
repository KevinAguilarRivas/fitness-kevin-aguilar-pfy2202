// Pruebas E2E de NextPixel Fit. El backend lo simula MSW en el navegador, igual que al usar la app.
// Cypress limpia localStorage antes de cada prueba, por eso todas parten con el plan vacío.

// Navega con el menú superior, como lo haría un usuario
const irA = (pagina) => cy.get('header').contains('a', pagina).click();

// Agrega un entrenamiento al plan desde su página de detalle
const agregarAlPlan = (titulo, dia) => {
  irA('Entrenamientos');
  cy.contains('[data-testid="entrenamiento-card"]', titulo).contains('Ver detalle').click();
  cy.contains('h1', titulo).should('be.visible');
  cy.contains('label', 'Día de la semana').parent().find('select').select(dia);
  cy.contains('button', 'Agregar a mi plan').click();
  cy.contains(`${titulo} agregado al ${dia.toLowerCase()}`).should('be.visible');
};

describe('NextPixel Fit - Pruebas E2E con MSW', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.contains('h1', 'Entrena con un plan').should('be.visible');
  });

  it('1. Explora el listado, filtra por categoría y busca por nombre', () => {
    cy.contains('a', 'Explorar entrenamientos').click();
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 9);

    cy.contains('button', 'Fuerza').click();
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 3).and('contain', 'Fuerza tren superior');

    cy.contains('button', 'Todos').click();
    cy.get('input[type="search"]').type('yoga');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 1).and('contain', '40 min');

    cy.get('input[type="search"]').clear();
    cy.get('input[type="search"]').type('natación');
    cy.contains('No hay entrenamientos que coincidan').should('be.visible');
    cy.contains('button', 'Quitar filtros').click();
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 9);
  });

  it('2. Ve el detalle con ejercicios, repeticiones y calorías', () => {
    irA('Entrenamientos');
    cy.contains('[data-testid="entrenamiento-card"]', 'HIIT Express').contains('Ver detalle').click();

    cy.url().should('include', '/entrenamientos/hiit-express');
    cy.contains('h1', 'HIIT Express').should('be.visible');
    cy.get('[data-testid="calorias"]').should('have.text', '260 kcal');
    cy.get('tbody tr').should('have.length', 4);
    cy.contains('tr', 'Burpees').should('contain', '10').and('contain', '30 s');
  });

  it('3. Arma el plan semanal y lo conserva al recargar la página', () => {
    agregarAlPlan('HIIT Express', 'Lunes');
    agregarAlPlan('Yoga para flexibilidad', 'Miércoles');
    cy.get('header [data-testid="contador-plan"]').should('have.text', '2');

    cy.contains('a', 'Ir a Mi plan').click();
    cy.get('[data-testid="plan-item"]').should('have.length', 2);

    cy.reload();
    cy.get('[data-testid="plan-item"]').should('have.length', 2);

    cy.get('[aria-label="Quitar Yoga para flexibilidad del miércoles"]').click();
    cy.get('[data-testid="plan-item"]').should('have.length', 1).and('contain', 'HIIT Express');
  });

  it('4. Registra una sesión y ve su progreso', () => {
    agregarAlPlan('HIIT Express', 'Lunes');
    irA('Mi plan');
    cy.get('[data-testid="avance-plan"]').should('contain', '0 de 1 completados');

    cy.contains('button', 'Registrar sesión').click();
    cy.get('input[type="number"]').type('{selectall}30');
    cy.contains('button', 'Guardar sesión').click();

    cy.contains('Completado').should('be.visible');
    cy.get('[data-testid="avance-plan"]').should('contain', '1 de 1 completados (100%)');

    irA('Progreso');
    cy.get('[data-testid="total-minutos"]').should('have.text', '30');
    cy.get('[data-testid="total-calorias"]').should('have.text', '390 kcal');
    cy.get('[aria-label="Historial de sesiones"] li').should('have.length', 1).and('contain', 'HIIT Express');
  });

  it('5. Valida los minutos antes de registrar la sesión', () => {
    agregarAlPlan('Saltar la cuerda', 'Viernes');
    irA('Mi plan');
    cy.contains('button', 'Registrar sesión').click();

    cy.get('input[type="number"]').clear();
    cy.contains('button', 'Guardar sesión').click();
    cy.get('[role="alert"]').should('contain', 'Ingresa los minutos como un número entero');

    cy.get('input[type="number"]').type('500');
    cy.contains('button', 'Guardar sesión').click();
    cy.get('[role="alert"]').should('contain', 'Los minutos deben estar entre 1 y 300');
    cy.get('[data-testid="avance-plan"]').should('contain', '0 de 1 completados');
  });

  it('6. Muestra un error si la API falla y se recupera al reintentar', () => {
    // Se agrega un handler de error al worker de MSW que usa la aplicación
    cy.window().its('msw').then(({ worker, http, HttpResponse }) => {
      worker.use(
        http.get('*/api/entrenamientos', () => HttpResponse.json({ mensaje: 'Servicio no disponible' }, { status: 500 }))
      );
    });
    irA('Entrenamientos');
    cy.get('[role="alert"]').should('contain', 'Servicio no disponible');

    cy.window().its('msw').then(({ worker }) => worker.resetHandlers());
    cy.contains('button', 'Reintentar').click();
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 9);
  });

  it('7. Muestra un aviso si el entrenamiento no existe', () => {
    cy.visit('/#/entrenamientos/no-existe');
    cy.get('[role="alert"]').should('contain', 'No existe el entrenamiento "no-existe"');
    cy.contains('a', 'Volver a entrenamientos').click();
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 9);
  });
});
