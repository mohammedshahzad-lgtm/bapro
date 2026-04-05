# BA Pro - QA Audit Report

**Date**: 2026-04-05
**Auditor**: EvidenceQA
**Scope**: Full code-level audit of all source files in `/Users/shaz/bapro/src/`
**Files reviewed**: 44 source files (every `.ts` and `.tsx` file in the project)

---

## CRITICAL ISSUES

Issues that would cause runtime errors or broken functionality in production.

### C-1. No `/api/contact` route -- forms do not actually send data

**File**: Project-wide (missing `src/app/api/contact/route.ts`)
**Issue**: Both the `ContactForm` component and `ContactPageContent` component perform client-side validation only. When "Send Message" is clicked, they simply set `submitted = true` without making any API call. There is no API route at `/api/contact` (or anywhere else). Form submissions are silently discarded -- the user sees "Message sent" but nothing actually happens. This is a **critical production bug** that would result in lost leads.
**Fix**: Create `src/app/api/contact/route.ts` with a POST handler that:
1. Validates the incoming JSON body (name, email, message required)
2. Sends an email (via Resend, SendGrid, or similar) or stores the submission
3. Returns appropriate status codes (200 on success, 400 on validation error, 500 on server error)

Then update `ContactForm.tsx` (line 30-35) and `ContactPageContent.tsx` (line 19-26) to `fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })` instead of just setting state.

### C-2. `dark:` Tailwind prefix will not work -- theme uses `data-theme` attribute, not `dark` class

**File**: `src/components/Header.tsx`, line 26
**Issue**: The Header uses `dark:bg-[rgba(15,27,45,0.95)]` which relies on Tailwind's dark mode selector. However, the project's dark mode is implemented via a `data-theme="dark"` attribute on `<html>`, and there is no Tailwind v4 dark mode configuration (`darkMode: ['selector', '[data-theme="dark"]']` or equivalent `@custom-variant` in CSS). The `dark:` prefix defaults to `@media (prefers-color-scheme: dark)` which means:
- When a user manually selects dark theme via ThemeToggle, the header background won't change
- When a user selects light theme but their OS is dark, the header gets the dark background incorrectly
**Fix**: Add a custom variant in `globals.css` after the `@import "tailwindcss"` line:
```css
@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));
```
Or replace `dark:bg-[rgba(15,27,45,0.95)]` with an approach using CSS variables, consistent with the rest of the codebase. The simplest fix is to change line 26 to use inline variable-based styling:
```tsx
? "bg-[rgba(255,255,255,0.95)] [html[data-theme=dark]_&]:bg-[rgba(15,27,45,0.95)] backdrop-blur-[12px] shadow-sm"
```
Or better yet, just use a CSS variable for the header backdrop color and define it in both light/dark themes.

### C-3. Missing `/privacy`, `/terms`, and `/cookies` pages -- Footer links produce 404s

**File**: `src/components/Footer.tsx`, lines 111-114
**Issue**: The Footer renders links to `/privacy`, `/terms`, and `/cookies`, but none of these pages exist. Clicking any of these links will show the 404 page. For a consulting website, broken legal links are a serious trust issue and may violate GDPR requirements.
**Fix**: Create placeholder pages at:
- `src/app/privacy/page.tsx`
- `src/app/terms/page.tsx`
- `src/app/cookies/page.tsx`

Each should contain at minimum a proper H1, metadata, and placeholder content indicating the policy is being drafted.

### C-4. `public/` directory is completely empty -- no favicon, no OG image, no logo

**File**: `public/` directory
**Issue**: The `public/` directory contains zero files. However, the codebase references:
- `/og-image.jpg` in layout.tsx OpenGraph metadata (line 36)
- `/logo.png` in JsonLd.tsx organization schema (line 20, 64)
- `/placeholder-case-study-1.jpg` through `/placeholder-case-study-6.jpg` in data.ts
- `/placeholder-insight-1.jpg` through `/placeholder-insight-6.jpg` in data.ts
- `/placeholder-team-1.jpg` through `/placeholder-team-4.jpg` in data.ts
- `favicon.ico` is at `src/app/favicon.ico` (correct for App Router) but all other referenced assets are missing

These will produce 404s for social sharing previews (OG image) and broken schema.org markup (logo). The placeholder images in data.ts are not actually used by any `<img>` tags currently (SVG placeholders are rendered instead), so this is not visible but would break if real images were swapped in.
**Fix**: Add at minimum:
- `public/og-image.jpg` (1200x630 OG image)
- `public/logo.png` (for schema.org)

---

