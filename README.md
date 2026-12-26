# 31atlarge

Static Astro portfolio for Wenqi (Ivy) Xu. Use Node 24 and pnpm 11.25.0.

- Install with `pnpm install --frozen-lockfile`.
- Run `pnpm dev` to edit locally.
- Run `pnpm build` and then `pnpm preview` to check the production site.

## Editing

Edit `src/data.ts` to reorder or add videos and game credits. YouTube entries take a video ID. Add an optional local poster under public and use its root-relative path. Each Steam credit uses its app ID and a matching public/<id>.jpg cover. Itch entries use the full URL. Verify release labels before launch.

The Eye 4 Eye video is the 49-second Steam reveal trailer (movie 256945625). Replace public/eye.mp4 with the original export if the Wix cut differs. Trailer stills are from Steam and Wix. The portrait, dog photo and February 2024 résumé are from the original site.

Edit the bio in src/pages/index.astro and contact details in src/Layout.astro. For a new CV replace public/ivy-xu.pdf and change the date in src/pages/cv.astro. Keep the archived PDF in public/_files for old bookmarks. Astro redirects /blank-1/ to /cv/.

## Publish

Push to the main branch of ivyvyx116/31atlarge. In Settings → Pages, set the source to GitHub Actions. Run Deploy portfolio from Actions or push to main. The workflow uploads only dist. It reads the Pages URL at build time so you can preview at https://ivyvyx116.github.io/31atlarge/ first. Run the workflow again after setting the custom domain to rebuild links for the domain root.

Set the Pages custom domain to 31atlarge.com in the repository settings. The CNAME file alone does not configure a custom Actions deployment. Follow [GitHub’s domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) for the apex and www DNS records when ready to switch from Wix. Enable HTTPS when available and check both hostnames, the videos and the CV.

