## 2026-04-23 - [Request-level memoization in Next.js 15]
**Learning:** React's cache() is essential for deduplicating database queries and JWT verifications across Layouts and Pages in the App Router, but it's not available in the Edge Runtime (Middleware). Using a conditional wrapper allows for consistent developer experience and performance wins without breaking compatibility.
**Action:** Always wrap core data-fetching and auth functions in a conditional memoize helper when working with Next.js App Router projects that might use Edge Runtime.
