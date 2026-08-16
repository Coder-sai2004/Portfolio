# 🚀 Portfolio v2

A modern, responsive, and feature-rich personal portfolio website built with **React 19** and **Vite**. Features dynamic theme customization, smooth particle animations, interactive UI sections, and EmailJS contact form integration.

---

## ✨ Features

- 🌓 **Dark & Light Mode**: Seamless theme switching with system-persisted state (`localStorage`).
- 🎨 **Accent Color Schemes**: Customize color accents on the fly (Violet, Blue, Green).
- ❄️ **Interactive Snow / Particle Background**: Custom HTML5 Canvas particle animation responsive to mouse & scroll interactions.
- 🎯 **Active Section Glow**: Automatic navigation highlighting as you scroll through sections.
- 💼 **Comprehensive Sections**:
  - **Hero**: Eye-catching landing section with dynamic title and social links.
  - **About**: Personal background, passion, and quick stats.
  - **Skills**: Categorized technical skills & tools display.
  - **Experience**: Work history and roles.
  - **Projects**: Portfolio showcase with tags and demo/source links.
  - **Coding Profiles**: LeetCode, GitHub, and competitive programming profiles.
  - **Journey / Timeline**: Interactive career/educational milestone timeline.
  - **Certifications**: Showcase verified achievements and badges.
  - **Contact Form**: Functional email submission powered by EmailJS.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, HTML5, CSS3 (CSS Variables, Flexbox/Grid)
- **Build Tool**: Vite 8
- **Icons**: `react-icons`
- **Email Service**: `@emailjs/browser`
- **Linter**: `oxlint`

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/Portfolio-v2.git
   cd Portfolio-v2
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:5173` (or the URL shown in terminal).

---

## 📦 Build & Deployment

To create an optimized production build:

```bash
npm run build
```

The output files will be in the `dist/` directory, ready to be deployed to Vercel, Netlify, GitHub Pages, or any static hosting service.

To preview the production build locally:

```bash
npm run preview
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

