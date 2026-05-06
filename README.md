# Portfolio Website — Yga Gregoria

Live: [www.ygagregoria.com](https://www.ygagregoria.com)

## Overview

Personal portfolio website showcasing design and development projects, photography, and an AI-powered chat assistant.

## Tech Stack

**Frontend**
- HTML5, CSS3, Vanilla JavaScript
- Bootstrap 5 (self-hosted)
- Font Awesome (self-hosted)
- Lato font via custom `@font-face` (self-hosted)
- marked.js for markdown rendering (self-hosted)

**Backend** *(private repo)*
- Node.js + Express
- Anthropic API (Claude) with streaming via Server-Sent Events (SSE)
- Rate limiting, input validation, jailbreak detection

**Hosting & Infrastructure**
- Deployed on Railway
- DNS managed via Cloudflare
- No external CDN calls — all assets served locally (GDPR compliant)

## Features

- Responsive design — mobile, tablet, desktop
- AI chat widget (Spark) — streams responses in real time, mobile-dedicated full-screen page
- Photography gallery with lightbox
- Project pages with interactive panels
- Full-screen mobile navigation menu
- GDPR compliant — no cookies, no tracking, no external asset requests

## Structure

```
├── index.html              # Homepage
├── contact.html            # Contact page
├── photography.html        # Photography index
├── chat.html               # Mobile chat page
├── style.css               # Global styles
├── js/
│   └── components.js       # Navbar, footer, chat widget
├── projects/               # Individual project pages
├── photography/            # Individual photography series
├── img/                    # All images
└── vendor/                 # Self-hosted libraries
```

## AI Chat (Spark)

The chat widget connects to a private Node.js backend that:
- Maintains conversation history client-side and sends it with each request (stateless API)
- Streams responses token by token using Server-Sent Events
- Includes rate limiting (per IP), input length validation, and jailbreak pattern detection
- On mobile (≤575px) opens as a dedicated full-screen page (`chat.html`)

The backend code is kept in a private repository for security reasons.

## GDPR

All third-party libraries (Bootstrap, Font Awesome, Lato, marked.js) are self-hosted to prevent IP address leakage to external CDNs. See [Datenschutz](https://www.ygagregoria.com/datenschutz.html) for full privacy policy.
