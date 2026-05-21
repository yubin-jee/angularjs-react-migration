import React from 'react'
import ReactDOM from 'react-dom/client'

/**
 * TaskFlow — React Migration Target
 *
 * This is the empty scaffold. During the live demo, Devin will:
 * 1. Read the legacy AngularJS app in ../legacy-app/
 * 2. Migrate all controllers, services, directives, and filters
 *    to React components with hooks and TypeScript
 * 3. Wire up React Router to match the existing routes
 * 4. Port the CSS and ensure visual parity
 * 5. Add tests and ensure the build passes
 */

function App() {
  return (
    <div style={{ padding: '40px', textAlign: 'center', color: '#636e72' }}>
      <h1>TaskFlow</h1>
      <p>React migration target — awaiting migration from AngularJS.</p>
      <p style={{ fontSize: '14px', marginTop: '20px' }}>
        Run the legacy app: <code>npx http-server legacy-app -p 3001</code>
      </p>
    </div>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
