## 2026-04-07 - Request-level memoization with React 'cache'
**Learning:** In Next.js App Router, core data fetching functions like `getUser` are often called multiple times during a single request (e.g., in middleware, layouts, and page components). Without memoization, this leads to redundant JWT verifications and database queries.
**Action:** Use React's `cache` to wrap these core functions. This ensures that the expensive work is only performed once per request, significantly reducing database load and improving response times.
