# AdaptLearn AI - Linear-Style Learning Platform

A production-grade, full-stack learning platform built with the MERN stack and styled with Linear's minimalist design principles.

## 🎨 Design Philosophy

This application follows the **"Linear Standard"** - a minimalist, data-dense, and highly refined UI approach:

- **Typography**: Inter font family with tight tracking (`-0.015em`)
- **Color Palette**: Monochrome Slate base (#64748b) with Indigo accent (#5E6AD2)
- **Surfaces**: Flat design with subtle 1px borders, no drop shadows
- **Feedback**: Toast notifications via `react-hot-toast`, not browser alerts
- **Interactions**: All interactive elements have distinct hover/focus/active states

### Anti-Patterns Avoided
- ❌ No generic neon gradients or excessive border-radius
- ❌ No Bootstrap-looking default styles
- ❌ No happy-path-only code (all states handled: loading, error, empty)

## 📁 Folder Structure

```
adapt-learn-ai/
├── server/                          # Express Backend
│   ├── controllers/
│   │   └── authController.js        # Business logic for auth
│   ├── middleware/
│   │   └── authMiddleware.js        # JWT verification middleware
│   ├── models/
│   │   └── User.js                  # Mongoose User schema
│   ├── routes/
│   │   └── auth.js                  # Auth route definitions
│   ├── utils/
│   │   ├── errorCodes.js            # Standardized error responses
│   │   └── validation.js            # Joi validation schemas
│   ├── .env                         # Environment variables
│   ├── package.json
│   └── server.js                    # Entry point
│
└── client/                          # React Frontend (Vite)
    ├── src/
    │   ├── api/
    │   │   └── api.js               # Axios instance with interceptors
    │   ├── components/
    │   │   └── ui/                  # Primitive UI components
    │   │       ├── Button.jsx       # Custom button (4 variants)
    │   │       ├── Input.jsx        # Custom input with error states
    │   │       └── Card.jsx         # Flat card component
    │   ├── lib/
    │   │   └── utils.js             # cn() utility for className merging
    │   ├── pages/
    │   │   ├── Login.jsx            # Split-layout login screen
    │   │   ├── Register.jsx         # Split-layout registration
    │   │   └── Dashboard.jsx        # Data-dense dashboard
    │   ├── App.jsx                  # Router + Protected routes
    │   ├── main.jsx                 # React entry point
    │   └── index.css                # Tailwind directives + base styles
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js           # Custom color palette
    ├── postcss.config.js
    └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account or local MongoDB instance

### Backend Setup

```bash
cd server

# Install dependencies
npm install

# Required packages:
# - express: Web framework
# - mongoose: MongoDB ODM
# - bcryptjs: Password hashing
# - jsonwebtoken: JWT authentication
# - helmet: Security headers
# - cors: Cross-origin resource sharing
# - joi: Input validation
# - dotenv: Environment variables

# Create .env file with:
# MONGO_URI=your_mongodb_atlas_connection_string
# JWT_SECRET=your_jwt_secret_key
# PORT=5001

# Start development server
npm run dev
```

### Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Core packages installed:
# - react + react-dom: UI library
# - vite: Build tool
# - tailwindcss: Utility-first CSS
# - lucide-react: Icon library (16px, stroke-width 1.5)
# - react-hot-toast: Toast notifications
# - clsx + tailwind-merge: className utilities
# - axios: HTTP client
# - react-router-dom: Routing

# Start development server (runs on http://localhost:5173)
npm run dev
```

## 📦 Package Installation Commands

### Backend
```bash
npm install express mongoose bcryptjs jsonwebtoken helmet cors joi dotenv
npm install -D nodemon
```

### Frontend
```bash
npm install react react-dom react-router-dom axios
npm install -D vite @vitejs/plugin-react tailwindcss postcss autoprefixer
npm install lucide-react react-hot-toast clsx tailwind-merge
```

## 🏗️ Architecture

### Backend (MVC Pattern)

#### Controllers (`controllers/authController.js`)
- **`register(req, res)`**: Validates input with Joi, checks for existing users, hashes password, generates JWT
- **`login(req, res)`**: Validates credentials, compares bcrypt hash, returns JWT + user data

#### Error Handling
All errors use standardized format:
```json
{
  "error": {
    "code": "AUTH_001",
    "message": "Invalid email or password",
    "details": [
      { "field": "email", "message": "Email is required" }
    ]
  }
}
```

Success responses:
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt_token_here",
    "user": { "id": "...", "username": "...", "email": "...", "role": "..." }
  }
}
```

### Frontend (Component-Based)

#### Primitive UI Components

**Button.jsx**
- 4 variants: `primary`, `secondary`, `ghost`, `danger`
- 3 sizes: `sm`, `default`, `lg`
- Built-in loading state with spinner
- Focus ring: `focus:ring-2 focus:ring-brand-500 focus:ring-offset-2`

**Input.jsx**
- Label + error message support
- Focus state: `focus:ring-2 focus:ring-brand-500`
- Error state: red border + error text below

**Card.jsx**
- Compound component: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`
- Flat design: `border border-slate-200`, no shadow

