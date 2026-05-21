# Implementation Plan — AngularJS to React Migration Demo

## What the Demo Proves

This demo proves that Devin can autonomously understand a legacy AngularJS 1.x codebase, plan and execute a complete migration to modern React + TypeScript, run the build and test suite, iterate on failures until everything passes, and deliver a polished PR with visual proof — all without human intervention beyond the initial prompt.

## What Devin Does Live

Devin reads the legacy AngularJS task-management dashboard, migrates every controller/directive/service/filter to React components with hooks, wires up routing and state management, runs the Vite build and test suite, fixes any failures, and opens a PR with before/after screenshots.

## Stack and Rationale

| Technology | Role | Source |
|---|---|---|
| AngularJS 1.8.3 | Legacy framework (CDN-loaded) | [angularjs.org](https://angularjs.org/) — last LTS release |
| ngRoute 1.8.3 | Legacy client-side routing | AngularJS official module |
| React 18 + TypeScript | Migration target | [react.dev](https://react.dev/) |
| Vite 5 | Build tooling for React app | [vitejs.dev](https://vitejs.dev/) |
| React Router 6 | Modern client-side routing | [reactrouter.com](https://reactrouter.com/) |
| Vitest | Test runner for React app | [vitest.dev](https://vitest.dev/) |
| http-server | Static server for legacy app | npm package |

## Repo Layout

```
angularjs-react-migration/
├── docs/
│   ├── IMPLEMENTATION_PLAN.md    # This file
│   ├── flowchart.html            # Standalone demo-flow diagram
│   └── flowchart.png             # Rasterized flowchart
├── legacy-app/                   # AngularJS 1.x app (the "before" state)
│   ├── index.html                # Main HTML with ng-app bootstrap
│   ├── app.js                    # Module definition + route config
│   ├── controllers/
│   │   ├── dashboardController.js    # Dashboard stats + summary view
│   │   ├── taskListController.js     # Task list with filter/sort
│   │   ├── taskDetailController.js   # Single task view + edit
│   │   └── settingsController.js     # User preferences
│   ├── services/
│   │   ├── taskService.js            # CRUD + mock API via $http
│   │   ├── userService.js            # Auth state + user prefs
│   │   └── notificationService.js    # Toast-style $rootScope broadcasts
│   ├── directives/
│   │   ├── taskCard.js               # Card component with isolated scope
│   │   └── priorityBadge.js          # Priority indicator directive
│   ├── filters/
│   │   └── customFilters.js          # timeAgo, capitalize, truncate
│   ├── templates/
│   │   ├── dashboard.html
│   │   ├── taskList.html
│   │   ├── taskDetail.html
│   │   ├── settings.html
│   │   ├── taskCard.html
│   │   └── priorityBadge.html
│   ├── data/
│   │   └── tasks.json                # Mock task data (shared between apps)
│   └── styles/
│       └── app.css                   # Dashboard styling
├── react-app/                    # Empty scaffold (Devin fills this live)
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── index.html
│   └── src/
│       └── main.tsx                  # Minimal entry point
├── .github/workflows/
│   └── ci.yml                    # Lint + build checks
├── package.json                  # Root scripts (serve legacy, build react)
├── README.md
└── DEMO_NOTES.md
```

**File count: ~25 source files** (excluding docs/config)

## Flowchart Outline

```
Nodes:
  REPO → Demo Repository (AngularJS legacy app)
  PROMPT → Prompt Devin with migration task
  ANALYZE → Devin Analyzes Codebase
  PLAN → Devin Creates Migration Plan
  MIGRATE_COMPONENTS → Migrate Controllers to Components
  MIGRATE_SERVICES → Migrate Services to Hooks
  MIGRATE_ROUTING → Migrate ngRoute to React Router
  MIGRATE_DIRECTIVES → Migrate Directives to Components
  BUILD → Run Vite Build
  FIX → Fix Build Errors
  TEST → Run Test Suite
  FIX_TESTS → Fix Failing Tests
  PR → Open PR with Proof
  REVIEW → Human Reviews PR

Edges:
  REPO → PROMPT → ANALYZE → PLAN
  PLAN → MIGRATE_COMPONENTS → MIGRATE_SERVICES → MIGRATE_ROUTING → MIGRATE_DIRECTIVES
  MIGRATE_DIRECTIVES → BUILD
  BUILD → FIX (on failure) → BUILD
  BUILD → TEST (on success)
  TEST → FIX_TESTS (on failure) → TEST
  TEST → PR (on success)
  PR → REVIEW
```

## Runtime Plan

- **Legacy app**: `npx http-server legacy-app -p 3001` — opens a working AngularJS dashboard at localhost:3001
- **React app (post-migration)**: `cd react-app && npm install && npm run dev` — Vite dev server at localhost:5173
- **Visual proof**: Side-by-side browser comparison of legacy vs migrated app

## CI Plan

Single workflow with two jobs:
1. **legacy-lint**: Basic JS lint on legacy-app files
2. **react-build**: Install + build the react-app (will fail until Devin migrates — intentional)

## Risks and Unknowns

1. AngularJS $http interceptors have no direct React equivalent — Devin will need to create an Axios/fetch wrapper
2. Two-way binding patterns ($scope.$watch, ng-model) require careful conversion to controlled components
3. $rootScope.$broadcast for notifications needs a React context or event emitter replacement
4. Template-driven forms in AngularJS need conversion to controlled React forms

## Legacy Smells Seeded (intentional for migration demo)

- Mix of `$scope` and `controllerAs` syntax across controllers
- `$rootScope.$broadcast` / `$rootScope.$on` for cross-component communication
- Manual `$scope.$watch` for derived state
- Inline template strings in some directives (inconsistent with templateUrl)
- Callback-style `$http` usage (`.success()/.error()` deprecated pattern)
- `angular.element` DOM manipulation in directives
