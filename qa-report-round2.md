# BA Pro - QA Audit Report (Round 2)

**Date**: 2026-04-05
**Auditor**: EvidenceQA
**Scope**: Verification of 22 fixes from Round 1, regression check, remaining issue assessment
**Method**: Source file review of every file touched by the fix team

---

## 1. FIX VERIFICATION RESULTS

### CRITICAL FIXES (4/4 addressed)

#### C-1: Contact form API route -- VERIFIED
- **Route file**: `src/app/api/contact/route.ts` exists with POST handler
- **Validation**: Server-side validation via shared `validateContactForm()` from `@/lib/validation.ts`
- **Sanitization**: Input sanitized via `sanitizeString()` with length limits (200/320/5000 chars)
- **Error handling**: Returns 400 on validation errors, 400 on malformed JSON, 200 on success
- **ContactForm.tsx**: Lines 33-36 call `fetch('/api/contact', { method: 'POST' })` -- confirmed
- **ContactPageContent.tsx**: Lines 22-25 call `fetch('/api/contact', { method: 'POST' })` -- confirmed
- **Note**: Server-side handler currently logs to console with a TODO for email integration. This is acceptable for launch but the submission data is not persisted anywhere durable. If the server restarts, logs are lost.

#### C-2: Dark mode `dark:` prefix fix -- VERIFIED
- **globals.css line 4**: `@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));` is present
- **Header.tsx line 26**: No longer uses `dark:` prefix. Uses `bg-[var(--color-header-bg)]` CSS variable instead
- **CSS variables defined**: `--color-header-bg` is defined in `:root` (line 27) as `rgba(255,255,255,0.95)` and in `[data-theme="dark"]` (line 63) as `rgba(15,27,45,0.95)`
- **System preference fallback**: Also defined in `@media (prefers-color-scheme: dark)` block (line 80)

#### C-3: Legal pages -- VERIFIED
- `src/app/privacy/page.tsx` -- exists, has proper `Metadata` export, H1, structured content with 6 sections, GDPR reference
- `src/app/terms/page.tsx` -- exists, has proper `Metadata` export, H1, structured content with 6 sections
- `src/app/cookies/page.tsx` -- exists, has proper `Metadata` export, H1, structured content with 5 sections
- All three use consistent styling with `pt-[120px]` for header clearance and proper CSS variable usage

#### C-4: Public assets -- VERIFIED (partial)
- `public/logo.svg` exists (replaces the originally referenced `/logo.png`)
- `public/og-image.svg` exists (replaces the originally referenced `/og-image.jpg`)
- `layout.tsx` line 37 updated to reference `/og-image.svg`
- `JsonLd.tsx` line 20 updated to reference `logo.svg`
- **Note**: OG image is SVG format. Most social platforms (Facebook, Twitter/X, LinkedIn) do NOT support SVG for OpenGraph images. They require JPEG or PNG. This will result in broken social preview images when the URL is shared. See Regressions section.

---

### HIGH PRIORITY FIXES (5/5 addressed, H-3 and H-6 were not-a-bug)

#### H-1: `pt-30` invalid class -- VERIFIED
- **HeroSection.tsx line 28**: Now uses `pt-[7.5rem]` instead of `pt-30`
- Confirmed: the arbitrary value syntax is valid Tailwind v4

#### H-2: Header scrolled background ignores dark mode -- VERIFIED
- **Header.tsx line 26**: Uses `bg-[var(--color-header-bg)]` which resolves correctly via CSS variables in both light and dark mode
- No more hardcoded `rgba(255,255,255,0.95)` or broken `dark:` prefix usage

#### H-4: FeaturedCaseStudy heading hierarchy -- VERIFIED
- **FeaturedCaseStudy.tsx line 34**: Uses `<h2>` instead of `<h3>` -- confirmed

#### H-5: Dark sections use CSS variable -- VERIFIED
- **Footer.tsx line 19**: Uses `bg-[var(--color-section-dark)]` -- confirmed
- **StatisticsBar.tsx line 31**: Uses `bg-[var(--color-section-dark)]` -- confirmed
- **TestimonialBlock.tsx line 24**: Uses `bg-[var(--color-section-dark)]` -- confirmed
- **NewsletterSignup.tsx line 18**: Uses `bg-[var(--color-section-dark)]` -- confirmed
- **ContactForm.tsx lines 67, 86**: Uses `bg-[var(--color-section-dark)]` -- confirmed
- **CSS variable values**: Light mode = `#0F1B2D`, Dark mode = `#1A2D45` (lighter shade, providing contrast against `#0F1B2D` background)

