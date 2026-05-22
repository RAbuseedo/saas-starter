## 2026-04-23 - [Request Memoization with React cache()]
**Learning:** React's `cache()` function is essential for deduplicating data fetching (DB queries, JWT verification) within a single request lifecycle in Next.js App Router. However, it's not available in the Edge Runtime (used by Middleware).
**Action:** Use a conditional wrapper `const iocache = typeof cache === 'function' ? cache : (fn) => fn` to enable memoization for Server Components/Actions while maintaining compatibility with Middleware.

## 2026-04-23 - [Function Hoisting with const and cache()]
**Learning:** Refactoring `async function` to `const name = cache(async ...)` removes function hoisting. If these functions are used within the same file (e.g., `getActivityLogs` calling `getUser`), the `const` definition must precede its usage.
**Action:** Always ensure memoized query functions are defined at the top of the file or before any internal calls to avoid "ReferenceError: Cannot access before initialization".
