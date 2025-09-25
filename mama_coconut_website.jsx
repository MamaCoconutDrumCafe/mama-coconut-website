# Mama Coconut Drum Café Website

This repository contains the code for the **Mama Coconut Drum Café** website — a tropical, fun, and welcoming place online that matches the vibe of the café itself.

---

## 🌴 Tech Stack
- **Next.js** – React framework for building the site
- **TailwindCSS** – For clean, responsive styling
- **Vercel / GitHub Pages** – Deployment options

---

## 🚀 Getting Started

1. **Clone the repo:**
   ```bash
   git clone https://github.com/your-username/mama-coconut-drum-cafe.git
   cd mama-coconut-drum-cafe
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run locally:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to see your site.

---

## 🌐 Deployment

This project supports two main deployment setups:

### **1. GitHub Pages** (auto-deploy)
- Site builds automatically on pushes to `main`.
- Workflow file: `.github/workflows/deploy.yml`
- Final site will be available at: `https://your-username.github.io/mama-coconut-drum-cafe`

### **2. Vercel** (recommended)
- Simply connect your repo to [Vercel](https://vercel.com).
- Automatic previews for pull requests.
- Free custom domains + SSL.

---

## 🔄 GitHub Actions Workflows

### **Production Deploy (GitHub Pages)**
Located in `.github/workflows/deploy.yml`. Deploys the site whenever you push to `main`.

### **Preview Deploy (Staging Links)**
Located in `.github/workflows/preview.yml`. Creates a **preview URL** for every pull request.

---

## 🎨 Customization
- Edit `components/` for UI sections (Hero, Menu, Events, etc.)
- Update `styles/globals.css` for global colors + tropical vibes
- Add images in `public/`

---

## 🥥 Café Vibes Checklist
- [x] Tropical colors & wicker accents
- [x] Monkey mascots + tiki torch elements
- [x] Event calendar section
- [x] Menu with smoothies, coffee, cocktails

---

## 📂 Repo Structure
```
├── components/      # Reusable UI sections
├── pages/           # Routes (Home, Menu, Events, Contact)
├── public/          # Images, icons, media
├── styles/          # Tailwind/global CSS
└── .github/workflows/  # CI/CD setup
```

---

## 🛠 Contributing
Pull requests welcome! Each PR will generate a **preview site** you can review before merging.

---

## 📜 License
MIT — free to use and adapt.
