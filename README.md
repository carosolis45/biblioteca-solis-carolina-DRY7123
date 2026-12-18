# Biblioteca "Lecturas para Todos" - Solis Carolina (Evaluación Final Transversal)

🔗 **Enlace al repositorio:** [https://github.com/carosolis45/biblioteca-solis-carolina-DRY7123](https://github.com/carosolis45/biblioteca-solis-carolina-DRY7123)

Este es un proyecto desarrollado para la asignatura **Frontend II** (Sigla: DRY7123), correspondiente a la Evaluación Final Transversal.

## Descripción
Sistema de gestión de la biblioteca "Lecturas para Todos" que permite visualizar usuarios con sus libros prestados, filtrar libros por género (máximo 10 por género), y consultar la disponibilidad de copias y los usuarios que tienen libros prestados. Integra **API REST Mock** y **API GraphQL Mock** con MSW, y pruebas unitarias/E2E.

## Funcionalidades
* **API REST Mock (MSW):** Listado de géneros y libros (filtro por género, máximo 10 por género).
* **API GraphQL Mock (MSW):** Usuarios con sus préstamos y prestatarios por libro.
* **React Router:** Navegación entre Libros y Usuarios.
* **Pruebas unitarias:** Jest + RTL + MSW (cobertura >80%).
* **Pruebas E2E:** Cypress (5 pruebas, cobertura >50%).
* **Linting:** ESLint configurado.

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

**Pruebas unitarias (cobertura >80%)**
![Cobertura unitaria](./capturas/cobertura-80.png)

**Pruebas E2E con cobertura**
![Cobertura E2E](./capturas/resultadopruebasE2Econcobertura.png)

**Reporte visual de cobertura E2E**
![Cobertura E2E](./capturas/cobertura-e2e.png)

**Pruebas E2E con Cypress (5 pruebas)**
![Cypress E2E](./capturas/cypress-5-pruebas.png)

## Instalación y ejecución
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/carosolis45/biblioteca-solis-carolina-DRY7123.git
   cd biblioteca-solis-carolina-dry7123
