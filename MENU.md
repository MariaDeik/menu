# MENU.md — what every file is and what every part does

This is a walkthrough of the whole `menu/` site, file by file and, inside each
HTML file, element by element. Read this once and you should be able to
verify the site just by comparing it to the code.

## Files in this folder

- `index.html` — home page / food menu. Your original hand-typed content.
- `drinks.html` — drinks menu, second page.
- `reserve.html` — new third page, the reservation form.
- `style.css` — the one stylesheet, shared by all three pages.
- `carousel.js` — the only JavaScript in the site; runs the photo gallery
  carousel on `index.html` only. Nothing else uses JS.
- `images/plov.jpg` — your existing photo of the plov dish.
- `MENU.md` — this file.

The reservation form (`reserve.html`) works with zero JavaScript, using
native HTML5 features only. The one exception to "no JS" in the whole site
is the gallery carousel on `index.html`, added because you specifically
asked for a JS carousel — see `carousel.js` below.

---

## index.html

Your original content — the `<h1>Plov house</h1>`, the two dish lines
(`Plov ... $12`, `Lagman ... $15`), the `images/plov.jpg` photo, and the
`Drinks` link — are all still there, in the same order, with the same
wording. What changed is only the wrapper around them:

- `<!DOCTYPE html>` and `<html lang="en">` — added. Tells the browser this is
  HTML5 and declares the page language; doesn't change how anything looks.
- `<meta charset="UTF-8">` — added. Ensures characters render correctly.
- `<link rel="stylesheet" href="style.css">` — added. Pulls in the shared
  stylesheet described below.
- `<header>` — new wrapper around the `<h1>` and a new `<nav>`. The `<nav>`
  has three links: Menu (this page), Drinks, Reserve a Table — this is the
  navigation that ties the three pages into one site.
- `<main>` — new wrapper around your original body content. Nothing inside
  it was reworded.
  - `<span class="price">$12</span>` / `<span class="price">$15</span>` —
    your prices are now wrapped in a `<span>` so CSS can color/bold them.
    The visible text `$12` and `$15` is unchanged.
  - `alt="Plov: rice with carrots and lamb"` — added to the `<img>` for
    accessibility (screen readers, broken-image fallback). `width="400"`
    is still your original attribute.
  - A second `<img>` was added under the Lagman line, hotlinked from
    `images.unsplash.com` (same approach as the drinks page's tea photo) —
    there's no local lagman photo yet, so this is a generic stock photo of a
    bowl of noodles, not an actual photo of your dish. It uses
    `class="dish-photo"` so it renders at the same 300px size as the drinks
    photo (see `.dish-photo` in `style.css`). Swap the `src` for
    `images/lagman.jpg` whenever you have a real photo to drop in.
- `<section class="gallery">` — new, below the Drinks link, holding the
  photo carousel:
  - `<h2>Gallery</h2>` — section title.
  - `<div class="carousel">` — the carousel widget, holding a prev button,
    the track, and a next button.
  - `<button class="carousel-btn prev">` / `<button class="carousel-btn next">`
    — the two arrow buttons. `type="button"` on both means clicking them
    can never accidentally submit a form.
  - `<div class="carousel-track">` — a 300×300px stage that holds all
    three `<img class="slide">` elements stacked exactly on top of each
    other (via CSS `position: absolute`); the images are the plov photo,
    the lagman stock photo, and the drinks page's tea photo. Only the one
    with `class="slide active"` is visible (CSS fades the rest to
    `opacity: 0`) — see `.carousel-track` / `.slide` in `style.css`.
  - `<script src="carousel.js" defer></script>` — right before `</body>`,
    loads the carousel's behavior (see `carousel.js` below). `defer` means
    it runs after the page's HTML is parsed, so it never blocks the page
    from loading. This is the only `<script>` tag in the whole site.
- `<footer>` — new, just `© 2026 Plov House`.

## drinks.html

Same treatment as `index.html`, plus one fix:

- The very first line of your original file was a stray line of text,
  `drinks.html`, sitting outside the `<html>` tag entirely. That looked like
  a leftover/typo (e.g. from a filename accidentally pasted into the file)
  rather than intentional content, since browsers would show it as loose
  text above the page. I removed it. Everything else — `Drinks` heading,
  `Green tea - $2`, the tea photo, `Compote - $3`, the `Back to menu` link —
  is unchanged in wording.
- `<h1>Plov house</h1>` now lives in the shared `<header>` (site brand, same
  as on every page), and your original `<h1>Drinks</h1>` became
  `<h2>Drinks</h2>` inside `<main>` — one `<h1>` per page (the brand), one
  `<h2>` for the page's own title. This is the only place text-level
  markup changed rather than just being wrapped.
- The photo's inline `style="max-width: 300px; width: 100%;"` was moved into
  the stylesheet as `class="dish-photo"` (see `.dish-photo` in `style.css`)
  so there's exactly one place — `style.css` — that controls appearance,
  per your "one CSS file" requirement. The rendered size is the same.
- `alt="Green tea"` added for accessibility.
- Same `<nav>` and `<footer>` as `index.html`.

Note: this page's photo is still hotlinked from `images.unsplash.com` (your
original choice) rather than stored locally — it needs an internet
connection to load. If you'd rather it work offline, download it into
`images/` and change the `src` to `images/tea.jpg` (or similar).

