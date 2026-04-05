# ScrumConnect Website UX Research Report
## Competitive Analysis for BA Pro Consulting Website

**Research Date**: 5 April 2026
**Subject**: https://www.scrumconnect.com/
**Purpose**: Identify patterns, strategies, and design decisions to inform the BA Pro consulting website build

---

## 1. Site Structure and Navigation

### Primary Navigation (7 items, numbered)
The navigation uses a distinctive numbered format:
1. Home
2. About
3. Services
4. Case Studies
5. News & Insights
6. Careers
7. Contact

**Observation**: The numbering convention (01, 02, 03...) is an unusual design choice that gives the navigation a systematic, structured feel -- reinforcing the impression of a methodical, process-driven organisation. This is a subtle but effective branding device for a consulting firm.

### Page Hierarchy
```
Home
About
  - Leadership team (individual bio pages per leader)
Services (hub page)
  - Artificial Intelligence
  - Data
  - Software Development
  - Testing & QA
  - Design & Strategy
  - Workday
Case Studies (listing page)
  - Individual case study pages (by client/project)
News & Insights (blog listing)
  - Individual blog posts
Team (leadership directory)
  - Individual team member pages
Contact
Legal section:
  - Privacy Policy
  - Terms of Use
  - Copyright Notice
  - Cookie Policy
  - Modern Slavery Act Statement
  - Equality, Diversity & Inclusion Policy
  - Carbon Reduction Plan
```

### Structural Strengths
- Clean, flat hierarchy -- never more than 2 levels deep
- Services have dedicated sub-pages, each with substantial depth
- Each service page links to relevant case studies and blog posts (cross-linking strategy)
- Legal compliance pages are comprehensive (important for UK public sector clients)

### Recommendation for BA Pro
Adopt a similarly flat, numbered navigation. Keep the top-level to 5-7 items maximum. The numbered nav format is distinctive and worth considering as a differentiator. Ensure each service has its own dedicated page with depth.

---

## 2. Content Strategy

### Messaging Architecture

**Tagline/Slogan**: "Forward, as one"
**Mission Statement**: "It is our mission to make digital easy."
**Meta Description**: "Scrumconnect creates next-generation digital services through an award-winning blend of design, engineering, and AI expertise."

The messaging follows a clear hierarchy:
1. Emotional/aspirational tagline ("Forward, as one")
2. Simple mission ("make digital easy")
3. Capability-focused descriptor for SEO

### Homepage Content Flow
The homepage follows a deliberate narrative structure:
1. **Hero**: Topical announcement (HMRC contract win) -- demonstrates current relevance and scale
2. **Introduction**: One-sentence value proposition
3. **Core Services**: Six service cards with icons, short descriptions, and "Learn More" CTAs
4. **Delivery Approach**: Four-step methodology (Define & Design > Data and AI First > Build & Optimise > Test and Evolve)
5. **Featured Case Study**: Single highlighted case study (DWP State Pension)
6. **Values**: Four core values (Collaboration, Create Value Early, Integrity, Commitment)
7. **Thought Leadership**: Two latest blog posts with "View All" link
8. **CTA Footer**: "We're Here to Help" contact prompt

**Key Observation**: The homepage leads with a *specific contract win* rather than generic marketing copy. This immediately signals credibility and current activity. This is a highly effective pattern for consulting firms targeting enterprise/government clients.

### Blog/Thought Leadership Strategy
The blog content is heavily themed around:
- AI in the public sector
- Data strategy and governance
- Government digital transformation policy
- CFO/CxO-level strategic concerns
- Industry predictions and analysis

**Content is authored with clear opinion and perspective**, not generic thought leadership. Titles like "Don't allow AI to expose your data weakness" and "Britain's not fully ready for AI yet" demonstrate confident, opinionated positioning.

### SEO and Schema Implementation
Every page includes comprehensive structured data (JSON-LD):
- Organization schema on homepage
- AboutPage schema with employee listings
- WebPage schema with breadcrumbs on service pages
- BlogPosting schema with dates and images on blog listing
- FAQPage schema on services page
- Service schema with detailed offer catalogs

**This is exceptional SEO practice** -- far beyond what most consulting sites implement.

