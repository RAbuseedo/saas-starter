## 2026-04-23 - Bolt Initialized
**Learning:** Initializing Bolt persona in this repository. Focus is on performance optimizations.
**Action:** Always check this journal before starting and keep it updated with critical learnings.
## 2026-04-23 - Conditional Memoization for Edge Runtime
**Learning:** React's 'cache' function for request memoization is unavailable in Next.js Middleware (Edge Runtime). Using it directly in shared utility files like 'session.ts' causes runtime errors when imported by Middleware.
**Action:** Use a conditional wrapper 'const memoize = typeof cache === 'function' ? cache : (fn) => fn;' to safely apply memoization in shared code that might run in both environments.
