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

### [2026-05-08] Lesson: Lightweight Client-Side Supabase Auth
- **Context:** Implementing admin login and password change functionality using Supabase Auth.
- **Insight:** When `@supabase/ssr` or robust server-side auth is absent in a Next.js App Router setup, creating a dedicated `AuthGuard` client component is a lightweight and effective way to protect admin routes without the complexity of parsing cookies manually in Next.js middleware. Furthermore, `supabase.auth.updateUser` simplifies password changing by eliminating the need to re-validate the current password manually if the active session is valid.
- **Actionable Rule:** Use an `AuthGuard` wrapper at the Layout level (`app/admin/layout.tsx`) combined with a dedicated `/login` page to create an impenetrable, self-contained administrative zone. Ensure password updates use standard Supabase APIs with user-friendly SweetAlert2 feedback for premium UI/UX.

### [2026-05-09] Lesson: Mobile-First Search Interaction & State Mutuality
- **Context:** Fixing non-responsive search functionality and conflicting mobile menu icons.
- **Insight:** On mobile, a search icon shouldn't just change state; it must immediately provide a dedicated input field (the "Search Bar") that overlays or expands within the header. Furthermore, having multiple toggleable UI elements (Search, Menu) requires "State Mutuality" — opening one must automatically close the other to prevent visual clutter (like multiple "X" icons) and layout breakage.
- **Actionable Rule:** When designing mobile headers with multiple actions, always implement a "State Mutuality" pattern where opening one drawer/panel closes others. The mobile search results panel should include a dedicated input field and popular category shortcuts to minimize user friction.

