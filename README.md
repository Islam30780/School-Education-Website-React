# Little Learners Academy

A React and Material UI site based on the academy's [original HTML and Tailwind website](https://github.com/Islam30780/School-Education-Website). The app includes Home, About Us, Academics, Admissions, Student Life and Contact Us.

## Run locally

Use Node.js 22.12 or later in the 22.x line, or Node.js 20.19 or later in the 20.x line.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

## Deploy

Publish the `dist/` directory on a static host configured to serve `index.html` for application routes while continuing to serve static files normally. For a site hosted under a subdirectory, run `npm run build -- --base=/your-subdirectory/` and configure the fallback under that same path. Direct routes, legacy HTML URLs and section links depend on the fallback.

The reference site is in English. Set the root HTML language to `ar` or the root direction to `rtl` to enable MUI's right-to-left layout. Arabic text uses Noto Sans Arabic when available. The app loads this font and the reference's Raleway and Outfit fonts from Google Fonts and has system fallbacks.

The contact form validates and clears entries locally. The published reference supplies an enquiry email but has no form delivery service. The original social, policy and map links do not supply external destinations. The site preserves the social and policy labels and directs the location link to the contact information available in the reference.

See [MIGRATION_PLAN.md](MIGRATION_PLAN.md) and [PROGRESS.md](PROGRESS.md) for implementation and verification details.