## HIGH PRIORITY

Issues that cause poor UX, accessibility failures, or SEO problems.

### H-1. `pt-30` is not a valid Tailwind v4 utility class -- HeroSection non-home variants have broken spacing

**File**: `src/components/HeroSection.tsx`, line 28
**Issue**: The class `pt-30` is used for non-home hero variants. Tailwind v4's default spacing scale does not include `30`. The valid scale goes: `...pt-24, pt-28, pt-32...`. The CSS custom property `--space-30: 7.5rem` is defined in globals.css but is NOT registered as a Tailwind theme token (the `@theme inline` block does not include spacing overrides). This means `pt-30` will be silently ignored, and the hero section on Services, Work, Insights, About pages will have no top padding, causing content to be hidden behind the fixed header.

However, the non-home pages also have `pt-[120px]` applied via the inner div (line 47), which provides the actual header clearance. So `pt-30` being broken is partially masked, but the `pb-16` on the section combined with the inner div's `pb-12` is the effective spacing. The `pt-30` on the outer section is dead/broken CSS.
**Fix**: Replace `pt-30` with `pt-[7.5rem]` (arbitrary value) or `pt-28` (closest standard value). Alternatively, register the spacing token in the `@theme inline` block:
```css
@theme inline {
  --spacing-30: 7.5rem;
  /* ... existing tokens ... */
}
```

### H-2. Header scrolled-state background is opaque white -- ignores dark mode CSS variables

**File**: `src/components/Header.tsx`, line 25-27
**Issue**: When scrolled, the header background is hardcoded to `bg-[rgba(255,255,255,0.95)]`. In dark mode (when `data-theme="dark"` is set), the header will still show a white background, creating a jarring visual mismatch against the dark page. The `dark:` prefix issue (C-2 above) makes this worse since even the `dark:` fallback won't work.
**Fix**: Use a CSS variable approach. In globals.css, define:
```css
:root { --color-header-bg: rgba(255,255,255,0.95); }
[data-theme="dark"] { --color-header-bg: rgba(15,27,45,0.95); }
```
Then use `bg-[var(--color-header-bg)]` in the Header.

### H-3. Mobile overlay hardcoded to dark background -- ignores user's theme preference

**File**: `src/components/Header.tsx`, line 122
**Issue**: The mobile navigation overlay is hardcoded to `bg-[#0F1B2D]` and all text is `text-white`. While this looks fine in light mode (overlay is dark), it means the mobile nav always looks the same regardless of theme choice. This is a design consistency issue rather than a bug, but the ThemeToggle rendered inside the overlay (line 128-129) uses `variant="dark"` which is appropriate -- however the label says `variant` but actually the prop value seems hardcoded.
**Fix**: This is an intentional design choice (dark overlay). No code change needed, but the team should confirm this is desired behavior.

### H-4. FeaturedCaseStudy heading uses `<h3>` instead of `<h2>` -- heading hierarchy violation

**File**: `src/components/FeaturedCaseStudy.tsx`, line 34
**Issue**: The featured case study section on the homepage uses `<h3>` for the case study title. The section label "Featured Case Study" is a `<span>`, and there is no `<h2>` in this section. This breaks heading hierarchy (goes from H2 in "What We Do" section to H3 here without an H2).
**Fix**: Change line 34 from `<h3>` to `<h2>`:
```tsx
<h2 className="font-serif text-[24px] md:text-[32px] font-bold text-[var(--color-primary)] mb-5 leading-snug">
```

### H-5. Footer and StatisticsBar hardcode dark background colors -- ignores theme system

**File**: `src/components/Footer.tsx`, line 19; `src/components/StatisticsBar.tsx`, line 31; `src/components/TestimonialBlock.tsx`, line 24; `src/app/insights/NewsletterSignup.tsx`, line 18; multiple other locations
**Issue**: Several components hardcode `bg-[#0F1B2D]` for dark sections. In the current light/dark theme system, `#0F1B2D` is the primary dark navy. In dark mode, since the page background is already `#0F1B2D`, these sections will have zero contrast with surrounding content -- they'll blend invisibly into the page.
**Fix**: For sections that are intentionally "dark accent" sections, they need a different treatment in dark mode. Options:
1. Use a slightly lighter/darker shade for dark mode: define `--color-section-dark: #0F1B2D` in light mode and `--color-section-dark: #0A1220` (darker) or `#1E3050` (lighter) in dark mode
2. Add border separators between sections in dark mode

### H-6. Insights detail page has no full article content -- placeholder text for all 6 posts

