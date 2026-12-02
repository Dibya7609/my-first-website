# DoTime

Marketing site for Dotime LLC (DoTime), a Wyoming limited liability company. White-label operations support for vacation rental property managers.

The public site is meant to live at [https://dotimellc.com](https://dotimellc.com). This repository builds a folder of static files plus `contact.php` for Namecheap shared hosting.

## Build

Requires Node.js 22.

```bash
npm ci
npm run build
```

`npm run build` writes the Namecheap bundle to `dist/`. Do not set `BASE_PATH` for that build. URLs stay at the domain root (`/pricing/`, `/contact/`, and so on).

```bash
npm run dev
```

opens a local preview with the same pages.

## Deploy to Namecheap

1. In cPanel, turn on the free AutoSSL (or another valid certificate) for `dotimellc.com` and `www.dotimellc.com`. Do this before relying on the HTTPS redirect.
2. Upload the **contents** of `dist/` into `public_html`. Not the `dist` folder itself. `index.html`, `.htaccess`, `contact.php`, `config.json`, and the page folders should sit directly in `public_html`.
3. Confirm `public_html/contact.php` and `public_html/config.json` uploaded. The form posts to `contact.php`, which emails the address in `config.json` with PHP `mail()`.
4. Visit `https://dotimellc.com/` and submit the contact form once. Also open a policy link from the footer on a phone.

`.htaccess` sends every `http://` and `www` request to `https://dotimellc.com` and serves `/404.html` for missing pages.

Clean URLs are folders with `index.html` (`/pricing/` is `pricing/index.html`). Apache's directory index handles that. No rewrite map is required.

## Config

`public/config.json` is the only place these values live. The Astro site imports that file. `contact.php` reads the same file for the inbox.

| Key | What it does |
| --- | --- |
| `email` | Public email and the inbox the form mails. Currently `hello@dotimellc.com`. |
| `phoneDisplay` | The phone number as people read it. |
| `phoneTel` | The `tel:` link, digits and a leading `+`. |
| `calendlyUrl` | A `https://` Calendly link. An empty string renders nothing. No embed ships until this is a real URL. |

Change the file, rebuild, and upload `dist/` again. The mailbox itself is created in cPanel email, not in this repo.

## GitHub Pages preview

`.github/workflows/pages.yml` builds with `BASE_PATH` set to the repository name and deploys that build to GitHub Pages. The preview is noindex. Canonical URLs still point at `https://dotimellc.com`. PHP does not run on Pages. The contact page detects a `github.io` host and tells people to email or call instead of posting the form.

The Namecheap artifact is still a normal `npm run build` with no `BASE_PATH`.

## Check a build

```bash
npm run build
node scripts/check-site.mjs
php -l dist/contact.php
```
