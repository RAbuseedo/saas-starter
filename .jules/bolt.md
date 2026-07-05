## 2026-04-23 - [Request-level Memoization in Next.js 15]
**Learning:** React's `cache()` is essential for deduplicating database queries and expensive computations (like JWT verification) in Next.js 15 Server Components, but it's unavailable in the Edge Runtime (Middleware). A conditional helper allows unified logic across environments.
**Action:** Use `const memoize = typeof cache === 'function' ? cache : (fn) => fn;` when implementing shared server utilities that need request-scoped caching.

## 2026-04-23 - [Query Optimization Patterns]
**Learning:** Starting Drizzle queries from the specific join table (e.g., `teamMembers`) instead of the root table (e.g., `users`) when the root data isn't strictly needed reduces join depth and query complexity.
**Action:** Profile query paths and consider inverse lookups in many-to-many relationships to flatten DB operations.
