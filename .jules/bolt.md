## 2026-04-23 - Memoizing Auth and DB Queries with React cache
**Learning:** In Next.js App Router, multiple components and functions (like middleware, layouts, and pages) often need the same authentication data or core database records (e.g., current user, team info). Without memoization, this leads to redundant JWT verifications and database queries within a single request lifecycle. React's `cache` function is the standard way to memoize these expensive operations per-request.

**Action:** Always wrap core authentication (`verifyToken`) and frequently accessed database queries (`getUser`, `getUserWithTeam`, `getTeamForUser`) with React's `cache`. When refactoring these to `const` variables, ensure they are defined before any internal function calls to avoid TDZ issues.