## reserve.html (new page)

The third page. Same `<header>`/`<nav>`/`<footer>` as the other two pages.
Inside `<main>`:

- `<h2>Reserve a Table</h2>` — page title.
- `<form action="mailto:reservations@plovhouse.example" method="post" enctype="text/plain">`
  — the reservation form. **Important**: `reservations@plovhouse.example`
  is a placeholder address (`.example` is a domain reserved for
  documentation, it's not a real mailbox). `mailto:` forms are a plain-HTML,
  zero-JavaScript way to "submit" a form on a static site: when the visitor
  clicks Reserve, their own email app opens with the form fields pre-filled
  in the body, addressed to your restaurant's email. It depends on the
  visitor having a configured email client, so it isn't as reliable as a
  real server — but it needs no backend and no JavaScript, matching what you
  asked for. To make it real: replace the address with your actual
  reservation email, or swap the `action` for a form-backend URL
  (Formspree, Netlify Forms, etc.) if you set one up later.
- Each field is a `<label for="...">` paired with an `<input id="...">` of
  the matching id, which is what makes clicking the label focus the input:
  - `name` (text, required)
  - `email` (type="email", required — browser validates the `@` format,
    no JS needed)
  - `phone` (type="tel", optional)
  - `date` (type="date", required — gives a native date picker for free)
  - `time` (type="time", required — native time picker)
  - `guests` (type="number", min 1 / max 20, defaults to 2, required)
  - `notes` (a `<textarea>`, optional, for special requests)
  - `<button type="submit">Reserve</button>` — submits the form.
  All the `required` / `type="email"` / `min`/`max` validation is native
  HTML5 — the browser blocks submission and shows its own error bubble if
  something's missing or malformed, with no JavaScript involved.

## carousel.js

The only JavaScript file in the site, loaded only by `index.html`. It's a
small, self-contained script with no dependencies:

- Wrapped in `(function () { ... })()` — an immediately-invoked function so
  its variables (`track`, `slides`, `index`, etc.) don't leak into the
  global scope.
- `if (!track) return;` — bails out silently if there's no `.carousel-track`
  on the page, so this same file could safely be linked from any page
  without erroring.
- `slides` — all the `<img class="slide">` elements inside the track (3 of
  them: plov, lagman, tea).
- `showSlide(newIndex)` — removes `active` from the current slide, wraps
  the requested index into range with `(newIndex + slides.length) %
  slides.length` (so clicking "previous" on the first photo wraps around
  to the last one, and vice versa), and adds `active` to the new slide.
  The CSS transition on `.slide` (`opacity 0.3s ease`) is what makes the
  swap a fade instead of an instant cut.
- The two `addEventListener('click', ...)` calls wire the prev/next buttons
  to `showSlide(index - 1)` / `showSlide(index + 1)`.

There's no auto-advance timer — the carousel only changes photo when a
visitor clicks a button, so it never moves on its own or fights with a
visitor mid-read.

## style.css

One stylesheet, loaded by all three pages, organized top-to-bottom in the
order things appear on a page:

- **Base** — `* { box-sizing: border-box; }` so padding doesn't blow out
  widths; `body` sets the font (a serif stack), background cream color,
  text color, and line spacing.
- **Header & nav** — the terracotta header band, the site title size, and
  the nav links (white, no underline until hover/focus, when an underline
  appears). Same on every page since every page shares the same
  `<header>` markup.
- **Page content** — `main` centers the content column and caps its width
  at 700px so text lines don't stretch too wide; `main h2` and `main a` are
  tinted the same terracotta as the header for visual consistency; `main
  img` makes every photo block-level, responsive (`width: 100%` inside a
  `max-width`), rounded-corner, with spacing above/below.
- **`.dish-photo`** — overrides `main img`'s 400px cap down to 300px; this
  is what reproduces the drinks-page photo's original size after its inline
  `style` was moved here.
- **`.price`** — bold + terracotta, applied to every `<span class="price">`
  on the menu and drinks pages.
- **Gallery carousel** — `.gallery` just adds top margin before the section;
  `.carousel` centers the prev button / track / next button in a row;
  `.carousel-track` is the fixed 300×300px stage, clipped with
  `overflow: hidden`; `.carousel-track .slide` stacks every photo exactly on
  top of each other with `position: absolute` and `object-fit: cover` (so
  differently-shaped photos all fill the same square without stretching),
  starting invisible (`opacity: 0`); `.slide.active` is the one exception,
  set to `opacity: 1`, and the `transition` on `.slide` is what makes
  switching photos fade instead of snap; `.carousel-btn` styles the round
  prev/next arrow buttons in the same terracotta as everything else.
- **Footer** — small, muted, centered text.
- **Reservation form** — `form` lays out the fields in a single column with
  small gaps; `form label` is bold with space above it; `form input,
  form textarea` share consistent padding/border/background; `form button`
  is the terracotta "Reserve" button with a darker hover state.

---

## How to check it yourself

Open `index.html` in a browser (double-click it, or `open index.html` on
macOS). Click through Menu → Drinks → Reserve a Table using the nav bar at
the top of every page, and confirm the Reserve form's fields match the list
above. On `index.html`, scroll to the Gallery section and click the prev/next
arrows — the photo should fade to the next one each time, wrapping around
at both ends.
