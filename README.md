# PanelPop Comics

A complete comic and webtoon reading platform for a fictional Dhaka-based
publisher, PanelPop Comics Ltd. (Dhanmondi, Dhaka). Ink-black, pop-yellow and
hot-coral comic styling: halftone dot texture, thick panel borders, offset
shadows, speech-bubble chips and a starburst badge.

## Pages (21)

- `index.html` — hero, trending carousel, today's updates, genre tiles, top creators
- `browse.html` — catalogue with search, genre/status/format filters, sorting, grid/list toggle
- `schedule.html` — Monday–Sunday episode update calendar
- `rankings.html` — most-read and highest-rated charts
- `series.html?id=…` — synopsis, full episode list, like/bookmark, star rating, comments
- `reader.html?series=…&ep=…` — vertical-scroll episode panels with original dialogue,
  progress bar, prev/next, like, bookmark, comments, width/brightness settings
- `creators.html` / `creator.html?id=…` — creator directory and profiles with follow buttons
- `publish.html` — Creator Studio series submission form (validated, saved to dashboard)
- `pricing.html` — Premium plans and coin packs in taka
- `checkout.html?item=…` — bKash / Nagad / card checkout, promo code `PANEL20` (20% off)
- `login.html` / `signup.html` / `forgot.html` — local accounts; passwords stored only as a
  salted iterated hash in the browser, never sent anywhere
- `dashboard.html` — library, reading history with progress, coins/Premium wallet,
  purchases, submissions, preferences, CSV export
- `about.html`, `contact.html`, `faq.html`, `blog.html`, `article.html?id=…`, `404.html`

## Catalogue

20 original fictional series across action, romance, fantasy, comedy, thriller,
slice of life, sci-fi and horror, by 10 fictional Bangladeshi creators. Episode
lists are generated per series (15–42 episodes). Episodes 1–5 are free; later
episodes unlock for 5 coins each or with Premium. New accounts start with 40 coins.

## Tech

Static HTML/CSS/JS, GitHub Pages compatible. Each page is a small stub
(`body data-page`, `main#app`) rendered by `app.js`; styling in `style.css`.
All state (accounts, wallet, unlocks, bookmarks, history, comments, orders,
submissions, theme, reader settings) persists in `localStorage`. Dark/light
theme toggle, phone-responsive, toast notifications, form validation throughout.

## Images

30 real photographs downloaded from Pexels (Pexels License) into `images/`,
used as series covers, episode panels, creator portraits and journal art.
Full credits in `images/SOURCES.md`. No hotlinking.
