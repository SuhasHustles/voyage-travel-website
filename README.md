# ✈️ Voyage — Travel Website

A modern, responsive, **4-page travel website** built with plain **HTML, CSS and JavaScript** (no frameworks). Voyage doesn't just list destinations — it helps visitors **decide** with a Smart Match quiz, side-by-side comparison, favourites and a personal trips dashboard.

🔗 **Live demo:** https://suhashustles.github.io/voyage-travel-website/

---

## Problem

Most travel websites are static brochures: a list of places and a contact form. Visitors with a budget, a limited number of days and a travel mood are left to compare everything on their own.

## Solution

Voyage turns the browsing experience into a guided one:

- **Smart Match quiz** – 3 questions (vibe, budget, trip length); every destination is scored out of 100 and the top 3 are shown with a **% match**.
- **Compare tool** – pick up to 3 destinations and see them side by side, with the best rating / lowest price highlighted automatically.
- **Personal account (no server needed)** – favourites, trip requests and passwords are stored in the browser with `localStorage`.

---

## Features

| Area | What it does |
|---|---|
| 🏠 Landing page | Welcome hero with typing effect, animated counters, feature cards, destination slider, testimonials slider, call-to-action |
| 🧭 Navigation | Same navbar on all 4 pages, sticky + blur on scroll, mobile hamburger menu, dark / light mode toggle |
| 🗺️ Destinations | 12 destinations with live search, category filter, sort by price / rating, booking pop-up with live price calculator |
| ♥ Favourites | Heart button on every card, saved in the browser, "Favourites" filter |
| ⇄ Compare | Floating compare bar + comparison table (up to 3 destinations) |
| ✨ Smart Match | Quiz-based recommendation engine with % match |
| 🖼️ Gallery | Filterable photo grid + full-screen lightbox (arrow keys, Esc, swipe) |
| 🔐 Login / Register | Validation with error + success messages, password-strength meter, show/hide password |
| 🔑 Forgot password | Find account → set a new password (demo flow) |
| 🧳 My Trips | Trip requests with total price, cancel option, plus saved favourites |
| 📬 Contact + FAQ | Validated contact form with character counter, accordion FAQ |
| 📜 Privacy Policy | Pop-up linked from the footer and register form |
| ⏳ Loading screen | Animated logo loader shown on first visit |

**Also included:** scroll-reveal animations, toast notifications, back-to-top button, newsletter sign-up, fully responsive layout, keyboard-friendly controls.

---

## Screenshots

### Home
![Home](screenshots/01-home.png)

### Smart Match (innovation)
![Smart Match](screenshots/02-smart-match.png)

### Destinations — search, filters, favourites
![Destinations](screenshots/03-destinations.png)

### Compare destinations
![Compare](screenshots/04-compare.png)

### Booking form with validation
![Booking validation](screenshots/05-booking-validation.png)

### Gallery lightbox
![Gallery](screenshots/06-gallery-lightbox.png)

### Login with validation
![Login](screenshots/07-login.png)

### Register with password-strength meter
![Register](screenshots/08-register.png)

### My Trips & Favourites
![My Trips](screenshots/09-my-trips.png)

### Dark mode
![Dark mode](screenshots/10-dark-mode.png)

### Contact page
![Contact](screenshots/12-contact.png)

### Mobile
<img src="screenshots/11-mobile.png" alt="Mobile view" width="320">

---

## Tech Stack

- **HTML5** – semantic structure (`header`, `nav`, `main`, `section`, `article`, `figure`, `form`, `footer`), ARIA labels
- **CSS3** – CSS variables, light/dark themes, Flexbox + Grid, media queries, keyframe animations, transitions
- **JavaScript (ES6)** – DOM manipulation, event delegation, regex form validation, `localStorage`, `IntersectionObserver`, timers, a scoring algorithm

---

## Project Structure

```
voyage-travel-website/
├── index.html            # Landing page
├── destinations.html     # Destinations, search, compare, booking
├── gallery.html          # Photo gallery + lightbox
├── login.html            # Login, register, forgot password, My Trips, contact, FAQ
├── css/
│   └── styles.css        # Design system, layout, animations, responsive rules
├── js/
│   └── script.js         # All behaviour (validation, sliders, quiz, compare, auth…)
├── img/                  # Destination artwork + logo
├── screenshots/          # Images used in this README
├── PROJECT_NOTES.md      # Viva notes: innovation, marks mapping, Q&A
└── README.md
```

---

## How to Run

No installation needed.

1. Download or clone the repository
   ```bash
   git clone https://github.com/SuhasHustles/voyage-travel-website.git
   ```
2. Open the folder and double-click **`index.html`** (or use the *Live Server* extension in VS Code).

**Demo account:** `demo@voyage.com` / `Demo@1234`

---

## Notes

- All data (accounts, favourites, trips) lives in your browser's `localStorage`; nothing is sent to a server. A production site would use a backend and hashed passwords.
- Destination pictures are original vector artwork generated for this project.

## Authors

**Suhas M N** — [@SuhasHustles](https://github.com/SuhasHustles) and **Srujan**

Mysuru, Karnataka, India

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
