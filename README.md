# Healthvalors website (Valora)

Static multi-page website built with Vite and React. `npm run build` writes ready-made HTML for every page
(home, about, solutions, eight product pages, impact and FAQs, blogs, contact), so it runs on any static host, including cPanel.

## Run locally

```
npm install
npm run dev        # http://localhost:3000
```

## Build for production

1. Copy `.env.example` to `.env.production` and set `VITE_SITE_URL` to the live domain (used for canonical links, sitemap.xml and robots.txt).
2. Run `npm run build`.
3. The `dist/` folder is the whole site. `npm run preview` serves it locally.
4. `npm run package` builds and zips it as `healthvalors-cpanel.zip`, ready to upload and extract.

## Deploy on cPanel

1. In cPanel open **File Manager** and go to `public_html` (or the folder of the domain).
2. Upload **the contents of `dist/`** (not the `dist` folder itself). Make sure the hidden file `.htaccess` is uploaded too
   (File Manager: Settings, then "Show hidden files").
3. Turn on SSL (AutoSSL / Let's Encrypt) for the domain. `.htaccess` sends all traffic to HTTPS.
4. Open the site, then check `/sitemap.xml`, `/robots.txt` and an unknown address (it should show the 404 page).
5. Submit `https://your-domain/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

AI chat: needs the separate service in `agent/`. Set `VITE_CHAT_API_URL` before building, otherwise the chat button is hidden.

Notes
- The site must sit at the root of its domain or subdomain (links start with `/`). For a sub-folder, set `base` in `vite.config.ts` and adjust the paths in `.htaccess`.
- Demo enquiry form (`src/valora/EnquiryForm.tsx`): emailed to inquiry@healthvalors.com by `POST /api/enquiry` in `agent/`. Set the `SMTP_*` values there (see `agent/.env.example`). If the service cannot be reached, the form offers email or WhatsApp with the details filled in.
- Corporate film: change it in the CMS under "Images and film".

## Editing the site (CMS)

**On your computer:** run `npm run dev` and open http://localhost:3000/HV. Saving changes the files on disk; commit and push them to publish.

**Online:**

The text editors change lives in `content/*.json` and the chatbot knowledge in `agent/data/knowledge.md`.
The editor screens are defined in `.pages.yml` for [Pages CMS](https://pagescms.org).

1. Sign in at https://app.pagescms.org with GitHub, install its GitHub App on this repository only, and open the repository.
2. Edit and save. Each save is a commit on `main`.
3. GitHub Actions (`.github/workflows/deploy.yml`) checks the content, builds the site and uploads it.
   A mistake fails the check and the live site stays as it was; the Actions tab shows what to fix.

To switch on the upload, add the repository secrets `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`
(an FTP account made in cPanel). Variables: `FTP_DIR` (default `public_html`; use `.` if the FTP account
already starts in that folder), `VITE_SITE_URL` and `VITE_CHAT_API_URL`.

Good to know
- The upload never deletes files on the server. After renaming or removing a blog or solution, delete its old folder in cPanel.
- Chatbot knowledge reaches the live assistant only when the `agent/` service is redeployed.
- The enquiry email recipient is set in `agent/app/enquiry.py`, not in the CMS.
- The eight original solutions can be edited but not removed. Page titles, headlines and other page text are still in the code.
- If a large film will not upload in the CMS, add it to `public/media/` through GitHub instead.

## Cookies and visitor records

The banner appears only when the backend address is known (`VITE_CHAT_API_URL`, or locally). Nothing is stored until
a visitor presses Accept. Records live in the backend database (`agent/data/agent.db`), are deleted after 180 days
without a visit, and are listed at http://localhost:3000/HV under Visitors using `VISITOR_ADMIN_KEY` from `agent/.env`.
For live records, enter the hosted backend address there and add `http://localhost:3000` to its `ALLOWED_ORIGINS`.

## Where to edit things

| What | File |
|---|---|
| Solutions, modules, FAQs, blogs, clients, reviews, contact details, images | CMS (`content/`, `public/uploads/`) |
| On-screen demo data | `src/data/valora.ts` |
| Page titles, descriptions, URLs, structured data | `src/seo.ts` |
| Pages and sections | `src/valora/pages.tsx` |
| Styles | `src/valora.css` |
| AI chat widget | `src/valora/Chat.tsx` (backend and answers in `agent/`, see `agent/README.md`) |
| Keyword plan and SEO checklist | `docs/seo-keyword-map.md` |
