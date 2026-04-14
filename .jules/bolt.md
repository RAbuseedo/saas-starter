# Bolt Performance Journal

## 2025-05-14 - Request-scoped caching and session refresh throttling

**Learning:** In Next.js App Router, multiple components and functions (middleware, layouts, server components, actions) often call the same data-fetching or verification logic (like `getUser`). Without request-scoped caching using React `cache`, this leads to redundant database queries and expensive JWT verifications. Additionally, re-signing session tokens on every request in middleware is an unnecessary CPU overhead.

**Action:** Wrap core user and team fetching functions with React's `cache` and implement a throttling mechanism in the middleware to only refresh the session token when it's nearing expiry.
