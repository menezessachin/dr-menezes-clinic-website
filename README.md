# Dr. Wilson Pathology Lab — Website

Official website for **Dr. Wilson Pathology Lab** in Garden Colony, Mahim, Mumbai — led by **Dr. Wilson Menezes** (M.D. Pathology, TNMC Mumbai).

Built as a fast, senior-friendly, mobile-first static website using plain HTML, CSS, and JavaScript with zero build dependencies.

## Features

- **Senior-friendly & mobile-first:** Large, high-contrast typography (`19px` base), clear touch targets, and a sticky mobile bottom bar (`Call Lab` | `Book on WhatsApp`).
- **WhatsApp appointment booking & direct calling:** Every booking button opens WhatsApp with a pre-filled message; every call button dials the lab directly.
- **Live Mumbai (IST) timings:** Displays opening hours and automatically computes whether the lab is currently open or closed in `Asia/Kolkata` time.
- **Address & Google Maps:** Confirmed Garden Colony, Mahim address with an embedded Google Map, one-tap Google Maps directions, and Copy Address button.

## Project Structure

```
.
├── index.html       # Semantic single-page layout
├── css/
│   └── styles.css   # Warm porcelain + classic navy + WhatsApp green design system
└── js/
    ├── data.js      # Single configuration file (phone, WhatsApp, timings, address)
    └── app.js       # Syncs links/timings from data.js, IST status, Copy Address
```

## Updating Lab Details

Edit [`js/data.js`](js/data.js) to update the phone number, WhatsApp number, opening hours, or address (and update the corresponding static fallback text/JSON-LD in [`index.html`](index.html)).

## Local Preview & Deployment

Run locally with any static server:

```bash
python3 -m http.server 8080
```

Deploy directly via **GitHub Pages**, **Cloudflare Pages**, or **Vercel** from the `main` branch root.
