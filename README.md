# IDR AI Frontend

## Project Overview

**IDR AI Dashboard** is an intelligent dispute resolution prediction system that leverages artificial intelligence to analyze and predict outcomes of independent dispute resolution cases. The application provides healthcare professionals and dispute resolution specialists with AI-powered insights and analytics for better case management and decision-making.

### Key Features
- **Interactive Dashboard**: Real-time visualization of case data and predictions
- **AI-Powered Predictions**: Uses OpenAI's advanced models to predict dispute outcomes
- **Case Analysis**: Comprehensive analysis of historical cases to identify patterns
- **Material Design UI**: Modern, responsive interface built with Angular Material
- **Server-Side Rendering**: Optimized performance with Angular SSR

### Tech Stack
- **Framework**: Angular 21
- **UI Library**: Angular Material
- **Visualization**: ngx-charts, D3.js
- **Styling**: SCSS
- **Backend Communication**: HttpClient with RxJS
- **SSR**: Angular Universal

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
