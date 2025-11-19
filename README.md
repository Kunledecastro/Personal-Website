# Adekunle Oludele - Web3 Portfolio

A clean, minimal, and bold personal portfolio website built with Astro and Tailwind CSS, focused on Web3 and blockchain development.

## 🚀 Project Structure

```
/
├── public/
├── src/
│   ├── components/
│   │   ├── Button.astro
│   │   ├── Footer.astro
│   │   ├── Navbar.astro
│   │   ├── NewsletterForm.astro
│   │   └── ProjectCard.astro
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   └── projects.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
└── tsconfig.json
```

## 🎨 Design System

### Colors
- Primary: Violent Blue (#3A6BFF)
- Black: #000000
- White: #FFFFFF
- Grays: Tailwind defaults

### Typography
- Headings: Khand (700, bold)
- Body: Switzer (400, regular)

## 🛠️ Tech Stack

- **Framework:** Astro
- **Styling:** Tailwind CSS
- **Fonts:** Fontshare (Switzer & Khand)
- **Deployment:** Vercel-ready

## 📦 Installation

1. Clone this repository
2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

5. Preview production build:
```bash
npm run preview
```

## 🌐 Deployment

This project is configured to deploy easily on Vercel. Simply:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with default settings

## ✨ Features

- **Responsive Design:** Mobile-first approach with smooth transitions
- **Newsletter Form:** Frontend-ready email collection (backend integration needed)
- **Project Showcase:** Grid layout for portfolio items
- **Clean Navigation:** Sticky header with mobile menu
- **Performance:** Optimized with Astro's static site generation

## 📝 Customization

### Adding Content
- Replace placeholder text in pages
- Add real project data in `/src/pages/projects.astro`
- Update social links in Footer component

### Newsletter Integration
The newsletter form is frontend-only. To connect it:
1. Add your email service API endpoint
2. Update the form action in `NewsletterForm.astro`
3. Add form submission logic

### Styling
- Modify colors in `tailwind.config.mjs`
- Adjust spacing and typography in `global.css`
- Component styles are inline with Tailwind classes

## 📄 License

This is a starter template - feel free to use and modify as needed.
