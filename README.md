# React Vendor Sale Tracker

## Setup Instructions

1. **Navigate to React app directory:**
   ```bash
   cd "C:\Users\ASUS\OneDrive\Desktop\vendor sale tracker\react-app"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm start
   ```

4. **Ensure backend server is running:**
   ```bash
   # In another terminal, navigate to main directory
   cd "C:\Users\ASUS\OneDrive\Desktop\vendor sale tracker"
   npm start
   ```

5. **Access the application:**
   - React app: http://localhost:3000 (frontend)
   - Backend API: http://localhost:3000 (backend)

## React Components Created

### Core Components:
- **App.js** - Main app with routing
- **Login.js** - Authentication component
- **Dashboard.js** - Main sales dashboard
- **Analytics.js** - Charts and insights

### Context:
- **AuthContext.js** - Authentication and API state management

### Features:
- ✅ JWT Authentication
- ✅ Sales CRUD operations
- ✅ Real-time charts (Chart.js)
- ✅ Export functionality (CSV/PDF)
- ✅ Responsive design
- ✅ Protected routes

## Key React Features Used:
- React Router for navigation
- Context API for state management
- Hooks (useState, useEffect, useContext)
- Axios for API calls
- Chart.js for data visualization

## File Structure:
```
react-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Login.js
│   │   ├── Dashboard.js
│   │   └── Analytics.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── App.js
│   ├── App.css
│   └── index.js
└── package.json
```

The React version maintains all functionality from the original HTML version while providing better state management, component reusability, and modern development practices.