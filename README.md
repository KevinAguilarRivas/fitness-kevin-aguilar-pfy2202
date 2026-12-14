# NextPixel Fit – Seguimiento de entrenamientos

Aplicación en **React** para registrar y seguir planes de ejercicio. Se pueden explorar entrenamientos, ver sus ejercicios, repeticiones y calorías, agendarlos en la semana y registrar cada sesión para ver el progreso.

Usa la misma identidad visual de NextPixel (logo, fuentes Orbitron y Rajdhani, colores verdes y estilo de tarjetas). Proyecto de la Semana 8 de **Desarrollo Frontend II (PFY2202)** de Duoc UC.

- **Autor:** Kevin Aguilar
- **Sitio publicado (gh-pages):** https://kevinaguilarrivas.github.io/fitness-kevin-aguilar-pfy2202/
- **Repositorio:** https://github.com/KevinAguilarRivas/fitness-kevin-aguilar-pfy2202

## Funcionalidades

- **Entrenamientos:** listado con título, duración, categoría y nivel, con filtro por categoría y búsqueda.
- **Detalle:** ejercicios con series, repeticiones y descanso, calorías quemadas y equipamiento.
- **Mi plan:** agenda entrenamientos por día, registra los minutos realizados y muestra el avance de la semana.
- **Progreso:** total de sesiones, minutos y calorías, minutos por categoría e historial.
- Indicador de carga, mensajes de error con botón para reintentar y diseño responsive.

## Tecnologías

- React 19 (Create React App), React Router DOM 7 y Context API (se guarda en `localStorage`)
- MSW 2 para el backend mock, Apollo Client y graphql
- Tailwind CSS 3
- Jest y React Testing Library (pruebas unitarias), Cypress (pruebas E2E) y ESLint (linting)

## Instalación y uso

```bash
npm install
npm start        # http://localhost:3000
npm run build
```

## Calidad de código

| Comando | Qué hace |
|---|---|
| `npm run lint` | Revisa el código con ESLint |
| `npm run lint:fix` | Corrige automáticamente lo que se pueda |
| `npm test` | Pruebas unitarias en modo interactivo |
| `npm run test:coverage` | Pruebas unitarias con reporte de cobertura |
| `npm run test:e2e` | Levanta la app y ejecuta las pruebas de Cypress en Chrome |
| `npm run cypress:open` | Abre Cypress (necesita `npm start` en otra terminal) |

### Pruebas unitarias (Jest + React Testing Library)

Hay 78 pruebas. Las respuestas del backend las entrega MSW (`src/mocks/server.js`) con los mismos handlers que usa la aplicación.

| Aspecto | Cobertura | Mínimo pedido |
|---|---|---|
| Sentencias (Stmts) | 96,47 % | 70 % |
| Funciones (Funcs) | 96,35 % | 70 % |
| Líneas (Lines) | 96,09 % | 70 % |

En `package.json` se configuró un mínimo de 90 % (`coverageThreshold`): si la cobertura baja, el comando falla. Solo se excluye `src/test-utils`, que son ayudas para las pruebas.

| Archivo | Qué prueba |
|---|---|
| `src/App.test.js` | Navegación, menú móvil y página 404 |
| `src/api/entrenamientosApi.test.js` | API REST, con éxito y con error |
| `src/mocks/schema.test.js` | API GraphQL: detalle, cálculo de calorías y validaciones |
| `src/context/PlanContext.test.js` | Plan, historial y `localStorage` |
| `src/utils/plan.test.js` | Cálculos, validación de minutos y fechas |
| `src/components/components.test.js` | Componentes reutilizables |
| `src/pages/*.test.js` | Cada página con sus interacciones, carga y errores |

`jest.env.js` agrega a jsdom las APIs de red de Node.js (`fetch`, `Response`, etc.), porque MSW 2 las necesita y la versión de Jest de Create React App no las incluye.

### Pruebas E2E (Cypress)

Están en `cypress/e2e/fitness.cy.js`:

1. Explora el listado, filtra por categoría y busca por nombre.
2. Ve el detalle con ejercicios, repeticiones y calorías.
3. Arma el plan semanal y lo conserva al recargar la página.
4. Registra una sesión y ve su progreso.
5. Valida los minutos antes de registrar la sesión.
6. Muestra un error si la API falla y se recupera al reintentar.
7. Muestra un aviso si el entrenamiento no existe.

### Linting (ESLint)

La configuración está en `eslintConfig` dentro de `package.json`. Extiende `react-app` y `react-app/jest`, y agrega reglas propias: comillas simples, punto y coma, `===`, `const`/`let`, sin variables sin usar, sin `console.log` y comentarios con mayúscula inicial. En VS Code se corrige al guardar (`.vscode/settings.json`).

## Backend mock

**REST** – listado y datos generales:

| Método | Endpoint | Descripción |
|---|---|---|
| GET | `/api/entrenamientos` | Lista con título, duración, categoría y nivel |
| GET | `/api/entrenamientos/:id` | Un entrenamiento. Si no existe responde 404 |

**GraphQL** – detalle y sesiones (`src/mocks/schema.js`):

```graphql
type Query {
  detalleEntrenamiento(entrenamientoId: ID!): DetalleEntrenamiento
}

type Mutation {
  registrarSesion(input: SesionInput!): Sesion!
}
```

## Rutas

| Ruta | Página |
|---|---|
| `/` | Inicio |
| `/entrenamientos` | Listado de entrenamientos |
| `/entrenamientos/:entrenamientoId` | Detalle del entrenamiento |
| `/mi-plan` | Plan semanal y registro de sesiones |
| `/progreso` | Totales e historial |

## Estructura del proyecto

```
cypress/e2e/              # Pruebas E2E
src/
├── index.js              # Inicia MSW, Router, Apollo y el contexto
├── App.js
├── setupTests.js         # Configuración de Jest, RTL y MSW
├── api/                  # Peticiones REST
├── components/
├── context/PlanContext.js
├── data/entrenamientos.js # Datos del mock
├── graphql/              # Cliente Apollo y consultas
├── hooks/                # useFetch, useEntrenamientos
├── layouts/
├── mocks/                # Handlers, esquema GraphQL, worker y servidor
├── pages/
├── routes/
├── test-utils/           # Ayudas para las pruebas
└── utils/plan.js         # Cálculos y validaciones
```
