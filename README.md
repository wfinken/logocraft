# LogoCraft Pro ✨

A professional, real-time logo design tool built with React and Tailwind CSS. Create stunning vector logos with customizable symbols, typography, colors, and layouts—then export them for your brand.

🔗 **Live Demo**: [logocraft.williamfinken.com](https://logocraft.williamfinken.com)

![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)
![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)

## ✨ Features

### 🎨 Design Tools
- **Symbol Library** — 90+ curated SVG icons across 10 categories (Tech, Finance, Commerce, Travel, Creative, Health, Nature, Abstract, Food, Education, Sports)
- **Monogram Mode** — Generate initials-based logos from your brand name
- **Container Shapes** — Circle, squircle, and shield options with customizable borders
- **Layout Options** — Stacked, horizontal, and tower arrangements

### 🔤 Typography
- **4 Font Families** — Inter, Outfit, Playfair Display, and JetBrains Mono
- **Full Control** — Font weight, letter spacing, and text case options
- **Tagline Support** — Add a secondary tagline with independent styling

### 🎨 Color Engine
- **5 Curated Palettes** — Midnight, Cyber, Royal, Sunset, and Gold
- **Gradient Support** — Linear gradients with adjustable angle
- **Custom Colors** — Full color picker for primary and secondary colors

### 📐 Canvas Controls
- **Symbol Transform** — Rotation, scale, position offset, and flip
- **Stroke Options** — Variable stroke width with dashed line support
- **Effects** — Drop shadow and golden ratio grid overlay

### 📱 Preview
- **Device Breakpoints** — Preview on desktop, tablet, and mobile viewports
- **Toggle Controls** — Grid overlay, depth shadow, and text visibility

### 📤 Export
- **SVG Export** — Scalable vector graphics for web and print
- **PNG Export** — High-resolution PNG for web and print
- **WEBP Export** — WebP format for web and print

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/williamfinken/logocraft.git
cd logocraft

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

## 📦 Project Structure

```
logocraft/
├── src/
│   ├── components/
│   │   ├── panels/           # Sidebar control panels
│   │   │   ├── ColorEnginePanel.jsx
│   │   │   ├── ExportPanel.jsx
│   │   │   ├── IdentityPanel.jsx
│   │   │   ├── LayoutPanel.jsx
│   │   │   ├── SymbolCanvasPanel.jsx
│   │   │   ├── SymbolPickerPanel.jsx
│   │   │   └── TypographyPanel.jsx
│   │   ├── LogoSVG.jsx       # Main logo renderer
│   │   └── PreviewArea.jsx   # Preview canvas with controls
│   ├── constants/
│   │   └── data.js           # Icon library, palettes, fonts
│   ├── utils/
│   │   └── helpers.js        # Utility functions
│   ├── App.jsx               # Main application
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── index.html
├── tailwind.config.js
├── vite.config.js
└── wrangler.toml             # Cloudflare Pages config
```

## 🛠️ Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run deploy` | Deploy to Cloudflare Pages |

## 🚢 Deployment

This project is configured for deployment to Cloudflare Workers at `logocraft.williamfinken.com`:

```bash
# Build and deploy
npm run build
npm run deploy
```

## 🧰 Tech Stack

- **Framework**: [React 18](https://react.dev/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Google Fonts (Inter, Outfit, Playfair Display, JetBrains Mono)
- **Hosting**: [Cloudflare Workers](https://workers.cloudflare.com/)

## 📄 License

MIT License — feel free to use this project for personal or commercial purposes.

---

<p align="center">
  Built with ❤️ using React + Vite + Tailwind
</p>
