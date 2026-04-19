# Bolt's Performance Journal

This journal contains critical learnings regarding performance optimizations in this codebase.

## 2026-04-18 - Journal Initialized
**Learning:** Performance is a feature. This journal will track high-impact, codebase-specific insights.
**Action:** Always measure before and after optimization.

## 2026-04-18 - Memoize core auth and DB queries
**Learning:** In Next.js App Router, core data-fetching functions like `getUser` and `verifyToken` are often called multiple times across the component tree (e.g., in `RootLayout` for providers and in page components for authorization). Without memoization, this leads to redundant database queries and repeated cryptographic operations for JWT verification within a single request.
**Action:** Use React's `cache` to memoize functions that perform expensive I/O or computations and are likely to be called multiple times per request. Ensure functions are refactored to `const` and properly ordered to avoid hoisting issues when using `cache`.
