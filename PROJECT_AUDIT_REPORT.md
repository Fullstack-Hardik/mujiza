# MUJIJA Website Production Audit

Audit completed: 7 December 2026 (Asia/Kolkata)  
Primary company source: `Mujiza design.pdf` in the repository.

## Scope and content mapping

The site is an App Router project using Next.js 16.4.6, React 19, Tailwind CSS 4, server-rendered route pages, and a client-side contact form. The supplied profile defines the company name, UAE/India operating model, contact channels, service disciplines, delivery process, and stated sectors. These were mapped as follows:

| PDF/profile topic | Website implementation |
| --- | --- |
| UAE front-end / India engineering back-end | Home, About, Vision, Contact |
| Civil, structural, architectural and BIM/MEP scope | Services and individual service routes |
| Mechanical, fabrication, DFM/DFA and manufacturing support | Services, Work, Insights |
| Five-phase method and client benefits | Vision |
| Sectors and representative capability visuals | Work and Gallery |
| Phone, email, WhatsApp and social channels | Contact, Navbar and Footer |

No unsupported project names, clients, certification numbers, addresses, delivery periods, headcount, or performance statistics have been introduced. Gallery photography is explicitly labelled as representative capability imagery, not completed MUJIJA work.

## Initial findings and fixes

- The project already had a full route set, page-level canonical metadata, dynamic service routes, robots, sitemap, responsive layouts, form validation, and a modern black/silver/gold visual system.
- The original logo was being placed in a decorative square with separate text beside it. Navbar, mobile drawer, and footer now render the original logo directly, at its natural aspect ratio, as a homepage link.
- The enquiry API previously returned a success response after only logging data. It now delivers mail through the Resend API only when all required server variables are configured; otherwise it returns an honest 503 with verified direct contact options. This avoids simulated submission success.
- Added a security-header policy: clickjacking prevention, MIME sniffing prevention, constrained permissions, referrer policy, and a CSP compatible with the existing Next.js, Unsplash image, and Resend integrations.
- Added `WebSite` JSON-LD alongside the accurate engineering-firm schema, indexing directives, a branded 404 page, and an `.env.example` for safe contact-form deployment setup.
- Preserved image dimensions, responsive `sizes`, semantic headings, labels, keyboard-operable navigation, visible focus states, reduced-motion treatment, external-link protections, and server-side form validation/rate limiting.

## UAE SEO research and page strategy

Research focused on service-qualified, commercial-intent language rather than unsupported city-wide claims. Competitor/service terminology consistently uses terms such as “BIM coordination,” “clash detection,” “MEP coordination,” “shop drawings,” “structural engineering,” and “BOQ.” Sources: [Google structured-data guidance](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [UAE data-protection overview](https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws), and representative UAE BIM service terminology from [ENGISOFT](https://engisoftme.com/bim-services/bim-coordination/).

| Page group | Primary intent / target language |
| --- | --- |
| Home / About | Engineering design consultancy UAE; UAE and India engineering delivery |
| Services | Civil and structural engineering; architectural planning; BIM and MEP coordination; mechanical and fabrication engineering; BOQ services |
| Service details | Service-specific scope and deliverable terminology; UAE-facing consultation intent |
| Work / Gallery | Engineering capabilities, manufacturing documentation, representative visuals |
| FAQs / Insights | Informational search intent around BIM clash detection, DFM/DFA, CAD/BIM outsourcing |
| Contact | Engineering quotation and technical consultation |

Every indexable route has unique title/description/canonical data. `robots.ts` allows public pages and disallows `/api/`; `sitemap.ts` lists static routes and the five service URLs. FAQ JSON-LD was intentionally not added: Google limits FAQ rich results primarily to authoritative government and health sites, so it would not create a reliable search enhancement for this commercial engineering website.

## Verification results

- `npm run lint`: passed with no reported errors or warnings.
- `npm run build`: passed. Next.js 16.4.6 completed compilation, TypeScript checking, page-data collection, and static generation for all 22 generated pages/routes.
- Manual inspection: verified route inventory, internal link targets, metadata conventions, logo implementation, contact validation flow, direct contact links, and responsive Tailwind grid usage.

## Deployment requirements and unresolved client items

1. Configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_RECIPIENT_EMAIL` in the production host to enable form delivery. The sender must be verified by Resend.
2. Supply an exact office street address/P.O. Box before adding a map, postal address, or `LocalBusiness` address schema.
3. Supply verified project case studies, client permissions, certifications/license numbers, team facts, and client-owned imagery before publishing them.
4. Before launch, connect Search Console, submit `/sitemap.xml`, verify the preferred HTTPS domain, and monitor indexing, Core Web Vitals, and conversion events.
5. Performance scores have not been claimed without a production-host Lighthouse run; run a mobile and desktop Lighthouse audit after deployment because remote imagery and host configuration influence the outcome.
