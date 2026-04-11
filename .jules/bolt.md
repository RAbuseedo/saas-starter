# Bolt's Performance Journal

## 2026-04-11 - Request-scoped memoization with React 'cache'
**Learning:** In Next.js App Router, core data fetching functions (like `getUser`) are often called in both `layout.tsx` (to populate providers) and individual `page.tsx` files (for route-specific logic). Without memoization, this leads to redundant JWT verifications and database queries within a single request.
**Action:** Use React's `cache` function to wrap core data fetching and authentication logic. This ensures that the operation is executed only once per request, significantly reducing database load and CPU time for JWT verification.
