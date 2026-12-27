# Zerodha Clone

**Student:** S. Pavan | **Domain:** Frontend Development

A responsive frontend recreation of a stockbroker landing page using React and CSS. The page is organized into a navigation bar, hero section, reusable feature/content sections, and footer.

## Tech stack

- React 18
- Vite
- JavaScript
- CSS

## Project modules

1. **Project Setup & Layout Foundations** — Vite setup, CSS reset/base styles, and component hierarchy.
2. **Hero Section & Navigation** — responsive navigation, sticky header, hero content, and call-to-action links.
3. **Feature & Content Sections** — reusable feature and statistics cards rendered from data arrays using CSS Grid.
4. **Footer, Polish & Deployment** — responsive footer, legal information, media queries, and deployment-ready build.

## Project structure

```text
zerodha-clone/
├── index.html
├── package.json
├── .gitignore
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    ├── data/
    │   └── siteContent.js
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── ContentSections.jsx
        └── Footer.jsx
```

## Run locally

1. Install Node.js 18 or later.
2. Open this project folder in VS Code.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal.

## Production build

```bash
npm run build
npm run preview
```

## Responsive checks

Check the page at mobile, tablet, and desktop widths. The navigation, hero, content grids, and footer use CSS media queries to adapt to smaller screens.

## Note

This is a frontend learning clone. Navigation and call-to-action links point to public Zerodha pages. It does not provide account login, trading, or brokerage services.
