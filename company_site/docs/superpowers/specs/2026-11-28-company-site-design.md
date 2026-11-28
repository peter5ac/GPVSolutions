# GPVSolutions company site: short design

Status: approved by the site owner. Date: 2026-11-28.

## Intent

A simple company website at `www.gpvsolutions.org` that briefly explains each product GPVSolutions has built and links to it. Who it is mainly for was not discussed; this design assumes a general visitor who wants to know what the company makes.

## Products and links, in page order

| Product | What the page says it is | Link |
|---|---|---|
| CNC Backup | iPad and iPhone subscription app that backs up CNC controller files to SharePoint, Google Drive or Dropbox, even offline | https://cncbackup.gpvsolutions.org |
| Tickets | Reserved-seat ticketing for local theatre and dance schools | https://tickets.gpvsolutions.org |
| Hot Seat for Kids | Free pass-and-play games for iPad and iPhone, rated 4+ | https://apps.apple.com/us/app/hot-seat-for-kids/id6800447666 |
| Practice 911 | Web app where young children practise calling 911; no real call is made | https://911.gpvsolutions.org |
| Ski-Ability | Ranks ten northern New Hampshire and Vermont mountains with a score built from snow reports and weather; labelled a personal project | https://ski.gpvsolutions.org |
| Lancer comic | AI-generated comic from a Lancer tabletop campaign; labelled an unofficial personal project | https://lancer.gpvsolutions.org |

CNC Backup and Tickets lead; Hot Seat and Practice 911 follow; Ski-Ability and Lancer close as personal projects.

## Goals, non-goals, anti-goals

- **Goals:** one page; each product understood in a sentence or two; every link works; readable on phone and desktop; WCAG AA contrast and keyboard use.
- **Non-goals:** contact form, blog, pricing, analytics, per-product subpages, changes to any product or to the ticketing config.
- **Anti-goals:** breaking any ticketing hostname or `/api` path; invented claims, customers or testimonials.

## Approaches

| Approach | Trade-off |
|---|---|
| **A. Static page on its own Cloudflare Worker (chosen)** | One more small Worker; deploys independently |
| B. Cloudflare Pages | The ticketing catch-all would likely intercept `www`, needing workarounds |
| C. Inside the ticketing web app | Every company-page edit redeploys ticketing |

A was picked by the site owner.

## Build and routing

- Plain HTML and CSS in `company_site`, served as Worker static assets, with its own Wrangler config.
- Routes (zone `gpvsolutions.org`), declared as routes with `/*`, not as custom domains, because a route beats a custom domain:
  - `www.gpvsolutions.org/*` serves the site.
  - `gpvsolutions.org/*` redirects permanently to `www`. **This changes what the apex shows today (Tickets).**
- No wildcard route is added, edited or removed. Other hostnames and their `/api` behave as before.
- Before deploying: list the zone's live routes (the catch-all appears only in a comment in `tickets/web/wrangler.jsonc`) and confirm nothing depends on apex or `www` links.
- After deploying: check `www`, the apex redirect, `tickets.gpvsolutions.org`, `review.gpvsolutions.org`, a school's own domain and its `/api`.
- Deploying needs the owner's go-ahead at the time.

## Content and privacy constraints (my calls)

- `tickets.gpvsolutions.org` is a demo school (owner, 2026-11-28; an earlier draft took it for a live one). The company page links to it but does not name the school or reuse its photos or show data.
- No images with identifiable people.
- Product images, if used, come from real screens (live sites or App Store listings). None are fabricated.
- Footer reads "GPV Solutions LLC". The CNC line "Industrial Software Systems" is left off, since most products here are not industrial.
- `backup.gpvsolutions.org` had no DNS record on 2026-11-28, so CNC Backup links to `cncbackup.gpvsolutions.org`. The owner later confirmed this is the correct link.

## Repository

`company_site` sits inside a public repository that also holds the CNC Backup site. Nothing is committed without the owner asking; if committed there, these files (this document included) would be public.

## Left to the builder

Visual design (a separate step where the owner chooses the direction), final copy wording within the facts above, file layout, and how the redirect is implemented.
