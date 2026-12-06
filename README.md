# Giga Bulletin

Source restored from the existing Vercel deployment; site pages retain independent HTML, CSS, and JavaScript. Navigation is shared between pages.

## Deployment and validation

Vercel runs `node scripts/build.mjs` and publishes the generated `dist/` directory.
The build checks internal HTML links, exact redirect destinations, and JavaScript syntax,
then automatically generates robots.txt and sitemap.xml from the page folders. New pages
are picked up on the next deployment. Add unique page metadata when adding a new page.
To regenerate the checked-in sitemap locally, run `node scripts/build.mjs --sitemap-only`.
The canonical production domain is https://www.gigabulletin.in; DNS is managed separately.
