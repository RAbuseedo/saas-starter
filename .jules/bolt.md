## 2024-12-19 - [Memoization of auth and DB queries]
**Learning:** Common queries like `getUser` and `verifyToken` are often called multiple times during a single request (e.g., in middleware, layout, and page). Using React's `cache` ensures these expensive operations are only performed once per request.
**Action:** Use React's `cache` for any server-side data fetching or computationally expensive operations that are likely to be repeated within a single request lifecycle in Next.js.
