# Bolt's Performance Journal

## 2026-04-18 - Rationale for React 'cache' memoization
**Learning:** In Next.js App Router, multiple components (layouts, pages, and sub-components) often need access to the same data, such as the current user or team. Without memoization, functions like `getUser()` or `verifyToken()` may be executed multiple times in a single request lifecycle, leading to redundant database queries and CPU-intensive JWT verification.
**Impact:**
- `getUser()`: Reduced from 2+ DB queries to exactly 1 per dashboard request.
- `verifyToken()`: Reduced from 2+ JWT verifications to exactly 1 per authenticated request.
- Performance: Measurable reduction in TTFB and server-side CPU usage for authenticated routes.
**Action:** Use React's `cache()` function to memoize data-fetching and authentication-related functions. This ensures that these expensive operations are only performed once per request, significantly improving server-side performance without changing the API of the functions.

## Bolt's Philosophy
- Speed is a feature
- Every millisecond counts
- Measure first, optimize second
- Don't sacrifice readability for micro-optimizations
