

\# QA Automation Framework



Framework de automatización de pruebas desarrollado con Playwright y TypeScript.



\## Tecnologías



\- Playwright

\- TypeScript

\- Node.js

\- Playwright BDD

\- Gherkin

\- GitHub Actions



\## Funcionalidades



\### UI Testing

\- Automatización del inicio de sesión.

\- Validaciones positivas y negativas.

\- Pruebas en Chromium, Firefox y WebKit.

\- Page Object Model (POM).



\### API Testing

\- Pruebas CRUD.

\- Métodos GET, POST, PUT y DELETE.

\- Validación de códigos HTTP.

\- Autenticación mediante token.

\- Validación de respuestas JSON.



\### BDD Testing

\- Escenarios escritos en Gherkin.

\- Implementación de pasos Given, When y Then.

\- Integración con Playwright BDD.



\### CI/CD

\- Ejecución automatizada mediante GitHub Actions.

\- Generación de reportes HTML.

\- Evidencias de fallos mediante Playwright.



\## Estructura del proyecto



```text

qa-automation-framework/

├── .github/

│   └── workflows/

│       └── playwright.yml

├── documentation/

│   └── bug-reports/

├── features/

│   └── login.feature

├── pages/

│   └── LoginPage.ts

├── steps/

│   └── login.steps.ts

├── tests/

│   ├── api/

│   │   └── booking.spec.ts

│   └── ui/

│       └── login.spec.ts

├── playwright.config.ts

├── package.json

└── README.md

```



\## Instalación



Clonar el repositorio:



```bash

git clone URL\_DEL\_REPOSITORIO

cd qa-automation-framework

```



Instalar dependencias:



```bash

npm install

```



Instalar navegadores:



```bash

npx playwright install

```



\## Ejecución



Ejecutar todas las pruebas:



```bash

npm run test:all

```



Pruebas de interfaz:



```bash

npm run test:ui

```



Pruebas API:



```bash

npm run test:api

```



Pruebas BDD:



```bash

npm run test:bdd

```



Visualizar reporte:



```bash

npx playwright show-report

```



\## Estado del proyecto



Proyecto personal de aprendizaje y portafolio QA Automation.



Los escenarios y sistemas externos utilizados tienen fines educativos.
