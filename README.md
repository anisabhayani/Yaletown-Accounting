# Yaletown Accounting — website

A plain HTML/CSS/JS site. No build tools, no server required to edit —
just open a file, change the text, save, refresh your browser.

## Files

- `index.html`, `services.html`, `about.html`, `team.html`, `faq.html`,
  `contact.html`, `privacy.html`, `terms.html`, `404.html` — one file per page
- `css/style.css` — all styling in one place (colors, fonts, spacing)
- `js/main.js` — mobile menu + FAQ search/filter behaviour

## Making edits

Open any `.html` file in a text editor (VS Code is a good free option).
Text lives right in the HTML between tags, e.g.:

```html
<h1>Tax filed on both sides of the border, handled by one firm that speaks both systems.</h1>
```

Change the words between `<h1>` and `</h1>`, save, and refresh the page in
your browser to see the change. The same goes for any `<p>`, `<h2>`, `<li>`,
etc.

Every page repeats the same header and footer — if you change the phone
number or nav links, update it in all nine files (find-and-replace in your
editor across the folder is the fastest way).

### Things marked `[in brackets]`
Search each file for square brackets — these are placeholders for real
content you'll want to fill in yourself:
- Team bios and photos (`team.html`)
- Consultation pricing (`faq.html`)
- Privacy policy and terms of service text (`privacy.html`, `terms.html`) —
  have these reviewed by a lawyer before launch, given the sensitive
  financial data this site's forms will collect

### Colors and fonts
All in `css/style.css` near the top, under `:root`. Change a hex value once
and it updates everywhere that color is used. Current brand colors:
- Emerald `#00AE6F` (PMS 7480C) — primary accent
- Mint `#AFDBBB` (PMS 351C) — soft backgrounds
- Black `#000000` (PMS Black 6C) — secondary/ink

Fonts are self-hosted from `assets/fonts/` (no internet dependency except
for IBM Plex Mono, used only for small data-style labels):
- **YA Agentur** — the display face used in the big hero headline (`h1`)
  and the logo itself. This is a licensed font (see the EULA that came in
  YA_FONTS.zip) — keep that license on file, and only use the font file on
  this site, not redistributed elsewhere.
- **Josefin Sans** — body text, nav, buttons, and smaller headings. Open
  source (SIL Open Font License), so no restrictions there.

## Making the contact form actually send email

Right now the form in `contact.html` doesn't send anywhere — there's no
backend. Two free, no-code ways to fix that:

1. **Formspree** (formspree.io) — sign up, create a form, and you'll get a
   URL. In `contact.html`, find this line:
   ```html
   <form id="contact-form" action="#" method="post">
   ```
   and change `action="#"` to your Formspree URL.

2. **Netlify Forms** — if you host on Netlify, add `netlify` as an
   attribute on the same `<form>` tag and Netlify handles the rest.

## Putting it online

This is a static site, so hosting is simple and cheap:
- **Netlify** or **Vercel** — drag-and-drop the whole folder, free tier, live
  in minutes, includes free HTTPS. Good default choice.
- Your own domain (e.g. yaletownaccounting.com) can be pointed at either.

## What this site does not include yet

Per the original scope discussion, still separate from this build:
- Secure client portal, intake, and e-signature
- Email automation
- A CMS/admin panel for non-technical editing (this version is edited by
  hand, directly in the HTML — ask me if you'd like a walkthrough of adding
  a simple CMS later, like Netlify CMS)
