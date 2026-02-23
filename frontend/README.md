## Phase 7: Backend & Frontend Integration

## Description

A fully functional task manager built with TailwindCSS,TypeScript and react.  
This app allows users to manage tasks efficiently with priority handling, filtering, and real-time UI feedback.
Features include adding, deleting, toggling, searching, filtering, and sorting tasks with an interactive UI.

## Features

- Add new tasks with priority (Low / Medium / High)
- Mark tasks as **Done / Undone**
- Delete tasks with confirmation dialog
- Inline task editing
- Sort tasks by priority
- Filter tasks:
  - Active (default)
  - Done
  - All
- Confetti animation on task completion
- Toast notifications for user actions
- Persistent storage using `localStorage`

## Tech Stack

- **React**
- **Vite**
- **JavaScript (ES6+)**
- **TailwindCSS**
- `react-confetti`
- `react-toastify`
- `react-use`
- `TypeScript`

## Setup & Installation

```bash
cp .env.example .env
npm install
```

```bash
npm install -D tailwindcss
npx tailwindcss init
```

### Prerequisites

- Node.js and npm installed

### Steps

Set the appropriate values for all environment variables in `.env` file.

```bash
# Go to the root folder
cd dec2025-internship-batch/aniket-bodkhe/phase-05-tailwindcss

# Install dependencies
npm install

# Start the development server
npm run dev

```

- Backend server will start on `5001` port.

### 4. Access the Application

- Open your browser and visit : `http://localhost:5173/ `