**File**: `src/app/insights/[slug]/page.tsx`, lines 67-93
**Issue**: Every insight detail page renders the same placeholder body text regardless of slug. The `InsightPost` interface only has `excerpt` -- no `content` field. Users who click "Read Article" will see the post's excerpt paragraph followed by identical boilerplate text on all 6 articles. This is expected for a scaffold but should be clearly flagged.
**Fix**: This is a known placeholder. Before production:
1. Add a `content` field to the `InsightPost` interface (or integrate a CMS)
2. Render post-specific content on detail pages

### H-7. No Careers page exists -- Footer links to `#`

**File**: `src/components/Footer.tsx`, line 62
**Issue**: The "Careers" link in the footer points to `#`, which scrolls the user to the top of the page. This is confusing UX.
**Fix**: Either create a `/careers` page or remove the Careers link from the footer until the page exists. At minimum, change the link to be visually distinguished as "Coming Soon" or remove it entirely.

---

## MEDIUM PRIORITY

Code quality issues, missing features, inconsistencies.

### M-1. Duplicate form validation logic in ContactForm and ContactPageContent

**File**: `src/components/ContactForm.tsx`, lines 21-28; `src/app/contact/ContactPageContent.tsx`, lines 10-17
**Issue**: The validation logic (name required, email required + regex, message required) is duplicated verbatim between these two components. The `ContactForm` component is used on service detail pages, while `ContactPageContent` is used on the contact page. This violates DRY and means bug fixes must be applied in two places.
**Fix**: Extract a shared `validateContactForm` function into `src/lib/validation.ts` and import it in both components. Or better, refactor `ContactPageContent` to use the `ContactForm` component.

### M-2. LinkedIn links all point to `#` -- non-functional social links

**File**: `src/lib/data.ts`, lines 434-438; `src/components/Footer.tsx`, line 89; `src/app/contact/ContactPageContent.tsx`, line 51
**Issue**: All team member LinkedIn links are `"#"`, the footer LinkedIn link is `"#"`, and the contact page LinkedIn link is `"#"`. These are all non-functional placeholder links.
**Fix**: Replace with actual LinkedIn URLs before production, or hide the LinkedIn icons/links until real URLs are available.

### M-3. Calendly link is a placeholder `#` -- misleading CTA

**File**: `src/components/ContactForm.tsx`, line 167; `src/app/contact/ContactPageContent.tsx`, lines 174-178
**Issue**: "Book via Calendly" links point to `#`. The contact page has a "Calendly widget placeholder" section. Both will confuse users expecting to schedule a call.
**Fix**: Either integrate Calendly or remove these elements until integration is ready.

### M-4. Client logos are just text strings -- no actual logo images

**File**: `src/lib/data.ts`, lines 496-505; `src/components/ClientLogoBar.tsx`
**Issue**: The "Trusted by teams at" section renders text names (TechCorp, FinanceHub, etc.) in plain spans. These are placeholder names for fictional companies. There are no actual client logos.
**Fix**: Before production, replace with actual client logos (SVGs preferred) or remove the section if there are no real clients to display yet.

### M-5. `InsightCard` accepts `image` prop but never uses it

**File**: `src/components/InsightCard.tsx`, lines 8, 12-18
**Issue**: The `InsightCardProps` interface includes `image: string` and the component destructures it in the function signature, but the `image` parameter is never used in the JSX (an SVG placeholder is rendered instead). This is dead prop passing.
**Fix**: Either use the `image` prop with `next/image` for actual images, or remove it from the interface if placeholder SVGs are intentional. The fact that `image` is destructured but unused should trigger a TypeScript/ESLint warning depending on config.

### M-6. `CaseStudyCard` accepts `image` prop but never uses it

**File**: `src/components/CaseStudyCard.tsx`, lines 8-9, 11-16
**Issue**: Same as M-5. The `image` prop is in the interface and passed by callers, but never rendered. Note that `image` is even marked optional (`image?: string`) in the interface but is always provided by callers via the data.
**Fix**: Same as M-5.

### M-7. Contact form JSON-LD has placeholder phone number

**File**: `src/app/contact/page.tsx`, line 25
**Issue**: The ContactPage JSON-LD schema includes `"telephone": "+44 xxx xxx xxxx"` which is a placeholder. Search engines will index this invalid phone number.
**Fix**: Replace with actual phone number or remove the `telephone` field from the schema until a real number is available.

### M-8. `ServiceIcon` uses `role="img"` with a generic `aria-label`

