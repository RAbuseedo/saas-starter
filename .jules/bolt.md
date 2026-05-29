# Bolt's Performance Journal

## 2026-04-23 - Strategy: Request-level memoization with React cache()
**Learning:** Foundational functions like `getUser()` are frequently called multiple times within a single request lifecycle (e.g., in RootLayout and then again in Pages or Server Action helpers). This leads to redundant database roundtrips and CPU-intensive JWT verifications. React's `cache()` provides an elegant way to deduplicate these operations within the App Router context.
**Action:** Wrap core data fetching and verification functions in `cache()` to ensure they only execute once per request. Use a conditional wrapper to maintain compatibility with the Edge Runtime where `cache()` might be unavailable.

## Bolt's Philosophy
- Speed is a feature
- Every millisecond counts
- Measure first, optimize second
- Don't sacrifice readability for micro-optimizations
