# AdaptLearn AI - Linear-Style Foundation Implementation

## 📋 Overview

This document outlines the professional Linear-style enterprise application foundation built for AdaptLearn AI. The implementation follows enterprise design patterns with a focus on minimalist aesthetics, data density, and refined interactions.

---

## 🎨 Design Philosophy: "The Linear Standard"

### Typography
- **Font Family**: Inter (from rsms.me/inter)
- **Weight**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- **Letter Spacing**: Tight (`-0.02em`) for headings, normal for body
- **Size Scale**: 12px, 14px, 16px, 18px, 20px, 24px, 28px, 32px, 36px...

### Color Palette
- **Brand**: `#5E6AD2` (Indigo) - Single accent color
- **Gray Scale**: Slate-based (Fafafa → 171717)
- **Surfaces**: White (#FFFFFF) with 1px borders
- **Semantic**: Red for errors, Green for success (minimal usage)

### Interactions
- **Buttons**: Distinct `:hover`, `:focus`, `:active` states
- **Focus Ring**: 2px ring with 1px offset (brand-500)
- **Transitions**: 150ms ease for smooth interactions
- **Feedback**: Toast notifications (Sonner) instead of alerts

### Spacing & Layout
- **Grid**: 4px base unit (4, 8, 12, 16, 20, 24, 32, 40, 48...)
- **Borders**: 1px gray-200 for subtle definition
- **Shadows**: Minimal (xs only) or none - flat design preferred
- **Border Radius**: 6px (md), 8px (lg) - not excessive

---

## 🏗️ Project Structure

```
adapt-learn-ai/
├── client/                          # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── ui/                 # Primitive components
│   │   │       ├── Button.jsx       # High-polish button with loading
│   │   │       ├── Input.jsx        # Form input with error states
│   │   │       ├── Select.jsx       # Select dropdown
│   │   │       ├── Card.jsx         # Card wrapper components
│   │   │       ├── Toast.jsx        # Toast notification provider
│   │   │       └── index.js         # Barrel export
│   │   ├── pages/
│   │   │   ├── Login.jsx            # Split-layout login (50/50)
│   │   │   ├── Register.jsx         # Split-layout register
│   │   │   └── Dashboard.jsx        # Protected dashboard
│   │   ├── store/
│   │   │   └── authStore.js         # Zustand auth state
│   │   ├── api/
│   │   │   └── api.js               # Axios instance with interceptors
│   │   ├── App.jsx                  # Router setup
│   │   ├── main.jsx                 # Entry point
│   │   └── index.css                # Tailwind + globals
│   ├── tailwind.config.js           # Theme configuration
│   ├── postcss.config.js            # PostCSS plugins
│   ├── vite.config.js               # Vite configuration
│   ├── index.html                   # HTML entry
│   └── package.json
│
├── server/                          # Express.js backend
│   ├── controllers/
│   │   └── authController.js        # Auth business logic
│   ├── models/
│   │   └── User.js                  # Mongoose User schema
│   ├── routes/
│   │   └── auth.js                  # Auth endpoints
│   ├── middleware/
│   │   └── authMiddleware.js        # JWT verification
│   ├── utils/
│   │   ├── errorHandler.js          # Standardized errors
│   │   └── validation.js            # Joi validation schemas
│   ├── server.js                    # Express app setup
│   ├── .env                         # Environment variables
│   └── package.json
│
└── .gitignore                       # Git ignore rules
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+ and npm 9+
- MongoDB Atlas account (with connection string)
- A strong JWT secret (generate: `openssl rand -base64 32`)

### 1. Environment Variables

Create `.env` in `/server`:

```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/adaptlearn
JWT_SECRET=your-strong-random-secret-here
PORT=5001
```

Create `.env.local` in `/client` (optional):

```env
VITE_API_URL=http://localhost:5001/api
```

### 2. Install Dependencies

**Frontend:**
```bash
cd adapt-learn-ai/client
npm install
```

**Backend:**
```bash
cd adapt-learn-ai/server
npm install
```

### 3. Start Development Servers

**Backend (terminal 1):**
```bash
cd adapt-learn-ai/server
npm run dev
# Runs on http://localhost:5001
```

**Frontend (terminal 2):**
```bash
cd adapt-learn-ai/client
npm run dev
# Runs on http://localhost:5173
```

---

## 📦 Dependencies

### Frontend Key Packages
- **React 18.2**: UI framework
- **React Router 6.22**: Client-side routing
- **Tailwind CSS 3.4**: Utility-first styling
- **Lucide React**: 16px/18px SVG icons (stroke-width: 1.5)
- **Zustand**: Lightweight state management
- **Sonner**: Beautiful toast notifications
- **Axios**: HTTP client with interceptors
- **clsx & tailwind-merge**: Class utility helpers

### Backend Key Packages
- **Express 4.19**: Web framework
- **Mongoose 8.3**: MongoDB ODM
- **JWT**: Token-based auth (1-hour expiry, 24-hour in current build)
- **Bcryptjs**: Password hashing
- **Joi**: Input validation
- **Helmet**: Security headers
- **CORS**: Cross-origin requests
- **Dotenv**: Environment management

---

## 🔐 Authentication Flow

### Registration
```
User fills form → Client validates → POST /api/auth/register
  ↓ (Server)
Check email/username uniqueness → Hash password → Save user → Issue JWT
  ↓
Return token + user object → Client stores in Zustand + localStorage
  ↓
Redirect to dashboard
```

### Login
```
User enters credentials → Client validates → POST /api/auth/login
  ↓ (Server)
Find user by email → Compare password → Issue JWT
  ↓
Return token + user object → Client stores → Redirect to dashboard
```

### Protected Routes
```
Dashboard access → Check isAuthenticated in Zustand
  ↓
If false → Redirect to /login
If true → Render Dashboard with user data
```

### Token Management
- **Storage**: Zustand (primary) + localStorage (fallback)
- **Persistence**: Zustand `persist` middleware auto-hydrates
- **Expiry**: 24 hours (configurable in auth routes)
- **Header**: `x-auth-token` custom header

---

## 🎯 Component API

### Button
```jsx
<Button
  variant="primary" | "secondary" | "ghost"  // default: primary
  size="sm" | "md" | "lg"                     // default: md
  isLoading={false}                           // shows spinner
  disabled={false}
>
  Click me
</Button>
```

### Input
```jsx
<Input
  label="Username"
  type="email" | "password" | "text"
  error="Error message"
  helperText="Helper text"
  disabled={false}
/>
```

### Select
```jsx
<Select
  label="Role"
  options={[
    { value: 'student', label: 'Student' },
    { value: 'teacher', label: 'Teacher' }
  ]}
  error="Select error"
/>
```

### Card
```jsx
<Card>
  <CardHeader>
    <h3>Title</h3>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
  <CardFooter>
    Footer here
  </CardFooter>
</Card>
```

### Toast
```jsx
import { toast } from 'sonner';

toast.success('Success message');
toast.error('Error message');
toast.loading('Loading...');
toast.promise(promise, {
  loading: 'Loading...',
  success: 'Done!',
  error: 'Error!'
});
```

---

## ⚠️ Anti-Patterns Avoided

- ❌ **NO "Vibe Coding"**: No excessive neon gradients, border-radius, or bouncy animations
- ❌ **NO Generic UI**: Custom components instead of Bootstrap clones
- ❌ **NO Happy-Path Only**: Loading, empty, and error states are visually handled
- ❌ **NO Alert()**: Toast notifications for all feedback
- ❌ **NO Heavy Shadows**: Flat design with 1px borders
- ❌ **NO Arbitrary Values**: All spacing, colors, sizes follow the theme

---

## 🔄 API Response Format

### Success Response
```json
{
  "msg": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe",
    "email": "john@example.com",
    "role": "student"
  }
}
```

### Error Response
```json
{
  "error": {
    "code": "EMAIL_EXISTS",
    "message": "Email is already registered",
    "details": ["Validation detail 1", "Validation detail 2"]  // optional
  }
}
```

### Error Codes
- `VALIDATION_ERROR`: Input validation failed
- `EMAIL_EXISTS`: Email already registered
- `USERNAME_EXISTS`: Username taken
- `INVALID_CREDENTIALS`: Wrong email/password
- `SERVER_ERROR`: Internal server error

---

## 📱 Responsive Breakpoints

Using Tailwind defaults:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

Split layouts (Login/Register) hide on `lg` breakpoint:
```jsx
<div className="hidden lg:flex w-1/2">
  {/* Right side visual only shows on large screens */}