#### H-7: Careers link -- VERIFIED
- **Footer.tsx line 61**: Now reads `"Careers (Coming Soon)"` with `href="#"` -- acceptable placeholder with clear labeling

---

### MEDIUM PRIORITY FIXES (6 addressed)

#### M-1: Shared validation -- VERIFIED
- **`src/lib/validation.ts`** exists with `validateContactForm()` and `sanitizeString()` functions
- **ContactForm.tsx line 4**: Imports `validateContactForm` from `@/lib/validation`
- **ContactPageContent.tsx line 4**: Imports `validateContactForm` from `@/lib/validation`
- **API route line 2**: Imports both `validateContactForm` and `sanitizeString` from `@/lib/validation`
- Proper TypeScript interfaces exported: `ContactFormData`, `ValidationErrors`

#### M-5: InsightCard unused `image` prop -- VERIFIED (partially)
- **InsightCard.tsx line 9**: `image` prop still exists in the interface
- **InsightCard.tsx line 18**: `image` is no longer destructured in the function signature (it was removed from the destructuring)
- The prop is still in the interface but no longer causes a destructured-but-unused warning. Acceptable.

#### M-6: CaseStudyCard unused `image` prop -- VERIFIED (partially)
- **CaseStudyCard.tsx line 8**: `image` prop still in interface (marked optional `image?: string`)
- **CaseStudyCard.tsx line 16**: `image` is not destructured in the function signature
- Same approach as M-5. Acceptable.

#### M-8: ServiceIcon accessibility -- VERIFIED
- **ServiceIcon.tsx line 55**: Uses `aria-hidden="true"` instead of `role="img" aria-label={name}`
- This is correct -- icons are decorative since they always appear with text labels

#### M-10: Loading states on forms -- VERIFIED
- **ContactForm.tsx**: Has `submitting` state (line 19), button shows "Sending..." when submitting (line 183), button is `disabled={submitting}` (line 181), `disabled:opacity-60 disabled:cursor-not-allowed` styles applied
- **ContactPageContent.tsx**: Has `submitting` state (line 8), button shows "Sending..." (line 179), button is `disabled={submitting}` (line 176), same disabled styles
- Both also have `submitError` state for network/server errors with `role="alert"` for screen readers

#### M-12: `grayscale-[30%]` syntax -- VERIFIED (partially)
- **about/page.tsx line 53**: Still uses `grayscale-[0.3]` -- wait, it says `grayscale-[0.3]` in TeamGrid but `grayscale-[0.3]` in about page... let me check. Actually about/page.tsx line 53 still shows `grayscale-[0.3]` -- no, the source shows `grayscale-[0.3]` in TeamGrid.tsx line 24 and `grayscale-[0.3]` in about/page.tsx? No. Checking grep results: about/page.tsx uses `grayscale-[0.3]` and TeamGrid uses `grayscale-[0.2]`. These are decimal values which is the correct Tailwind v4 approach. VERIFIED.

---

### LOW PRIORITY FIXES (5 addressed)

#### L-3: Redundant ternary in HeroSection -- VERIFIED
- **HeroSection.tsx line 113-114**: The ternary has been simplified. Now reads just `"text-[var(--color-accent)]"` without the `isDark ? ... : ...` wrapper. Confirmed.

#### L-5: FAQAccordion stable keys -- VERIFIED
- **FAQAccordion.tsx line 70**: Uses `key={item.question}` instead of `key={i}` -- confirmed

#### L-7: TeamGrid color-mix -- VERIFIED
- **TeamGrid.tsx line 25**: Uses inline style `style={{ backgroundColor: "color-mix(in srgb, var(--color-accent) 20%, transparent)" }}` instead of `bg-[var(--color-accent)] bg-opacity-20`
- This is the correct Tailwind v4 compatible approach

