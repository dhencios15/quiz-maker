# Quiz Maker Frontend

## Prerequisites

To run this project, ensure you have the following tools installed on your machine:

- **Node.js**: Version 18 or higher is recommended.
- **Code Editor**: VSCode is highly recommended.

### Backend Setup (`hiring-quiz-maker-backend-main`)

This frontend application requires the corresponding backend to be running to function properly.

1. Download the `hiring-quiz-maker-backend-main`.
2. Navigate into the backend project directory.
3. Install the necessary packages. `npm install`
4. **Follow the instructions in the backend's `README.md`** to configure environment variables, properly set up the database (if any), and start the backend development server.
5. Ensure the backend server is running and accessible before interacting with the frontend.

---

## Getting Started

Once the backend is up and running, follow these steps to start the frontend project:

1. **Install Dependencies**
   Navigate to the root of this project (`quiz-maker-exam`) and run:

   ```bash
   npm install
   ```

2. **Environment Configuration**
   Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

   Ensure that the API URL points to the backend server you started in the prerequisites.
   _(Note: Adjust the variables as needed to match your local backend port.)_

3. **Start the Development Server**
   Start the Vite dev server by running:

   ```bash
   npm run dev
   ```

4. **Access the Application**
   Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite in your terminal).

---

## Tech Stack Used

This project is built with modern, high-performance web development technologies:

- **Framework:** React 19
- **Language:** TypeScript
- **Build Tool:** Vite
- **Routing:** TanStack Router (`@tanstack/react-router`)
- **State Management & Data Fetching:** Zustand and TanStack React Query
- **UI Components & Styling:** Mantine UI (`@mantine/core`, hooks, forms, modals, notifications)
- **Validation:** Zod
- **Icons:** Lucide React
- **Date parsing:** Dayjs

---

## Architectural Decisions & Trade-offs

1. **Feature-Sliced Design (`src/features/*`)**
   - **Decision:** Code is organized by feature domains (e.g., `play`, `lobby`, `results`) rather than grouped purely by technical role (e.g., all hooks together, all components together).
   - **Trade-off:** It provides extremely high cohesion and makes scaling easier. However, it requires discipline to avoid circular dependencies across different features.

2. **Dual State Management (Zustand + TanStack Query)**
   - **Decision:** We separate Server State from Client State. Server state (fetching, caching, mutating data) is strictly handled by TanStack React Query. Client state (ephemeral UI states, timer data, local quiz session changes) is handled by Zustand.
   - **Trade-off:** This eliminates complex reducer logic and race conditions often found when caching API data natively in Redux or Context. The downside is adding two libraries, slightly increasing bundle size and the learning curve for new developers.

3. **TanStack Router**
   - **Decision:** Chosen over React Router for its powerful type-safety and file-based routing generation capabilities.
   - **Trade-off:** Type-safety minimizes runtime errors drastically when navigating or extracting URL search parameters. It does, however, add an auto-generated file (`routeTree.gen.ts`) which requires a background dev server to maintain optimally.

## Architecture Decisions & Scope

- **Update vs. Delete:** While adhering to the 'tight scope' constraint, I retained the 'Update' functionality for quizzes and questions to ensure a baseline usable UX (e.g., allowing users to fix typos). However, I completely removed the 'Delete' functionality to avoid feature creep while ensuring UI layouts remain intact.

- **Preview Mode & Builder Library:** I retained the Builder Preview Mode and Builder Quiz Library. Because I was able to highly reuse existing components, these features provided a significantly better builder experience with almost zero overhead. The Player Catalog, however, was removed to strictly adhere to the 'input quizId -> load' requirement.

- **Timers & Extras:** Extraneous features like timers, question re-ordering, and page unload warnings were intentionally excluded to strictly adhere to the minimum UX outline requested.

---

### Folder Structure

The application source code is organized strictly and modularly inside the `/src` folder, reflecting the feature-sliced architecture.

```
quiz-maker-exam/
├── public/                  # Public static assets
├── src/                     # Main source code
│   ├── assets/              # Project static files (images, standard icons, etc.)
│   ├── components/          # Reusable, generic UI building blocks
│   ├── constant/            # Application-wide static constants & configs
│   ├── features/            # Feature-based modules (e.g., quiz lobby, test session) encompassing specific logics, components, and hooks
│   ├── lib/                 # Third-party libraries setup and configurations
│   ├── routes/              # TanStack Router page views definitions
│   ├── types/               # Global TypeScript definitions and interfaces
│   ├── utils/               # App-wide helper functions and utilities
│   ├── main.tsx             # Application entry point
│   ├── router.tsx           # App Router configuration setup
│   ├── routeTree.gen.ts     # Auto-generated TanStack router tree
│   ├── styles.css           # Global stylesheet
│   └── theme.ts             # Mantine custom theme configuration
├── .env                     # Environment variables configurations
├── index.html               # Vite HTML entry point
├── package.json             # NPM dependencies & scripts
├── postcss.config.cjs       # PostCSS Config (required for Mantine styling)
├── tsconfig.*.json          # TypeScript strict guidelines & configurations
└── vite.config.ts           # Vite Bundler configuration file
```

---

## Anti-Cheat Implementation

The app tracks user disruptions during the quiz to preserve exam integrity. The tracking logic is encapsulated in the `useFocusTracking` hook.

### What We Log
1. **Tab/Window Switches:** Logged whenever the browser window loses focus natively (window `blur` event) or the document explicitly becomes hidden (Page Visibility API `visibilitychange`).
2. **Copying / Pasting:** Logged whenever the user triggers a native `paste` event inside the quiz window.

### Where and How it is Handled
- **Detection Component:** `src/features/play/hooks/use-focus-tracking.ts`
- **Debouncing:** To prevent spamming the backend from multiple rapid events (e.g., a flurry of quick key presses or erratic window blurring), events are debounced by a 1-second interval (`useDebouncedCallback`).
- **Data Flow:** 
  1. The event occurs.
  2. The local `Zustand` store (`useQuizSessionStore`) increments an internal counter (`tabSwitches` or `pastes`) for immediate UI reflection if needed.
  3. A React Query Mutation (`useRecordEvent`) is triggered, which instantly sends an API request to the backend with the `attemptId` and the specific anomaly (`event: 'tab_switch'` or `event: 'paste'`).
