# Voyage — Travel Website (Project Notes for Viva)
**Team:** Suhas M N & Srujan · Mysuru, Karnataka

**Tech:** HTML5 · CSS3 · JavaScript (no frameworks, no libraries)
**Demo login:** demo@voyage.com / Demo@1234
**How to run:** open `index.html` (keep the `img` folder next to the HTML files).

## Pages (4)
| Page | File | What it contains |
|---|---|---|
| Home | index.html | Welcome hero + typing effect, stats counters, features, **slider**, **Smart Match quiz**, testimonials slider, CTA |
| Destinations | destinations.html | 12 destinations, search, category filter, sort, favourites, compare, booking pop-up |
| Gallery | gallery.html | Filterable photo gallery + **lightbox** (arrow keys / swipe) |
| Login & Contact | login.html | **Login**, register, forgot password, My Trips, contact form, FAQ |

## ✨ INNOVATION (answer for "What is innovative in your project?")
> "Most travel websites only list places. Voyage **helps the user decide**.
> 1. **Voyage Smart Match** – a 3-question quiz (vibe, budget, trip length). JavaScript scores every destination out of 100 (50 pts category, 30 pts budget, 20 pts duration) and shows the top 3 with a **% match**.
> 2. **Side-by-side Compare** – pick up to 3 destinations; the table automatically highlights the best rating, lowest price and lowest price-per-day.
> 3. **Personal account without a server** – favourites, trip requests and passwords are saved with browser **localStorage**, so *My Trips & Favourites* works per logged-in user, including cancel, and a working **forgot-password / reset** flow.
> 4. Extra polish: dark mode that is remembered, animated loading screen, live price calculator, password-strength meter, everything responsive."

## Marks mapping
- **HTML (4):** semantic tags (header, nav, main, section, footer, article, figure, form, label), ARIA labels, 4 linked pages, forms with proper inputs.
- **CSS (4):** CSS variables, light/dark themes, Flexbox + Grid, media queries (phone/tablet/desktop), keyframe animations, transitions, hover effects, sticky blurred navbar.
- **JS (4):** DOM manipulation, event listeners & event delegation, form validation (regex), localStorage, array methods (filter/sort/map), IntersectionObserver (scroll animations), timers (typing effect, slider autoplay), scoring algorithm.
- **Innovation (2):** see above.

## Mandatory features → where
| Requirement | Where |
|---|---|
| Login page | login.html (login / register / forgot) |
| Form validation | Login, register, reset, contact, trip request, newsletter — red errors, green ticks, success messages |
| Animations | Loader, typing text, scroll reveal, counters, card hover, heart pop, page transitions |
| Photo gallery | gallery.html + lightbox |
| Event handlers | click, submit, input, blur, keydown (Esc, ←, →), scroll, resize, touch swipe |
| Sliding sections | Featured slider (autoplay, arrows, dots, swipe) + testimonial sliders |
| Welcome message | Home hero: "Welcome to Voyage…" |
| Navigation | Same navbar on all 4 pages; mobile hamburger menu |

## Likely viva questions
- **Where is data stored?** In the browser's localStorage (no backend). Real sites would use a server + database and hashed passwords.
- **How does validation work?** Regular expressions + rule functions; errors shown on blur and while typing.
- **How does the slider work?** The track is moved with `transform: translateX(-n*100%)`; JS changes `n`; autoplay uses `setInterval`.
- **How does Smart Match work?** `score(d)` adds category + budget + duration points; destinations are sorted by score; top 3 shown.
- **How is it responsive?** CSS Grid/Flex + `@media (max-width: 980px / 820px / 600px)`.
- **How does dark mode persist?** Theme saved in localStorage and applied via `data-theme` on `<html>`.
- **Files:** `css/styles.css` (design), `js/script.js` (all behaviour), `img/` (pictures + your logo).
- **To see the loading screen again:** close the tab and open the site in a new tab (it shows once per session).