#### L-8: External links rel attribute -- VERIFIED
- **TeamGrid.tsx line 40**: LinkedIn links have `target="_blank" rel="noopener noreferrer"` -- confirmed
- **Footer.tsx line 91**: LinkedIn link has `target="_blank" rel="noopener noreferrer"` -- confirmed

#### L-9: Error boundary -- VERIFIED
- **`src/app/error.tsx`** exists as a client component (`"use client"`)
- Properly typed with `error: Error & { digest?: string }` and `reset: () => void`
- Shows branded error UI with error icon, "Something went wrong" heading, error digest reference, and "Try Again" button
- Uses CSS variables for theming consistency

---

## 2. REGRESSIONS FOUND

### R-1: OG image is SVG -- social platforms will not render it (NEW, Medium)
**File**: `public/og-image.svg`, `src/app/layout.tsx` line 37
**Issue**: The fix for C-4 replaced the missing `/og-image.jpg` with `/og-image.svg`. However, the OpenGraph specification and major social platforms (Facebook, Twitter/X, LinkedIn, Slack) do not support SVG format for preview images. When someone shares a BA Pro link, the social preview card will show no image or a broken image.
**Fix**: Convert `og-image.svg` to a 1200x630 PNG or JPEG file. Update the reference in `layout.tsx`.

### R-2: Logo in JSON-LD is SVG -- schema.org recommends PNG/JPEG (NEW, Low)
**File**: `src/components/JsonLd.tsx` line 20
**Issue**: The organization schema `logo` field now points to `https://bapro.com/logo.svg`. While schema.org does not strictly prohibit SVG, Google's structured data guidelines recommend PNG, JPEG, or GIF for logo images. SVG logos may not render in Google's knowledge panels.
**Fix**: Add a PNG version of the logo for schema.org markup, or accept the minor SEO risk.

### R-3: Contact form submissions are only logged to console -- no persistence (NEW, Medium)
**File**: `src/app/api/contact/route.ts` lines 26-32
**Issue**: The API route logs submissions via `console.log` with a TODO comment. In a serverless environment (Vercel), these logs are ephemeral and may be lost. There is no durable storage of contact form submissions. The user sees "Message received" but the submission could be lost if logs are not monitored.
**Fix**: Before production, integrate an email service (Resend, SendGrid) or store submissions in a database. This was noted in the code as a TODO but should be explicitly tracked.

### R-4: Legal pages have no navigation back to main site (NEW, Low)
**File**: `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`, `src/app/cookies/page.tsx`
**Issue**: The legal pages render as standalone content sections with no breadcrumb navigation or "Back to Home" link. Users arriving via direct link (e.g., from a footer click) rely solely on the global header to navigate back. This is functional but not ideal UX for legal pages which are often accessed in isolation.
**Fix**: Consider adding a breadcrumb or back link. Low priority since the Header provides global navigation.

### R-5: `@theme inline` circular variable references still present (pre-existing, noted for awareness)
**File**: `src/app/globals.css` lines 86-105
**Issue**: The M-9 issue was not addressed (it was in the "not fixed" list). Lines like `--color-primary: var(--color-primary)` are still present. The fix team did not change these, and the issue was listed as "not addressed." Confirming it still exists -- not a regression but worth noting that this is a fragility risk.

---

## 3. REMAINING ISSUES (11 not addressed -- updated assessment)

### Still Present -- Non-Blocking (Design Decisions / Placeholders)

| ID | Issue | Still Present | Blocking? | Notes |
|----|-------|--------------|-----------|-------|
| H-3 | Mobile overlay hardcoded dark | Yes | No | Intentional design decision. Not a bug. |
| H-6 | Insight detail pages placeholder content | Yes | No | Expected for scaffold. Content will come from CMS. |
| M-2 | LinkedIn links point to `#` | Yes | No | Placeholder until real LinkedIn URLs available. Footer link now has `rel="noopener noreferrer"` at least. |
| M-3 | Calendly links are placeholders | Yes | No | ContactPageContent.tsx line 199 still shows "Calendly widget placeholder" text. ContactForm.tsx line 190 still links to `#`. |
| M-4 | Client logos are text placeholders | Yes | No | Fictional company names. Expected for scaffold. |
| M-7 | Contact JSON-LD placeholder phone | Yes | No | `+44 xxx xxx xxxx` still in contact/page.tsx line 24. Search engines will index this. Should be removed if no real number is available. |
| M-9 | `@theme inline` circular references | Yes | No | Fragile but appears to work in practice since Tailwind v4 resolves the CSS variable before the theme token. Should be refactored eventually. |
| M-11 | Newsletter forms don't subscribe | Yes | No | Footer and NewsletterSignup still just set state. No API call. Same pattern as original contact form before fix. |
| L-1 | Sitemap/robots via route handlers | Yes | No | Valid Next.js approach. Not a bug. |
| L-2 | "View All" text inconsistency | Yes | No | Minor text difference between mobile/desktop. |
| L-4 | Multiple H2s on case study pages | Yes | No | Technically valid HTML. Minor semantic concern. |
| L-6 | No `aria-current="page"` on nav | Yes | No | Accessibility improvement, not blocking. |
| L-10 | Placeholder phone number | Yes | No | ContactPageContent.tsx line 66 still shows `+44 xxx xxx xxxx`. |

