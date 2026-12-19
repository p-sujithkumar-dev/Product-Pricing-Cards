# Project 03 — Responsive Product Pricing Cards

A responsive SaaS pricing section built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the project ZIP.
2. Open the folder in VS Code.
3. Open `index.html` with Live Server (or open it directly in a browser).
4. Test the Monthly and Yearly buttons and resize the browser.

## Project files
- `index.html` — semantic page structure and plan data attributes.
- `style.css` — responsive CSS Grid layout, card styling, hover effects and reduced-motion support.
- `script.js` — accessible Monthly/Yearly billing toggle.
- Font Awesome 6.7.2 icons are loaded using the CDN stylesheet in `index.html` (internet connection required).

## Included features
- Three plans: Starter, Pro and Team.
- Highlighted Pro plan with a Most Popular ribbon.
- Monthly and annual prices stored in `data-monthly` and `data-yearly`.
- Annual prices are approximately 20% lower than paying monthly for 12 months.
- Hover lift effect (`translateY(-6px)`) and stronger shadow.
- Single-column layout below 800px, with Popular plan first.
- Visible keyboard focus, semantic buttons and `aria-pressed`.
- Reduced-motion media query.

## Before submission
- Replace the demo brand/contact details if desired.
- Test at 360px, 768px and 1280px.
- Capture one screenshot in Monthly mode and one in Yearly mode.
- Publish the folder using GitHub Pages or another hosting service, then submit the live page link, source code link and both screenshots.
