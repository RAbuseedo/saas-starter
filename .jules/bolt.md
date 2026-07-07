# Bolt's Performance Journal

## 2026-04-23 - [Request Memoization in Next.js 15]
**Learning:** Foundational functions like `getUser()` and `verifyToken()` are called repeatedly across Layouts, Pages, and Middleware. In Next.js 15, `cookies()` is async, and every call to `getUser()` triggers a database query and JWT verification. React's `cache()` is the ideal tool for deduplicating these within a single request, but it is not available in Middleware (Edge Runtime).

**Action:** Implement a conditional `memoize` helper (`typeof cache === 'function' ? cache : fn => fn`) to apply request-level caching where supported while maintaining compatibility with the Edge Runtime.