### QA Scripting & Next.js Image Component
- **Lesson**: Automated QA scripts that inject mock images (e.g., http://test.com) into database tables can crash Next.js frontends using 
ext/image if the domains are not whitelisted. Always ensure QA scripts clean up their artifacts or use whitelisted domain placeholders.
- **Action**: Cleaned up 	est.com entries and added Supabase Storage hostname to 
ext.config.mjs remotePatterns.

### Next.js HMR & Context Resilience
- **Lesson**: During Next.js Fast Refresh (HMR), React Context instances can temporarily detach, causing \useContext\ to return \undefined\ and crashing the app if it throws. 
- **Action**: Always provide a safe fallback object in custom context hooks (e.g., \useCart\) instead of immediately throwing an error, to ensure UI resilience during development reloads.

### Next.js External Image Fallback
- **Lesson**: When adding dummy/fallback images from external sources (e.g., Unsplash) to prevent layout breakages when DB fields are empty, you MUST simultaneously whitelist that domain in `next.config.mjs` under `images.remotePatterns`. Failure to do so will cause Next.js `<Image>` to throw a fatal runtime error (`Invalid src prop`).

### CRUD Synchronization & Real-time UI Update
- **Lesson**: When building admin dashboards for site content management, "Delete" operations (like clearing an image) must provide immediate visual feedback in the UI *before* the save action is committed. Using a dedicated "Trash" icon that resets the state variable to an empty string, combined with a clear "Kosong" (Empty) placeholder, ensures the admin understands exactly what will happen on the frontend.
- **Actionable Rule**: Always implement a confirmation dialog (e.g., SweetAlert2) for delete actions, even if they only affect local state. This prevents accidental data loss and provides the "validation" and professional feedback users expect in a premium dashboard.

### API Data Consistency & Fallbacks
- **Lesson**: Mismatched database keys between the admin dashboard (e.g., `wagroup_section`) and the frontend (e.g., `whatsapp_group_section`) create "invisible" data bugs where content exists in the DB but doesn't show up in the admin UI. 
- **Actionable Rule**: Always maintain a single source of truth for database keys, ideally in a shared types file or constants file. Ensure the admin `useState` initial values match the frontend's hardcoded fallbacks so that the admin always sees what the user sees, even before the first database save.

### [2026-05-10] Lesson: Backend Hardening with Zod & Middleware
- **Context:** Performing a security pentest and hardening for the Kulla Marketplace.
- **Insight:** Client-side only auth (AuthGuard) is insufficient for production; server-side `middleware.ts` is mandatory to prevent unauthorized layout rendering. Furthermore, using `supabaseAdmin` in API routes bypasses RLS, creating a critical vulnerability if input isn't sanitized. **Mass Assignment** is a major risk when spreading raw request bodies directly into database queries.
- **Actionable Rule:** Always implement Zod schemas for every POST/PATCH/PUT API endpoint to enforce strict data types and pick only allowed fields (Mass Assignment protection). Implement `middleware.ts` to enforce server-side redirects for protected routes, ensuring the UI layer is never even reached by unauthorized requests. Use `typeof window !== 'undefined'` checks in sensitive server-side utility files to prevent accidental inclusion in client-side bundles.

### [2026-05-10] Lesson: Favicon & Search Visibility (Google)
- **Context:** User requested logo to be used as favicon to appear in Google search results.
- **Insight:** Boilerplates often include generic pple-icon.png and avicon.ico which act as placeholders. Google Search prefers a 1:1 square icon (multiple of 48px). Using a rectangular logo as a favicon results in poor visibility.
- **Actionable Rule:** Always purge placeholder icons from public/ and pp/ metadata. If only a rectangular logo is available, advise the user to provide a square " mark\ for optimal search engine display. For Next.js App Router, defining icons in layout.tsx metadata is the standard way to ensure correct <link> tags are generated.
- **Insight:** Boilerplates often include generic  pple-icon.png and avicon.ico which act as placeholders. Google Search prefers a 1:1 square icon (multiple of 48px). Using a rectangular logo as a favicon results in poor visibility.
- **Actionable Rule:** Always purge placeholder icons from public/ and  pp/ metadata. If only a rectangular logo is available, advise the user to provide a square " mark\ for optimal search engine display. For Next.js App Router, defining icons in layout.tsx metadata is the standard way to ensure correct <link> tags are generated.

### [2026-05-10] Lesson: Middleware vs LocalStorage Auth
- **Context:** Middleware failed to allow access to admin even after successful login.
- **Insight:** Next.js Middleware (Edge/Server) CANNOT read LocalStorage. If the Supabase client is not using cookies (default behavior of supabase-js), middleware-based auth redirects will fail even if the user is logged in on the client.
- **Actionable Rule:** Never implement mandatory server-side redirects in Middleware unless the authentication system is explicitly configured to use Cookies (e.g., using @supabase/ssr). For LocalStorage-only setups, rely on client-side AuthGuard components for UI protection.

### [2026-05-11] Lesson: Vercel Data Sync & Visual Hardening
- **Context:** Resolving deployment inconsistencies and "empty state" aesthetic issues.
- **Automatic Base URL Detection**: Di Next.js 15, penentuan `baseUrl` untuk fetching server-side harus mendukung `process.env.VERCEL_URL` secara eksplisit agar sinkronisasi data API tetap jalan saat proses build atau SSR di cloud environment tanpa manual setting.
- **Premium Fallback Strategy**: Jangan pernah membiarkan komponen strategis (Hero/Pesona/Curated) kosong atau menggunakan gambar dummy generik (sepatu/es krim) jika data DB belum siap. Gunakan visual berkualitas tinggi yang relevan dengan niche (Banua Theme) sebagai fallback di level kode untuk menjaga "WOW Factor" sejak detik pertama deploy.
- **Environment Refresh**: Ingatkan user bahwa penambahan Environment Variables di Vercel selalu membutuhkan "Redeploy" manual agar variabel tersebut ter-inject ke dalam proses build aplikasi.

### [2026-05-11] Lesson: Lockfile Conflicts & Layout Resilience
- **Context:** Resolving fatal client-side crashes and slow API performance in a multi-lockfile environment.
- **Insight:** Next.js can misidentify the workspace root if a `package-lock.json` exists in a parent directory (e.g., the User folder). This leads to `TypeError: Cannot read properties of undefined (reading 'call')` and extreme API latency. Furthermore, font-loading variables in `layout.tsx` can be `undefined` during hydration if the build context is unstable.

### [2026-05-14] Lesson: Protected Entity Management & Tree Structuring
- **Context:** Implementing category & sub-category CRUD while protecting mandatory business categories.
- **Insight:** Business-critical data (e.g., standard categories like "Fashion") must be protected at both UI and API levels. Using an `is_fixed` flag in the database allows the UI to disable destructive actions (Delete/Edit) while the API provides the final line of defense by rejecting requests for protected IDs. For hierarchical data (Sub-categories), converting flat database arrays into a nested "Tree" structure using `useMemo` is essential for clean, recursive rendering in the UI.
- **Actionable Rule:** Always implement "Double-Lock" protection for mandatory entities: (1) UI-level disabling of action buttons and (2) API-level validation of the `is_fixed` flag. For nested lists, use recursive components (like `CategoryRow`) to handle arbitrary depth without code duplication.

### [2026-05-14] Lesson: Conditional Form Fields & External Media Links
- **Context:** Adding "Promo Toggle" and "Video Toggle" to the product management form.
- **Insight:** User interfaces for data entry should be progressive. Hiding advanced fields (like `promo_price` or `video_url`) behind a checkbox reduces cognitive load and prevents accidental data entry. For external media like YouTube, providing a clear "Watch Video" section in the frontend with a brand-consistent icon (e.g., YouTube Red) improves trust and engagement without the performance overhead of embedding an iframe by default.
- **Actionable Rule:** Use Boolean state toggles (e.g., `hasVideo`) to conditionally render form fields. Ensure backend validation (Zod) allows these fields to be `null` if the toggle is off. In the frontend, use `whitespace-pre-line` for detail fields to preserve line breaks entered in textareas.

### [2026-05-14] Lesson: Search Engine Dominance & Domain Targeting
- **Context:** Optimizing for #1 Google rank for specific regional keywords ("Berlian Martapura").
- **Insight:** Technical SEO setup (Sitemap, Metadata, JSON-LD) is the foundation, but "Domain Mutuality" is critical. Updating the `metadataBase` and `sitemap.ts` to reflect the actual production domain (`kullaoleholehbanua.com`) instead of development URLs ensures Google indexes the correct canonical version. Furthermore, embedding targeted keywords directly into the `Metadata` interface's `title.default` and `keywords` array is the fastest way to signal relevance to crawlers.
- **Actionable Rule:** Always sync `metadataBase` in `layout.tsx` and `baseUrl` in `sitemap.ts` with the client's final production domain. Use high-intent regional keywords in the primary title tag to capture niche search volume.

### [2026-05-16] Lesson: Visual Sub-Category Navigation (Adidas Pattern)
- **Context:** Implementing hierarchical navigation for snack categories (e.g., Amplang).
- **Insight:** Text-based chips or breadcrumbs are functional but lack the "premium" feel required for a high-end marketplace. Adopting the "Adidas Pattern"—horizontal scrollable cards with high-quality category-specific imagery—bridges the gap between navigation and product discovery. Using AI to generate custom, niche-specific brand assets (like "Premium Amplang Photo") ensures the design feels bespoke and high-value even before the user uploads their own data.
- **Actionable Rule:** For category-heavy catalogs, always prioritize a "Visual Showcase" above the product grid. Use `grayscale` transitions and subtle `framer-motion` entries to create a "living" interface. Ensure the component supports "State Mutuality" where clicking a sub-category maintains the context of the parent category while filtering specific results.

### [2026-05-16] Lesson: Strict Dependency Verification
- **Context:** Encountered "Module not found" error for `framer-motion` after introducing it in a new component.
- **Insight:** Senior developers must never assume a library is present just because it's standard. Always verify `package.json` before importing new external packages.
- **Actionable Rule:** Before adding code that depends on a new library, check `package.json`. If missing, install it immediately or provide clear instructions/automated installation scripts to prevent build breaks for the "Bos".

### [2026-05-17] Lesson: Instantly Rendered Client-Side Navigation
- **Context:** Fix visual delay and layout shift in the main header navigation menu on page load or relog.
- **Insight:** Relying strictly on client-side asynchronous fetches (`useEffect`) to populate primary layout states (like Navbar links) causes a jarring delay and layout shift (CLS) for users on initial load or reload. By pre-populating client-side `useState` with hardcoded static defaults that mirror the actual database schema, the navigation bar renders 100% instantly during Server-Side Rendering (SSR) and client-side hydration. Subsequent database updates from the `useEffect` sync changes seamlessly in the background without layout jumps.
- **Actionable Rule:** For crucial above-the-fold components (like Header/Navbar), always initialize `useState` with static defaults/skeletons instead of empty arrays (`[]`). This ensures a 0ms loading sensation and supreme UX.

### [2026-05-17] Lesson: Next.js Cache Collisions & Deprecated APIs
- **Context:** Resolving `ENOENT: no such file or directory, open 'routes-manifest.json'` and `source.unsplash.com` upstream errors.
- **Insight:** 
  1. Next.js can experience cache collisions in the `.next` directory when switching between production build (`next build`) and hot-reload dev server (`next dev`). This causes Webpack chunk mismatches (e.g., `Cannot find module './331.js'`) and missing routing manifests. The absolute cure is running a clean sweep of the `.next` cache directory.
  2. The `source.unsplash.com` API has been officially deprecated and returns sporadic 503 errors, causing Next.js image optimization streams to crash.
- **Actionable Rule:** Always clear `.next` cache (`Remove-Item -Recurse -Force .next` on Windows / `rm -rf .next` on Unix) if Webpack chunk errors surface in dev mode. Never use the deprecated `source.unsplash.com` domain for fallbacks; transition entirely to direct, stable `images.unsplash.com` source paths.

### [2026-05-17] Lesson: Context-Rich Admin Order Management
- **Context:** Implementing dynamic order status updates (pending, processing, completed, cancelled) in both dashboard overview and detail log management screens.
- **Insight:** Admins require frictionless control. Forcing them to navigate to a separate detail page just to change a simple state (like order status) introduces unnecessary page loads. By converting static state badges into visually premium, colored interactive dropdown select elements that trigger asynchronous backend PATCH API calls with instant local state updates and elegant feedback toasts, we achieve maximum user productivity. Furthermore, implementing this in both the "Dashboard Overview" and the "Orders" page provides supreme context mutuality.
- **Actionable Rule:** Upgrade static status badges in admin panels to interactive, color-coded custom dropdown triggers. Back this up with immediate optimistic state updates and toast confirmations to keep the panel fast and fluid.

### [2026-05-17] Lesson: Elegant Branded Non-Image Alternatives & Pill Chips
- **Context:** Removing out-of-context placeholder images and transitioning the subcategory selection cards to a clean, image-free, horizontal scrollable text-pill selector.
- **Insight:** While large category card grids with images look premium when high-quality assets are readily available, having massive card rows for both subcategories and products right on top of each other creates visual clutter and high cognitive load (especially on mobile devices). Transitioning these subcategory selectors to sleek, responsive, scrollable horizontal **pill chips/badges** (solid brand emerald `bg-kulla-emerald-800` for active, clean white with border for inactive) solves this gracefully. It takes up negligible vertical screen space, completely removes asset dependency, and keeps the focus 100% on the product catalog grid itself.
- **Actionable Rule:** Use sleek, custom-designed horizontal scrollable text pills (`bg-kulla-emerald-800` active, border-gray inactive) for catalog filtering rows to keep the screen breathing, eliminate empty-image dependency, and offer a premium touch-friendly mobile experience.

### [2026-05-30] Lesson: Flexbox Minimum Width & Viewport Scroll Locks
- **Context:** Resolving mobile horizontal layout overflow ("can be dragged horizontally") on Next.js catalog search and filter layouts.
- **Insight:** Flexbox items (such as horizontal category rows or filter chips using `overflow-x-auto`) will expand past their parent boundaries on small mobile viewports if the parent containers do not have explicit containment rules. By default, flex items have `min-width: auto`, allowing their content size to stretch their parent width instead of clipping/scrolling. Using a combination of `w-full max-w-full overflow-hidden` and `min-w-0` on the parent containers prevents layout expansion. In addition, adding a global `html, body { max-width: 100%; overflow-x: hidden; }` styling safeguard protects the mobile viewport from micro-overflow artifacts across all pages.
- **Actionable Rule:** Always lock mobile viewport widths by applying horizontal overflow locks to the root html/body layouts. Ensure any horizontal scrolling element is wrapped in a flex parent that has `min-w-0` and `overflow-hidden` constraints to prevent viewport stretching.

### [2026-05-30] Lesson: Hiding Off-Screen Translated Elements
- **Context:** Mobile drawer layout translated to the right (`translate-x-full`) was still causing horizontal scroll capability on mobile devices.
- **Insight:** When using CSS transitions with `translate-x` to slide elements off-screen, the elements are still technically present in the viewport rendering space. On certain mobile browsers, this causes the layout engine to allow horizontal swiping/dragging to reveal the hidden panel. Applying `invisible` and `pointer-events-none` when the menu is closed removes the element from rendering calculations and touch targets, preventing viewport overflow while allowing smooth CSS transitions to trigger.
- **Actionable Rule:** Always hide off-screen menus using `invisible pointer-events-none` when they are closed to prevent mobile browsers from adding horizontal scrollbars. Applies to both right-translating drawers (storefront header) and left-translating drawers (admin sidebar).

### [2026-08-22] Lesson: Dynamic Sub-category Mapping via Product Badges & Robust Image Parser
- **Context:** Resolving dynamic sub-category filtering issues where main category is set to 'Snack' and sub-categories are mapped using product 'Badge Khusus', and fixing gallery photos not appearing on product details.
- **Insight:** When using a product's text 'badge' field to dynamically map it to sub-categories, the query filter on the catalog page must match the product's badge case-insensitively against the target category's names. Additionally, in Supabase tables, JSON or text array fields (like `images`) can return either stringified JSON or raw arrays depending on database and driver states. A robust, multi-level type parser is required in both the server data-access layer and API routes to ensure the UI components consistently receive a clean `string[]` array.
- **Actionable Rule:** Always implement defensive type parsing (`Array.isArray()` and `JSON.parse()` fallbacks) at the edge (data layer & API GET routes) for array columns to prevent UI gallery crashes. When using badges as dynamic tags/subcategories, ensure catalog filtering functions check both the database parent `category_id` and the text `badge` against target categories.