**File**: `src/components/ServiceIcon.tsx`, line 55
**Issue**: The wrapper `<span>` has `role="img" aria-label={name}` where `name` is the icon identifier like "clipboard-check" or "arrows-spin". These are not meaningful labels for screen readers. A screen reader would announce "image: clipboard-check" which is unhelpful.
**Fix**: Either make the icons decorative (`aria-hidden="true"`) since they're always accompanied by text labels, or provide human-readable aria-labels like "Requirements checklist icon".

### M-9. `@theme inline` creates circular variable references

**File**: `src/app/globals.css`, lines 75-93
**Issue**: The `@theme inline` block defines Tailwind theme tokens that reference CSS custom properties with the same names:
```css
--color-primary: var(--color-primary);
```
This creates a self-referencing variable. In Tailwind v4, `@theme inline` tokens create new Tailwind utility mappings. The CSS custom property `--color-primary` defined in `:root` and the Tailwind theme token `--color-primary` are in different scopes, so this should technically work (the theme token reads the already-defined CSS variable). However, this is fragile and confusing -- if someone uses `bg-primary` it will resolve to `var(--color-primary)` which resolves to... `var(--color-primary)` (the Tailwind token), potentially creating an infinite loop in some browsers.
**Fix**: Verify this works correctly in the production build. If it doesn't, rename either the CSS custom properties or the Tailwind tokens to avoid ambiguity. For example:
```css
:root { --bp-primary: #0F1B2D; }
@theme inline { --color-primary: var(--bp-primary); }
```

### M-10. No loading states on any form submissions

**File**: `src/components/ContactForm.tsx`; `src/app/contact/ContactPageContent.tsx`; `src/components/Footer.tsx`; `src/app/insights/NewsletterSignup.tsx`
**Issue**: None of the forms show a loading/submitting state. When an API route is eventually connected, users will have no feedback that their submission is being processed. The button should be disabled and show a spinner during submission.
**Fix**: Add a `submitting` state to each form component:
```tsx
const [submitting, setSubmitting] = useState(false);
```
Disable the submit button and show a loading indicator while `submitting` is true.

### M-11. Newsletter forms (Footer, NewsletterSignup) don't actually subscribe anyone

**File**: `src/components/Footer.tsx`, lines 10-14; `src/app/insights/NewsletterSignup.tsx`, lines 9-13
**Issue**: Both newsletter forms just set a state flag. No data is sent anywhere. Users see "Thanks for subscribing!" but their email is discarded.
**Fix**: Create an API route or integrate with an email service (Mailchimp, ConvertKit, etc.) to actually handle subscriptions.

### M-12. The `grayscale-[30%]` arbitrary value syntax may not work in Tailwind v4

**File**: `src/app/about/page.tsx`, line 53
**Issue**: Tailwind v4's `grayscale` utility accepts `grayscale` (100%) and `grayscale-0` (0%). The arbitrary value syntax `grayscale-[30%]` should work as `grayscale-[0.3]` in Tailwind v4 (it expects a decimal, not a percentage).
**Fix**: Change `grayscale-[30%]` to `grayscale-[0.3]` or use `grayscale-[30%]` and verify it compiles correctly. Test the build output.

---

## LOW PRIORITY

Nice-to-haves, polish items, and minor improvements.

### L-1. No `robots.txt` or `sitemap.xml` static files -- relies entirely on Next.js route handlers

**File**: `src/app/robots.ts`, `src/app/sitemap.ts`
**Issue**: These are implemented as Next.js route handlers (correct approach), but worth noting they generate at request time. For a static site, pre-generating during build would be more performant. This is not a bug -- just a note for optimization.
**Fix**: No change needed. The current approach is valid.

### L-2. `InsightsPreview` "View All" link only visible on sm+ screens

**File**: `src/app/InsightsPreview.tsx`, line 20
**Issue**: The "View All" link is `hidden sm:inline-flex`, with a mobile fallback at line 46-53. The mobile fallback text says "View All Insights" (different text). Minor inconsistency.
**Fix**: Make the text consistent: either both say "View All" or both say "View All Insights".

### L-3. `HeroSection` has redundant identical ternary branches

**File**: `src/components/HeroSection.tsx`, line 114
**Issue**: The secondary CTA color class has:
```tsx
isDark ? "text-[var(--color-accent)]" : "text-[var(--color-accent)]"
```
Both branches are identical, making the ternary pointless.
**Fix**: Simplify to just `"text-[var(--color-accent)]"`.

### L-4. Heading hierarchy on some inner pages could be improved

