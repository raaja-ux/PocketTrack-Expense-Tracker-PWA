# PocketTrack — Expense Tracker PWA

A responsive, installable Progressive Web Application for tracking personal income and expenses.

## Features
- Add income and expense records with category, date, and amount.
- Live balance, total income, and total expense calculations.
- Filter transactions and delete individual records.
- Data persists in the browser using `localStorage`.
- Service worker caches the app shell so it can open offline after the first successful visit.
- Web app manifest and install prompt support.
- Responsive layout for desktop and mobile.

## Technologies and why
- **HTML5:** semantic structure and accessible form controls.
- **CSS3:** responsive layout and mobile-friendly presentation without a large UI dependency.
- **Vanilla JavaScript:** transaction logic, calculations, filtering, and browser APIs; lightweight and easy to understand.
- **Web App Manifest:** gives the browser app name, icon, theme, and standalone display settings.
- **Service Worker + Cache API:** stores the app shell and serves it when offline.
- **localStorage:** stores small personal transaction records locally without needing a backend for this classroom demonstration.

## Run locally
Service workers require HTTPS or localhost. From this folder, run:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser. Add a transaction once, then turn off the network and reload to test the cached app.

## Publish with GitHub Pages
1. Create a new public repository named `pockettrack-expense-pwa` on GitHub.
2. Upload all files in this folder to the repository root (not the ZIP file).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then Save.
6. Wait for deployment. Your URL will look like `https://YOUR-USERNAME.github.io/pockettrack-expense-pwa/`.
7. Open the deployed URL once while online, then test offline and use the browser's Install option.

## Limitations
This is a front-end learning project. Data is stored only in the current browser on the current device. Clearing browser data removes it. It does not provide login, cloud sync, bank integration, encryption, or multi-user access. Do not enter real sensitive financial information.

## Suggested repository description
An offline-ready Progressive Web App for recording personal income and expenses using HTML, CSS, JavaScript, Service Workers, Cache API, and localStorage.
