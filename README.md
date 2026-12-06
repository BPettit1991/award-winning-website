# Rainbow Connections landing page

A scroll-reactive, 3D landing page for [Rainbow Connections Disability Services](https://rainbowconnections.com.au), a registered NDIS provider on the Central Coast and in Newcastle.

Built with React, Vite, GSAP ScrollTrigger and three.js. The production build is prerendered to static HTML so search engines and AI answer engines get the full content without running JavaScript.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` writes the site to `dist/`, including the prerendered HTML and structured data. Preview it with `npm run preview`.

## Read next

- [docs/design.md](docs/design.md): the design, wireframe, motion and accessibility decisions
- [docs/hero-video-prompt.md](docs/hero-video-prompt.md): the prompt for the hero film and how to switch it on
- [docs/seo-aeo-traffic.md](docs/seo-aeo-traffic.md): what is built in for search and AI answers, and the traffic plan

All page copy lives in `src/content.js`.

The `runway/` folder is a separate tool (Shopify and Printful drop pipeline) and is not part of this page.
