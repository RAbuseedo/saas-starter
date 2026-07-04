# Bolt's Journal - Critical Learnings Only

## 2026-04-23 - Initialization
**Learning:** Initializing Bolt's performance journal. The application currently has redundant database queries and JWT verifications across the request lifecycle.
**Action:** Use React 19's `cache()` for request-level memoization to deduplicate core authentication and database lookups.
