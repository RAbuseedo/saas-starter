## 2026-04-23 - Memoizing auth and database queries with React cache

**Learning:** Core data-fetching functions like `getUser` and JWT verification `verifyToken` are frequently called multiple times within a single Next.js request lifecycle (e.g., in Middleware, Layout, and Page). Using React's `cache()` allows for request-memoization, eliminating redundant database hits and CPU-intensive crypto operations without changing the component-level API.

**Action:** Wrap shared server-side data-fetching and auth-verification functions in `cache()`. Be mindful of Next.js Middleware where `cache()` may not be available; use a conditional wrapper to ensure compatibility across both Edge and Node.js runtimes. Ensure `getUser` is defined before functions that depend on it in the same file to avoid hoisting issues when refactoring to `const` for `cache()`.