**File**: Various
**Issue**: Some pages have sections that jump heading levels. For example, case study detail pages go from H1 (title) to H2 (The Challenge, Our Approach, Results) which is correct, but the "More Case Studies" section also uses H2, making it 5+ H2s on one page. This is technically valid HTML but could be improved semantically.
**Fix**: No change strictly required, but consider using `<h3>` for less important section headings.

### L-5. FAQAccordion uses array index as key

**File**: `src/components/FAQAccordion.tsx`, line 68-75
**Issue**: The accordion items use `key={i}` (array index) instead of a stable identifier. Since FAQ items are static and never reorder, this is fine in practice but goes against React best practices.
**Fix**: Use the question text as key: `key={item.question}`.

### L-6. No `aria-current="page"` on active navigation links

**File**: `src/components/Header.tsx`
**Issue**: The header navigation links don't indicate which page is currently active. There's no visual or ARIA indication of the current page.
**Fix**: Use `usePathname()` from `next/navigation` to compare the current path and add `aria-current="page"` and a visual active state to the matching link.

### L-7. `bg-opacity-20` on TeamGrid will not work in Tailwind v4

**File**: `src/app/about/TeamGrid.tsx`, line 25
**Issue**: Tailwind v4 removed the `bg-opacity-*` utility. The class `bg-[var(--color-accent)] bg-opacity-20` will apply the background color at full opacity. The `bg-opacity-20` class will be silently ignored.
**Fix**: Use the Tailwind v4 approach:
```tsx
className="bg-[color-mix(in_srgb,var(--color-accent)_20%,transparent)]"
```
Or use inline style: `style={{ backgroundColor: 'rgba(43, 122, 120, 0.2)' }}`.

### L-8. No `rel="noopener noreferrer"` on external links

**File**: `src/app/about/TeamGrid.tsx`, line 37; `src/components/Footer.tsx`, line 89
**Issue**: External links (LinkedIn) don't have `rel="noopener noreferrer"` or `target="_blank"`. They navigate away from the site in the same tab.
**Fix**: Add `target="_blank" rel="noopener noreferrer"` to external links. Note: Next.js `Link` is only for internal routes; these should use `<a>` tags (which they already do correctly).

### L-9. No error boundary implementation

**File**: Project-wide
**Issue**: There is no `error.tsx` file in any route segment. If a runtime error occurs, users will see the default Next.js error page with no branding or recovery options.
**Fix**: Create `src/app/error.tsx` (client component) with branded error UI and a "Try Again" button.

### L-10. Contact page phone number is a placeholder

**File**: `src/app/contact/ContactPageContent.tsx`, line 48
**Issue**: Displays "+44 xxx xxx xxxx" as the phone number. This is obviously a placeholder.
**Fix**: Replace with actual phone number or remove until available.

---

## Summary

| Priority | Count | Status |
|----------|-------|--------|
| Critical | 4 | Must fix before any production deployment |
| High | 7 | Should fix before production |
| Medium | 12 | Fix during polish phase |
| Low | 10 | Fix when time permits |
| **Total** | **33** | |

### Data Integrity Assessment

- **No competing data sources**: The spec mentioned checking for `/src/lib/content/*.ts` files. These do NOT exist. All data comes from `/src/lib/data.ts`. No conflicts found.
- **Slug consistency**: All service slugs in `data.ts` match the `generateStaticParams` output. All case study slugs match. All insight post slugs match. Cross-references (e.g., `serviceSlug` in case studies pointing to valid service slugs) are verified correct.
- **All required fields are populated** in the data layer. No null/undefined values.

### What Works Well

- TypeScript is strict and clean -- no `any` types found anywhere
- Every dynamic route has proper `generateStaticParams`
- Proper `params` Promise handling for Next.js 15+ async params
- Accessibility: skip-to-content link, proper form labels with `htmlFor`/`id`, `aria-required`, `aria-invalid`, `aria-describedby` for errors, `aria-expanded` on hamburger, `role="dialog"` on mobile overlay, `aria-live="polite"` on success messages
- SEO: unique title/description per page, OpenGraph metadata, JSON-LD on all pages, sitemap.xml, robots.txt
- Reduced motion support via `prefers-reduced-motion` media query
- Theme persistence via localStorage with FOUC-prevention script
- Body scroll lock for mobile overlay
- No console.log statements in production code
- No circular dependencies detected
- Clean component architecture with proper separation of concerns

### Production Readiness: NOT READY

The 4 critical issues (no API route for contact forms, broken dark mode in header, missing legal pages, empty public directory) must be resolved before any production deployment. The high-priority dark mode section contrast issue (H-5) will also make the site look broken for dark mode users.
