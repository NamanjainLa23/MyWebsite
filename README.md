# My portfolio

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # output in dist/

## Where to edit
| What | Where |
|---|---|
| Name, bio, links, résumé, comments, analytics | `src/config.ts` |
| Experience and education | `src/pages/about.astro` |
| Projects, posts, books, papers | one `.md` file each in `src/content/<type>/` (to start one, copy a `_sample` file and drop the underscore; menu entries appear once a section has content) |
| Your own site address | `astro.config.mjs` (`site`) |

Fields for each type are listed in `src/content.config.ts`. A file starting with `_` is not published.

- Demo video: `youtube: VIDEO_ID` (recommended) or `video: /videos/name.mp4`. Cloudflare Pages rejects files over 25 MiB.
- External post: set `url:`. Someone else's blog: also set `by:`.
- Papers: link to arXiv/DOI with `url:`. Put a PDF in `public/papers/` only if it is yours or its licence allows sharing.

## Deploy
1. Push this folder to a GitHub repository.
2. Cloudflare dashboard → Workers & Pages → create a Pages project → connect the repo.
3. Build command `npm run build`, output directory `dist`. The project name sets `<name>.pages.dev`.

Every push to the main branch redeploys.

## Comments
Make the repo public, enable Discussions, install the giscus app, then copy the four values from https://giscus.app into `src/config.ts`.
