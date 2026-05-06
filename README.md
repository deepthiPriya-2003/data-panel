# DataPanel 

A modern dashboard built using **Next.js, Material UI, Zustand, and DummyJSON API** with authentication, users management, and products management features.

---

## Features

### Authentication
- Admin login using DummyJSON API
- Token-based authentication
- Protected routes (Dashboard, Users, Products)
- Persistent login using localStorage + Zustand

---

### Users Module
- Users list in Material UI table
- Search users with debounce
- Pagination support
- Clickable user row → User details page

---

### Products Module
- Products grid layout (responsive cards)
- Search products (debounced)
- Category filtering
- Pagination (API-based)
- Product detail page

---

### State Management (Zustand)
- Auth state (user + token)
- Users state management
- Products state management
- Async API calls handled inside stores

---

### UI/UX
- Material UI components
- Responsive design
- Clean admin dashboard layout
- Navigation using AppBar

---

### Performance Optimization
- Debounced search (prevents API spam)
- Pagination using API (limit & skip)
- Conditional rendering based on mode (all / search / category)

---

## Tech Stack

- Next.js (App Router)
- React.js
- Material UI (MUI)
- Zustand
- Axios
- DummyJSON API

---

## Demo Credentials 

- (Username: emilys, Password: emilyspass ) or any user from: https://dummyjson.com/users .


## Future Improvements

The application is currently functional with core features implemented. Further enhancements planned include:
- Improved UI styling with advanced Material UI theming
- Enhanced loading states and skeleton screens
- Dark mode support
- Performance optimizations for large datasets  


## Setup Instructions

1. Clone the repository
- git clone repo
- cd data-panel
2. Install dependencies
- npm install
3. Run the development server
- npm run dev
4. Open in browser
- http://localhost:3000