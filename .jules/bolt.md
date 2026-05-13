## 2026-04-23 - Core Query Memoization
**Learning:** In Next.js App Router, core auth and database query functions (like `getUser`) are often called in both Layouts and Pages, leading to redundant database roundtrips and JWT verifications within a single request. React's `cache()` is the standard way to deduplicate these.
**Action:** Use `cache()` from 'react' to memoize these functions, ensuring compatibility with Edge Runtime where `cache()` might not be available (though for Server Components it always is).
