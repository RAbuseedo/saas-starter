## 2026-04-23 - Request-level memoization in Next.js 15
**Learning:** React's `cache()` is essential for deduplicating database queries and JWT verifications across RootLayout, pages, and Server Actions within a single request. However, it is NOT available in Middleware (Edge Runtime).
**Action:** Use a conditional memoize helper: `const memoize = typeof cache === 'function' ? cache : (fn: any) => fn;` to ensure compatibility across all environments.

## 2026-04-23 - Function hoisting with memoization
**Learning:** Refactoring `export async function foo()` to `export const foo = memoize(async ()...)` removes function hoisting. If `foo` is called internally within the same file before its definition, it will cause a ReferenceError.
**Action:** Ensure memoized functions are defined before any internal calls in the same module.
