# Bolt's Performance Journal ⚡

## Philosophy
- Speed is a feature
- Every millisecond counts
- Measure first, optimize second
- Don't sacrifice readability for micro-optimizations

## Critical Learnings

### 2024-12-19 - Initializing Bolt Journal
**Learning:** Found that `lib/db/queries.ts` is missing request-scoped memoization. In Next.js, database queries should be wrapped in `cache` to avoid duplicate queries during a single request (e.g., when `getUser` is called in both layout and page).
**Action:** Implementing `cache` for `getUser`, `getUserWithTeam`, and `getTeamForUser`.
