# Demo Cheat Sheet — AngularJS to React Migration

## Setup (do this before joining the call)
- [ ] Open the repo in a browser tab — point out the legacy AngularJS code structure (controllers/, directives/, services/)
- [ ] Have a Devin session ready to prompt

## Demo Flow
1. Show the running legacy app briefly (`npx http-server legacy-app -p 3001`) — dashboard with stats, task list with filters, task detail with edit. "This is a real AngularJS 1.8 app — controllers, directives, $scope, the works."
2. Prompt Devin: "Migrate the AngularJS app in legacy-app/ to React 18 + TypeScript in react-app/. Convert all controllers, services, directives, and filters. Use React Router for routing. Ensure the build passes and write tests. Open a PR with before/after screenshots."
3. Narrate as Devin works: it reads every file, creates a plan, then migrates controller-by-controller. "Notice it's not just find-and-replace — it's converting $scope patterns to hooks, $rootScope broadcasts to React Context, ngRoute to React Router."
4. Highlight the iteration loop when Devin hits build or test failures and fixes them autonomously — "This is the part that matters. Real migrations break. Devin doesn't stop at the first error."
5. When the PR lands, open both apps side-by-side. "Same dashboard, same data, same interactions — now it's React 18 with TypeScript, hooks, and modern tooling."
6. Show the PR diff and the screen recording attached as proof of the full workflow.
