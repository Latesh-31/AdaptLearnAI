# AdaptLearn AI - Architecture & Design

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                          USER BROWSER (5173)                         │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────┐                                           │
│  │   React Router        │                                           │
│  │  - Home              │                                           │
│  │  - Login             │  ← Split Layout (50/50)                   │
│  │  - Register          │  ← Split Layout (50/50)                   │
│  │  - Dashboard         │  ← Protected Route                        │
│  └──────────────────────┘                                           │
│           │                                                          │
│           ↓                                                          │
│  ┌──────────────────────┐                                           │
│  │  Zustand Auth Store  │                                           │
│  │  - token             │                                           │
│  │  - user              │                                           │
│  │  - isAuthenticated   │  ← Persisted to localStorage              │
│  └──────────────────────┘                                           │
│           │                                                          │
│           ↓                                                          │
│  ┌──────────────────────┐         ┌──────────────────┐             │
│  │  Axios Instance      │────────→│  Sonner Toaster  │             │
│  │  - JWT Interceptor   │         │  - Success       │             │
│  │  - Error Handler     │         │  - Error         │             │
│  └──────────────────────┘         │  - Loading       │             │
│           │                        └──────────────────┘             │
│           ↓                                                          │
└─────────────────────────────────────────────────────────────────────┘
           │ HTTP/JSON
           │ x-auth-token header
           │
┌──────────────────────────────────────────────────────────────────────┐
│                    EXPRESS SERVER (5001)                              │
├──────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  ┌──────────────────────────────────────────────────────────┐         │
│  │  Routes                                                   │         │
│  │  ┌──────────────────────────────────────────────────┐    │         │
│  │  │ POST /api/auth/register                          │    │         │
│  │  │  - Joi Validation                                │    │         │
│  │  │  - Controller: authController.register           │    │         │
│  │  │  - Response: { msg, token, user }               │    │         │
│  │  └──────────────────────────────────────────────────┘    │         │
│  │  ┌──────────────────────────────────────────────────┐    │         │
│  │  │ POST /api/auth/login                             │    │         │
│  │  │  - Joi Validation                                │    │         │
│  │  │  - Controller: authController.login              │    │         │
│  │  │  - Response: { msg, token, user }               │    │         │
│  │  └──────────────────────────────────────────────────┘    │         │
│  │  ┌──────────────────────────────────────────────────┐    │         │
│  │  │ GET /api/protected (authMiddleware)              │    │         │
│  │  │  - JWT verification in x-auth-token             │    │         │
│  │  │  - Requires valid token                          │    │         │
│  │  └──────────────────────────────────────────────────┘    │         │
│  └──────────────────────────────────────────────────────────┘         │
│           │                                                           │
│           ↓                                                           │
│  ┌──────────────────────────────────────────────────────┐            │
│  │  Middleware                                           │            │
│  │  - Helmet (security headers)                          │            │
│  │  - CORS (cross-origin)                               │            │
│  │  - Express.json() (body parser)                      │            │
│  │  - authMiddleware (JWT verify)                       │            │
│  └──────────────────────────────────────────────────────┘            │
│           │                                                           │
│           ↓                                                           │
│  ┌──────────────────────────────────────────────────────┐            │
│  │  Database Layer (Mongoose)                            │            │
│  │  - User Model                                        │            │
│  │    - username (unique, trimmed)                      │            │
│  │    - email (unique, lowercase, validated)            │            │
│  │    - password (hashed with bcrypt, salt rounds: 10)  │            │
│  │    - role (enum: student | teacher)                  │            │
│  │    - createdAt (default: now)                        │            │
│  └──────────────────────────────────────────────────────┘            │
│           │                                                           │
│           ↓                                                           │
└──────────────────────────────────────────────────────────────────────┘
           │
           ↓
┌──────────────────────────────────────────────────────────────────────┐
│                    MONGODB ATLAS                                      │
│                    - Users Collection                                 │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Linear Design System

### Color Palette

```
PRIMARY ACCENT (Brand)
  #5E6AD2 ← brand-500 (Main interactive color)
  #4F5AA5 ← brand-600 (Hover/pressed state)
  #3d447d ← brand-700 (Active state)

GRAYSCALE (Slate-based)
  #fafafa ← gray-50  (Lightest background)
  #f5f5f5 ← gray-100 (Light background)
  #e5e5e5 ← gray-200 (Borders, disabled)
  #737373 ← gray-500 (Secondary text)
  #404040 ← gray-700 (Subtle text)
  #171717 ← gray-900 (Primary text/dark)

SEMANTIC
  Red:   Errors, destructive actions
  Green: Success (minimal usage)
```

### Typography Scale

