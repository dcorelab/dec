# Dcore Lab

A static, single-page website for Dcore Lab. The site is served directly from `index.html`; no framework, package installation, or build step is required.

## Deploy to Vercel

1. Import `dcorelab/dec` into your Vercel account.
2. Select **Other** as the framework preset if Vercel does not detect it automatically.
3. Leave the build command empty and set the output directory to `.` (the repository root).
4. Deploy. The included `vercel.json` applies basic security headers.

You can also deploy from the repository root with the Vercel CLI:

```sh
vercel
```

For production deployment:

```sh
vercel --prod
```

## Important: enquiry form

The contact form currently depends on the `window.claude` database/user integration, which is not provided by a plain Vercel static deployment. The rest of the site can deploy as-is, but enquiries will not be delivered until the form is connected to a backend or a form service. Do not collect real customer enquiries until that integration is configured and tested.