#### Pages

**Login.jsx**
- Split layout: 50% form, 50% testimonial/stats
- Client-side validation before API call
- Toast notifications for success/error
- Field-level error display
- Loading button state

**Register.jsx**
- Same split layout pattern
- Role selection (Student/Teacher) with visual feedback
- Terms checkbox (required)
- Password strength requirements

**Dashboard.jsx**
- Header with user info + logout
- 4 stat cards (Courses, Lessons, Hours, Streak)
- "Continue Learning" section with progress bars
- "Upcoming" events sidebar
- Loading state while fetching user data

## 🎨 Tailwind Configuration

```javascript
// Custom brand colors in tailwind.config.js
colors: {
  brand: {
    500: '#5E6AD2', // Primary accent
    600: '#4f46e5', // Hover state
    // ... full scale
  }
}

// Typography
letterSpacing: {
  tight: '-0.015em' // Applied to all text
}
```

## 🔐 Authentication Flow

1. User submits login/register form
2. Client-side validation (immediate feedback)
3. API request to `/api/auth/login` or `/api/auth/register`
4. Backend validates with Joi, checks DB, generates JWT
5. Frontend stores JWT + user data in `localStorage`
6. Axios interceptor adds `Authorization: Bearer <token>` to all requests
7. Protected routes check for token, redirect to `/login` if missing

## 🚦 Running the Full Stack

Terminal 1 (Backend):
```bash
cd server && npm run dev
# Server: http://localhost:5001
```

Terminal 2 (Frontend):
```bash
cd client && npm run dev
# Client: http://localhost:5173
```

## 📝 Key Files

### Backend
- `server/controllers/authController.js` - Auth business logic
- `server/utils/errorCodes.js` - Standardized error responses
- `server/utils/validation.js` - Joi schemas

### Frontend
- `client/src/components/ui/Button.jsx` - High-polish button component
- `client/src/pages/Login.jsx` - Linear-style login screen
- `client/src/lib/utils.js` - `cn()` utility for class merging
- `client/src/index.css` - Tailwind + global styles

## 🎯 Design Tokens

```css
/* Colors */
--brand: #5E6AD2
--slate-50: #f8fafc
--slate-200: #e2e8f0
--slate-500: #64748b
--slate-900: #0f172a

/* Typography */
--font-family: 'Inter', system-ui, sans-serif
--letter-spacing: -0.015em

/* Borders */
--border-width: 1px
--border-color: #e2e8f0 (slate-200)

/* Interactions */
--focus-ring: 2px solid #5E6AD2
--focus-ring-offset: 1px
```

## ✅ Features Implemented

- [x] JWT authentication with 1-hour expiration
- [x] Bcrypt password hashing
- [x] Joi input validation
- [x] Standardized error responses
- [x] Toast notifications (no alerts)
- [x] Loading states (spinner in button)
- [x] Error states (red borders, error messages)
- [x] Empty states (dashboard placeholders)
- [x] Split-layout auth screens
- [x] Responsive design (mobile-first)
- [x] Focus states on all interactive elements
- [x] Protected routes with redirect
- [x] Axios interceptors for auth headers

## 🚫 What's NOT Included (By Design)

- No generic Bootstrap styles
- No neon gradients or bouncy animations
- No `alert()` or `confirm()` dialogs
- No arbitrary Tailwind values (e.g., `w-[237px]`)
- No heavy drop shadows

## 🔍 Code Quality Standards

- **No Comments**: Code is self-documenting through clear naming
- **Strict Utility Usage**: Only Tailwind classes, no inline styles
- **Component Reusability**: All UI primitives are reusable
- **Error Handling**: Every API call has try-catch + user feedback
- **Validation**: Both client-side (UX) and server-side (security)

---

Built with ❤️ following the Linear Standard
