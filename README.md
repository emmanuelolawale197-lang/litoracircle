# Litoracircle

A complete multi-page literary, book-discovery, author-promotion, and author-media website. The design follows the existing Litoracircle site’s parchment, forest-green, and brass palette, Fraunces editorial typography, and Instrument Sans body text.

## Technology

The project uses React 19, TypeScript, TanStack Start and Router, Vite, Lucide icons, and Netlify’s TanStack Start integration. Netlify Image CDN serves optimised copies of locally imported original images. Netlify Forms stores contact, joining, and event-interest enquiries; no external database or custom submission backend is needed.

## Local development

Use Node.js 22 and pnpm:

```sh
pnpm install
pnpm dev
```

The Vite development app runs on port 3000. For Netlify-aware local development, use the already installed CLI:

```sh
netlify dev --port 8889
```

Netlify deploys the application with the build command and publish directory in `netlify.toml`. The platform automatically generates the route tree. Forms require an actual Netlify deployment for submission handling; a plain Vite server cannot process them.

## Pages and content

The site includes Home, About, Books, Authors, Articles, Events, Services, Pricing, Free Preview, Join Litoracircle, Contact, FAQ, Privacy Policy, and Terms & Conditions. Each of the 13 books, 14 authors, 8 articles, and 9 events also has an individual detail page. Unknown routes use a helpful 404 page rather than rendering empty content.

`src/data/catalogue.ts` preserves the original author–book relationships and editorial content from `https://litora-circle.netlify.app/`. All 20 original catalogue/editorial images and the original favicon were imported into `public/`. `src/data/asset-provenance.json` records the imported assets. Originals are not modified or cropped; book-cover presentation uses `object-fit: contain`.

The source only supplied author photographs for Julianna Newland, Chimamanda Ngozi Adichie, Kazuo Ishiguro, Isabel Allende, and Colson Whitehead. The other five author profiles deliberately use designed name/initials panels rather than invented or misidentified photographs. To add an approved photograph, place the original in `public/images/authors/` and set that author’s `image` path in the catalogue.

Events retain their original dates and programme information. Visitors send availability enquiries rather than receiving fabricated booking confirmations. Confirm event arrangements before accepting attendees. Author profiles do not imply endorsement, membership, an interview, or a commercial relationship.

## Forms and operational setup

Forms was enabled using the Netlify Forms activation script. `public/__forms.html` registers the three forms and all submitted fields during deployment. The React form sends URL-encoded submissions to that static endpoint, includes a honeypot and privacy acknowledgement, and handles submitting, success, and failure states. Joining enquiries can optionally record an email-update preference; they do not create accounts or automatically send a newsletter.

Review submissions in the site’s Netlify Forms dashboard. Configure email notifications there if the team wants inbox delivery. Submission records are retained by Netlify until managed by the site operator; no automatic retention job has been added. Apply the published privacy practices, review permissions for original assets, and confirm service/event arrangements as part of operating the website.

## SEO and maintenance

Every page has a title, description, Open Graph metadata, semantic headings, and image alt text. Canonical URLs and the sitemap use https://litoracircle.online. Update `siteUrl` in `src/lib/site.ts`, `public/sitemap.xml`, and `public/robots.txt` together when connecting a custom domain. There is no `og:image`; Netlify supplies the sharing image.

The public contact details are `hello@litoracircle.live` (general), `contact@litoracircle.live` (author/business), `support@litoracircle.live` (support), and `+44 7412933636`. Keep these consistent across content and metadata. Update the sitemap when adding or removing catalogue entries. The legal pages describe this implementation and should be reviewed against actual operational practices whenever new tracking, payment, account, or communication features are introduced.

No local build, dev server, type-check, or test command was run during implementation; deployment validation is handled by the platform.


## Author services expansion

The service and transparency pages extend the existing file-based routes. Confirmed one-time packages are maintained in `src/data/service-packages.ts`: Basic $100 USD, Standard $200 USD and Premium $350 USD. All authors can request interview prompts or a 15-minute voice session, feature writing and a layout preview without payment details. Payment follows written approval of the finished draft and agreement to terms. Declined previews are unpublished and uncharged; the team deletes the files and stops follow-up unless requested. No checkout or subscription is implemented. The agreement remains a draft for review.

The existing static catalogue remains in `src/data/catalogue.ts`. Add book and author records with explicit IDs, correct original assets and confirmed public links only; refresh the sitemap when adding detail pages. No new purchase links were supplied for this expansion.

General enquiries use hello@litoracircle.live, author and business enquiries use contact@litoracircle.live, and support uses support@litoracircle.live. Contact, joining and event forms are preserved. Separate author, support and free-preview form skeletons are included for deployment registration. All submissions post URL-encoded data to `/__forms.html`.

At the configuration audit on 12 November 2026, Netlify had the three original forms registered and no notification hooks. Creating an email notification through the available Netlify API was rejected as unauthorized. The owner confirmed that all three addresses are receiving mailboxes. Netlify notification delivery remains unverified after the API again rejected configuration; configuring a displayed mailto address does not route a Netlify submission. After registration, notifications need to route contact to general enquiries, author/join/event/preview to author enquiries, and support to customer support. New form IDs are assigned by Netlify on deployment.

After the owner enabled document access, all 11 supplied images were imported without altering the originals. Three readable covers added They Were Soldiers, Septemics and Crown Prince to the catalogue with credited author profiles and co-author relationships. No reviews, ratings or purchase links were invented for these books. Eight uncaptioned portrait images (including a duplicate) remain under `assets/unassigned/`, outside the published asset directory, awaiting reliable identity mappings and profile-use permission before use; their document-order numbers are retained in filenames. All existing original images and records were retained.


## Current asset and service update

The two named uploads were assigned to the existing Jim Marshall and W. D. Kilpack III profiles using supplied filename evidence and the owner’s instruction to use verified uploads. Five other new uploads were retained outside public assets because generic filenames or the incomplete Wolf surname did not establish a full author identity. No new book covers were present in this seven-file upload batch; the three previously imported covers remained unchanged. The unassigned manifest retains all unused variants.

The former interview service and page were removed, along with navigation, homepage, FAQ, metadata and unused styling references. Its former URL redirects permanently to Services. The generated route tree is refreshed automatically by the deployment pipeline.
