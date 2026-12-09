# Dcore Lab

Dcore Lab's existing responsive website is served through a Next.js App Router route. The original `index.html` remains the source of the complete design and interactions, so the visual layout and current hash-based pages remain unchanged.

## Run locally

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. To create and run a production build:

```sh
npm run build
npm start
```

## Deploy to Vercel

Import `dcorelab/dec` into Vercel. The project is configured for the Next.js framework; Vercel will install dependencies and run `next build` automatically. Use Node.js 20.x or newer in the project settings.

## Contact form

The existing enquiry form expects the `window.claude` database/user integration, which is not supplied by a normal Next.js/Vercel deployment. The site can be deployed, but the form will not deliver enquiries until it is connected to and tested with a backend or form provider. Do not rely on it for real enquiries until that is done.

## Note about this migration

This setup brings the site under Next.js without redesigning it. The original page remains HTML served by a Next.js route; its in-page sections continue using the existing hash navigation. The page content has not yet been rewritten into individual React components or separate URL routes.