```
Size    Weight  Usage
────────────────────────────────
12px    400     Help text, labels (uppercase)
14px    400     Body text, inputs
14px    500     Button labels
14px    600     Form labels
16px    400     Larger body text
16px    600     Card titles
18px    600     Section headers
20px    600     Subheadings
24px    700     Page titles (e.g., "Welcome back")
32px    700     Large section headers
36px    700     Hero heading
```

### Spacing System (4px base)

```
4px     8px     12px    16px    20px    24px    32px    40px    48px
xs      sm      -       md      -       lg      xl      2xl     3xl
```

### Border & Shadow

```
Borders:
- 1px gray-200 for most elements (inputs, cards, separators)
- 2px brand-500 for focus rings
- Avoid thick borders (max 2px for focus only)

Shadows:
- Minimal: Use only xs (0 1px 2px 0 rgb(0 0 0 / 0.05))
- Preferred: Flat design with 1px borders instead
- No drop shadows on cards or modals
```

### Button Variants

```
PRIMARY (Default)
├─ Background: brand-500
├─ Text: White
├─ Border: brand-500
├─ Hover: brand-600
└─ Active: brand-700

SECONDARY
├─ Background: White
├─ Text: gray-900
├─ Border: gray-200
├─ Hover: gray-50
└─ Active: gray-100

GHOST
├─ Background: Transparent
├─ Text: gray-600
├─ Border: Transparent
├─ Hover: gray-100
└─ Active: gray-200
```

### Interactive States

```
HOVER
├─ Color: Darken accent or lighten background
├─ Border: Deepen by 1 shade
└─ Transition: 150ms ease

FOCUS
├─ Outline: 2px ring-offset-1 ring-brand-500
├─ No blur effect
└─ Transition: 150ms ease

ACTIVE (Pressed)
├─ Darken further
├─ Maintain focus ring
└─ No transition (instant feedback)

DISABLED
├─ Opacity: 50%
├─ Cursor: not-allowed
├─ No hover effects
└─ Border: gray-100
```

---

## 📱 Responsive Layout Strategy

### Breakpoints (Tailwind)

```
Device          Width       Class      Usage
──────────────────────────────────────────────
Mobile          < 640px     (default)  Full-width forms
Tablet          640-1024px  md:         2-column grids
Desktop Small   1024-1280px lg:        3-column grids
Desktop Large   > 1280px    xl:        Split layouts
```

### Login/Register Split Layout

```
MOBILE (< 1024px)
┌──────────────────────┐
│                      │
│    FORM (100%)      │
│                      │
└──────────────────────┘

DESKTOP (≥ 1024px)
┌──────────────────────┬──────────────────────┐
│                      │                      │
│    FORM (50%)       │   VISUAL (50%)       │
│   • Input fields    │   • Testimonial      │
│   • Buttons         │   • Features         │
│   • Links           │   • Accent shapes    │
│                      │                      │
└──────────────────────┴──────────────────────┘
```

---

## 🔄 Authentication Flow Diagram

### Registration

```
User Input (Register Page)
        ↓
Client Validation (Regex)
        ↓
POST /api/auth/register { username, email, password, role }
        ↓
Server: Joi Validation
        ↓
Server: Check email unique
        ├─ Exists? → 409 { error: { code: "EMAIL_EXISTS" } }
        └─ New? → Continue
        ↓
Server: Check username unique
        ├─ Exists? → 409 { error: { code: "USERNAME_EXISTS" } }
        └─ New? → Continue
        ↓
Server: Hash password (bcryptjs, 10 rounds)
        ↓
Server: Save User to MongoDB
        ↓
Server: Sign JWT (24h expiry)
        ↓
201 Response: { msg, token, user }
        ↓
Client: Save token to Zustand + localStorage
        ↓
Client: Redirect to /dashboard
        ↓
Toast: "Registration successful! Welcome to AdaptLearn."
```

### Login

```
User Input (Login Page)
        ↓
Client Validation (Email regex, password required)
        ↓
POST /api/auth/login { email, password }
        ↓
Server: Joi Validation
        ↓
Server: Find user by email
        ├─ Not found? → 401 { error: { code: "INVALID_CREDENTIALS" } }
        └─ Found? → Continue
        ↓
Server: Compare password (bcryptjs.compare)
        ├─ No match? → 401 { error: { code: "INVALID_CREDENTIALS" } }
        └─ Match? → Continue
        ↓
Server: Sign JWT (24h expiry)
        ↓
200 Response: { msg, token, user }
        ↓
Client: Save token to Zustand + localStorage
        ↓
Client: Redirect to /dashboard
        ↓
Toast: "Login successful! Redirecting..."
```

