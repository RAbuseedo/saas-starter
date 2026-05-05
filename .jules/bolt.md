## 2026-04-23 - Request Memoization with React 'cache'
**Learning:** Next.js Server Components can perform multiple database lookups or CPU-intensive tasks (like JWT verification) for the same data across different components in a single request. Using React's 'cache' function allows us to deduplicate these operations within the request lifecycle.
**Action:** Wrap frequently called data-fetching or expensive utility functions (like auth verification) with 'cache' to ensure they only execute once per request.
