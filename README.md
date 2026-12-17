# Para Throwball Association of Maharashtra — Official Website

A fast, accessible, bilingual (English / मराठी) website for the state governing body of Para Throwball in Maharashtra.
Plain HTML, CSS and JavaScript: no build step, no database, free to host.

## Site map (16 pages)

| Page | File | What it's for |
|---|---|---|
| Home | `index.html` | Hero, upcoming events, athlete pathway, office bearers, news, ways to get involved |
| About | `about.html` | Who we are, mission & vision, what we do, affiliation chain (World → Asia → India → Maharashtra) |
| Leadership | `leadership.html` | Executive committee, standing committees, district secretaries |
| The Sport | `sport.html` | How a rally works, court, faults, eligibility & classification, what to bring, FAQ |
| Events | `events.html` | Filterable calendar (State / Camp / National / International), recent events, results table |
| Districts | `districts.html` | All 36 districts by division, searchable; click a district to see its unit; how to affiliate |
| Founder of Para Throwball | `people.html` | Dr. V. Albert Premkumar, Father of Para Throwball; South Asian 2026 medals and team staff |
| Media | `media.html` | Newspaper clippings (click to read full size) and match videos |
| Athletes | `athletes.html` | Team Maharashtra squad, selection policy, Athletes' Commission |
| News | `news.html` | Announcements and match reports |
| Gallery | `gallery.html` | Photo gallery with full-screen viewer |
| Join | `join.html` | One registration form for athletes, coaches, referees, district units, volunteers, sponsors, schools |
| Downloads | `downloads.html` | Forms, rulebook, classification guidelines, constitution, reports, circulars |
| Contact | `contact.html` | Enquiry form, email, phone, WhatsApp, map |
| Website policies | `policies.html` | Terms of use, privacy, copyright, hyperlinking, disclaimer, accessibility statement, help |
| 404 | `404.html` | Friendly "page not found" |

Design: formal government-portal style (white header with the full name in Marathi and English, navy menu bar with drop-downs, "Latest updates" ticker, notice board, formal footer with website policies and a "Last updated" date). Change `lastUpdated` and `lastUpdatedText` in `js/data.js` whenever you update the site.

Earlier additions: official logo and colours, an Affiliation & recognition section (World → Asia → India → Maharashtra) on the home and About pages and in the footer, an interactive "How a rally works" court on the home and Sport pages, and a countdown to the next event in the hero.

Built in on every page: text-size buttons (A− A A+), high-contrast mode, English/Marathi switch, skip-to-content link,
keyboard-friendly navigation, a WhatsApp button, and a mobile menu.

## Updating content — edit ONE file

Almost everything lives in **`js/data.js`**: office bearers, committees, events, results, news, district secretaries,
athletes, gallery photos, downloadable documents, partners, address, phone, email and social links.

- Items with `placeholder: true` show a small orange **"To be updated"** tag. Delete that line once real details are in.
- **Photos of office bearers / athletes:** put the image in `assets/img/` (e.g. `assets/img/president.jpg`) and set `photo: "assets/img/president.jpg"`.
- **Documents:** put the PDF in `docs/` and set `file: "docs/rulebook.pdf"`.
- **Gallery:** put photos in `assets/img/` and add `{ src: "assets/img/x.jpg", caption: "..." }` lines.
- **District unit appointed:** add it to `districtContacts`, e.g. `"Pune": { secretary: "Name", phone: "+91 ..." }`. The district turns blue on the Districts page.
- **Marathi text:** any element with `data-mr="..."` switches to that text when the मराठी button is pressed. Add `data-mr` to more headings/paragraphs to translate more of the site.

## Adding newspaper clippings and videos (do this after every event)

**Newspaper clipping:** save the scan or photo as a JPG/WebP in `assets/img/` (e.g. `assets/img/press-lokmat-2027-01-20.jpg`), then add a line to `press` in `js/data.js`:

```js
{ title: "Headline in English", outlet: "Lokmat", language: "Marathi", date: "2027-01-20", edition: "Pune edition, page 12", about: "One line on what the story covers.", image: "assets/img/press-lokmat-2027-01-20.jpg", link: "" },
```

**Video:** upload it to the association's YouTube channel, copy the video ID (the part after `watch?v=` or `youtu.be/`), and add a line to `videos`:

```js
{ youtube: "VIDEO_ID", title: "State Championship 2027, men's final", date: "2027-01-20" },
```

The newest items appear first on the Media page and the two newest clippings appear on the home page.

## Founder, coaches and medals

- `people` in `js/data.js` holds the founder's profile (copy the block to add more people). To add the founder's photo, save it as `assets/img/albert-prem-kumar.jpg`, set `photo:` to that path and delete `placeholder: true`.
- Add more coaches by copying a profile block.
- `honours` holds Team India's international medals; `coachingStaff` holds the team staff and captains.
- `recognition` holds the Paralympic Committee of India recognition; add the letter PDF in `docs/` and set `letter:`.

## Making the forms deliver to your inbox

1. Create a free form at <https://formspree.io> using the association email.
2. Copy the endpoint (looks like `https://formspree.io/f/abcdwxyz`).
3. Paste it into `formEndpoint` in `js/data.js`.

Until then, the forms open the visitor's email app with everything filled in, so nothing is lost.

## Publishing

### GitHub Pages (free)
1. Create a new repository on GitHub, e.g. `ptam-website`, and upload all files in this folder (keep the folder structure).
2. Repository **Settings → Pages → Source: Deploy from a branch → `main` / root** → Save.
3. The site appears at `https://<your-username>.github.io/ptam-website/` within a minute or two.

### Netlify or Vercel (free, also supports a custom domain easily)
Import the GitHub repository. Build command: *(leave empty)*. Publish directory: `/` (root).

### Custom domain
Buy a domain (e.g. `parathrowballmaharashtra.org`), add it under GitHub Pages / Netlify / Vercel settings, and follow their DNS instructions.
Then replace `YOUR-DOMAIN` in `sitemap.xml` and `robots.txt`, and update the email in `js/data.js`.

## Folder structure

```
index.html … contact.html, 404.html   pages
css/style.css                         design system (colours, type, layout)
css/fonts.css + assets/fonts/         self-hosted font: Mukta (English + Marathi)
js/data.js                            ALL editable content
js/main.js                            header, footer, menu, accessibility, language, page renderers, forms
assets/img/logo.webp / logo.png      official association logo (header, footer)
assets/img/hero-player.webp           player artwork from the logo, used in the home page hero
assets/img/icon-*.png, favicon-48.png phone home-screen and browser-tab icons
tests/                                automated test suite (see below)
assets/og-image.png                   preview image shown when the link is shared on WhatsApp / social media
docs/                                 put PDFs here
```

Fonts are licensed under the SIL Open Font License.

## Affiliation details to fill in (`js/data.js`)

- `org.affiliationNo` — your PTFI affiliation number.
- `org.affiliationCertificate` — put the certificate PDF in `docs/` and give its path; a "View affiliation certificate" button appears.
- `affiliations[].logo` — add the WPTF, Asian and PTFI logos to `assets/img/` (with their permission) and set the paths. Until then a lettered badge is shown.

## Testing

```
pip install playwright && python -m playwright install chromium
python tests/run_tests.py
```

Checks all 13 pages on desktop and mobile: JavaScript errors, broken links and images, alt text, accessibility (axe-core),
sideways scrolling on phones, and every interactive feature (menu, Marathi switch, contrast, text size, rally demo,
event filter, district search, forms). Results are written to `tests/report.md`. The last run: **279 of 279 checks passed.**
