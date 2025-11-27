<div align="center">

  <br/>
  
  <h1 align="center" style="border-bottom: none;">🌌 US Federal Holiday Calendar</h1>
  
  <p align="center">
    <strong>The definitive, privacy-focused utility for calculating US federal observances.</strong>
    <br />
    Experience instant precision wrapped in an immersive, animated galaxy interface.
  </p>

  <p align="center">
    <a href="https://doodax.com/tools/us-holiday/index.html" target="_blank"><strong>🚀 LIVE DEMO</strong></a>
    <br/>
    <br/>
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License">
    <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black" alt="React">
    <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white" alt="TypeScript">
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?logo=tailwind-css&logoColor=white" alt="Tailwind">
  </p>

</div>

---

## 📖 Project Overview

Welcome to the **US Federal Holiday Calendar**, a project powered by **Doodax**. This application was built to solve a common user pain point: finding accurate, future-proof holiday dates without navigating through ad-bloated, slow websites.

We utilize advanced client-side algorithms to calculate holidays like *Thanksgiving* (4th Thursday in November) or *Memorial Day* (Last Monday in May) instantly in the browser. This architecture ensures:
1.  **Zero Latency**: Type a year, get results instantly.
2.  **Privacy First**: No data is sent to a server.
3.  **Accessibility**: High-contrast, readable fonts with a friendly UI.

## ✨ Key Features

*   **🎨 Immersive Galaxy Theme**: A custom-built, multi-colored animated nebula background creates a stunning visual depth using pure CSS and React state for starfield generation.
*   **⚡ Smart Logic**: Automatically adjusts for the federal "Weekend Rule" (Sat → Fri, Sun → Mon).
*   **🧠 SEO Optimized**: Features comprehensive Schema.org structured data and a massive internal guide for search visibility.
*   **📱 Fully Responsive**: A "comfortable and friendly" UI that adapts perfectly from mobile phones to 4K desktops with glassmorphism effects.

## 📂 Project Structure

This project is a **Single Page Application (SPA)** built with React 19 and TypeScript.

```bash
/
├── public/               # Static Assets (Crawlers & Icons)
│   ├── favicon.svg       # Vector branding
│   ├── robots.txt        # SEO Directive
│   └── sitemap.xml       # Search Engine Indexing
├── components/
│   ├── Layout.tsx        # Application Shell, Modal Logic, Galaxy Animation
│   ├── HolidayCalendarTool.tsx  # Core calculation engine & Glassmorphism UI
│   └── SeoArticle.tsx    # "Ultimate Guide" content with collapse/expand logic
├── services/
│   └── holidayService.ts # Pure TypeScript business logic for date calculations
├── App.tsx               # Root Component
├── index.html            # Entry point with Tailwind CDN and base CSS
└── index.tsx             # React DOM mounting
```

## 🚀 Getting Started

To run this project locally:

1.  **Clone the repository**
    ```bash
    git clone https://github.com/hsinidev/us-holiday-calendar.git
    cd us-holiday-calendar
    ```

2.  **Serve the files**
    This project uses ES Modules and CDN imports for maximum portability. You can serve it using any static file server.
    ```bash
    npx serve
    # OR
    python3 -m http.server
    ```

3.  **Open in Browser**
    Visit `http://localhost:3000` to view the app.

## 🤝 Contributing

We welcome contributions! Please check out the issues tab or submit a PR. This project is maintained by **Hsini Mohamed**.

---

<div align="center">
  <p>Powered by <a href="https://github.com/hsinidev" target="_blank"><strong>HSINI MOHAMED</strong></a></p>
  <p><em>Made with ❤️ for the open web.</em></p>
</div>
