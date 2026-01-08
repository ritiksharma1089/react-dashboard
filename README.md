# React Simple UI Dashboard

A modern, responsive user management dashboard built with React, Vite, and Zustand.

## 🚀 Features
- **User Dashboard**: A clean, grid-based list of users fetched from a REST API.
- **Detailed View**: Dynamic routing to view comprehensive details for individual users.
- **Responsive Design**: Fully responsive layout including a collapsible sidebar and mobile-optimized views using pure CSS (Flexbox & Grid).
- **Global State**: Efficient state management using Zustand for data persistence across views.

## 🛠️ Tech Stack
- **Framework**: `React v19.2.0` (Functional Components & Hooks)
- **Build Tool**: `Vite v7.2.4`
- **State Management**: `Zustand v5.0.9`
- **Routing**: `React Router DOM v7.12.0`
- **API Client**: `Axios v1.13.2`
- **Icons**: `Lucide React v0.562.0`
- **Language**: `TypeScript v5.9.3`
- **Styling**: Pure CSS (CSS Variables, Flexbox, Grid)

## � Interview Q&A

### Why did you choose the state management approach?
I chose **Zustand** for several reasons: It offers a balance between the simplicity of React Context and the power of Redux. It significantly reduces boilerplate code, has a minimal bundle size, and improves performance by preventing unnecessary re-renders without high-level providers.

### How did you structure the components?
The project follows a modular and scalable structure:
- **Common**: Reusable UI primitives (e.g., `Button`).
- **Dashboard**: Feature-specific views (`UserCard`, `UserList`, `UserDetail`).
- **Layout**: Static UI elements orchestrating the page structure (`Sidebar`, `Navbar`).
- **Pages**: Top-level containers that handle route-level data orchestration.
- **API**: Centralized hooks and services for data-layer abstraction.

### What is one thing you would improve if you had more time?
I would implement **Skeleton Loaders** to replace basic loading text. This would significantly improve the perceived performance and provide a more polished, premium feel to the dashboard during data fetching.

## �📋 Technical Decisions

### 1. State Management: Why Zustand?
I chose **Zustand** over Redux or Context API for several reasons:
- **Minimal Boilerplate**: Unlike Redux, Zustand allows for a very concise store definition without creators, actions, or reducers.
- **Performance**: It handles re-renders efficiently without the "Provider Hell" often associated with Context API.
- **Simplicity**: For a task of this scale, it provides exactly enough power without over-engineering the solution.

### 2. Component Structure
The project follows a modular structure for scalability:
- `src/components/common`: Pure, reusable primitive components (e.g., `Button`).
- `src/components/Dashboard`: Feature-specific components (e.g., `UserCard`, `UserList`).
- `src/components/Layout`: Structural components (e.g., `Sidebar`, `Navbar`, `MainLayout`).
- `src/pages`: Page-level containers that orchestrate components and handle route-specific logic.
- `src/api`: Centralized API services and custom hooks for data fetching.

### 3. Optimization & Performance

- **State vs. API**: Used **Zustand** for global state management and **Custom Hooks** (`src/api/hooks`) for all API interactions. This keeps the store "pure" and the components focused on UI.

- **Performance Optimization Hooks**: 
    - **`useCallback`**: All API fetch functions in custom hooks are wrapped in `useCallback`. This ensures that the function reference remains stable across re-renders, which is critical when these functions are passed as dependencies to `useEffect` or as props to memoized child components.
    - **`React.memo`**: feature components like `UserCard` are wrapped in `React.memo`. This high-order component prevents a re-render if the props haven't changed. When combined with `useCallback` for event handlers (like navigation or selection), it significantly reduces the rendering overhead of the Dashboard user list.

## 📈 Future Improvements
If I had more time, I would implement:
- **Skeleton Loaders**: Replace basic loading text with structural "shimmer" loaders for a more premium user experience.
- **Authentication**: Add a secure login flow (e.g., JWT-based) to protect the dashboard routes.
- **UI Enhancements**:
    - **Dark Mode**: Implement a theme toggle for better accessibility.
    - **Clean & Stylish UI**: Further refine the visual aesthetic with subtle micro-animations (Framer Motion) and more polished typography.
- **Advanced Features**: Add real-time search, multi-column filtering, and pagination for large datasets.


## ⚙️ Development

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
git clone https://github.com/darshanbajgain/react-dashboard.git
cd react-dashboard
npm install
```

### Running Locally
```bash
npm run dev
```

### Building for Production
```bash
npm run build
```
