# Bolt's Performance Journal

## 2026-04-23 - Request-level memoization with React 'cache'

**Learning:** Foundational functions like `getUser()` are often called in both Layouts and Pages (or multiple server components) within a single request, leading to redundant database queries and JWT verifications. React's `cache()` is ideal for deduplicating these within the request lifecycle. However, `cache()` is not available in the Edge Runtime (Middleware).

**Action:** Use React's `cache()` to memoize core query and auth functions. For functions shared with Middleware (like `verifyToken`), use a conditional wrapper `(typeof cache === 'function' ? cache(fn) : fn)` to maintain compatibility. Also, be mindful that switching to `const` exports for memoization removes hoisting, so order functions correctly within the file.