### Protected Route Access

```
User navigates to /dashboard
        ↓
ProtectedRoute Component
        ├─ Check Zustand: isAuthenticated?
        ├─ false → Redirect to /login
        └─ true → Render <Dashboard>
        ↓
Dashboard loads user info from Zustand state
        ↓
Display user data in cards
```

---

## 📝 Component API Quick Reference

### Button

```jsx
// Props
<Button
  variant="primary"      // "primary" | "secondary" | "ghost"
  size="md"             // "sm" | "md" | "lg"
  isLoading={false}     // Shows spinner, disables button
  disabled={false}      // Disabled state
  onClick={handler}
  className="w-full"    // Extra classes merged with tw-merge
  children={...}
/>

// States
Enabled  → Distinct color + visible cursor
Hover    → Color darkens 1 shade
Focus    → 2px brand-500 ring
Active   → Color darkens 2 shades
Disabled → opacity-50, cursor-not-allowed
Loading  → Spinner + disabled
```

### Input

```jsx
<Input
  type="email"          // email | password | text | number
  label="Email"         // Optional label above
  placeholder="..."
  error="Error text"    // Red text below if provided
  helperText="Help"     // Gray text below (only if no error)
  disabled={false}
  value={formData.email}
  onChange={handleChange}
  autoComplete="email"
/>

// Styling
Normal  → 1px gray-200 border
Hover   → gray-300 border
Focus   → 2px brand-500 ring + brand-500 border
Error   → red-300 border + red-600 text + red-500 ring on focus
```

### Select

```jsx
<Select
  label="Role"
  options={[
    { value: 'student', label: 'Student' },
    { value: 'teacher', label: 'Teacher' }
  ]}
  error="Error text"
  disabled={false}
  value={formData.role}
  onChange={handleChange}
/>

// Features
- Custom styling (no native appearance)
- ChevronDown icon in right corner
- Same focus/error states as Input
```

### Card

```jsx
<Card className="custom">
  <CardHeader>
    <h3>Title</h3>
  </CardHeader>
  <CardContent>
    Main content
  </CardContent>
  <CardFooter>
    Footer content
  </CardFooter>
</Card>

// Styling
- 1px gray-200 border
- White background
- No shadow (flat)
- Padding: 24px (default)
```

### Toast

```jsx
import { toast } from 'sonner';

toast.success('Operation successful!');
toast.error('Something went wrong');
toast.loading('Processing...');

toast.promise(apiCall, {
  loading: 'Saving...',
  success: 'Saved!',
  error: 'Failed to save'
});
```

---

## 🔐 Error Handling

### Standardized Error Response

```json
{
  "error": {
    "code": "EMAIL_EXISTS",
    "message": "Email is already registered",
    "details": ["optional", "validation", "details"]
  }
}
```

### Error Codes

| Code | HTTP | Meaning |
|------|------|---------|
| VALIDATION_ERROR | 400 | Input validation failed |
| EMAIL_EXISTS | 409 | Email already registered |
| USERNAME_EXISTS | 409 | Username taken |
| INVALID_CREDENTIALS | 401 | Wrong email/password |
| SERVER_ERROR | 500 | Internal server error |

### Client-Side Handling

```jsx
try {
  const response = await api.post('/auth/login', formData);
  // Success
} catch (error) {
  const errorMessage = 
    error.response?.data?.error?.message || 
    'Login failed. Please try again.';
  
  toast.error(errorMessage);
  setErrors({ submit: errorMessage });
}
```

---

## 📊 State Management (Zustand)

### Auth Store Structure

```js
authStore = {
  // State
  token: string | null,
  user: { id, username, email, role } | null,
  isAuthenticated: boolean,
  
  // Actions
  setAuth(token, user),  // Set both token and user, mark authenticated
  logout(),              // Clear all auth data
  setUser(user),         // Update user object
}

// Persistence
Zustand persist middleware saves to localStorage under 'auth-store'
Auto-hydrates on page reload if localStorage exists
```

---

## 🚀 Deployment Checklist

- [ ] MongoDB Atlas URI configured
- [ ] JWT_SECRET is strong (min 32 chars, random)
- [ ] CORS origins whitelist configured
- [ ] Environment variables in `.env` (not committed)
- [ ] Frontend build: `npm run build` → dist/
- [ ] Backend error logging implemented
- [ ] HTTPS enabled in production
- [ ] Token refresh logic (if needed)
- [ ] Rate limiting on auth endpoints
- [ ] Email verification (future)
- [ ] Password reset flow (future)

---

**Last Updated**: December 2024
**Design System**: Linear v1.0
**React Version**: 18.2
**Tailwind Version**: 3.4
