
## 2026-04-23 - [Request-level memoization with React 'cache']
**Learning:** Core functions like `getUser` and `verifyToken` are often called multiple times in a single request (e.g., in layouts and pages). Since React's `cache()` is not available in the Edge Runtime (Middleware), a conditional wrapper is needed for compatibility.
**Action:** Use `const requestCache = (fn) => (typeof cache === 'function' ? cache(fn) : fn);` to safely memoize data-fetching and auth functions across the App Router.
