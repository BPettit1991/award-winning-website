# SEO, AEO and traffic plan

AEO (answer engine optimisation) means being the source that ChatGPT, Perplexity, Google AI Overviews and voice assistants quote when someone asks "who is an LGBTIQA+ friendly NDIS provider on the Central Coast?". The rules differ from classic SEO in one main way: answer engines lift short, factual, self-contained passages, and most of their crawlers do not run JavaScript.

## What is already built into this page

| Item | Where | Why it matters |
| --- | --- | --- |
| Prerendered HTML | `scripts/prerender.mjs`, run by `npm run build` | The whole page, including every FAQ answer, is in the HTML before any script runs. Verified with JavaScript turned off. AI crawlers and Google both get full content. |
| Structured data | `structuredData()` in `src/content.js` | One JSON-LD graph: LocalBusiness (phone, email, hours, service area, ABN, NDIS provider number, social profiles), a Service entry for each support, WebSite, and FAQPage. |
| FAQ from one source | `FAQ` in `src/content.js` | The visible questions and the FAQPage markup come from the same list, so they cannot drift apart. Mismatched FAQ markup is a common reason rich results get dropped. |
| Answer-first copy | FAQ and section intros | Each answer opens with the answer, names "Rainbow Connections" and the place in full, and makes sense when quoted alone. |
| Question headings | FAQ `h3`s | Written the way people ask: "Does Rainbow Connections provide transport?" |
| Head tags | `index.html` | Title with the main keyword, 155 character description, canonical, Open Graph, `en-AU`, and `max-snippet:-1` so engines may quote freely. |
| `llms.txt` | `public/llms.txt` | A plain summary of facts and key pages for AI agents. Low cost. Treat it as a bonus, since support for it varies. |
| Image alt text and sizes | all components | Real descriptions, width and height on every image, lazy loading below the fold. |
| Speed | build output | 3D code loads after the page is readable (about 130 kB gzipped, lazy). The headline and copy do not wait for WebGL. |

Every fact in the copy and the markup came from the current rainbowconnections.com.au. Nothing was invented. Have the team confirm it before launch anyway.

## Before launch

1. Check that this page does not replace your existing `robots.txt` or `sitemap.xml`. Neither is included here on purpose.
2. In `robots.txt`, make sure these crawlers are not blocked if you want to appear in AI answers: `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`.
3. Run the live URL through Google's Rich Results Test and fix anything it flags.
4. Add a street address to the LocalBusiness markup only if you have a public office. If you are a service-area business, leave it as it is.
5. Add real review markup only if reviews are collected on your own site. Do not mark up reviews copied from Google or Facebook.

## Where traffic will come from

This is a plan to test, not a forecast. I have not pulled search volume data for these terms. Connect Google Search Console and check what you already rank for before committing writing time.

### 1. Local intent pages (highest value)

People search "NDIS provider" plus a place. One page per service area, each with real local detail, not a template with the suburb swapped:

- NDIS provider Central Coast (then Gosford, Wyong, Tuggerah, Woy Woy if you have enough to say about each)
- NDIS provider Newcastle (then Lake Macquarie, Maitland if you serve them)

Each page needs: which supports run there, how far workers travel, a named local contact, two or three local places you take people, and a short FAQ.

### 2. Identity plus service pages (your real advantage)

Few providers can honestly claim these, and people ask AI assistants for them in exactly these words:

- LGBTIQA+ friendly NDIS provider (Central Coast, Newcastle)
- Neuro-affirming support worker
- Gender-affirming disability support
- Trans-friendly support worker

Your affirming care page should answer each of these directly near the top.

### 3. Question content (feeds AI answers)

Short guides that answer one question each, in the first two sentences, then explain. You already have four guides. Add:

- How do I change NDIS providers?
- What does a support worker actually do?
- What is neuro-affirming care?
- Can I choose the gender of my support worker?
- What is the difference between plan-managed and self-managed?

Put the publish date and the author's name and role on each one. Answer engines favour content with a named, qualified author.

### 4. Off-site signals

- Google Business Profile: fill in services, service areas, opening hours and the "LGBTQ+ friendly" attribute. Post monthly. Ask happy participants and families for reviews.
- Listings that AI engines read: NDIS Provider Finder, Clickability, MyCareSpace, Provider Choice, ACON Welcome Here directory. Keep name, phone and service area identical everywhere.
- Local mentions: Central Coast Pride, Newcastle Pride, council disability directories, the self-advocacy groups you already work with. A link from each is worth more than any directory.

### 5. Social to site

Use the 9:16 cut of the hero film as the opener for Reels and TikTok, with the team photos after it. Link in bio goes to the get support page, not the home page.

## How to measure

| Question | Tool |
| --- | --- |
| Are we in Google for the right searches? | Search Console: queries containing "ndis", place names, "lgbt", "neuro" |
| Are AI engines citing us? | Ask the target questions in ChatGPT, Perplexity and Google AI mode monthly and log whether you are named. Check referral traffic from `chatgpt.com` and `perplexity.ai` in analytics. |
| Does traffic turn into enquiries? | Count get support form sends and taps on the phone number as conversions |
| Is the page still fast? | PageSpeed Insights on mobile after each change to the hero |
