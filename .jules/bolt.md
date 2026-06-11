# Bolt's Performance Journal

This journal contains critical learnings about performance optimizations in this codebase.

## 2026-04-23 - Journal Initialization
**Learning:** Performance-obsessed culture established. Focus on measurable improvements while maintaining readability.
**Action:** Always measure first and document expected impact.

## 2026-04-23 - Shared Utilities and Server-Only APIs
**Learning:** Importing server-only APIs like React's `cache()` in a shared utility file (e.g., `lib/utils.ts`) that is also used by Client Components will cause build failures in Next.js.
**Action:** Keep server-only optimizations in server-only files or use the `server-only` package to prevent accidental inclusion in client bundles. For cross-runtime compatibility (Node.js vs. Edge), use conditional checks for runtime-specific APIs.
