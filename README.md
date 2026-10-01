# Muhammad Rifqi Setiawan — Personal Portfolio

A modern, high-performance personal portfolio website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed with a cyber-minimalist aesthetic, interactive WebGL canvas background, fluid physics-based micro-interactions, and comprehensive project case studies.

🌐 **Live Demo:** [https://portfolio.rifqisetiawan.my.id/](https://portfolio.rifqisetiawan.my.id/)

---

## ⚡ Tech Stack & Architecture

- **Framework:** Next.js 14 (App Router, Server & Client Components)
- **Language:** TypeScript
- **Styling:** Tailwind CSS, PostCSS, Custom Design Tokens
- **Typography:** Clash Display (Display Headline) & Satoshi (Body Text)
- **Graphics & Physics:** WebGL GLSL Shaders (`ogl`), Framer Motion (Spring Physics & Kinematics)
- **Icons:** Lucide Icons & Official Technology Brand Vectors
- **Deployment:** Node.js Standalone / Systemd + Caddy Reverse Proxy with Automated TLS

---

## 🚀 Key Features

- **Interactive WebGL Canvas:** Custom Venetian Blinds shader background with radial spotlight tracking.
- **Fluid Floating Navigation:** Capsule floating dock featuring organic Framer Motion spring physics (`mass: 0.8`, `stiffness: 280`, `damping: 28`) and forgiving hover delay.
- **Scroll Reveal Hero:** Kinetic typography unblurring dynamically word-by-word on scroll.
- **3D Interactive Profile Card:** Multi-layer card with real-time cursor tilt physics, dynamic lighting glare, and interactive status badge.
- **Comprehensive Project Showcase:** 4:3 responsive card geometry with animated pop-out action arrows, bilingual case study drawer (EN / ID), and technology chip taxonomy.
- **Integrated Direct Ingress:** Dynamic contact form connected directly to WhatsApp and email with input validation.

---

## 📂 Project Structure

```text
personal-portfolio/
├── public/
│   ├── fonts/           # Local variable fonts (Clash Display & Satoshi)
│   ├── icons/           # Official SVG/PNG technology & company brand vectors
│   ├── projects/        # Optimized WebP high-resolution application mockups
│   ├── logo.png         # Geometric monogram brand mark
│   └── favicon.ico      # Multi-resolution browser favicons
├── src/
│   ├── app/             # Next.js 14 App Router (/, /about, /project, /contact)
│   ├── components/      # Reusable modular UI & layout components
│   └── data/            # Strongly-typed portfolio metadata & project content
├── tailwind.config.ts   # Design system tokens and animation keyframes
└── package.json
```

---

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.17+ or 20+
- npm or pnpm

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/Rifqi-Setiawan/portofolio_new.git
cd portofolio_new

# Install dependencies
npm install

# Start local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Building for Production

```bash
# Build optimized production bundle
npm run build

# Start production server
npm start
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
