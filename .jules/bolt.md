# Bolt's Performance Journal

## 2026-04-18 - Initializing Bolt Journal
**Learning:** Initializing the journal for the performance-obsessed agent.
**Action:** Always document critical performance learnings here.

## 2026-04-18 - Memoization with React `cache` and Hoisting
**Learning:** Refactoring exported async functions to `const` variables (e.g., `export const getUser = cache(...)`) removes hoisting. This can break internal calls if the function is used before it is defined in the same file.
**Action:** Always ensure that memoized functions are defined before any internal calls within the same file, or use the `function` keyword if appropriate (though `cache` requires a wrapper).

## 2026-04-18 - Optimizing Joins in Activity Logs
**Learning:** Joining the `users` table in `getActivityLogs` is redundant when the user information is already available from the `getUser` call that authenticates the request.
**Action:** Fetch only the necessary logs and manually associate the user's name to avoid unnecessary database join overhead.
