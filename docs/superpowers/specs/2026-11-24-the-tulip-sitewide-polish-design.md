# The Tulip Weddings sitewide polish

## Intent
Refine the existing marketing site so it feels composed, elegant, locally grounded, and trustworthy across desktop and mobile. Make package, venue, and contact information easier for couples and their families to compare, then guide visitors toward WhatsApp.

## Goals
- Preserve The Tulip Weddings' current identity: warm, premium, approachable, Malay-first, and recognizable through its existing rose, ivory, charcoal, and serif-led palette.
- Establish consistent page headings, section spacing, buttons, navigation, cards, and image treatment across the shared shell and all routes.
- Remove generic template cues such as excessive rounded corners, stacked shadows, gratuitous pink gradients, repetitive icon cards, and decorative effects without a clear job.
- Refine awkward or repetitive marketing copy and capitalization while retaining the site's meaning and Malay voice.
- Improve responsive hierarchy, contrast, focus visibility, and touch targets.

## Non-goals
- No replacement visual world, logo, new sections, or major information-architecture change.
- No changes to prices, package inclusions, service coverage, ratings, testimonials, contact details, legal terms, or other factual claims.
- No changes to WhatsApp destinations, route behavior, forms, feeds, or other business functionality.

## Anti-goals
- Generic luxury language, Western editorial clichés, pink-gradient template styling, excess animation, and copy that promises more than the business currently states.
- Making every page or card visually identical when its content has a different purpose.

## Constraints
- Existing React, Vite, Tailwind CDN configuration, Lucide icons, Cormorant Garamond, Outfit, and local wedding photography.
- Marketing surface is Persuade mode; primary users are couples in Johor and family members comparing wedding services, often on mobile.
- Existing unstaged and untracked project work must be preserved; do not commit it as part of this task.

## Approaches
1. **Homepage-only polish:** refine the hero, package preview, and shared header/footer. Fastest and most visible, but leaves route-to-route inconsistency.
2. **Sitewide polish (selected):** retain the existing world, define a small shared set of visual rules, and apply it to shared components and all existing routes. Chosen by the user because the request prioritizes elegance and consistency.
3. **Full redesign:** replace the current visual world and composition. More freedom, but conflicts with the request to refine the existing site and risks replacing recognizable brand choices.

## Design direction
Use image-led wedding moments and restrained rose accents against warm light surfaces and charcoal text. Keep the existing serif for expressive headings and sans serif for readable interface copy, with consistent scale and line lengths. Reduce card decoration and standardize geometry, borders, and shadows. Keep one clear primary action per section and use straightforward Malay copy. Preserve existing content, factual claims, destinations, and behaviors.

## Remaining builder decisions
Choose exact spacing, type scales, responsive breakpoints, and component-level treatments from the existing implementation. Replace only non-factual filler or awkward phrasing; preserve or flag any copy whose meaning is uncertain.
