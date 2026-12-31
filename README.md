This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

The site uses system fonts. To update the profile photos, edit the originals in `public/` and the list in [lib/portraits.ts](lib/portraits.ts). Restart the dev server or rebuild to regenerate the responsive WebP files.

## Project articles

The homepage and `npm run build` work without Notion. To serve project articles, set `NOTION_TOKEN` and `NOTION_PROJECTS_DB_ID` in `.env.local` or the server environment and restart Next.js. Give the integration read access to the portfolio database. Only include projects intended for public viewing. The reader uses the `Name` title and `Order` sort fields and displays the `Executed` date when present.

The dynamic project route needs a Next.js server. Static GitHub Pages hosting alone cannot run it. Without configuration, the project links show a temporary unavailability message with a link back home.

Run `node --test tests/projects.test.mjs` to check the [Notion cache](docs/phase-1-7/README.md) without credentials.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
