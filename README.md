# AngularJS to React Migration Demo

```mermaid
flowchart TD
  REPO[Legacy AngularJS Repo]
  PROMPT[Prompt Devin]
  ANALYZE[Analyze Codebase]
  PLAN[Create Migration Plan]

  CONTROLLERS[Migrate Controllers]
  SERVICES[Migrate Services]
  ROUTING[Migrate Routing]
  DIRECTIVES[Migrate Directives]
  FILTERS[Convert Filters]

  BUILD[Run Vite Build]
  FIX_BUILD[Fix Build Errors]
  TEST[Run Test Suite]
  FIX_TESTS[Fix Failing Tests]

  PR[Open PR with Proof]
  REVIEW[Human Reviews PR]

  REPO --> PROMPT
  PROMPT --> ANALYZE
  ANALYZE --> PLAN

  PLAN --> CONTROLLERS
  CONTROLLERS --> SERVICES
  SERVICES --> ROUTING
  ROUTING --> DIRECTIVES
  DIRECTIVES --> FILTERS

  FILTERS --> BUILD
  BUILD -->|Errors| FIX_BUILD
  FIX_BUILD --> BUILD
  BUILD -->|Success| TEST
  TEST -->|Failures| FIX_TESTS
  FIX_TESTS --> TEST
  TEST -->|Pass| PR
  PR --> REVIEW
```

> [View interactive flowchart](docs/flowchart.html)

<details>
<summary>Flowchart (PNG fallback)</summary>

![Demo Flow](docs/flowchart.png)
</details>

## What This Demo Shows

A complete, autonomous legacy-code migration from AngularJS 1.8 to React 18 + TypeScript. The repo contains a realistic task-management dashboard built on AngularJS with real-world legacy patterns: `$scope` controllers, custom directives, `$rootScope.$broadcast` communication, manual `$scope.$watch` for derived state, and deprecated `$http.success()` callbacks. Devin migrates the entire app end-to-end — not just generating code edits, but understanding the repo, building, testing, iterating on failures, and delivering a PR with visual proof.

## What Devin Does Live

When prompted against this repo, Devin reads the legacy AngularJS `legacy-app/` directory, creates a migration plan, then converts every controller to a React component with hooks, every service to a custom hook or context provider, every directive to a React component, and every filter to a utility function. It wires up React Router to replace `ngRoute`, ports the CSS, writes tests, runs the Vite build, fixes any type errors or test failures, and opens a PR with before/after screenshots showing visual parity between the legacy and migrated dashboards.

## How the Demo Runs

1. **Trigger**: Presenter prompts Devin in a live session against this repo with a migration instruction.
2. **Devin analyzes** the `legacy-app/` directory — 15 source files across controllers, services, directives, filters, and templates.
3. **Devin migrates** each AngularJS concept to its React equivalent inside `react-app/src/`.
4. **Devin builds and tests** — runs `npm run build` and `npm test` in the React app, iterating on any failures.
5. **Devin opens a PR** with the migrated code and before/after screenshots.
6. **Presenter shows** the legacy app and migrated app side-by-side in the browser.

## Repo Layout

```
angularjs-react-migration/
├── legacy-app/                 AngularJS 1.8 dashboard (the "before" state)
│   ├── index.html              Main HTML with ng-app bootstrap
│   ├── app.js                  Module + route config
│   ├── controllers/            4 controllers (mixed $scope / controllerAs)
│   ├── services/               3 services (task CRUD, user, notifications)
│   ├── directives/             2 directives (taskCard, priorityBadge)
│   ├── filters/                Custom filters (timeAgo, capitalize, truncate)
│   ├── templates/              6 HTML templates
│   ├── data/tasks.json         Mock task data
│   └── styles/app.css          Dashboard styling
├── react-app/                  Empty React 18 + Vite scaffold (migration target)
│   ├── src/main.tsx            Minimal entry point
│   └── package.json            React + Vite + Vitest deps
├── docs/
│   ├── IMPLEMENTATION_PLAN.md  Detailed implementation plan
│   ├── flowchart.html          Interactive demo-flow diagram
│   └── flowchart.png           Rasterized flowchart
├── DEMO_NOTES.md               Presenter cheat sheet
└── .github/workflows/ci.yml   CI pipeline
```

## Key Concepts

| AngularJS Concept | React Equivalent | Example |
|---|---|---|
| Controller + `$scope` | Function component + `useState` | `DashboardController` → `Dashboard.tsx` |
| `controllerAs` syntax | Component props/state | `TaskDetailController` → `TaskDetail.tsx` |
| Factory / Service | Custom hook or context | `TaskService` → `useTaskService()` |
| Directive (isolated scope) | Component with props | `taskCard` → `<TaskCard />` |
| `$scope.$watch` | `useEffect` / `useMemo` | Derived stats computation |
| `$rootScope.$broadcast` | React Context or event emitter | `NotificationService` → `NotificationContext` |
| `ngRoute` | React Router v6 | `$routeProvider` → `<Routes>` |
| Filter | Utility function | `timeAgo` filter → `timeAgo()` function |
| `ng-model` (two-way binding) | Controlled component | Form inputs |
| `ng-repeat` | `.map()` | Task lists |

## Local Development

**Legacy app** (the "before" state):
```bash
npx http-server legacy-app -p 3001 -c-1
# Open http://localhost:3001
```

**React app** (after migration):
```bash
cd react-app && npm install && npm run dev
# Open http://localhost:5173
```
