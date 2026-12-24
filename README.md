# Mai Jock Dup — Developer Portfolio

A responsive React portfolio for Mai Jock Dup, built with Create React App and custom CSS.

## Features

- Responsive layout for desktop, tablet and mobile
- Dark/light theme toggle (preference is saved locally)
- Mobile navigation and smooth section scrolling
- Filterable selected-work cards
- Contact form that prepares an email in the visitor's email application
- GitHub Pages deployment using GitHub Actions

## Run locally

Requirements: Node.js 20 and npm.

```bash
npm ci
npm start
```

Open `http://localhost:3000`.

## Create a production build

```bash
npm run build
```

The optimized website is generated in `build/`.

## Deploy to GitHub Pages

This repository is configured for `https://md153793-lgtm.github.io/school/`.

1. Push the project to the `main`, `master` or `mai` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and wait for **Build and deploy portfolio to GitHub Pages** to complete successfully.
5. Visit `https://md153793-lgtm.github.io/school/`.

The workflow installs dependencies with `npm ci`, builds the React app and publishes the `build/` directory. Do not commit the generated `build/` directory; it is intentionally excluded by `.gitignore`.

## Update personal details

Edit the `profile`, `skills` and `projects` constants near the top of `src/App.js`. Replace the email, location, social links and project repository link if any of them change. The contact form uses a `mailto:` link and does not send messages through a server.

## Weather dashboard subproject

The `weather-dashboard/` directory is a separate Vite application. It is not part of the root portfolio build and must be run independently from that directory if you want to work on it.
