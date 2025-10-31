## SwiftLoop — Sharing Ride App

SwiftLoop is a ride-sharing experience built with Next.js App Router and Tailwind CSS.
It showcases predictive pricing, fleet tiers, driver spotlights, and rider testimonials
to demonstrate how an urban mobility platform can look when deployed to Vercel.

### Local Development

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to explore the UI. The main
implementation lives in `src/app/page.tsx`, with reusable pieces under `src/components`
and supporting data in `src/data`.

### Production Build

```bash
npm run build
npm run start
```

### Tech Stack

- Next.js App Router with TypeScript
- Tailwind CSS (via the new `@tailwindcss/postcss` pipeline)
- Lucide icons for feature illustrations

The landing flow highlights a live fare estimator, curated ride tiers, and enterprise
call-to-action blocks tailored for a transportation startup.
