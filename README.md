# Creators.app — PurpleMerit assignment

Responsive React + Vite frontend for the supplied login and booking references. The implementation uses a deliberately simple light-purple layout with a focused authentication card and a clean creator dashboard. It includes booking request review, request confirmation states, availability editor, pricing rules, unavailable dates, responsive navigation, and localStorage persistence.

This is a frontend-only demo: authentication, OTP delivery, payments, and video calls are simulated.

## Structure

```
src/
├── App.jsx                 # Screens, flows, and dashboard components
├── data.js                 # Seed data and navigation configuration
├── main.jsx                # Vite entry point
├── components/Icon.jsx     # Reusable inline SVG icon set
└── styles.css              # Responsive visual system
```

## Run

```bash
npm.cmd install
npm.cmd run dev
```

From the landing page, select Sign in. Use any valid email and a password with at least six characters to open the dashboard. The sign-up path collects a profile, and the phone path accepts any valid number plus any six-digit code. Booking actions and availability edits are stored in the browser.

## Deploy on Vercel

Push this folder to a GitHub repository, import the repository in Vercel, select Vite, build with `npm run build`, and use `dist` as the output directory.
