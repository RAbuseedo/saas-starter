# Bolt's Performance Journal

## 2025-05-14 - Memoizing Data Fetching with React 'cache'
**Learning:** In Next.js App Router, database queries and authentication checks (like JWT verification) can be called multiple times across different components in a single request. Using React's `cache` deduplicates these calls, ensuring they run only once per request. However, refactoring `export async function` to `export const X = cache(...)` removes function hoisting, which can lead to runtime errors if the function is called internally before its definition in the same file.
**Action:** When applying `cache` to existing functions, ensure they are defined before any other functions that call them internally within the same module.
