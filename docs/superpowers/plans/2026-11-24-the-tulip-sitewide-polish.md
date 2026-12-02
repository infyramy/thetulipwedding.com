# The Tulip Weddings Sitewide Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refine The Tulip Weddings' existing marketing site into a consistent, elegant, trustworthy experience across mobile and desktop while preserving its identity and business content.

**Architecture:** Keep the current React/Vite/Tailwind CDN setup. Establish a small shared visual foundation in the existing Tailwind config and shared components, introduce one reusable image-led page hero for interior routes, then refine each route and shared marketing components in place. Preserve routes, actions, data, and factual claims.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CDN, Framer Motion, Lucide, Cormorant Garamond, Outfit.

**Spec:** `docs/superpowers/specs/2026-11-24-the-tulip-sitewide-polish-design.md`

## Global Constraints

- Preserve the current warm, premium, approachable, Malay-first identity and recognizable rose, ivory, charcoal, and serif-led palette.
- Keep existing factual claims, prices, package inclusions, testimonials, contact details, legal terms, WhatsApp destinations, route behavior, forms, and feeds intact.
- Use clear Malay copy; remove only non-factual filler or awkward phrasing without introducing new claims.
- Do not add sections, replace the visual world, or commit existing user changes.
- Check responsive hierarchy, contrast, focus visibility, and touch targets.

## Review Focus

- Long page titles and package names on narrow screens: confirm they wrap without clipping or displacing actions in the page-hero and card review steps.
- Missing or slow images in the hero and package cards: confirm readable contrast and stable image boxes in the hero and card review steps.
- Keyboard navigation and focus through desktop links, buttons, and the mobile menu: confirm visible focus and menu close behavior in the shared-shell review step.
- Long package inclusions and price values: confirm readable wrapping and aligned card actions in the package review step.
- Legal routes with no supplied hero photography: confirm the shared page hero remains coherent without an image in the interior-route review step.

---

### Task 1: Establish shared visual rules and controls

**Files:**
- Modify: `index.html` (Tailwind theme, global type and focus defaults)
- Modify: `components/Button.tsx`
- Modify: `components/Section.tsx`
- Modify: `components/Header.tsx`
- Modify: `components/Footer.tsx`

**Interfaces:**
- Consumes: existing `Button` variants/sizes, `Section` props, `NAV_LINKS`, social and contact constants.
- Produces: consistent button geometry and focus treatment; shared section spacing/surface colors; a readable fixed header and calm, consistent footer CTA.

- [ ] **Step 1: Define the site's restrained color, type, and spacing conventions** in `index.html`, retaining Cormorant Garamond and Outfit and using existing brand colors as semantic tokens.
- [ ] **Step 2: Apply the same control geometry, contrast, and visible focus states** to `components/Button.tsx`; keep all current variants and sizes.
- [ ] **Step 3: Align `Section`, `Header`, and `Footer`** to the shared conventions while preserving current responsive navigation, links, enquiry form, and feed states.
- [ ] **Step 4: Review the shared shell at wide and phone widths**, including keyboard focus, mobile-menu opening/closing, loading/error feed states, and footer form layout.

### Task 2: Standardize interior-page introductions

**Files:**
- Create: `components/PageHero.tsx`
- Modify: `pages/About.tsx`
- Modify: `pages/Bridal.tsx`
- Modify: `pages/Contact.tsx`
- Modify: `pages/Gallery.tsx`
- Modify: `pages/Hall.tsx`
- Modify: `pages/Packages.tsx`
- Modify: `pages/Vendors.tsx`
- Modify: `pages/PrivacyPolicy.tsx`
- Modify: `pages/TermsOfService.tsx`

**Interfaces:**
- Consumes: `title`, optional `description`, and optional local `image` props.
- Produces: one reusable, responsive interior-page hero without an eyebrow label. When `image` is absent, render a plain charcoal treatment with the same type hierarchy and contrast.

- [ ] **Step 1: Create `PageHero`** with a consistent image overlay, text measure, heading scale, top clearance for the fixed header, and image-free fallback.
- [ ] **Step 2: Replace duplicate hero markup** in the seven marketing routes with `PageHero`, retaining their current titles, descriptions, imagery, and content order.
- [ ] **Step 3: Apply the image-free variant** to privacy and terms pages; keep all legal wording unchanged.
- [ ] **Step 4: Review all nine route introductions** at phone and wide widths, including long titles and the no-image fallback.

### Task 3: Refine homepage composition and package presentation

**Files:**
- Modify: `components/Hero.tsx`
- Modify: `pages/Home.tsx`
- Modify: `pages/Packages.tsx` (package cards render here; `components/PackageCard.tsx` is currently unused)
- Modify: `components/HallCard.tsx`

**Interfaces:**
- Consumes: existing hero images, `summaryPackages`, package and hall data, and current WhatsApp links.
- Produces: calmer homepage hierarchy and consistent photo-led package/venue cards with legible details and clear primary actions.

- [ ] **Step 1: Refine the homepage hero** for contrast, headline hierarchy, readable Malay subheading, and stable image presentation; retain current copy meaning and both destinations.
- [ ] **Step 2: Simplify the homepage service and package previews** in `pages/Home.tsx`; use consistent card surfaces, restrained rose emphasis, and clear action hierarchy without changing package data.
- [ ] **Step 3: Align package and hall card geometry, type, badges, and button treatment** in `pages/Packages.tsx` and `HallCard.tsx` without changing their displayed claims or WhatsApp destinations.
- [ ] **Step 4: Review card wrapping** for long titles, prices, and inclusion lists at phone and wide widths; verify the homepage hero and cards use available images cleanly.

### Task 4: Finish route-level consistency and review

**Files:**
- Review and modify as needed: `pages/Home.tsx`, `pages/About.tsx`, `pages/Packages.tsx`, `pages/Bridal.tsx`, `pages/Hall.tsx`, `pages/Gallery.tsx`, `pages/Vendors.tsx`, `pages/Contact.tsx`, `pages/PrivacyPolicy.tsx`, `pages/TermsOfService.tsx`
- Review and modify as needed: `components/FAQ.tsx`, `components/ContactForm.tsx`, `components/GalleryGrid.tsx`, `components/TestimonialSlider.tsx`, `components/Map.tsx`

- [ ] **Step 1: Normalize non-factual labels and awkward filler** across route components, keeping the Malay voice and every business claim intact.
- [ ] **Step 2: Review page rhythm, buttons, image treatment, and text hierarchy** across home, about, packages, bridal, hall, gallery, vendors, contact, privacy, and terms.
- [ ] **Step 3: Run `npm run build`** and resolve any build errors caused by this pass.
- [ ] **Step 4: Review the rendered site in the browser at phone and desktop widths**, check primary navigation and WhatsApp links, and run the Impeccable detector once over changed UI files.
- [ ] **Step 5: Review the final diff** to confirm no factual claims, user changes, or unrelated files were altered.
