# Financial Dashboard — Next.js (Starter)

This repository contains a simplified implementation of the **Financial Dashboard** frontend assignment
using **Next.js (App Router)** and **Tailwind CSS**. It includes mock API routes, charts (Chart.js),
a PDF download button, dark mode toggle, and responsive layout.

## What’s included
- Next.js app router structure (`app/`)
- Tailwind CSS setup (config files included)
- Mock API endpoints under `app/api/*`
- Chart components using `react-chartjs-2`
- PDF download button (captures a dashboard area using `html2canvas` + `jspdf`)
- Simple dark mode toggle and loading states

## Local setup
1. Ensure Node 18+ is installed.
2. From the project root:
   ```bash
   npm install
   npm run dev
   ```
3. Open http://localhost:3000

## Capacitor (high-level)
To produce mobile apps with Capacitor you can:
```bash
npm install --save @capacitor/core @capacitor/cli
npx cap init
# build the Next.js app
npm run build
# copy web build into capacitor project and add platforms
npx cap add android
npx cap add ios
```
This repo includes a `capacitor.config.json` as a starting point.

## Notes
- This is a compact starter implementation to satisfy the assignment requirements.
- Feel free to expand styles, accessibility, or add unit tests.


## Capacitor / Mobile

To produce Android/iOS apps and enable native PDF saving/sharing:

1. Install Capacitor and plugins: `npm install @capacitor/core @capacitor/cli @capacitor/filesystem @capacitor/share`
2. Initialize Capacitor (adjust appId/name if needed):
   ```bash
   npx cap init financial-dashboard com.example.financialdashboard --web-dir=.next
   ```
3. Build the Next.js app and copy the web assets:
   ```bash
   npm run build
   npx cap copy
   ```
4. Add platforms and open projects:
   ```bash
   npx cap add android
   npx cap open android
   # or
   npx cap add ios
   npx cap open ios
   ```

On native devices the `Download PDF` button will attempt to save the generated PDF to the device documents folder and open the native share dialog.
