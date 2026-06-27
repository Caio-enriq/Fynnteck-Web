# Fynnteck Web - Architecture & Specifications

## 1. System Architecture
Fynnteck Web follows a standard Single Page Application (SPA) architecture built on React and Vite. It separates the view layer into distinct Mobile and Web experiences using responsive design patterns and targeted routing.

### 1.1 Core Principles
* **Component-Driven:** All UI elements are broken down into reusable atoms and molecules in the `src/components` directory.
* **Client-Side Routing:** Utilizes `react-router-dom` to manage complex navigation states without server roundtrips.
* **Strict Type Safety:** Fully typed with TypeScript to prevent runtime errors related to data structures.

## 2. Data Flow & State Management
Currently, the application relies on React Context API and local component state for managing UI states. 
* **Mock Data Layer:** The `src/data` folder acts as an interceptor. In a real-world scenario, this layer would be replaced by custom hooks (e.g., React Query or SWR) fetching from a RESTful API.
* **Data Hydration:** Pages fetch data from the mock layer on mount. 
* **State Persistence:** User preferences (like Dark Mode or selected currency) can be persisted in `localStorage`.

## 3. Supported Environments
The application is designed to be highly responsive, but it defines specific routes for tailored experiences:
* **Mobile Views (`/mobile/*`):** Optimized for touch interfaces, featuring bottom navigation bars, large tap targets, and vertical scrolling lists.
* **Web Views (`/web/*`):** Takes advantage of horizontal screen real estate with sidebars, multi-column layouts, and expanded charts.

## 4. Known Limitations & Possible Errors
Since this is a demonstration environment with mock data, developers integrating real APIs should be aware of the following potential issues:

| Error Scenario | Potential Cause | Suggested Solution |
| :--- | :--- | :--- |
| **Data Fetching Latency** | When hooking up a real API, dashboard charts might take too long to load. | Implement Skeleton loaders or loading spinners in `src/components/` and use a data-fetching library that supports caching (e.g., React Query). |
| **Authentication State Lost** | If JWT tokens are implemented, refreshing the page might drop the user session. | Implement an Auth Provider in `src/context/AuthContext.tsx` that checks `localStorage` or `httpOnly` cookies on app initialization. |
| **Chart Re-rendering Jitter** | Recharts can be heavy if the parent component re-renders frequently. | Use `React.memo` for chart components and ensure state updates are batched properly. |

## 5. Connecting to a Real Database
To transition this project from mock data to a live database:
1. Setup a backend service (e.g., Node.js/Express, Python/FastAPI).
2. Replace the imports in `src/pages` that point to `src/data` with asynchronous fetch calls to your API endpoints.
3. Ensure CORS is configured properly on your backend to accept requests from the frontend domain.
4. Add environment variables (using a `.env` file) for API URLs: `VITE_API_BASE_URL=https://api.yourdomain.com`.

## 6. Future Scalability
* **State Management:** As the app grows, consider migrating from Context API to Redux Toolkit or Zustand if the state logic becomes too complex.
* **PWA Support:** Add a `manifest.json` and service worker using `vite-plugin-pwa` to allow users to install the mobile view on their phones.
