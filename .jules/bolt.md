# Bolt's Performance Journal

## 2026-04-23 - [Hoisting with cache() and Request Memoization]
**Learning:** Refactoring exported `async function` to `const` variables (e.g., when wrapping with React's `cache()`) removes function hoisting. If a memoized function is used by another function within the same file (like `getUser` being used by `getActivityLogs`), it must be defined before that usage to avoid "ReferenceError: Cannot access '...' before initialization" during execution or type errors.
**Action:** Always place foundational memoized functions at the top of the file before they are consumed by other functions in the same module.

## 2026-04-23 - [Request Memoization in Next.js App Router]
**Learning:** In Next.js App Router, foundational data fetching functions like `getUser()` are often called across multiple components (Layouts, Pages, Metadata, etc.) within a single request. Without memoization, each call triggers a full database round-trip or session verification.
**Action:** Use React's `cache()` to wrap core database queries to ensure they are deduplicated and executed only once per request lifecycle, significantly reducing database load and response latency.
