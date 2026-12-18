# Biblioteca "Lecturas para Todos" - Solis Carolina (Evaluación Final Transversal)

🔗 **Enlace al repositorio:** [https://github.com/carosolis45/biblioteca-solis-carolina-DRY7123](https://github.com/carosolis45/biblioteca-solis-carolina-DRY7123)

Este es un proyecto desarrollado para la asignatura **Frontend II** (Sigla: DRY7123), correspondiente a la Evaluación Final Transversal.

## Descripción
Sistema de gestión de la biblioteca "Lecturas para Todos" que permite visualizar usuarios con sus libros prestados, filtrar libros por género (máximo 10 por género), y consultar la disponibilidad de copias y los usuarios que tienen libros prestados. Integra **API REST Mock** y **API GraphQL Mock** con MSW, y pruebas unitarias/E2E.

## Funcionalidades
* **API REST Mock (MSW):** Listado de géneros y libros (filtro por género, máximo 10 por género).
* **API GraphQL Mock (MSW):** Usuarios con sus préstamos y prestatarios por libro.
* **React Router:** Navegación entre Libros y Usuarios.
* **Pruebas unitarias:** Jest + RTL + MSW (cobertura >85%).
* **Pruebas E2E:** Cypress (5 pruebas, cobertura >85%).
* **Linting:** ESLint configurado.

## Estructura del proyecto
biblioteca-solis-carolina-dry7123/
├── src/
│ ├── components/ # Navbar, LibroCard, UsuarioCard, PrestatariosLibro, Estado
│ ├── pages/ # Libros, Usuarios
│ ├── services/ # librosRest.js (REST), graphql.js (GraphQL)
│ ├── mocks/ # data.js, handlers.js, browser.js, server.js
│ ├── utils/ # fechas.js
│ └── tests/ # Pruebas unitarias (Jest + RTL)
├── cypress/
│ └── e2e/ # Pruebas E2E (biblioteca.cy.js)
├── capturas/ # Evidencias de pruebas
├── public/
│ └── mockServiceWorker.js
├── cypress.config.js
├── craco.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json

text

## Endpoints de las APIs Mock

### REST (MSW)
* `GET /api/generos` → Lista de géneros con total de libros.
* `GET /api/libros` → Listado de libros (máximo 10 por género).
* `GET /api/libros?genero={genero}` → Libros filtrados por género.

### GraphQL (MSW)
* `query ObtenerUsuarios` → Usuarios con sus préstamos y libros.
* `query ObtenerPrestatariosLibro($id: ID!)` → Prestatarios actuales de un libro.

## Tecnologías utilizadas
* React
* React Router
* Tailwind CSS
* Jest
* React Testing Library
* MSW (Mock Service Worker)
* Cypress
* ESLint

## Evidencias

**Pruebas unitarias (6 suites, 11 pruebas, cobertura >85%)**
![Cobertura unitaria](./capturas/cobertura-90.png)

**Pruebas E2E con cobertura**
![Cobertura E2E](./capturas/resultadopruebasE2Econcobertura.png)

**Reporte visual de cobertura E2E**
![Cobertura E2E](./capturas/cobertura-e2e.png)

**Pruebas E2E con Cypress (5 pruebas)**
![Cypress E2E](./capturas/cypress-5-pruebas.png)

## Instalación y ejecución
```bash
# 1. Clonar el repositorio
git clone https://github.com/carosolis45/biblioteca-solis-carolina-DRY7123.git
cd biblioteca-solis-carolina-DRY7123

# 2. Instalar las dependencias
npm install

# 3. Ejecutar la aplicación
npm start

# 4. Ejecutar las pruebas unitarias con cobertura
npm run test:coverage

# 5. Ejecutar las pruebas E2E
npm run e2e

# 6. Ejecutar el linting
npm run lint