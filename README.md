# 🌿 WS Pilates - Landing Page

> Landing page for WS Pilates, a Pilates studio in Jardim das Américas, Curitiba, Brazil. Built to present the studio and lead visitors to book a trial class over WhatsApp.

![Status](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-0abab5?style=for-the-badge)
![Deploy](https://img.shields.io/badge/Deploy-Vercel-black?style=for-the-badge&logo=vercel)

**Live at:** https://wspilates.com.br/

> The site content is in Brazilian Portuguese, the language of the studio's clients.

## 🚀 About

A conversion-focused page that conveys the studio's modern, welcoming atmosphere and keeps booking one click away.

The architecture is **data-driven**: all content (copy, links, colors, carousel photos, feature cards) lives in `src/data.json`. Content and presentation stay decoupled, which simplifies maintenance and makes the project reusable as a template for other businesses.

## 🛠️ Tech Stack

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

## ✨ Features

- **WhatsApp booking:** the hero, navbar, closing call to action and floating button all open a chat with a pre-filled message.
- **Feature cards:** the studio's strengths, defined in `data.json`.
- **Photo carousel:** built from scratch in React, with arrows, thumbnails and keyboard navigation while the gallery has focus.
- **Location:** embedded Google map plus route buttons for Google Maps and Waze.
- **Responsive:** fluid typography with `clamp()` and a layout tuned for mobile.
- **Accessibility:** labelled controls, visible focus, a skip link and support for `prefers-reduced-motion`.
- **SEO and sharing:** title, description, Open Graph tags (link previews) and JSON-LD structured data for the business.
- **Security:** HTTP headers set in `vercel.json` (Content-Security-Policy, HSTS, framing protection and others).

## 📁 Project Structure

```
index.html            Title, meta tags, Open Graph and structured data
vercel.json           Security and cache headers
public/               Logo and photos
src/
  data.json           All site content
  App.jsx             Page composition
  Navbar.jsx          Sticky navigation
  Hero.jsx            Hero with the main actions
  Diferenciais.jsx    Feature cards
  About.jsx           Gallery and "O Studio" text
  Cta.jsx             Closing call to action
  Location.jsx        Address, routes and map
  Footer.jsx          Footer
  AIWhatsAppWidget.jsx  Floating WhatsApp button
  Icons.jsx           Inline SVG icons
  whatsapp.js         WhatsApp link builder
  index.css           Styles
```

## ✏️ Editing Content

Edit `src/data.json`. The most common fields:

| Field | What it changes |
| --- | --- |
| `telefone` and `whatsappMensagem` | WhatsApp number and opening message |
| `hero` | Tagline, title, subtitle and button labels |
| `diferenciais` | Feature cards |
| `sobre.carrossel` | Gallery photos (files in `public/`) |
| `sobre.texto` | "O Studio" text (a blank line separates paragraphs) |
| `localizacao` | Address and map |
| `tema` | Colors |

If the address or phone number changes, also update the structured data in `index.html`.

## 🔒 Security

`vercel.json` only allows scripts from the site itself, fonts from Google Fonts and the Google Maps embed. When adding an external service (for example, embedding a Google Calendar or an analytics script), its domain must be allowed in the `Content-Security-Policy`, otherwise the browser blocks it.

This project is a static page with no login or database. No sensitive data belongs in the code or in `data.json`, since everything here is public.

## 🔮 Roadmap

- [ ] **Schedule:** show the studio's shared Google Calendar.
- [ ] **Admin area:** authenticated access with data protected on the server.
- [ ] **n8n integration:** automated customer service flows.
- [ ] **AI agent on WhatsApp:** answer questions about classes and schedules, and book trial classes.

## 💻 Running Locally

```bash
# Clone the repository
git clone https://github.com/SoaresThales/wspilates-site.git

# Enter the project folder
cd wspilates-site

# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build
```

## 📝 Changelog

### 1.0.0

**Fixed**
- Booking button now opens WhatsApp.
- WhatsApp opening message was sent as "undefined".
- "O Studio" navbar link pointed to a missing section.
- About text is split into paragraphs and no longer justified.

**Added**
- Feature cards and a closing call to action.
- Route buttons for Google Maps and Waze.
- Brand mark and booking button in the navbar.
- SEO metadata, Open Graph tags and structured data.
- Security headers in `vercel.json`.
- Accessibility and mobile layout improvements.

---

Developed by Thales Soares
