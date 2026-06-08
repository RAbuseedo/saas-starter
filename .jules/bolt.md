# Bolt's Performance Journal

## ⚡ Philosophy
- Speed is a feature
- Every millisecond counts
- Measure first, optimize second
- Don't sacrifice readability for micro-optimizations

## 2026-04-23 - [Plan: DB Indexes and Query Memoization]
**Learning:** Found that core database queries (`getUser`, `getTeamForUser`) and JWT verification are often called multiple times in a single request (e.g., in RootLayout and then again in Page or Server Actions). Also, foreign key columns lack explicit indexes, potentially slowing down joins as the dataset grows.
**Action:** Implement a conditional `memoize` helper to use React `cache()` where available, and add missing indexes to foreign keys in the schema.
