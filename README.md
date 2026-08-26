# jaysamolowicz.com — the hub site

The personal-brand hub for Jay Samolowicz and the **Timespace** framework. One page to start
(hero → two front doors → email capture → an honest "what this is / isn't"), a blog to follow.

**A static site — plain HTML/CSS, no server, no database.** That's deliberate: it's the fastest,
safest, and cheapest kind of site, and it lives as files so it can be built and updated directly.

> **Content rides the voice pass.** The hub copy is Stage-1 draft, pulled from
> `kappa-construction/distribution/website/site-copy-hub-v1.md`. Final wording comes from Jay's voice
> pass, same as the papers. This repo is the *structure*; the words get finished before launch.

## Files

- `index.html` — the one-page hub.
- `assets/style.css` — styles (light + dark aware, responsive).
- `robots.txt` — lets search engines in; points to the sitemap.
- `.gitignore` — keeps local junk out.

## Built for the keyword strategy

Per `distribution/seo/timespace-keyword-strategy-2026-08-26.md`: you can't dominate the bare word
"timespace" (Wikipedia + a Stevie Nicks album + a film + live companies hold it), so the site targets
the **winnable** terms — "Timespace theory," "Timespace framework," "Timespace Samolowicz," and
question-phrases like "is time a place." The page title, description, and headings carry those
naturally. The blog (later) becomes a content cluster around them.

## Before launch — wire these placeholders

- [ ] **Email forms:** replace `REPLACE_WITH_USERNAME` in `index.html` (two forms) with the Buttondown
  username once the account exists. Reader and professional lists are tagged separately.
- [ ] **Links:** the reader/professional link lists point to `#` placeholders (`data-link` names each
  destination). Wire them to the chapters, paper, book, and kit when those go live.
- [ ] **Custom domain:** add a `CNAME` file containing `jaysamolowicz.com` when deploying to GitHub Pages.
- [ ] **sitemap.xml:** generate once the blog has pages, submit in Google Search Console.

## Deploy (GitHub Pages, when ready)

1. Create a **public** repo under the `njswingsets` GitHub account (website files only).
2. Push this folder to it.
3. Repo Settings → Pages → deploy from the `main` branch.
4. Add `jaysamolowicz.com` as the custom domain (adds the `CNAME` file).
5. At GoDaddy, point the domain's DNS at GitHub Pages (exact records provided at that step).
6. Turn on **2FA** for the GitHub account holding this repo.

Private-repo alternative: Cloudflare Pages deploys the same folder from a private repo, if you'd
rather the source not be public.

## Local preview

Open `index.html` in a browser, or run a local server from this folder:
`python3 -m http.server 8000` → visit `http://localhost:8000`.
