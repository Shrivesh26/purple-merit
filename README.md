# Creators.app – PurpleMerit assignment

React + Vite frontend prototype based on the supplied login and booking reference PDFs. Includes simulated email/phone authentication, profile setup, website preview, booking requests, availability and pricing, and localStorage persistence. This is a frontend demo, not production authentication or payment processing. Some secondary Figma states and exact visual details are approximated; photo cropping, real OTP/email delivery and real calls are not implemented.

## Run
```
npm install
npm run dev
```
Open the local URL printed in the terminal. From the landing page, select Sign in / Sign up. For a new profile, select Sign up with email, enter an email, then a password of at least six characters. Alternatively use phone and any six-digit code. Login also opens the booking dashboard. Data is stored in the browser.

## Deploy on Vercel
Push this folder to a GitHub repository, import the repository in Vercel, select Vite, build command `npm run build`, output directory `dist`, and deploy. Submit the repository and deployed URL in the employer's form.
