## 2026-04-23 - Memoize Core Auth and DB Queries

**Learning:** Foundational functions like `getUser()` and `verifyToken()` are often called multiple times across layouts, pages, and server actions within a single request. React's `cache()` is the ideal tool for deduplicating these calls, reducing database load and CPU cycles spent on JWT verification. However, `cache()` is not available in the Next.js Edge Runtime (Middleware), necessitating a conditional wrapper to maintain compatibility.

**Action:** Wrap shared data-fetching and auth verification functions with React `cache()` for request-level memoization. Use a conditional check `(typeof cache === 'function' ? cache : (fn) => fn)` when the function is also used in Middleware to prevent runtime errors.
