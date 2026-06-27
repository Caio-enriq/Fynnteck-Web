# Fynnteck Web - Personal Finance Dashboard

![Fynnteck Dashboard](https://via.placeholder.com/1200x600?text=Fynnteck+Finance+Dashboard)

## 📌 Overview
Fynnteck is a modern, high-performance personal finance and expense tracking dashboard. Designed with a mobile-first philosophy while providing a robust desktop analytics experience, it helps users track spending, set budgets, and gain AI-powered insights into their financial health.

> **Disclaimer**: This repository is currently populated with **mock data** for demonstration and portfolio purposes. No live banking APIs or real credentials are used. However, the architecture is fully production-ready and can easily be connected to REST/GraphQL backends or third-party banking aggregators (like Plaid or TrueLayer).

## ✨ Features
* **Omnichannel Experience:** Dedicated screens for both mobile and web environments, offering a seamless experience across all devices.
* **Dashboard Analytics:** Visual representation of expenses using `recharts` for charts and graphs.
* **AI Insights (Mocked):** A module that simulates AI-driven advice on saving money based on spending patterns.
* **Expense Management:** Add, edit, categorize, and track daily expenses.
* **System Design Previews:** Built-in routes for User Flows, Wireframes, and a comprehensive Components Library.

## 🛠 Tech Stack
* **Framework:** React 19 + TypeScript
* **Build Tool:** Vite for lightning-fast HMR and optimized builds
* **Routing:** React Router v7
* **Data Visualization:** Recharts
* **Icons:** Lucide React
* **Code Quality:** ESLint + TypeScript strict mode

## 🚀 Getting Started

### Prerequisites
* Node.js (v18 or higher recommended)
* npm or pnpm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/fynnteck-web.git
   cd fynnteck-web
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`.

### Available Scripts
- `npm run dev`: Starts the local dev server.
- `npm run build`: Compiles TypeScript and builds for production.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run preview`: Previews the production build locally.

## 📂 Project Structure
```
fynnteck-web/
├── src/
│   ├── assets/        # Static files like images and svgs
│   ├── components/    # Reusable UI components (Buttons, Inputs, Cards)
│   ├── context/       # React Context providers for global state
│   ├── data/          # Mock data used to populate the app
│   ├── layouts/       # Page layouts (Sidebar, Header, etc.)
│   ├── pages/         # Route pages categorized by mobile/web/system
│   ├── App.tsx        # Main application router
│   ├── index.css      # Global styles
│   └── tokens.css     # CSS Variables and Design System Tokens
└── package.json       # Project dependencies and scripts
```

## 🤝 Contributing
Since this is a showcase project, direct contributions are not expected, but feel free to fork and adapt the code for your own learning!

## 📜 License
MIT License.
