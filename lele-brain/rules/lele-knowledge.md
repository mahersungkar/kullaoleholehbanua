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

### [2026-05-08] Lesson: Administrative Profile UX & Identity
- **Context:** Implementing the "Change Password" feature requested from the admin header profile section.
- **Insight:** The "Profile" section in an admin dashboard is not just an identity badge; it's the primary gateway to security settings. Using a dedicated "Detail Page" for this (rather than just a modal) allows for a more expansive "Security Center" feel, accommodating multi-step flows like password verification, MFA, and profile avatar management without cluttering the main layout.
- **Actionable Rule:** Always make the profile identity section in the header a functional Link to a dedicated `/admin/profile` page. Use high-contrast "Super Admin" badges to reinforce authority and security hierarchy within the administrative UI.

### [2026-05-08] Lesson: Unified Supabase Schema Design
- **Context:** Designing the complete Supabase SQL schema to replace the mock DB.
- **Insight:** A robust E-commerce schema must not only contain standard entities (`products`, `categories`) but also explicitly define normalized tracking entities (`orders`, `order_items`), dynamic UI content (`site_content`, `banners`), and administrative profiles (`admin_profiles` tied to `auth.users`).
- **Actionable Rule:** When drafting SQL schemas for Supabase, immediately accompany tables with strict Row Level Security (RLS) policies that distinguish between public read access (for the frontend catalog) and authenticated admin access (for CRUD operations).

### [2026-05-08] Lesson: Native HTML5 Drag & Drop for Media Management
- **Context:** Implementing a "Media Manager" for admins to upload and manage images via drag-and-drop without heavy external libraries.
- **Insight:** Using `react-dropzone` or similar libraries can add unnecessary bundle size. Implementing native HTML5 `onDragOver`, `onDragLeave`, and `onDrop` combined with a hidden `<input type="file">` provides complete control over the UI state (e.g., highlighting the drop zone) while keeping the application lean and fast.
- **Actionable Rule:** Always build a centralized Media Gallery (`/admin/media`) that allows uploading, previewing, deleting, and copying URLs. This decouples image uploading from individual forms (Products, Banners), providing a cleaner "Single Source of Truth" for static assets.