### Recommendation for BA Pro
- Lead the homepage with a specific, impressive client engagement or result rather than generic value propositions
- Develop opinionated thought leadership content, not bland "what is business analysis" articles
- Implement comprehensive schema markup from day one
- Structure content around a clear narrative flow on every page

---

## 3. Visual Design Patterns

### Layout System
- Built on **Webflow** (published March 2026, recently redesigned)
- Uses a **12-column grid** system (class: `_12-column-grid`)
- Full-width sections with contained content areas
- Heavy use of **CSS animations** (translate3d transforms, scroll-triggered reveals)

### Typography Scale
The site uses a systematic typography scale with named classes:
- `display-7xl` -- Hero headlines (very large, likely 80-120px)
- `display-6xl` -- Section headlines
- `display-4xl` -- Sub-headlines
- `display-2xl` -- Card titles
- `display-large` -- Body emphasis
- `display-xs` -- Small labels/captions
- `display-intro-text` -- Introduction paragraphs

**Observation**: The type scale is dramatic -- very large headlines with significant contrast against body copy. This creates a premium, editorial feel.

### Color Palette
- **Primary**: Black (#000000) -- dominant across text, backgrounds, and navigation
- **Secondary**: White -- used for contrast sections and text on dark backgrounds
- **Accent**: Appears minimal -- the site relies on photographic imagery and SVG icons for color rather than a bright accent palette

**Design Philosophy**: This is a **monochromatic, high-contrast design** that communicates sophistication and seriousness. It avoids the typical consulting site trap of overwhelming brand colors. The restraint is the statement.

### Imagery Style
- **Professional photography**: Real workplace/people imagery, not stock photos
- **Service icons**: Custom SVG icons for each service area (e.g., `sc-services_artificial-intelligence.svg`)
- **Responsive images**: Full srcset implementation with multiple breakpoints (500w, 800w, 1080w, 1600w, 2000w)
- **Image overlays**: Gradient overlays on hero and case study images
- **Card-based layouts**: Services and blog posts presented in card components

### Interactive Elements
- **Scroll-triggered animations**: Content slides up on scroll (animation-up classes)
- **Slider/carousel**: For featured content (w-slider)
- **Hover states**: Line animations on links (hover-line, button-hover-line)
- **Sticky elements**: Fixed viewport elements for scroll-based interactions
- **Menu overlay**: Full-screen navigation overlay on mobile

### Recommendation for BA Pro
- Adopt a restrained, premium color palette (1-2 colors maximum plus black and white)
- Invest in a dramatic typography scale with very large headlines
- Use custom SVG icons for service areas rather than generic icon libraries
- Implement scroll-triggered animations for content reveals
- Use real photography where possible; avoid generic stock imagery
- Build on a 12-column grid for layout flexibility

---

## 4. UX Patterns

### Call-to-Action Strategy
**Primary CTA**: "Let's Connect" -- appears as a persistent footer section across every page
- The CTA section is titled "We're Here to Help"
- Copy: "Ready to transform your Digital services? We're here to help. Contact us today to learn more about our innovative solutions and expert services."
- **Every single page ends with this identical CTA block** -- ensuring no dead-end pages

**Secondary CTAs**:
- "Learn More" / "Know More" -- on service cards
- "Read More" -- on blog posts and case studies
- "View Case Studies" / "View blog" -- cross-linking between services and evidence
- "Read Bio" -- on team member cards
- "About Us" -- introduction link on homepage

**Navigation CTA**: The main "Contact" item in the numbered navigation

**Observation**: The CTA language is deliberately warm and low-pressure ("Let's Connect", "We're Here to Help") rather than aggressive ("Get a Demo", "Start Free Trial"). This is appropriate for enterprise consulting where the sales cycle is relationship-driven.

### Lead Generation
- **Contact form** on the /contact page (Webflow native form)
- **Email address displayed**: hello@scrumconnect.com (direct, transparent)
- **Phone number**: +44 20 4577 0210
- **Physical office addresses**: Three locations (London HQ, Newcastle, Bengaluru)
- **No gated content** (no "download our whitepaper" lead magnets visible)

**Observation**: The approach is completely **ungated** -- all content (blog posts, case studies, insights) is freely accessible. This signals confidence and builds trust. For public sector consulting, this is the right approach as procurement processes value transparency.

### Trust Signals

**1. Client Testimonials (About page)**: Four direct quotes from unnamed clients but referencing specific organisations:
- DWP (pension credit digitisation during COVID)
- HMCTS (140+ people, 5-year track record, GDS/TCOP standards)
- HMPO (testing and innovation approach)
- General AI/data analytics testimonial

**2. Certification Logos (Footer, every page)**: Three certification badges:
- Disability Confident logo
- ISO certifications (composite SVG showing multiple ISO standards)
- Crown Commercial Service (CSS) supplier badge

**3. Awards**: Referenced in copy ("award-winning blend"), blog posts about specific awards:
- Civil Service 2021 Digital, Data and Technology Award
- UK IT Awards (won with DWP)
- SME National Business Awards (High Growth Business)
- Diversity Employer of the Year nomination

**4. Named Government Clients**: Throughout the site, specific clients are named:
- HMRC (homepage hero)
- Ministry of Justice (MoJ)
- HM Passport Office (HMPO)
- HMCTS (Her Majesty's Courts and Tribunals Service)
- DWP (Department for Work and Pensions)
- Department for Education (DfE)
- Education and Skills Funding Agency

**5. Specific Numbers**:
- "140+ people across various roles at HMCTS"
- "six weeks" delivery for pension credit
- "five years" track record at HMCTS
- "25% Revenue Growth" / "60% Increase in Business Efficiency" (services page)

### Recommendation for BA Pro
- Implement a persistent "Let's Connect" CTA section on every page
- Keep all content ungated -- no lead-capture barriers
- Display certification logos prominently in the footer of every page
- Name specific clients wherever contractually permitted
- Use direct quotes from clients with specific, measurable outcomes
- Include physical office addresses to establish legitimacy
- Reference specific numbers (team size, delivery timelines, measurable outcomes)

---

## 5. Value Proposition Analysis

### How They Communicate What They Do

**Layer 1 -- Emotional**: "Forward, as one" -- partnership, progress, togetherness
**Layer 2 -- Mission**: "Make digital easy" -- simplification of complexity
**Layer 3 -- Capability**: "Next-generation digital services through an award-winning blend of design, engineering, and AI expertise" -- specific skills
**Layer 4 -- Evidence**: Named clients, awards, specific outcomes -- proof

### Why Clients Should Choose Them (Implicit Arguments)

1. **Government-proven**: Nearly every reference is to a major UK government department, establishing deep domain expertise in public sector digital transformation
2. **End-to-end delivery**: They position as a full-service partner (strategy through managed service), not just staff augmentation
3. **AI-first positioning**: AI is listed as their first service and features prominently throughout, establishing them as forward-looking
4. **Award-winning track record**: Multiple award references create a halo effect
5. **Scale with intimacy**: They reference large deployments (140+ people at HMCTS) while maintaining an approachable, partnership-oriented tone

### Recommendation for BA Pro
- Develop a three-layer value proposition: emotional tagline, clear mission, specific capability statement
- Lead with domain expertise rather than generic capability descriptions
- Position one service area as the "lead" offering (as ScrumConnect leads with AI)
- Back every claim with specific evidence

---

## 6. Differentiators -- What Makes This Site Stand Out

### 1. Numbered Navigation
The 01, 02, 03 numbering on nav items is unusual and memorable. It signals structure and process orientation.

### 2. Government Client Credibility
The sheer weight of named government clients (HMRC, MoJ, HMPO, HMCTS, DWP, DfE) is a massive differentiator. Most consulting sites use vague "we work with leading organisations" language.

### 3. Delivery Methodology on the Homepage
The four-step delivery approach (Define & Design > Data and AI First > Build & Optimise > Test and Evolve) is presented visually on the homepage. This makes their process tangible and differentiates from competitors who describe services without explaining how they work.

### 4. Contract Win as Hero Content
Leading the homepage with "Assuring the nation's tax systems" (the HMRC contract announcement) is bold. It treats the homepage as a living document, not a static marketing page. This creates urgency and relevance.

### 5. Deep Service Pages with Sub-Services
Each service page (e.g., Design & Strategy) lists 12-15 specific sub-services. This granularity demonstrates genuine capability depth rather than surface-level descriptions.

### 6. Comprehensive Legal/Policy Section
The inclusion of Modern Slavery Act Statement, Carbon Reduction Plan, and Equality/Diversity/Inclusion Policy is specifically tailored to UK public sector procurement requirements. This is a functional differentiator that signals understanding of the client's world.

### 7. Monochromatic Premium Design
By avoiding the typical consulting site color overload, ScrumConnect positions itself as a premium, serious organisation. The design says "substance over flash."

### 8. Opinion-Led Content Strategy
Blog titles take positions ("Britain's not fully ready for AI yet") rather than educating generically. This establishes thought leadership credibility.

### Recommendation for BA Pro
- Consider a distinctive navigation pattern (numbering or another memorable device)
- Be specific about clients and engagements wherever possible
- Show your methodology/process prominently on the homepage
- Keep the homepage dynamic with recent wins or announcements
- Go deep on service descriptions rather than staying surface-level
- Include all governance/compliance pages relevant to your target client sector
- Develop an opinion-led content voice

---

## 7. Service Presentation Analysis

### Service Hub Page Structure
The /services page follows this pattern:
1. **Headline**: "Solutions to complex missions"
2. **Sub-headline**: "Solve Smarter"
3. **Introduction paragraph**: Capability overview
4. **Six service cards**: Each with a number (01-06), icon, title, short description, and "Know more" link
5. **Statistics section**: Key metrics (25% revenue growth, 60% efficiency increase)
6. **FAQ section**: Four questions with expandable answers

### Individual Service Page Structure (e.g., AI, Design & Strategy)
Each service sub-page follows a consistent template:
1. **Title and overview paragraph**: 2-3 sentences positioning the service
2. **Sub-services grid**: 6-15 specific offerings, each with a title and description paragraph
3. **Detailed methodology/approach section**: 2-3 paragraphs explaining how they work
4. **Related case studies**: 1-2 relevant case studies with links
5. **Related blog posts**: 2-3 relevant insights/articles
6. **CTA section**: Standard "We're Here to Help" block

### Service Categories (6 total)
| Service | Positioning | Sub-services Count |
|---------|------------|-------------------|
| Artificial Intelligence | "Data and AI-first" | 6 (Strategy, Model Build, Engineering, Testing, Deployment, Managed AI) |
| Data | "Turn information into clarity" | Not fully analysed |
| Software Development | "Faster delivery, better experiences" | 7 (Legacy Modernisation, Cloud, Architecture, Platform Engineering, Automation, APIs, Managed Service) |
| Testing & QA | "Safeguard performance" | Not fully analysed |
| Design & Strategy | "Connect ideas to impact" | 15 (User Research, Stakeholder Engagement, Vision Setting, Design Strategy, Product Strategy, Technology Strategy, Data Strategy, UCD Strategy, Service Design, Interaction/UX Design, Content Design, Change Management, Design Leadership, Design Governance, Team Coaching) |
| Workday | "Unify HR, finance and planning" | Not fully analysed |

### Observation
Design & Strategy has by far the most sub-services listed (15), which is notable because this is closest to BA Pro's domain. This granularity is worth replicating -- it demonstrates depth of capability and helps with SEO by creating dense, specific content.

### Recommendation for BA Pro
- Create a services hub page with numbered cards and icons for each service area
- Develop individual service pages with 6-15 specific sub-services each
- Include related case studies and blog posts on every service page (cross-linking)
- Add an FAQ section to the services hub
- Include statistics/metrics that demonstrate impact
- Use the same consistent template across all service pages for coherence

---

## 8. Social Proof Analysis

### Case Studies
**Format**: Case studies are presented with:
- Date published
- Client name/organisation (named explicitly)
- Headline (benefit-focused, not just descriptive)
- Link to full case study

**Current Case Studies (7 published)**:
1. Ministry of Justice -- "Beyond the Bench: How AI is Reclaiming Time for Justice" (Jan 2026)
2. Workday -- "Who is the next kid at the forefront of digital transformation? It's the CFO" (Dec 2025)
3. HM Passport Office -- "A modern data backbone for secure passport services" (Oct 2025)
4. Ministry of Justice -- "Transforming justice data into accessible insight at national scale" (Jul 2025)
5. DWP Debt -- "Rebuilding trust in debt data through clarity and collaboration" (Jul 2025)
6. HMCTS -- "Quality by Design: Modernising Justice Through 'Shift Left' QA" (Apr 2025)
7. DWP -- "Designing a Proactive State Pension" (Mar 2025)

**Observation**: Case study titles follow a consistent pattern: [Action Verb/Concept] + [Specific Outcome]. They read more like editorial headlines than technical reports. This makes them more engaging and shareable.

### Client Logos
Client logos are **not displayed in a typical "logo bar"** format. Instead, client names appear within case studies, testimonials, and the hero section. This is a deliberate choice -- it integrates social proof into the narrative rather than presenting it as a separate "trust widget."

### Testimonials
Four testimonials appear on the About page:
- Presented as direct quotes in quotation marks
- Reference specific outcomes and organisations
- Not attributed to named individuals (likely due to government client constraints)
- Focus on delivery speed, scale, standards compliance, and data-driven results

### Certification Badges
Three badges in the footer of every page:
1. **Disability Confident** -- demonstrates inclusive employment
2. **ISO Certifications** -- demonstrates process maturity and quality management
3. **Crown Commercial Service Supplier** -- critical for UK public sector procurement (proves they are on approved frameworks)

### Awards (Referenced in Blog Posts)
- Civil Service Digital, Data and Technology Award 2021
- UK IT Awards (with DWP)
- SME National Business Awards -- High Growth Business
- Diversity Employer of the Year nomination

### Recommendation for BA Pro
- Write case study titles as editorial headlines, not technical descriptions
- Name clients wherever possible
- Place testimonials on the About page, near the leadership team
- Display 3-4 certification/accreditation badges in the footer of every page
- Blog about award wins and nominations
- Integrate social proof into narrative content rather than isolating it in logo bars
- Aim for 5-7 case studies at launch, adding 1-2 per quarter

---

## Summary: Top 10 Patterns to Adopt for BA Pro

| Priority | Pattern | Rationale |
|----------|---------|-----------|
| 1 | **Flat, numbered navigation** | Distinctive, memorable, signals structure |
| 2 | **Dynamic homepage hero** with recent client wins | Demonstrates current relevance and activity |
| 3 | **Deep service pages** with 6-15 sub-services each | Proves genuine capability depth |
| 4 | **Persistent CTA footer** on every page | Eliminates dead-end pages |
| 5 | **Named clients** with specific outcomes | Most powerful trust signal |
| 6 | **Monochromatic premium design** with dramatic typography | Positions as serious, substantive firm |
| 7 | **Opinion-led blog content** | Establishes thought leadership credibility |
| 8 | **Comprehensive schema markup** (JSON-LD) | SEO advantage over competitors |
| 9 | **Certification badges in footer** | Builds trust on every page view |
| 10 | **Four-step delivery methodology** on homepage | Makes process tangible and differentiating |

---

## Gaps and Weaknesses Identified

1. **Inconsistent naming**: The Team page references "Asteria" (appears to be template content not fully replaced) -- a quality control issue
2. **Missing alt text**: Most images have empty alt="" attributes -- accessibility gap
3. **No video content**: No video testimonials, explainers, or demos visible
4. **No pricing/engagement model information**: No indication of how engagements are structured
5. **No resource downloads**: No whitepapers, frameworks, or tools -- missed opportunity for thought leadership depth
6. **Limited case study volume**: Only 7 case studies for a firm of this size
7. **Blog content has minor typos**: "developement" and "enhanceteamsy" on the services page -- quality control issue
8. **No client logo bar**: While the narrative integration is sophisticated, some visitors may scan for recognisable logos quickly

---

**UX Researcher**: Claude Agent
**Research Method**: Systematic content extraction and structural analysis of live website
**Data Sources**: Homepage, About, Services (hub + 3 sub-pages), Case Studies, News & Insights, Team, Contact, sitemap.xml, CSS analysis
**Confidence Level**: High -- based on comprehensive page-level analysis across 10+ pages
**Next Steps**: Use these findings to define BA Pro's information architecture, content strategy, and visual design direction