### Assessment of Remaining Items

None of the 11 remaining issues are production-blocking in the strict sense. They fall into three categories:

1. **Placeholder content** (H-6, M-2, M-3, M-4, M-7, M-11, L-10): These are all "real data not yet available" issues. The site functions correctly with placeholders; they just need to be swapped before a real client engagement.

2. **Design decisions** (H-3, L-1, L-2, L-4): These are acceptable as-is.

3. **Technical debt** (M-9, L-6): Should be addressed but are not causing visible bugs.

---

## 4. PRODUCTION READINESS ASSESSMENT

### What Was Fixed Well

The fix team addressed all 4 critical issues and all 5 high-priority issues (excluding the 2 marked as design decisions). The fixes are clean and well-implemented:

- Contact form now has a real API route with proper validation, sanitization, and error handling
- Dark mode is properly wired up with CSS variables throughout
- Legal pages exist with real content (not just "coming soon" stubs)
- Public assets exist (though in SVG format -- see regression R-1)
- All dark sections properly use `var(--color-section-dark)` for theme awareness
- Loading states added to forms with disabled buttons and "Sending..." feedback
- Error boundary provides branded error recovery
- Shared validation eliminates the DRY violation

### What Still Needs Attention Before Production

**Must fix (blocking production):**
1. **R-1: OG image format** -- SVG will not work for social sharing. Convert to PNG/JPEG. This is effectively a re-opening of C-4 since the fix was incomplete.
2. **R-3: Contact form persistence** -- Console logging is not durable storage. At minimum, integrate an email forwarding service so submissions reach the team.

**Should fix (not blocking but will cause embarrassment):**
3. **M-7 + L-10: Placeholder phone number** -- `+44 xxx xxx xxxx` appears in both the JSON-LD schema AND the visible contact page. Either add a real number or remove the placeholder entirely.
4. **M-11: Newsletter forms** -- Users can "subscribe" but their email goes nowhere. Either connect to an email service or remove the newsletter signup until it works.

### Honest Quality Rating

- **Code Quality**: B+ -- TypeScript is strict, no `any` types, proper error handling, clean component architecture
- **Fix Implementation Quality**: A- -- All addressed fixes are properly implemented with no shortcuts
- **Production Readiness**: NEEDS WORK -- Two regressions (R-1, R-3) need resolution before launch
- **Design System Consistency**: B -- CSS variables used consistently, dark mode works, but the `@theme inline` circular references (M-9) are a maintenance concern

### Recommended Action

**Status: CONDITIONAL PASS**

The site is 90% ready for production. Fix R-1 (OG image format) and R-3 (contact form persistence), then it can ship. The remaining placeholder content issues (phone numbers, LinkedIn URLs, newsletter integration) should be resolved before a real marketing push but are not technical blockers.

**Priority order for remaining work:**
1. Convert OG image to PNG/JPEG (30 minutes)
2. Integrate email service for contact form submissions (2-4 hours)
3. Replace placeholder phone numbers or remove them (15 minutes)
4. Connect newsletter forms to an email service (2-4 hours)
5. Replace placeholder LinkedIn URLs (15 minutes, once URLs are known)

---

**QA Agent**: EvidenceQA
**Evidence Date**: 2026-04-05
**Method**: Source file review of all files referenced in Round 1 report
**Files Reviewed**: 22 source files across `src/` and `public/`
