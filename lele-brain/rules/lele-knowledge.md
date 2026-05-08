# Lele's Knowledge Base

## Lessons Learned

### [2026-05-02] Lesson: Vanilla JS Micro-Animations
- **Context:** Building the single-page prototype for "KULLA oleh-oleh banua".
- **Insight:** When constrained to avoid full web application frameworks (like React/Next.js) because the "Bos" requested a pure *design* rather than an *app*, using the native Intersection Observer API in Vanilla JS provides the required "WOW factor" (micro-animations on scroll) without violating performance budgets or adding bloated dependencies.
- **Actionable Rule:** Always implement `.fade-in-hidden` to `.fade-in-visible` state transitions using Intersection Observer for any vanilla HTML/CSS landing page to guarantee premium aesthetics and a "living UI" feel.

### [2026-05-05] Lesson: Shopee-Style Cart Selection & Grouping
- **Context:** Overhauling the cart page to support item selection and category grouping.
- **Insight:** For a complex cart with selection logic, managing `selectedIds` as a `Set` in local state provides O(1) lookup and simple toggle logic. Grouping items using `useMemo` is essential to prevent unnecessary re-computations on every render.
- **Actionable Rule:** When implementing category-based grouping, always ensure the group headers (category names) are functional links to improve "cross-selling" and navigation flow. Use a sticky summary panel for checkout to maintain visibility of the total price.

### [2026-05-08] Lesson: Dashboard Completeness (End-to-End Flow)
- **Context:** Resolving "lengkapi semua yang belum dilengkapi" request which surfaced missing admin UI for `Orders` despite existing `Orders` API.
- **Insight:** An e-commerce admin system must always mirror API endpoints with respective user interfaces. Even if an API endpoint like `/api/orders` exists and is used for dashboard overview stats, lacking a dedicated detail page (`/admin/orders`) creates an incomplete management experience.
- **Actionable Rule:** Always cross-reference available backend entities (e.g. Products, Categories, Banners, Orders) against the UI layout menu to guarantee end-to-end management capability without loose endpoints.



