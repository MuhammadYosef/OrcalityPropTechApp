🏡 Orcality — Luxury Real Estate Platform

A modern, elegant, high-performance real estate web application built with React + Vite, designed to showcase luxury properties with smooth UI/UX, advanced filtering, SEO optimization, and a premium brand experience.

Live Production: https://www.orcality.com

✨ Features

🏠 Dynamic property listing system

🔍 Advanced search & filtering

📱 Fully responsive premium UI design

🎨 TailwindCSS with a custom luxury theme

⚡ Blazing fast Vite build + optimized assets

🌍 SEO-optimized (Open Graph, Twitter Cards, Canonical, JSON-LD, custom favicon)

🔗 Pretty routing with SPA fallback for Vercel

📬 Contact form with email submission (Web3Forms / FormSpree / etc.)

📎 Scroll-to-top on route change

❌ Custom 404 page

📡 Connected to a custom domain (Namecheap → Vercel)

🚀 Tech Stack
Area	Technology
Frontend	React 18, Vite
Styling	TailwindCSS + custom gradients
Routing	React Router DOM v6
Deployment	Vercel (Production + domain setup)
API / Forms	3rd-party form service (Web3Forms / GetForm / FormSpree)
Icons	lucide-react
SEO	JSON-LD, OG meta, Twitter meta
📂 Project Structure
orcality/
│
├── public/
│   ├── favicon.png
│   ├── 404.html
│   └── og-image.jpg
│
├── src/
│   ├── Components/
│   ├── Entities/
│   ├── Pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Properties.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   └── Terms.jsx
│   ├── assets/
│   │   └── Logo.png
│   ├── layout.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── utils.js
│
├── package.json
├── vite.config.js
└── README.md

⚙️ Installation & Development

Clone the project:

git clone https://github.com/Muhammad8000/orcality.git
cd orcality


Install dependencies:

npm install


Run development server:

npm run dev


Build for production:

npm run build


Preview production build:

npm run preview

🌍 Vercel Deployment Guide
1️⃣ Deploy from Vercel

Create Vercel account

Import GitHub repo

Vercel auto-detects Vite

Build & deploy automatically

2️⃣ Configure SPA routing (important for React Router)

Create vercel.json in the project root:

{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}


This ensures all routes like /properties or /contact work.

🌐 Connecting Domain (Namecheap → Vercel)
A Record
Type	Host	Value
A	@	76.76.21.21
CNAME
Type	Host	Value
CNAME	www	cname.vercel-dns.com

After propagation (usually 5–30 minutes), Vercel marks the domain as Valid Configuration.

📈 SEO & Metadata Setup
In /index.html you have:

✔ Title
✔ Meta description
✔ Canonical URL
✔ Open Graph tags
✔ Twitter Card
✔ JSON-LD schema
✔ Custom favicon

Example JSON-LD:

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Orcality",
  "url": "https://www.orcality.com",
  "logo": "https://www.orcality.com/favicon.png",
  "sameAs": []
}
</script>

🔒 Legal Pages
PrivacyPolicy.jsx and Terms.jsx

Fully implemented

Linked in the footer

Helps with SEO + trust + ads compliance

📨 Contact Form Setup

You used Web3Forms (or similar), and the fields include:

Full name

Email

Phone

Preferred property type

Message

Icons and text are aligned for all screen sizes.

🧭 Routing Setup (React Router DOM v6)

No nested Routers

Layout wraps all pages

Includes scroll-to-top on route changes

404 fallback added

Routes include:

/
about
properties
contact
privacy-policy
terms
* (404)

🎨 UI Enhancements

Consistent gradient gold theme

Luxury branding with Playfair Display + Inter fonts

Fully responsive buttons, icons, forms

Fixed alignment on all icons and inputs

Corrected input text colors

Fixed dropdown behavior

Adjusted hero buttons for mobile alignment

📧 Custom Business Email

You can create:

info@orcality.com


Via:

Namecheap Private Email
or

Google Workspace

Update DNS MX records accordingly.

📊 Analytics

You can enable:

Vercel Analytics (built-in)

Google Analytics 4

Meta Pixel (for ads)

🛣️ Future Improvements

Add dynamic API for real property data

Add CMS (e.g., Strapi / Sanity)

JWT-based admin panel for uploading new properties

Multi-language support (AR / EN)

Dark mode

AI-powered property recommendations

🏆 Credits

This platform was designed & developed with a focus on:
Premium branding, high performance, clean code, SEO excellence, and responsiveness.

For further improvements or feature implementation, feel free to reach out.