# Bolt's Performance Journal ⚡

## Philosophy
- Speed is a feature.
- Every millisecond counts.
- Measure first, optimize second.
- Don't sacrifice readability for micro-optimizations.

## 2026-04-23 - Request Memoization with React cache()
**Learning:** React's `cache()` function allows for deduplicating expensive operations (like database queries and JWT verifications) within a single server-side request lifecycle. This is particularly useful in Next.js App Router where multiple components or layouts might need the same user data.

**Action:** Implement `cache()` for `getUser`, `getUserWithTeam`, `getTeamForUser`, and `verifyToken` to minimize redundant work and database load during page renders.
