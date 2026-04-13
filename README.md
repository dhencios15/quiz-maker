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

## Folder Structure

The application source code is organized strictly and modularly inside the `/src` folder.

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