</div>
```

---

## 🧪 Testing the Implementation

### Register a New User
1. Go to `http://localhost:5173/register`
2. Fill form (username with letters/numbers only)
3. Should redirect to dashboard if successful
4. Check toast notification

### Login
1. Go to `http://localhost:5173/login`
2. Enter credentials
3. Should redirect to dashboard
4. User info displays in cards

### Logout
1. Click "Logout" button in dashboard header
2. Should redirect to login page
3. Check localStorage is cleared

### Protected Route
1. Try accessing `/dashboard` without token
2. Should redirect to `/login`

---

## 📊 File Size & Performance

### Frontend Bundle (Estimated)
- React + Router: ~120KB
- Tailwind: ~50KB (purged)
- UI components: ~15KB
- Icons (tree-shaken): ~5KB
- **Total (gzipped)**: ~100KB

### Backend Size
- Core files: ~30KB
- Node modules: ~500MB (normal for Node.js)

---

## 🔮 Future Enhancements

1. **Dashboard Expansion**
   - Course browsing and enrollment
   - Progress tracking visualizations
   - Student management (teacher view)

2. **AI Integration**
   - Gemini API for personalized recommendations
   - Adaptive content difficulty scaling
   - Smart progress predictions

3. **Advanced Auth**
   - Refresh token rotation
   - Email verification
   - Password reset flow
   - OAuth (Google, GitHub)

