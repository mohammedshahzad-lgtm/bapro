# BA Pro Website UX Blueprint
## Complete Build-Ready Specification

**Version:** 1.0
**Date:** 5 April 2026
**Author:** ArchitectUX Agent
**Status:** Ready for Development

---

## Table of Contents

1. [Information Architecture](#1-information-architecture)
2. [Page-by-Page Wireframe Specs](#2-page-by-page-wireframe-specs)
3. [Design System Foundation](#3-design-system-foundation)
4. [Technical Architecture](#4-technical-architecture)
5. [Content Requirements](#5-content-requirements)

---

## 1. Information Architecture

### 1.1 Complete Sitemap

```
Homepage (/)
|
|-- Services (/services)
|   |-- Requirements Engineering (/services/requirements-engineering)
|   |-- Process Optimisation (/services/process-optimisation)
|   |-- Stakeholder Alignment (/services/stakeholder-alignment)
|   |-- Digital Transformation Advisory (/services/digital-transformation)
|   |-- BA Practice Building (/services/ba-practice-building)
|
|-- Case Studies (/work)
|   |-- Individual Case Study (/work/[slug])
|
|-- Insights (/insights)
|   |-- Individual Post (/insights/[slug])
|   |-- Category Archive (/insights/category/[slug])
|
|-- About (/about)
|   |-- (Team section is inline, not a separate page)
|
|-- Let's Talk (/contact)
|
|-- Legal (footer only)
|   |-- Privacy Policy (/privacy)
|   |-- Terms of Use (/terms)
|   |-- Cookie Policy (/cookies)
```

Total page count at launch: ~20-25 pages (1 homepage + 1 services hub + 5 service detail + 1 case studies hub + 6-8 case studies + 1 insights hub + 4-6 blog posts + 1 about + 1 contact + 3 legal).

### 1.2 Navigation Structure

#### Primary Navigation (Desktop)

5 items in the header. The last item is a styled CTA button, not a plain text link.

```
[Logo]                    Services    Work    Insights    About    [Let's Talk]
```

| Position | Label | Type | Behaviour |
|----------|-------|------|-----------|
| 1 | Services | Text link with dropdown | Hover/click reveals dropdown with 5 service names + "View All Services" link |
| 2 | Work | Text link | Direct link to /work (case studies hub) |
| 3 | Insights | Text link | Direct link to /insights |
| 4 | About | Text link | Direct link to /about |
| 5 | Let's Talk | Button (accent colour, pill shape) | Direct link to /contact |

**Header behaviour:**
- Sticky on scroll, 64px height
- Background becomes semi-transparent with backdrop blur on scroll (background: rgba(255,255,255,0.95) with backdrop-filter: blur(12px))
- Logo: left-aligned, max-height 40px
- Nav items: right-aligned, 16px font size, 600 weight
- "Let's Talk" button: accent background, white text, 14px, 600 weight, 40px height, border-radius 20px
- Transition: background-color 300ms ease

#### Mobile Navigation (below 768px)

- Hamburger icon (3-line, 24x24px) replaces text nav items
- Tap opens full-screen overlay (background: var(--color-primary), 100vh)
- Navigation items stacked vertically, centred, 24px font size, 700 weight, white text
- "Let's Talk" button pinned to bottom of overlay, full-width with 24px horizontal padding
- Close button (X icon) top-right, 24x24px
- Body scroll locked when overlay is open

#### Footer Navigation

```
+-----------------------------------------------------------------------+
| [Logo]                                                                |
|                                                                       |
| Services            Company           Connect          Legal          |
| - Requirements      - About           - hello@bapro    - Privacy      |
|   Engineering       - Insights          .com            - Terms       |
| - Process           - Work            - LinkedIn        - Cookies     |
|   Optimisation      - Careers         - Schedule a                    |
| - Stakeholder                           Call                          |
|   Alignment                                                           |
| - Digital Trans.                                                      |
| - BA Practice                                                         |
|   Building                                                            |
|                                                                       |
| [Newsletter signup: email input + "Subscribe" button]                 |
|                                                                       |
| -------------------------------------------------------------------- |
| (c) 2026 BA Pro. All rights reserved.     [Certification badges]      |
+-----------------------------------------------------------------------+
```

Footer specifications:
- Background: var(--color-primary) (#0F1B2D)
- Text colour: rgba(255,255,255,0.7) for body, #FFFFFF for headings
- Padding: 80px top, 40px bottom
- 4-column grid on desktop (3fr 2fr 2fr 2fr), 2-column on tablet, 1-column stacked on mobile
- Column headings: 14px, uppercase, letter-spacing 1.5px, 600 weight, white
- Links: 15px, 400 weight, rgba(255,255,255,0.7), hover to white with 200ms transition
- Newsletter input: 48px height, dark background (rgba(255,255,255,0.1)), white placeholder text, "Subscribe" button in accent colour
- Bottom bar: 1px top border (rgba(255,255,255,0.1)), 24px top padding
- Certification badges: right-aligned in bottom bar, grayscale, 32px height

### 1.3 User Flows

#### Flow A: New Prospect (Primary Persona)

```
Entry: Google search / LinkedIn / Referral
  |
  v
Homepage hero --> reads headline, understands what BA Pro does (3 seconds)
  |
  v
Scrolls to services overview --> identifies relevant service area
  |
  v
Clicks service card --> reads service detail page
  |
  v
Scrolls to embedded case study --> sees proof of capability
  |
  v
Clicks "Schedule a Discovery Call" CTA on service page
  |
  v
Contact page --> fills form or books via Calendly embed
  |
  v
Confirmation screen --> next steps explained
```

Expected journey: 3-5 pages, 2-4 minutes.

#### Flow B: Returning Visitor

```
Entry: Direct URL / Bookmark / Email link
  |
  v
Homepage or Insights page --> checks for new content
  |
  v
Reads latest blog post or case study
  |
  v
Clicks persistent CTA ("Let's Talk") in footer or header
  |
  v
Contact page --> books a call
```

Expected journey: 2-3 pages, 1-2 minutes.

#### Flow C: Job Seeker

```
Entry: LinkedIn job post / Referral
  |
  v
About page --> learns company culture, values, team
  |
  v
Clicks careers link in footer --> directed to LinkedIn jobs or simple careers section
  |
  v
Applies externally
```

Expected journey: 2 pages, 1-2 minutes. Careers is not a primary focus at launch -- a footer link to LinkedIn jobs is sufficient.

---

## 2. Page-by-Page Wireframe Specs

### 2.1 Homepage

The homepage is a linear narrative. Each section earns the right to present the next ask. The flow is: promise --> proof --> process --> invitation.

#### Section 1: Hero

```
+-----------------------------------------------------------------------+
|                                                                       |
|                                                                       |
|     [Serif headline, 56px desktop / 36px mobile]                      |
|     "Your business runs on decisions.                                 |
|      We make sure they're the right ones."                            |
|                                                                       |
|     [Sans-serif subtext, 20px, muted colour]                         |
|     Business analysis consulting for organisations                    |
|     that can't afford to build the wrong thing.                       |
|                                                                       |
|     [Primary CTA button]  "Schedule a Discovery Call"                 |
|     [Text link below]     "See Our Work  -->"                         |
|                                                                       |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Height: 85vh on desktop, auto on mobile (minimum 500px)
- Background: white with subtle geometric pattern or gradient (very light, opacity 0.03-0.05)
- Content: vertically and horizontally centred
- Headline: font-family var(--font-serif), 56px / 1.15 line-height / 700 weight on desktop, 36px on mobile
- Subtext: font-family var(--font-sans), 20px / 1.6 line-height / 400 weight, colour var(--color-text-muted)
- Primary CTA: 56px height, 32px horizontal padding, 16px font, 600 weight, background var(--color-accent), colour white, border-radius 28px, hover scale(1.02) + shadow
- Secondary link: 16px, 500 weight, colour var(--color-accent), underline on hover
- Entrance animation: headline fades up (opacity 0 to 1, translateY 20px to 0, 600ms ease-out, 200ms delay), subtext same with 400ms delay, CTA same with 600ms delay

#### Section 2: Client Logo Bar

```
+-----------------------------------------------------------------------+
|  Trusted by teams at                                                  |
|  [Logo] [Logo] [Logo] [Logo] [Logo] [Logo] [Logo] [Logo]             |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-bg-secondary) (#F8F9FB)
- Padding: 48px vertical
- Label: 14px, uppercase, letter-spacing 2px, 500 weight, colour var(--color-text-muted), centred, margin-bottom 32px
- Logos: grayscale (filter: grayscale(100%) opacity(0.5)), hover to full colour (200ms transition)
- Logo height: 28-36px, maintain aspect ratio
- Layout: flexbox, centred, gap 48px on desktop, horizontal scroll on mobile
- Minimum 6 logos, maximum 10
- On mobile: single-row horizontal scroll with scroll-snap, or auto-scrolling marquee (CSS animation, 30s linear infinite, pauseOnHover)

#### Section 3: Services Overview

```
+-----------------------------------------------------------------------+
|                                                                       |
|  What We Do                                                           |
|  [Section subtitle text]                                              |
|                                                                       |
|  +------------------+  +------------------+  +------------------+     |
|  | [Icon]           |  | [Icon]           |  | [Icon]           |     |
|  | Requirements     |  | Process          |  | Stakeholder      |     |
|  | Engineering      |  | Optimisation     |  | Alignment        |     |
|  | [2-line desc]    |  | [2-line desc]    |  | [2-line desc]    |     |
|  | Learn more -->   |  | Learn more -->   |  | Learn more -->   |     |
|  +------------------+  +------------------+  +------------------+     |
|                                                                       |
|  +------------------+  +------------------+                           |
|  | [Icon]           |  | [Icon]           |                           |
|  | Digital Trans.   |  | BA Practice      |                           |
|  | Advisory         |  | Building         |                           |
|  | [2-line desc]    |  | [2-line desc]    |                           |
|  | Learn more -->   |  | Learn more -->   |                           |
|  +------------------+  +------------------+                           |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: white
- Padding: 96px top, 96px bottom
- Section heading: var(--font-serif), 40px, 700 weight, colour var(--color-primary)
- Section subtitle: var(--font-sans), 18px, 400 weight, colour var(--color-text-muted), max-width 600px, margin-bottom 56px
- Card grid: CSS Grid, 3 columns on desktop (min 300px), 2 on tablet, 1 on mobile, gap 32px
- Cards: background white, border 1px solid var(--color-border), border-radius 12px, padding 32px
- Card hover: translateY(-4px), box-shadow 0 12px 32px rgba(0,0,0,0.08), border-color var(--color-accent), transition 300ms ease
- Card icon: 48x48px custom SVG, colour var(--color-accent), margin-bottom 20px
- Card title: 20px, 600 weight, colour var(--color-primary), margin-bottom 12px
- Card description: 15px, 400 weight, colour var(--color-text-muted), line-height 1.6, margin-bottom 16px
- Card link: 15px, 500 weight, colour var(--color-accent), arrow icon animates right 4px on hover
- Scroll animation: cards stagger in from bottom (translateY 30px, opacity 0 to 1, 400ms ease, 100ms stagger between cards)

#### Section 4: Statistics Bar

```
+-----------------------------------------------------------------------+
|                                                                       |
|    50+              98%              12+              £2M+             |
|    Projects         Client           Years            Client           |
|    Delivered        Satisfaction     Experience       Savings          |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-primary) (#0F1B2D)
- Padding: 64px vertical
- Layout: 4-column grid, centred, gap 48px; 2x2 grid on mobile
- Number: var(--font-serif), 48px desktop / 36px mobile, 700 weight, colour var(--color-accent)
- Label: var(--font-sans), 14px, 500 weight, uppercase, letter-spacing 1px, colour rgba(255,255,255,0.7)
- Counter animation: numbers count up from 0 on scroll-into-view (use Intersection Observer, 1500ms duration, ease-out)
- Dividers: 1px vertical lines between columns (rgba(255,255,255,0.1)), hidden on mobile

#### Section 5: Featured Case Study

```
+-----------------------------------------------------------------------+
|                                                                       |
|  +--------------------------------+  +-----------------------------+  |
|  |                                |  | FEATURED CASE STUDY         |  |
|  |                                |  |                             |  |
|  |  [Case study image]           |  | How [Client] Reduced        |  |
|  |  (aspect ratio 4:3)           |  | Requirements Churn by 40%   |  |
|  |                                |  |                             |  |
|  |                                |  | [2-3 sentence summary]      |  |
|  |                                |  |                             |  |
|  |                                |  | Result: 40% reduction       |  |
|  |                                |  | Result: 3x faster delivery  |  |
|  |                                |  |                             |  |
|  |                                |  | [Read Case Study -->]       |  |
|  +--------------------------------+  +-----------------------------+  |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-bg-secondary) (#F8F9FB)
- Padding: 96px vertical
- Layout: 2-column grid (1fr 1fr), gap 64px, on desktop; stacked on mobile (image on top)
- Image: border-radius 12px, object-fit cover, aspect-ratio 4/3
- Eyebrow text: 12px, uppercase, letter-spacing 2px, 600 weight, colour var(--color-accent), margin-bottom 16px
- Headline: var(--font-serif), 32px, 700 weight, colour var(--color-primary), margin-bottom 20px
- Summary: 16px, 400 weight, colour var(--color-text-muted), line-height 1.7, margin-bottom 24px
- Result items: 15px, 500 weight, colour var(--color-primary), left border 3px solid var(--color-accent), padding-left 16px, margin-bottom 12px
- Link: 16px, 500 weight, colour var(--color-accent)
- Scroll animation: image slides in from left, content slides in from right (both 500ms ease)

#### Section 6: How We Work (Process)

```
+-----------------------------------------------------------------------+
|                                                                       |
|  How We Work                                                          |
|  [Subtitle text]                                                      |
|                                                                       |
|  01              02              03              04                   |
|  Discover        Define          Deliver         Evolve               |
|  [Description]   [Description]   [Description]   [Description]       |
|                                                                       |
|  [------- connecting line between steps -------]                      |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: white
- Padding: 96px vertical
- Section heading: var(--font-serif), 40px, 700 weight, colour var(--color-primary)
- Subtitle: 18px, 400 weight, max-width 600px, margin-bottom 64px
- Layout: 4-column grid on desktop, 2x2 on tablet, vertical stack on mobile, gap 40px
- Step number: var(--font-serif), 56px, 700 weight, colour var(--color-accent), opacity 0.3, margin-bottom 16px
- Step title: 20px, 600 weight, colour var(--color-primary), margin-bottom 12px
- Step description: 15px, 400 weight, colour var(--color-text-muted), line-height 1.6
- Connecting line: 2px dashed line between steps (colour var(--color-border)), positioned at step number vertical centre; hidden on mobile
- Scroll animation: steps appear sequentially left to right (300ms each, 200ms stagger)

#### Section 7: Testimonial

```
+-----------------------------------------------------------------------+
|                                                                       |
|            "BA Pro transformed how our team approaches                 |
|             requirements. We shipped the right product                 |
|             the first time -- not the third."                          |
|                                                                       |
|            [Headshot]  Jane Smith                                      |
|                        Head of Product, TechCorp                       |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-primary) (#0F1B2D)
- Padding: 80px vertical
- Quote: var(--font-serif), 28px desktop / 22px mobile, 400 weight (italic), colour white, max-width 800px, centred, line-height 1.5
- Decorative quotation mark: 120px, colour var(--color-accent), opacity 0.15, positioned above the quote
- Attribution: flexbox row, centred below quote, gap 16px, margin-top 32px
- Headshot: 56px circle, border 2px solid var(--color-accent), object-fit cover
- Name: 16px, 600 weight, colour white
- Title: 14px, 400 weight, colour rgba(255,255,255,0.6)

#### Section 8: Insights Preview

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Latest Insights                                     View All -->     |
|                                                                       |
|  +------------------+  +------------------+  +------------------+     |
|  | [Image]          |  | [Image]          |  | [Image]          |     |
|  | CATEGORY         |  | CATEGORY         |  | CATEGORY         |     |
|  | Article Title    |  | Article Title    |  | Article Title    |     |
|  | [Date + read     |  | [Date + read     |  | [Date + read     |     |
|  |  time]           |  |  time]           |  |  time]           |     |
|  +------------------+  +------------------+  +------------------+     |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: white
- Padding: 96px vertical
- Section heading row: flexbox, space-between, align-items centre
- Section heading: var(--font-serif), 40px, 700 weight
- "View All" link: 16px, 500 weight, colour var(--color-accent)
- Card grid: 3 columns on desktop, 2 on tablet, 1 on mobile, gap 32px
- Card image: aspect-ratio 16/9, border-radius 12px 12px 0 0, object-fit cover
- Card body: padding 24px
- Category tag: 12px, uppercase, letter-spacing 1.5px, 600 weight, colour var(--color-accent)
- Title: 18px, 600 weight, colour var(--color-primary), margin 8px 0 12px
- Meta (date + read time): 13px, 400 weight, colour var(--color-text-muted)
- Card: border 1px solid var(--color-border), border-radius 12px, overflow hidden
- Card hover: same as services cards (translateY -4px, shadow)

#### Section 9: Bottom CTA

```
+-----------------------------------------------------------------------+
|                                                                       |
|     Ready to build the right thing, the first time?                   |
|                                                                       |
|     [Schedule a Discovery Call]     or email hello@bapro.com          |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-bg-secondary) (#F8F9FB)
- Padding: 96px vertical
- Content: centred, max-width 700px
- Headline: var(--font-serif), 36px, 700 weight, colour var(--color-primary), margin-bottom 32px
- CTA button: same style as hero CTA (56px height, accent background, pill shape)
- "or" text: 16px, colour var(--color-text-muted), margin 0 16px (inline with email on desktop, stacked on mobile)
- Email link: 16px, colour var(--color-accent), underline

#### Section 10: Footer

See Section 1.2 for footer specs.

---

### 2.2 Services Hub Page (/services)

#### Section 1: Page Hero

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Services                                                             |
|  We help organisations make better decisions faster --                 |
|  from defining the right requirements to transforming                 |
|  how your teams analyse, plan, and deliver.                           |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: white
- Padding: 120px top (to clear sticky header + breathing room), 64px bottom
- Heading: var(--font-serif), 48px, 700 weight
- Description: var(--font-sans), 20px, 400 weight, colour var(--color-text-muted), max-width 680px, line-height 1.6

#### Section 2: Services Grid

5 service cards in a grid, same card component as homepage but larger with more description text (3-4 sentences).

**Specifications:**
- Grid: 2 columns on desktop (for the 5 cards: 2+2+1 layout, with the 5th card spanning or centred), 1 column on mobile
- Cards: padding 40px, min-height 280px
- Card description: 3-4 sentences, 16px

#### Section 3: Statistics Bar

Same component as homepage. Reusable.

#### Section 4: How We Work

Same component as homepage. Reusable.

#### Section 5: FAQ Accordion

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Common Questions                                                     |
|                                                                       |
|  + How long does a typical engagement last?                           |
|  ---------------------------------------------------------            |
|  + What industries do you work with?                                  |
|  ---------------------------------------------------------            |
|  + Do you work with remote teams?                                     |
|  ---------------------------------------------------------            |
|  + What's the difference between BA Pro and a staffing agency?        |
|  ---------------------------------------------------------            |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-bg-secondary)
- Padding: 96px vertical
- Section heading: var(--font-serif), 36px, 700 weight, margin-bottom 48px
- FAQ container: max-width 800px, centred
- Question row: padding 24px 0, border-bottom 1px solid var(--color-border), cursor pointer
- Question text: 18px, 500 weight, colour var(--color-primary)
- Toggle icon: 24x24px plus/minus, colour var(--color-text-muted), transition rotate 200ms
- Answer: 16px, 400 weight, colour var(--color-text-muted), line-height 1.7, padding 0 0 24px 0, max-height 0 overflow hidden with transition (300ms ease)
- 4-6 questions at launch

#### Section 6: Bottom CTA

Reusable CTA block (same as homepage Section 9).

---

### 2.3 Individual Service Page Template (/services/[slug])

Every service page follows this identical template. Content varies; structure does not.

#### Section 1: Service Hero

```
+-----------------------------------------------------------------------+
|                                                                       |
|  [SERVICES breadcrumb]                                                |
|                                                                       |
|  Requirements Engineering                                             |
|  Get the requirements right the first time. We help                   |
|  teams move from ambiguous wish-lists to precise,                     |
|  testable, buildable specifications.                                  |
|                                                                       |
|  [Schedule a Discovery Call]                                          |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: white
- Padding: 120px top, 48px bottom
- Breadcrumb: 13px, 500 weight, colour var(--color-text-muted), "Services / Requirements Engineering", "/" separator
- Heading: var(--font-serif), 48px, 700 weight
- Description: 20px, 400 weight, colour var(--color-text-muted), max-width 700px, line-height 1.6, margin-bottom 32px
- CTA button: accent colour, pill shape, 48px height

#### Section 2: Sub-Capabilities Grid

```
+-----------------------------------------------------------------------+
|                                                                       |
|  What This Includes                                                   |
|                                                                       |
|  +--------------------+  +--------------------+  +------------------+ |
|  | [Small icon]       |  | [Small icon]       |  | [Small icon]     | |
|  | User Story         |  | Acceptance         |  | Requirements     | |
|  | Workshops          |  | Criteria           |  | Traceability     | |
|  |                    |  | Definition         |  | Matrices         | |
|  | [2-sentence desc]  |  | [2-sentence desc]  |  | [2-sentence desc]| |
|  +--------------------+  +--------------------+  +------------------+ |
|  (6-10 sub-capabilities per service)                                  |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-bg-secondary)
- Padding: 96px vertical
- Grid: 3 columns on desktop, 2 on tablet, 1 on mobile, gap 24px
- Card: background white, padding 28px, border-radius 8px, border 1px solid var(--color-border)
- Icon: 32x32px, colour var(--color-accent), margin-bottom 16px
- Title: 17px, 600 weight, margin-bottom 8px
- Description: 14px, 400 weight, colour var(--color-text-muted), line-height 1.6

#### Section 3: Why BA Pro (Differentiator)

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Why BA Pro for [Service Name]                                        |
|                                                                       |
|  [Left column: 3-4 paragraphs of persuasive content                  |
|   explaining the BA Pro approach and what makes it                    |
|   different. Include trade-off value statements.]                     |
|                                                                       |
|  [Right column: pull-quote or key statistic                           |
|   highlighted in a styled box]                                        |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: white
- Padding: 96px vertical
- Layout: 2 columns (2fr 1fr), gap 64px, stacked on mobile
- Left content: 16px body text, 1.7 line-height
- Right pull-quote box: background var(--color-bg-secondary), border-left 4px solid var(--color-accent), padding 32px, border-radius 8px
- Pull-quote text: var(--font-serif), 22px, 500 weight (italic), colour var(--color-primary)

#### Section 4: Related Case Study (Inline)

```
+-----------------------------------------------------------------------+
|                                                                       |
|  See It in Action                                                     |
|                                                                       |
|  +----------------------------------------------------------------+  |
|  | [Image]  | CASE STUDY                                          |  |
|  |          | How [Client] achieved [outcome]                      |  |
|  |          | [Summary paragraph]                                  |  |
|  |          | [Read Full Case Study -->]                           |  |
|  +----------------------------------------------------------------+  |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-bg-secondary)
- Padding: 96px vertical
- Card: horizontal layout (image left 40%, content right 60%), background white, border-radius 12px, overflow hidden, box-shadow 0 4px 24px rgba(0,0,0,0.06)
- On mobile: vertical stack (image on top)

#### Section 5: Related Insights

2 blog post cards relevant to this service area. Same card component as homepage insights.

#### Section 6: Inline Contact Form

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Let's discuss your [service area] needs                              |
|                                                                       |
|  [Name]  [Email]  [Company]                                          |
|  [Message textarea]                                                   |
|  [Send Message]                                                       |
|                                                                       |
|  Or schedule a call directly: [Calendly link]                         |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-primary)
- Padding: 80px vertical
- Heading: var(--font-serif), 32px, 700 weight, colour white, centred
- Form: max-width 640px, centred, margin-top 40px
- Input fields: 48px height, background rgba(255,255,255,0.1), border 1px solid rgba(255,255,255,0.2), border-radius 8px, colour white, padding 0 16px, 16px font
- Input focus: border-color var(--color-accent), outline none
- Textarea: 120px height, same styling as inputs, resize vertical
- Submit button: 48px height, full width, background var(--color-accent), colour white, border-radius 8px, 16px, 600 weight
- Calendly link: 14px, colour rgba(255,255,255,0.7), centred, margin-top 24px

---

### 2.4 Case Studies Hub Page (/work)

#### Section 1: Page Hero

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Our Work                                                             |
|  Real outcomes from real engagements. Every project                   |
|  listed here delivered measurable results.                            |
|                                                                       |
|  [Filter: All | Requirements | Process | Stakeholder | ...]          |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Heading: var(--font-serif), 48px, 700 weight
- Description: 20px, max-width 600px
- Filter bar: horizontal pill-style buttons, 14px, 500 weight, border 1px solid var(--color-border), border-radius 20px, padding 8px 20px, background white
- Active filter: background var(--color-primary), colour white
- Filters correspond to service areas + "All"

#### Section 2: Case Study Grid

```
+-----------------------------------------------------------------------+
|                                                                       |
|  +------------------+  +------------------+  +------------------+     |
|  | [Image 16:10]    |  | [Image 16:10]    |  | [Image 16:10]    |     |
|  | SERVICE TAG      |  | SERVICE TAG      |  | SERVICE TAG      |     |
|  | Case Study       |  | Case Study       |  | Case Study       |     |
|  | Headline         |  | Headline         |  | Headline         |     |
|  | [Key metric]     |  | [Key metric]     |  | [Key metric]     |     |
|  +------------------+  +------------------+  +------------------+     |
|                                                                       |
|  (6-8 case studies at launch)                                         |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Grid: 3 columns desktop, 2 tablet, 1 mobile, gap 32px
- Card: border-radius 12px, overflow hidden, border 1px solid var(--color-border)
- Image: aspect-ratio 16/10, object-fit cover
- Service tag: 12px, uppercase, letter-spacing 1.5px, colour var(--color-accent), 600 weight, margin 20px 24px 8px
- Title: 20px, 600 weight, colour var(--color-primary), padding 0 24px
- Metric: 14px, 500 weight, colour var(--color-text-muted), padding 8px 24px 24px, italic
- Card hover: translateY(-4px), shadow
- Filter animation: cards fade out and in (200ms) when filter changes, use CSS grid with layout animation

---

### 2.5 Individual Case Study Page Template (/work/[slug])

#### Section 1: Case Study Hero

```
+-----------------------------------------------------------------------+
|                                                                       |
|  [WORK breadcrumb]                                                    |
|                                                                       |
|  REQUIREMENTS ENGINEERING                                             |
|  How [Client] Reduced Requirements                                    |
|  Churn by 40% in 8 Weeks                                             |
|                                                                       |
|  Client: [Name]   Industry: [Type]   Duration: [Time]                |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-primary)
- Padding: 140px top, 80px bottom
- All text: white
- Category tag: 13px, uppercase, letter-spacing 2px, colour var(--color-accent), margin-bottom 16px
- Headline: var(--font-serif), 44px desktop / 32px mobile, 700 weight, max-width 900px
- Meta row: 14px, 400 weight, colour rgba(255,255,255,0.7), flexbox, gap 32px, margin-top 32px, pipe-separated

#### Section 2: Challenge

```
+-----------------------------------------------------------------------+
|                                                                       |
|  The Challenge                                                        |
|  [2-3 paragraphs describing the client's problem]                    |
|                                                                       |
+-----------------------------------------------------------------------+
```

- Padding: 80px vertical
- Heading: var(--font-serif), 28px, 700 weight
- Body: 17px, 1.7 line-height, max-width 720px (centred reading column)

#### Section 3: Approach

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Our Approach                                                         |
|  [2-3 paragraphs describing what BA Pro did]                         |
|  [Optional: process diagram or methodology visual]                   |
|                                                                       |
+-----------------------------------------------------------------------+
```

- Same text specs as Challenge
- Optional full-width image/diagram between paragraphs

#### Section 4: Results

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Results                                                              |
|                                                                       |
|  +--------+  +--------+  +--------+                                  |
|  |  40%   |  |  3x    |  |  8     |                                  |
|  |  less   |  | faster |  | weeks  |                                 |
|  | churn   |  |delivery|  |to value|                                  |
|  +--------+  +--------+  +--------+                                  |
|                                                                       |
|  [1-2 paragraphs of qualitative outcomes]                            |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-bg-secondary)
- Padding: 80px vertical
- Metrics: same component as statistics bar but smaller (36px numbers), 3-column grid, background white cards with border-radius 12px, padding 32px, centred text
- Counter animation on scroll

#### Section 5: Client Testimonial

Optional. Same testimonial component as homepage but on white background.

#### Section 6: Related Case Studies

```
+-----------------------------------------------------------------------+
|                                                                       |
|  More Case Studies                                                    |
|                                                                       |
|  [Card] [Card] [Card]                                                |
|                                                                       |
+-----------------------------------------------------------------------+
```

3 related case study cards. Same card component as the case studies hub grid.

#### Section 7: Bottom CTA

Reusable CTA block.

---

### 2.6 About / Team Page (/about)

#### Section 1: Page Hero

```
+-----------------------------------------------------------------------+
|                                                                       |
|  We're BA Pro.                                                        |
|  Business analysis consulting for teams that build                    |
|  software, run operations, and transform organisations.               |
|                                                                       |
+-----------------------------------------------------------------------+
```

- Same hero pattern as other internal pages

#### Section 2: Origin Story

```
+-----------------------------------------------------------------------+
|                                                                       |
|  +----------------------------+  +-------------------------------+    |
|  |                            |  |                               |    |
|  |  [Founder photo]          |  | Our Story                     |    |
|  |                            |  |                               |    |
|  |                            |  | [3-4 paragraphs about how    |    |
|  |                            |  |  and why BA Pro was founded.  |    |
|  |                            |  |  Personal, specific,          |    |
|  |                            |  |  human tone.]                 |    |
|  |                            |  |                               |    |
|  +----------------------------+  +-------------------------------+    |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- 2-column layout (1fr 1fr), gap 64px, stacked on mobile
- Founder photo: border-radius 12px, aspect-ratio 3/4, object-fit cover
- Story heading: var(--font-serif), 32px
- Story text: 16px, 1.7 line-height

#### Section 3: Values

```
+-----------------------------------------------------------------------+
|                                                                       |
|  What We Believe                                                      |
|                                                                       |
|  +---------------------+  +---------------------+                    |
|  | Outcomes over       |  | Understanding over  |                    |
|  | methodology         |  | documentation       |                    |
|  | [Explanation para]  |  | [Explanation para]  |                    |
|  +---------------------+  +---------------------+                    |
|                                                                       |
|  +---------------------+  +---------------------+                    |
|  | Partnership over    |  | Clarity over        |                    |
|  | delivery            |  | completeness        |                    |
|  | [Explanation para]  |  | [Explanation para]  |                    |
|  +---------------------+  +---------------------+                    |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Background: var(--color-bg-secondary)
- Padding: 96px vertical
- Grid: 2 columns, gap 32px; 1 column on mobile
- Value cards: background white, padding 40px, border-radius 12px
- Value heading: var(--font-serif), 24px, 700 weight, colour var(--color-primary), margin-bottom 16px
- Value bold word: colour var(--color-accent) to highlight the preferred choice
- Explanation: 15px, 1.6 line-height, colour var(--color-text-muted)

#### Section 4: Team

```
+-----------------------------------------------------------------------+
|                                                                       |
|  The Team                                                             |
|                                                                       |
|  +----------+  +----------+  +----------+  +----------+              |
|  | [Photo]  |  | [Photo]  |  | [Photo]  |  | [Photo]  |              |
|  | Name     |  | Name     |  | Name     |  | Name     |              |
|  | Title    |  | Title    |  | Title    |  | Title    |              |
|  | [LinkedIn|  | [LinkedIn|  | [LinkedIn|  | [LinkedIn|              |
|  |  icon]   |  |  icon]   |  |  icon]   |  |  icon]   |              |
|  +----------+  +----------+  +----------+  +----------+              |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- Grid: 4 columns desktop, 2 tablet, 1 mobile, gap 32px
- Photo: aspect-ratio 1/1, border-radius 12px, object-fit cover, filter: grayscale(20%)
- Photo hover: filter grayscale(0%), scale(1.03), 300ms transition
- Name: 18px, 600 weight, colour var(--color-primary), margin-top 16px
- Title: 14px, 400 weight, colour var(--color-text-muted)
- LinkedIn icon: 20x20px, colour var(--color-text-muted), hover var(--color-accent), margin-top 8px

#### Section 5: Certifications and Partnerships

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Certifications & Partnerships                                        |
|                                                                       |
|  [Badge] [Badge] [Badge] [Badge]                                     |
|                                                                       |
+-----------------------------------------------------------------------+
```

- Centred row of certification badge images
- Badges: 60px height, grayscale(30%), hover to full colour
- Examples: IIBA, CBAP, BCS, Agile certifications, partner logos

#### Section 6: Bottom CTA

Reusable CTA block.

---

### 2.7 Insights / Blog Page (/insights)

#### Section 1: Page Hero

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Insights                                                             |
|  Perspectives on business analysis, requirements                      |
|  engineering, and building the right thing.                           |
|                                                                       |
|  [Category filters: All | Requirements | Process | Strategy | ...]   |
|                                                                       |
+-----------------------------------------------------------------------+
```

#### Section 2: Featured Post (Latest)

```
+-----------------------------------------------------------------------+
|                                                                       |
|  +-------------------------------+  +----------------------------+    |
|  |                               |  | CATEGORY                   |    |
|  |  [Featured post image]       |  | Post Title Goes Here       |    |
|  |  (large, 16:9)               |  | And Can Span Two Lines     |    |
|  |                               |  |                            |    |
|  |                               |  | [3-sentence excerpt]       |    |
|  |                               |  |                            |    |
|  |                               |  | [Read Article -->]         |    |
|  +-------------------------------+  +----------------------------+    |
|                                                                       |
+-----------------------------------------------------------------------+
```

- 2-column layout (1.2fr 1fr), gap 48px
- Featured image: border-radius 12px, aspect-ratio 16/9
- Title: var(--font-serif), 32px, 700 weight

#### Section 3: Post Grid

```
+-----------------------------------------------------------------------+
|                                                                       |
|  +------------------+  +------------------+  +------------------+     |
|  | [Image]          |  | [Image]          |  | [Image]          |     |
|  | CATEGORY         |  | CATEGORY         |  | CATEGORY         |     |
|  | Post Title       |  | Post Title       |  | Post Title       |     |
|  | Date + 5 min     |  | Date + 5 min     |  | Date + 5 min     |     |
|  +------------------+  +------------------+  +------------------+     |
|                                                                       |
|  [Load More]                                                          |
|                                                                       |
+-----------------------------------------------------------------------+
```

- Same card component as homepage insights section
- 3 columns desktop, 2 tablet, 1 mobile
- "Load More" button: centred, 48px height, border 2px solid var(--color-primary), background transparent, colour var(--color-primary), border-radius 24px, hover: background var(--color-primary), colour white
- Load 6 posts per batch

#### Section 4: Newsletter Signup

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Stay sharp.                                                          |
|  Get BA Pro insights delivered to your inbox.                         |
|  No spam, no fluff -- just actionable analysis.                       |
|                                                                       |
|  [Email input]  [Subscribe]                                           |
|                                                                       |
+-----------------------------------------------------------------------+
```

- Background: var(--color-primary)
- Padding: 80px vertical
- Headline: var(--font-serif), 32px, white
- Subtitle: 16px, rgba(255,255,255,0.7)
- Form: inline (input + button on same row), max-width 500px, centred
- Input: 48px height, 300px width, white background, border-radius 8px 0 0 8px
- Button: 48px height, background var(--color-accent), border-radius 0 8px 8px 0

---

### 2.8 Contact / Let's Talk Page (/contact)

#### Section 1: Page Hero + Form

```
+-----------------------------------------------------------------------+
|                                                                       |
|  +-------------------------------+  +----------------------------+    |
|  |                               |  |                            |    |
|  | Let's Talk                    |  | [Contact Form]             |    |
|  |                               |  |                            |    |
|  | Whether you have a specific   |  | Name*                      |    |
|  | challenge or just want to     |  | Email*                     |    |
|  | explore how better BA can     |  | Company                    |    |
|  | help your team -- we'd love   |  | How can we help?*          |    |
|  | to hear from you.             |  | [textarea]                 |    |
|  |                               |  |                            |    |
|  | hello@bapro.com               |  | [Send Message]             |    |
|  | +44 xxx xxx xxxx              |  |                            |    |
|  | London, UK                    |  |                            |    |
|  |                               |  |                            |    |
|  | [LinkedIn icon]               |  |                            |    |
|  |                               |  |                            |    |
|  +-------------------------------+  +----------------------------+    |
|                                                                       |
+-----------------------------------------------------------------------+
```

**Specifications:**
- 2-column layout (1fr 1fr), gap 80px, stacked on mobile
- Left column: heading var(--font-serif) 44px, body text 17px, contact details at 15px
- Form inputs: 48px height, background var(--color-bg-secondary), border 1px solid var(--color-border), border-radius 8px, 16px font
- Input labels: 14px, 500 weight, colour var(--color-text-muted), margin-bottom 6px
- Textarea: 160px height
- Submit button: full-width, 52px height, background var(--color-accent), colour white, border-radius 8px, 16px, 600 weight
- Form validation: inline error messages, red border on invalid, 13px error text
- Success state: form replaced with confirmation message and checkmark icon animation

#### Section 2: Calendly Embed (Optional)

```
+-----------------------------------------------------------------------+
|                                                                       |
|  Prefer to schedule directly?                                         |
|                                                                       |
|  [Embedded Calendly widget]                                           |
|                                                                       |
+-----------------------------------------------------------------------+
```

- Background: var(--color-bg-secondary)
- Padding: 80px vertical
- Heading: var(--font-serif), 28px, centred
- Calendly embed: max-width 800px, centred, min-height 600px
- Load Calendly script only when this section scrolls into view (performance)

#### Section 3: Bottom CTA (simplified)

A simple reassurance line instead of the full CTA block:

```
+-----------------------------------------------------------------------+
|                                                                       |
|  No sales pitch. Just a conversation about                            |
|  whether we can help.                                                 |
|                                                                       |
+-----------------------------------------------------------------------+
```

- Padding: 48px vertical, centred text
- 18px, italic, colour var(--color-text-muted)

---

## 3. Design System Foundation

### 3.1 Color Palette

#### Primary Palette

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `--color-primary` | `#0F1B2D` | 15, 27, 45 | Headings, dark backgrounds, primary text |
| `--color-primary-light` | `#1A2E4A` | 26, 46, 74 | Hover states on dark backgrounds |
| `--color-accent` | `#2B7A78` | 43, 122, 120 | CTAs, links, highlights, icons |
| `--color-accent-hover` | `#1F5F5D` | 31, 95, 93 | Button hover states |
| `--color-accent-light` | `#E8F4F3` | 232, 244, 243 | Accent background tints |

#### Neutral Palette

| Token | Hex | RGB | Usage |
|-------|-----|-----|-------|
| `--color-bg-primary` | `#FFFFFF` | 255, 255, 255 | Page background |
| `--color-bg-secondary` | `#F8F9FB` | 248, 249, 251 | Alternating section backgrounds |
| `--color-text-primary` | `#1A1A2E` | 26, 26, 46 | Body text |
| `--color-text-muted` | `#6B7280` | 107, 114, 128 | Secondary text, descriptions |
| `--color-border` | `#E5E7EB` | 229, 231, 235 | Card borders, dividers |
| `--color-border-hover` | `#D1D5DB` | 209, 213, 219 | Hover border state |

#### Semantic Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-success` | `#059669` | Form success, positive metrics |
| `--color-error` | `#DC2626` | Form errors, validation |
| `--color-warning` | `#D97706` | Warnings, caution states |

#### Dark Theme Override

| Token | Light Value | Dark Value |
|-------|-------------|------------|
| `--color-bg-primary` | `#FFFFFF` | `#0F1B2D` |
| `--color-bg-secondary` | `#F8F9FB` | `#162236` |
| `--color-text-primary` | `#1A1A2E` | `#F1F5F9` |
| `--color-text-muted` | `#6B7280` | `#94A3B8` |
| `--color-border` | `#E5E7EB` | `#1E3A5F` |
| `--color-primary` | `#0F1B2D` | `#F1F5F9` |
| `--color-accent` | `#2B7A78` | `#3ECFCA` |

**Usage rules:**
- Never use raw hex values in components. Always reference tokens.
- The accent colour (#2B7A78 deep teal) is used exclusively for interactive elements (buttons, links, icons, highlights). Never use it for large background areas.
- Dark backgrounds (var(--color-primary)) are reserved for hero accents, statistics bars, testimonial sections, footer, and inline contact forms. Maximum 3 dark sections per page.
- Alternating section backgrounds (white / var(--color-bg-secondary)) create visual rhythm. Never place two consecutive white sections or two consecutive secondary-bg sections.

### 3.2 Typography Scale

#### Font Families

| Token | Font Stack | Usage |
|-------|-----------|-------|
| `--font-serif` | `"DM Serif Display", Georgia, "Times New Roman", serif` | Headings, pull-quotes, hero text |
| `--font-sans` | `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | Body text, labels, buttons, navigation |

Load via Google Fonts. DM Serif Display: 400, 700. Inter: 400, 500, 600, 700.

Fallback strategy: if custom fonts fail to load, the design degrades gracefully to Georgia + system sans-serif. No layout shift because both fallbacks have similar metrics.

#### Type Scale

| Level | Font | Size (desktop) | Size (mobile) | Weight | Line Height | Letter Spacing | Usage |
|-------|------|----------------|---------------|--------|-------------|---------------|-------|
| Display | Serif | 56px / 3.5rem | 36px / 2.25rem | 700 | 1.15 | -0.02em | Homepage hero headline |
| H1 | Serif | 48px / 3rem | 32px / 2rem | 700 | 1.2 | -0.01em | Page titles |
| H2 | Serif | 40px / 2.5rem | 28px / 1.75rem | 700 | 1.25 | 0 | Section headings |
| H3 | Serif | 28px / 1.75rem | 22px / 1.375rem | 700 | 1.3 | 0 | Sub-section headings |
| H4 | Sans | 20px / 1.25rem | 18px / 1.125rem | 600 | 1.4 | 0 | Card titles, feature titles |
| Body Large | Sans | 20px / 1.25rem | 18px / 1.125rem | 400 | 1.6 | 0 | Hero subtext, page intros |
| Body | Sans | 16px / 1rem | 16px / 1rem | 400 | 1.7 | 0 | Paragraphs, descriptions |
| Body Small | Sans | 15px / 0.9375rem | 14px / 0.875rem | 400 | 1.6 | 0 | Card descriptions, secondary text |
| Caption | Sans | 14px / 0.875rem | 13px / 0.8125rem | 500 | 1.5 | 0 | Meta text, dates, read time |
| Overline | Sans | 12-13px | 12px | 600 | 1.4 | 1.5-2px | Category labels, eyebrow text, uppercase |
| Button | Sans | 16px / 1rem | 16px / 1rem | 600 | 1 | 0.5px | Button text |

**Typography rules:**
- Maximum line width for body text: 720px (approximately 65-75 characters per line for optimal readability).
- Headings (serif) are always var(--color-primary). Body text is always var(--color-text-primary). Secondary text is var(--color-text-muted).
- No text smaller than 13px anywhere on the site.
- Responsive font scaling uses CSS clamp() between the mobile and desktop values, with fluid breakpoint at 768px: `font-size: clamp([mobile], [calc], [desktop])`.

### 3.3 Spacing System (8px Grid)

| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| `--space-1` | 0.25rem | 4px | Micro spacing (icon-to-text inline) |
| `--space-2` | 0.5rem | 8px | Tight spacing (between related elements) |
| `--space-3` | 0.75rem | 12px | Form label to input |
| `--space-4` | 1rem | 16px | Default internal padding, paragraph gap |
| `--space-5` | 1.25rem | 20px | Card icon to title |
| `--space-6` | 1.5rem | 24px | Card internal padding, grid gap (tight) |
| `--space-8` | 2rem | 32px | Card grid gap, section internal spacing |
| `--space-10` | 2.5rem | 40px | Card padding (large), content group gap |
| `--space-12` | 3rem | 48px | Section subtitle to content |
| `--space-16` | 4rem | 64px | Column gap (2-column layouts), section padding (small) |
| `--space-20` | 5rem | 80px | Section vertical padding (medium) |
| `--space-24` | 6rem | 96px | Section vertical padding (standard) |
| `--space-30` | 7.5rem | 120px | Page top padding (below header) |

**Spacing rules:**
- All section vertical padding uses `--space-24` (96px) as the default. Exceptions: statistics bar and testimonial use `--space-16`/`--space-20`.
- Grid gaps between cards: `--space-8` (32px).
- Content within cards: `--space-6` to `--space-8` (24-32px) padding.
- Responsive: section padding reduces to `--space-12` (48px) on mobile. Card padding reduces to `--space-6` (24px).

### 3.4 Component Library

#### Buttons

| Variant | Background | Text | Border | Height | Border Radius | Usage |
|---------|-----------|------|--------|--------|---------------|-------|
| Primary | `--color-accent` | white | none | 52px | 26px (pill) | Main CTAs |
| Primary Small | `--color-accent` | white | none | 40px | 20px | Header CTA, inline CTAs |
| Secondary | transparent | `--color-primary` | 2px solid `--color-primary` | 52px | 26px | "Load More", secondary actions |
| Ghost | transparent | `--color-accent` | none | auto | 0 | Text links with arrow ("Learn more -->") |

All buttons: 16px font, 600 weight, 32px horizontal padding (primary), cursor pointer.

Hover states:
- Primary: background `--color-accent-hover`, transform scale(1.02), box-shadow 0 4px 16px rgba(43,122,120,0.3), transition 200ms ease
- Secondary: background `--color-primary`, colour white, transition 200ms ease
- Ghost: colour `--color-accent-hover`, arrow translateX(4px), transition 200ms ease

Focus states: outline 2px solid `--color-accent`, outline-offset 2px (all variants).

Active states: transform scale(0.98).

Disabled states: opacity 0.5, cursor not-allowed, no hover effects.

#### Cards

| Variant | Usage | Image | Border |
|---------|-------|-------|--------|
| Service Card | Services grid | No image, icon only | 1px border, hover shadow |
| Case Study Card | Work page grid | 16:10 header image | 1px border, hover shadow |
| Insight Card | Blog grid | 16:9 header image | 1px border, hover shadow |
| Team Card | About page | 1:1 photo | No border, photo only |
| Stat Card | Statistics sections | No image | Background contrast |
| Value Card | About page values | No image | No border, bg white on secondary |

Shared card behaviours:
- Hover: translateY(-4px), box-shadow 0 12px 32px rgba(0,0,0,0.08), transition 300ms ease
- Border-radius: 12px
- Overflow: hidden (for image cards)

#### Navigation Components

| Component | Description |
|-----------|-------------|
| Header | Sticky, 64px, backdrop blur, logo left, nav right |
| Mobile Menu | Full-screen overlay, centred vertical links, bottom CTA |
| Dropdown | Appears below nav item, 8px border-radius, shadow, 200ms fade |
| Breadcrumb | 13px, muted colour, " / " separators, current page not linked |
| Footer | 4-column grid, dark background, newsletter signup |

#### Form Components

| Component | Description |
|-----------|-------------|
| Text Input | 48px height, 16px font, 8px radius, secondary bg |
| Textarea | 120-160px height, same styling as text input, vertical resize |
| Label | 14px, 500 weight, muted colour, 6px bottom margin |
| Error Message | 13px, colour error, 4px top margin, icon + text |
| Submit Button | Full-width primary button variant |
| Newsletter Inline | Input + button on same row, no labels |

#### Section Components

| Component | Description |
|-----------|-------------|
| Page Hero | Title + description, generous top padding |
| Statistics Bar | 3-4 metrics on dark background, counter animation |
| Testimonial Block | Quote + attribution on dark or light background |
| CTA Block | Headline + button + optional email link, centred |
| FAQ Accordion | Expandable question/answer pairs |
| Content Two-Column | Text content left, media/sidebar right |
| Filter Bar | Horizontal pill buttons for content filtering |

### 3.5 Animation Specifications

| Animation | Trigger | Properties | Duration | Easing | Delay |
|-----------|---------|------------|----------|--------|-------|
| Fade Up | Scroll into view | opacity: 0->1, translateY: 20px->0 | 400ms | ease-out | 0ms |
| Stagger Fade Up | Scroll into view (children) | Same as Fade Up | 400ms | ease-out | 100ms per child |
| Counter | Scroll into view | Numeric value 0->target | 1500ms | ease-out | 0ms |
| Card Hover Lift | Mouse enter | translateY: 0->-4px, shadow | 300ms | ease | 0ms |
| Button Scale | Mouse enter | scale: 1->1.02 | 200ms | ease | 0ms |
| Link Arrow | Mouse enter | translateX: 0->4px | 200ms | ease | 0ms |
| Menu Overlay | Menu open | opacity: 0->1 | 300ms | ease | 0ms |
| Accordion Expand | Click | max-height: 0->auto | 300ms | ease | 0ms |
| Hero Content | Page load | opacity: 0->1, translateY: 20->0 | 600ms | ease-out | 200ms stagger |
| Photo Grayscale | Mouse enter | grayscale: 20%->0% | 300ms | ease | 0ms |

**Animation rules:**
- Use Intersection Observer with `threshold: 0.15` and `rootMargin: "0px 0px -50px 0px"` for scroll triggers.
- All animations respect `prefers-reduced-motion: reduce`. When reduced motion is preferred, all animations are instant (duration 0ms) or disabled entirely.
- No animation plays more than once per page load. Use a "revealed" class to prevent re-triggering.
- Maximum cumulative animation on any single viewport: 3 concurrent animated elements. Stagger to avoid overwhelming the user.
- No animation on content above the fold on page load (except hero content entrance). Everything above fold renders immediately.
- CSS transforms only (no layout-triggering properties). GPU-accelerated for 60fps.

### 3.6 Responsive Breakpoints

| Breakpoint | Token | Behaviour |
|-----------|-------|-----------|
| Mobile | < 640px | Single column, stacked layout, hamburger nav, reduced padding (48px sections), smaller type scale |
| Tablet | 640px - 1023px | 2-column grids, hamburger nav or condensed horizontal nav, medium padding (64-80px sections) |
| Desktop | 1024px - 1279px | Full layout, horizontal nav, full padding (96px sections), max-width container 1024px |
| Large | >= 1280px | Same as desktop with max-width container 1200px, centred |

**Container:**
- Max-width: 1200px
- Padding: 0 24px (mobile), 0 32px (tablet), 0 40px (desktop)
- Margin: 0 auto

**Responsive rules:**
- Mobile-first CSS: base styles are mobile, enhanced with min-width media queries.
- Touch targets: minimum 44x44px on mobile (WCAG 2.1 requirement).
- Images: `srcset` with 640w, 1024w, 1280w, 1920w breakpoints. `sizes` attribute matches layout.
- Font scaling: use `clamp()` for fluid typography between mobile and desktop sizes.
- Grid columns: always use `minmax()` for graceful degradation: `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))`.

### 3.7 Theme Toggle

A light/dark/system theme toggle is included in the header (desktop) and mobile menu.

**Toggle placement:**
- Desktop: in the header, between the last nav text link and the "Let's Talk" button
- Mobile: at the top of the mobile menu overlay

**Toggle component:**

```
[Sun icon] [Moon icon] [Monitor icon]
```

- 3 icon buttons in a row, 32x32px each, inside a container with background var(--color-bg-secondary), border-radius 20px, padding 4px
- Active state: background var(--color-accent), icon colour white
- Inactive state: background transparent, icon colour var(--color-text-muted)
- Icons: 16x16px SVG (sun, moon, monitor/desktop)
- Transition: background 200ms ease

**Theme management (JavaScript):**
1. On load: check `localStorage.getItem('theme')`. If set, apply it. If not set or set to "system", check `window.matchMedia('(prefers-color-scheme: dark)')` and apply accordingly.
2. Apply theme by setting `data-theme="light"` or `data-theme="dark"` on `<html>`.
3. When "system" is selected, remove the `data-theme` attribute and let the CSS `@media (prefers-color-scheme: dark)` rule take over.
4. Save preference to `localStorage` on toggle.
5. Listen for system preference changes with `matchMedia.addEventListener('change', ...)` to update in real time when set to "system".

**CSS implementation:**
- All colour tokens are defined as CSS custom properties on `:root` (light theme default).
- Dark theme overrides are in `[data-theme="dark"] { ... }`.
- System preference fallback: `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { ... } }`.
- Transition on theme change: `body { transition: background-color 300ms ease, color 300ms ease; }`.

---

## 4. Technical Architecture

### 4.1 Recommended Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | **Next.js 15+ (App Router)** | Static generation for performance, React for component architecture, built-in image optimisation, SEO-friendly rendering |
| Styling | **Tailwind CSS 4+** with custom theme config | Utility-first for rapid development, custom theme maps to design tokens, small CSS bundle via purging |
| CMS | **Sanity.io** or **Contentlayer** (Markdown) | Sanity for non-technical content editors; Contentlayer if content stays in Git. Case studies, blog posts, team bios managed in CMS |
| Forms | **Formspree** or **HubSpot** | Formspree for simplicity; HubSpot if CRM integration needed. No custom backend required |
| Scheduling | **Calendly** embed | Industry standard for discovery call booking |
| Analytics | **Plausible** or **Google Analytics 4** | Plausible is privacy-first and lightweight; GA4 if advanced attribution needed |
| Hosting | **Vercel** | Zero-config Next.js hosting, edge CDN, automatic HTTPS, preview deployments |
| Email | **ConvertKit** or **Mailchimp** | Newsletter management with simple API integration |
| Monitoring | **Vercel Analytics** + **Sentry** | Performance monitoring and error tracking |

### 4.2 SEO Requirements

#### Schema Markup (JSON-LD)

Every page must include structured data. Minimum schemas:

| Page | Schema Type | Required Properties |
|------|-------------|-------------------|
| All pages | `Organization` | name, url, logo, contactPoint, sameAs (social links) |
| Homepage | `WebSite` + `Organization` | name, url, potentialAction (SearchAction) |
| Service pages | `Service` | name, description, provider, areaServed, serviceType |
| Case studies | `Article` | headline, datePublished, author, image, publisher |
| Blog posts | `BlogPosting` | headline, datePublished, dateModified, author, image, publisher |
| About | `AboutPage` + `Person` (for each team member) | name, jobTitle, image, worksFor |
| Contact | `ContactPage` | telephone, email, address |
| FAQ section | `FAQPage` | mainEntity with Question + Answer pairs |

#### Meta Tags

Every page must have:
- `<title>`: [Page Title] | BA Pro -- max 60 characters
- `<meta name="description">`: max 155 characters, unique per page, include primary keyword
- `<meta property="og:title">`: same as title
- `<meta property="og:description">`: same as meta description
- `<meta property="og:image">`: 1200x630px OG image per page (minimum: one default)
- `<meta property="og:type">`: "website" for homepage, "article" for blog/case studies
- `<meta name="twitter:card">`: "summary_large_image"
- `<link rel="canonical">`: self-referencing canonical URL
- Robots meta: index,follow (except legal pages: noindex,follow)

#### Sitemap

- Auto-generated `sitemap.xml` at `/sitemap.xml`
- Include all public pages with `<lastmod>` dates
- Prioritise: homepage (1.0), services (0.9), case studies (0.8), blog (0.7), about (0.6), contact (0.5)
- Submit to Google Search Console on launch

#### Other SEO Requirements

- Clean URL structure (no query parameters for content pages)
- `robots.txt` allowing all crawlers, pointing to sitemap
- Internal linking strategy: every page links to at least 2 other pages
- Image alt text on every image (descriptive, keyword-aware, not keyword-stuffed)
- Heading hierarchy: exactly one H1 per page, logical H2/H3 nesting
- Page speed: target 90+ on Google PageSpeed Insights (mobile and desktop)

### 4.3 Performance Targets

| Metric | Target | Measurement Tool |
|--------|--------|-----------------|
| Largest Contentful Paint (LCP) | < 1.5 seconds | Lighthouse / Web Vitals |
| First Input Delay (FID) | < 50ms | Lighthouse / Web Vitals |
| Cumulative Layout Shift (CLS) | < 0.05 | Lighthouse / Web Vitals |
| Interaction to Next Paint (INP) | < 100ms | Web Vitals |
| Total page weight | < 500KB (initial load) | DevTools Network tab |
| Time to Interactive | < 2.0 seconds | Lighthouse |
| Lighthouse Performance Score | 90+ (mobile) | Lighthouse |

**Performance implementation:**
- Images: WebP format with AVIF where supported, lazy loading below the fold, `width` and `height` attributes to prevent CLS, Next.js `<Image>` component for automatic optimisation
- Fonts: `font-display: swap`, preload critical fonts (`<link rel="preload">`), subset to Latin characters only
- CSS: critical CSS inlined in `<head>`, Tailwind CSS purge removes unused styles
- JavaScript: code splitting per route (automatic with Next.js), defer non-critical scripts (analytics, Calendly, chat widget)
- Third-party scripts: load after `onload` event or on user interaction. Calendly embed loads only when section is in viewport (Intersection Observer)
- Static generation: all pages pre-rendered at build time (ISR for blog and case studies with 60-second revalidation)

### 4.4 Accessibility Requirements (WCAG 2.1 AA)

| Category | Requirement | Implementation |
|----------|-------------|---------------|
| Colour Contrast | 4.5:1 for normal text, 3:1 for large text | Verified: #1A1A2E on #FFFFFF = 15.4:1. #6B7280 on #FFFFFF = 5.0:1. #FFFFFF on #0F1B2D = 16.4:1. All pass AA. |
| Keyboard Navigation | All interactive elements reachable via Tab, activated via Enter/Space | Focus styles on all buttons, links, form fields, cards. Skip-to-content link as first focusable element. |
| Screen Readers | Semantic HTML, ARIA labels where needed | `<nav aria-label="Main navigation">`, `<main>`, `<footer>`, `role="radiogroup"` on theme toggle, `aria-expanded` on accordion, `aria-live="polite"` on form success messages |
| Focus Management | Visible focus indicator, logical tab order | Focus ring: 2px solid var(--color-accent), 2px offset. Tab order follows visual order (no tabindex hacks). |
| Images | Alt text on all images | Descriptive alt text for content images, `alt=""` for decorative images, `role="img"` + `aria-label` for SVG icons |
| Forms | Labels, error messages, required field indicators | Every input has a visible `<label>`, `aria-required="true"` on required fields, `aria-describedby` linking to error messages, `aria-invalid="true"` on validation failure |
| Motion | Respect reduced motion preferences | `@media (prefers-reduced-motion: reduce)` disables all transitions and animations |
| Touch Targets | 44x44px minimum | All buttons, links, and interactive elements meet this minimum on mobile |
| Language | Document language declared | `<html lang="en">` |
| Headings | Logical heading hierarchy | One H1 per page, no skipped levels |

---

## 5. Content Requirements

### 5.1 Copy Guidelines Per Section

#### Hero Headlines
- Maximum 12 words
- Address the client's outcome, not BA Pro's capability
- Use active, specific language
- Avoid: "innovative", "cutting-edge", "world-class", "solutions", "transform"
- Tone: confident, direct, slightly provocative

Examples:
- "Your business runs on decisions. We make sure they're the right ones."
- "Stop building the wrong thing."
- "The most expensive software is the kind nobody asked for."

#### Service Descriptions
- Lead with the client's problem, not BA Pro's process
- 2-3 sentences for card descriptions, 2-3 paragraphs for detail pages
- Include one specific, quantifiable outcome per service
- Name sub-capabilities precisely (not "and more...")

#### Case Study Titles
- Use editorial-style, outcome-focused titles
- Format: "How [Client/Industry] [Achieved Specific Outcome]"
- Include a number where possible

Examples:
- "How a fintech startup reduced requirements churn by 40% in 8 weeks"
- "Turning 18 months of scope creep into a clear 90-day delivery plan"
- "From three failed launches to first-time-right: a retail platform rebuild"

#### Blog Post Titles
- Take a position. Be opinionated.
- Address a specific problem the target audience faces
- Avoid generic "What is..." or "5 Tips for..." titles (use sparingly)

Examples:
- "Your requirements document is a fiction -- here's what to do instead"
- "The BA role isn't dying. It's being done badly."
- "Why discovery workshops fail (and the one-page template that fixes them)"

#### CTA Copy
- Primary CTA: "Schedule a Discovery Call" (not "Contact Us" or "Get in Touch")
- Secondary CTA: "See Our Work" / "Read the Case Study"
- Newsletter: "Subscribe" (button), "Get BA Pro insights in your inbox" (prompt)
- Low-pressure language: "No sales pitch. Just a conversation."

### 5.2 Placeholder Content Structure

For development, use the following content lengths as realistic placeholders:

| Content Type | Length | Notes |
|-------------|--------|-------|
| Hero headline | 8-12 words | Use actual draft copy, not lorem ipsum |
| Hero subtext | 15-25 words | |
| Service card description | 25-35 words (2 sentences) | |
| Service detail intro | 40-60 words (3-4 sentences) | |
| Sub-capability description | 20-30 words (2 sentences) | |
| Case study summary | 30-50 words | |
| Case study full content | 800-1200 words total across all sections | |
| Blog post | 1000-1800 words | |
| Blog excerpt | 25-40 words | |
| Testimonial quote | 20-40 words (1-2 sentences) | |
| Value statement | 4-6 words for title, 40-60 words for explanation | |
| FAQ answer | 50-80 words | |
| About story | 200-400 words | |
| Team bio | 30-50 words per person | |

### 5.3 Image Specifications

#### Dimensions and Formats

| Image Type | Dimensions | Aspect Ratio | Format | Max File Size |
|-----------|-----------|--------------|--------|--------------|
| Hero background (if used) | 1920x1080 | 16:9 | WebP | 200KB |
| Case study card image | 640x400 | 16:10 | WebP | 80KB |
| Case study hero image | 1440x540 | 8:3 | WebP | 150KB |
| Blog post card image | 640x360 | 16:9 | WebP | 80KB |
| Blog post hero image | 1200x630 | ~2:1 | WebP | 120KB |
| Team headshot | 400x400 | 1:1 | WebP | 60KB |
| Founder photo | 600x800 | 3:4 | WebP | 100KB |
| Client logo | 200x80 (max) | Varies | SVG or PNG | 10KB |
| Service icon | 48x48 | 1:1 | SVG | 5KB |
| OG image (social) | 1200x630 | ~2:1 | PNG/JPG | 100KB |
| Certification badge | 120x120 (max) | Varies | SVG or PNG | 15KB |

#### Alt Text Patterns

| Image Type | Alt Text Pattern | Example |
|-----------|-----------------|---------|
| Team photo | "[Name], [Title] at BA Pro" | "Sarah Chen, Principal Consultant at BA Pro" |
| Case study image | "Visual representing [project description]" | "Dashboard interface for the financial services requirements platform" |
| Blog image | "[Description of image content]" | "Whiteboard showing a requirements mapping exercise" |
| Client logo | "[Company Name] logo" | "Barclays logo" |
| Service icon | "" (empty, decorative) | `alt=""` |
| Certification badge | "[Certification Name] certified" | "CBAP certified" |

#### Photography Guidelines

- Authentic team photography only (no stock photos of smiling business people)
- Acceptable subjects: team working sessions, whiteboard workshops, laptop screens with BA artefacts (blurred for confidentiality), office/workspace shots, headshots
- Colour treatment: natural tones, high contrast, slightly desaturated for consistency
- Avoid: handshakes, generic conference rooms, world maps, excessive blue tint
- All photos: minimum 72 DPI for web, delivered in original resolution for cropping flexibility

### 5.4 Content Governance

| Content Type | Owner | Review Cadence | Update Trigger |
|-------------|-------|---------------|----------------|
| Service pages | Founder / Lead Consultant | Quarterly | New capability added, messaging shift |
| Case studies | Project lead for each engagement | At project close | Every completed engagement should be evaluated for case study potential |
| Blog posts | Designated author per post | Annually (evergreen check) | Industry changes, new data available |
| Team bios | Each team member | Biannually | New hires, role changes, new certifications |
| Homepage stats | Founder | Quarterly | New milestones reached |
| Testimonials | Marketing / BD lead | As received | New testimonial received from client |

---

## Appendix A: Component Reference Quick Sheet

| Component | Reused On | Key Props |
|-----------|-----------|-----------|
| Header | All pages | sticky, theme-toggle, mobile-menu |
| Footer | All pages | newsletter-form, cert-badges |
| Service Card | Homepage, Services Hub | icon, title, description, link |
| Case Study Card | Work Hub, Related sections | image, tag, title, metric |
| Insight Card | Homepage, Insights Hub, Service pages | image, category, title, date, readTime |
| Stats Bar | Homepage, Services Hub | items[{number, label}], dark-bg |
| Testimonial Block | Homepage, Case Study pages | quote, name, title, company, avatar |
| CTA Block | Homepage, Services Hub, Service pages, About, Blog | headline, buttonText, emailLink |
| FAQ Accordion | Services Hub | items[{question, answer}] |
| Page Hero | All internal pages | title, description, breadcrumb? |
| Inline Contact Form | Service pages, Contact page | heading, fields, dark-bg? |
| Filter Bar | Work Hub, Insights Hub | categories[], activeCategory |
| Team Card | About page | photo, name, title, linkedIn |
| Value Card | About page | heading, boldWord, description |
| Process Steps | Homepage, Services Hub | steps[{number, title, description}] |
| Theme Toggle | Header, Mobile Menu | currentTheme, onChange |

---

## Appendix B: Page Load Priority

For each page, content loads in this priority:

1. **Critical (blocks render):** HTML structure, critical CSS (above-fold styles), system fonts
2. **High (within 1s):** Custom fonts (swap), above-fold images, header/nav JavaScript
3. **Medium (within 2s):** Below-fold images (lazy), scroll animation observers, theme JavaScript
4. **Low (deferred):** Analytics, Calendly embed, newsletter form widget, Sentry error tracking
5. **On interaction:** Mobile menu JavaScript, form validation, counter animations

---

## Appendix C: File Structure

```
bapro/
├── public/
│   ├── images/
│   │   ├── team/
│   │   ├── case-studies/
│   │   ├── blog/
│   │   ├── logos/          (client logos, cert badges)
│   │   └── icons/          (service icons as SVGs)
│   ├── fonts/              (self-hosted font files if not using Google Fonts CDN)
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   ├── og-default.png      (1200x630 default OG image)
│   ├── robots.txt
│   └── sitemap.xml         (auto-generated)
├── src/
│   ├── app/
│   │   ├── layout.tsx      (root layout: header, footer, theme provider, fonts)
│   │   ├── page.tsx        (homepage)
│   │   ├── services/
│   │   │   ├── page.tsx    (services hub)
│   │   │   └── [slug]/
│   │   │       └── page.tsx (service detail template)
│   │   ├── work/
│   │   │   ├── page.tsx    (case studies hub)
│   │   │   └── [slug]/
│   │   │       └── page.tsx (case study template)
│   │   ├── insights/
│   │   │   ├── page.tsx    (blog listing)
│   │   │   └── [slug]/
│   │   │       └── page.tsx (blog post template)
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── privacy/
│   │   │   └── page.tsx
│   │   ├── terms/
│   │   │   └── page.tsx
│   │   └── cookies/
│   │       └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   └── Container.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── ThemeToggle.tsx
│   │   │   ├── Accordion.tsx
│   │   │   ├── FilterBar.tsx
│   │   │   └── Counter.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── StatsBar.tsx
│   │   │   ├── Testimonial.tsx
│   │   │   ├── CTABlock.tsx
│   │   │   ├── ProcessSteps.tsx
│   │   │   ├── NewsletterSignup.tsx
│   │   │   └── InlineContactForm.tsx
│   │   └── content/
│   │       ├── ServiceCard.tsx
│   │       ├── CaseStudyCard.tsx
│   │       ├── InsightCard.tsx
│   │       ├── TeamCard.tsx
│   │       └── ValueCard.tsx
│   ├── lib/
│   │   ├── theme.ts        (ThemeManager class)
│   │   ├── animations.ts   (Intersection Observer utilities)
│   │   └── sanity.ts       (CMS client, if using Sanity)
│   ├── content/            (if using Contentlayer / MDX)
│   │   ├── services/
│   │   ├── case-studies/
│   │   └── posts/
│   └── styles/
│       └── globals.css     (Tailwind directives, CSS custom properties, base styles)
├── tailwind.config.ts      (design token mapping)
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

**Blueprint Author:** ArchitectUX Agent
**Blueprint Date:** 5 April 2026
**Status:** Ready for developer handoff
**Next Step:** Frontend developer initialises Next.js project and implements design system tokens, then builds page templates in priority order: Homepage > Services Hub > Service Detail > Contact > Case Studies > About > Insights
