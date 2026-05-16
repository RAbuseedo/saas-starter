# Bolt's Performance Journal ⚡

## Philosophy
- Speed is a feature
- Every millisecond counts
- Measure first, optimize second
- Don't sacrifice readability for micro-optimizations

## 2026-04-23 - Request Memoization with React `cache()`
**Learning:** In Next.js App Router, foundational data fetching functions like `getUser()` are often called multiple times across layouts and pages. Without memoization, this leads to redundant database queries and CPU-intensive JWT verifications.
**Action:** Use React's `cache()` to deduplicate these calls within a single request lifecycle. Ensure functions are defined before use when switching to `const` declarations to avoid hoisting issues.