4. **Database Improvements**
   - Course model
   - Enrollment model
   - Progress tracking schema
   - Indexing for performance

5. **Frontend Enhancements**
   - Dark mode support
   - Advanced form validation
   - Real-time notifications
   - Progressive Web App (PWA)

---

## 📚 Reference Links

- **Linear.app**: https://linear.app (design inspiration)
- **Tailwind CSS**: https://tailwindcss.com
- **Zustand**: https://github.com/pmndrs/zustand
- **Sonner**: https://sonner.emilkowal.ski
- **Lucide Icons**: https://lucide.dev
- **Mongoose**: https://mongoosejs.com
- **JWT**: https://jwt.io

---

## ✅ Checklist for Launch

- [ ] `.env` configured with real MongoDB URI
- [ ] JWT_SECRET is strong and unique
- [ ] Both servers start without errors
- [ ] Registration flow works end-to-end
- [ ] Login flow works end-to-end
- [ ] Dashboard protected and functional
- [ ] Logout clears auth state
- [ ] Error handling displays toast notifications
- [ ] Mobile responsive on all breakpoints
- [ ] No console errors or warnings

---

## 🆘 Troubleshooting

### "Cannot find module" errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Port already in use
```bash
# Change in server/.env or vite.config.js
# Or kill process on port:
lsof -ti:5001 | xargs kill -9
lsof -ti:5173 | xargs kill -9
```

### Tailwind not applying
- Ensure `tailwind.config.js` has correct `content` paths
- Check PostCSS is configured
- Restart dev server

### Auth not persisting
- Check localStorage is enabled
- Verify Zustand store is initialized
- Check browser DevTools > Application > Local Storage

---

## 📄 License

This implementation is provided as a foundation for AdaptLearn AI.

---

**Built with ❤️ using Linear design principles. Professional, minimal, data-dense.**
