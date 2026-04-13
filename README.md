# Task Management Dashboard

A modern **Task Management Dashboard** built with **React**, **TypeScript**, and **Vite**.  
This project is designed to provide a clean and intuitive Kanban-style interface for managing tasks across different stages of progress such as **Todo**, **In Progress**, and **Done**.

It demonstrates frontend development skills including component-based architecture, state management, TypeScript usage, and scalable project structure for building interactive dashboards.

## Overview

This application is a task tracking dashboard inspired by tools like Trello and Jira. It is intended to help users organize work visually by grouping tasks into columns and managing them through a simple and responsive UI. :contentReference[oaicite:1]{index=1}

The dashboard is designed to support:

- Creating tasks
- Editing tasks
- Deleting tasks
- Moving tasks between workflow stages
- Displaying task details such as title, description, priority, due date, and tags :contentReference[oaicite:2]{index=2}

## Tech Stack

- **React**
- **TypeScript**
- **Vite**
- **ESLint** :contentReference[oaicite:3]{index=3}

## Features

- Kanban-style task board
- Task organization by status
- Task cards for visual management
- Modular frontend architecture
- Type-safe development with TypeScript
- Fast development environment using Vite :contentReference[oaicite:4]{index=4}

## Project Structure

```bash
Task_Management_Dashboard/
└── react-task-manager-dashboard/
    ├── public/
    ├── src/
    │   ├── assets/
    │   ├── context/
    │   ├── data/
    │   ├── features/
    │   ├── types/
    │   ├── App.tsx
    │   └── main.tsx
    ├── index.html
    ├── package.json
    ├── vite.config.ts
    ├── eslint.config.js
    └── README.md
```

## Folder Details
- assets/ — Static assets used in the application
- context/ — Global state management and shared app state
- data/ — Initial or mock task data
- features/ — Feature-specific UI and domain logic
- types/ — TypeScript interfaces and type definitions
- App.tsx — Main application component
- main.tsx — Application entry point

## Getting Started
### Prerequisites

Make sure you have installed:

- **Node.js** (recommended: latest LTS version)
- **npm**

- ## Installation

Clone the repository:

```bash
git clone https://github.com/mrumayi20/Task_Management_Dashboard.git
cd Task_Management_Dashboard/react-task-manager-dashboard
```

Install dependencies:
```
npm install
```

Run the development server:
```
npm run dev
```

Build for production:
```
npm run build
```

Preview the production build locally:
```
npm run preview
```

## Available Scripts
- npm run dev — Starts the Vite development server
- npm run build — Builds the application for production
- npm run lint — Runs ESLint
- npm run preview — Previews the production build locally

## What This Project Demonstrates
This project highlights:

- Building modern frontend applications with React and TypeScript
- Structuring a scalable UI project by feature and responsibility
- Organizing application logic using context and typed models
- Creating dashboard-style user interfaces for productivity tools
- Using Vite for fast development and optimized builds

## Planned Functionality
Based on the current project direction, the dashboard is intended to include:

- Task creation with title, description, priority, due date, and tags
- Task updates and deletion
- Status-based workflow columns
- Moving tasks across columns
- Optional task reordering and future drag-and-drop support

## Future Improvements

Possible enhancements for this project:

- Add drag-and-drop task movement
- Add local storage or backend persistence
- Add filtering and search
- Add authentication
- Add responsive mobile optimization
- Add dark mode
- Add unit and component tests
- Deploy the application using Vercel or Netlify
