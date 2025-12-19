# 🚀 AdaptLearn AI - Quick Start Guide

Welcome! This guide will get you up and running with the **Linear-style** foundation in minutes.

---

## ⚡ 5-Minute Setup

### 1. Configure Environment

**Backend** (create `adapt-learn-ai/server/.env`):
```env
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/adaptlearn
JWT_SECRET=your-super-secret-key-min-32-chars-random-string-here
PORT=5001
```

> **Get MongoDB Connection String**:
> 1. Go to [MongoDB Atlas](https://account.mongodb.com/account/login)
> 2. Create a cluster
> 3. Click "Connect"
> 4. Copy the connection string
> 5. Replace `<username>`, `<password>`, and cluster name

### 2. Start Development Servers

**Terminal 1 - Backend**:
```bash
cd adapt-learn-ai/server
npm run dev
# Should see: "Server started on port http://localhost:5001"
```

**Terminal 2 - Frontend**:
```bash
cd adapt-learn-ai/client
npm run dev
# Should see: "Local: http://localhost:5173"
```

### 3. Test It Out

1. Open http://localhost:5173 in your browser
2. Click **"Create Account"** on the home page
3. Fill in the registration form
4. Should see success toast and redirect to dashboard
5. You now have a working authentication flow! 🎉

---

## 📁 What Was Built

### Frontend Components

| Component | File | Purpose |
|-----------|------|---------|
| **Button** | `src/components/ui/Button.jsx` | High-polish button with variants & loading state |
| **Input** | `src/components/ui/Input.jsx` | Form input with error/helper text |
| **Select** | `src/components/ui/Select.jsx` | Dropdown select |
| **Card** | `src/components/ui/Card.jsx` | Card container (Header/Content/Footer) |
| **Toast** | `src/components/ui/Toast.jsx` | Sonner notification provider |

### Frontend Pages

| Page | File | Features |
|------|------|----------|
| **Login** | `src/pages/Login.jsx` | Split 50/50 layout, client validation, loading state |
| **Register** | `src/pages/Register.jsx` | Split 50/50 layout, role selection, password confirm |
| **Dashboard** | `src/pages/Dashboard.jsx` | Protected route, user info cards, role-specific content |

### Backend Endpoints

| Method | Endpoint | Auth | Response |
|--------|----------|------|----------|
| POST | `/api/auth/register` | None | `{ msg, token, user }` |
| POST | `/api/auth/login` | None | `{ msg, token, user }` |
| GET | `/api/protected` | JWT | Protected data |

### State Management

```
Zustand authStore
├─ token: JWT string
├─ user: { id, username, email, role }
├─ isAuthenticated: boolean
├─ setAuth(token, user)
├─ logout()
└─ setUser(user)
```

Persisted to localStorage with auto-hydration on page reload.

---

## 🎨 Design System at a Glance

### Colors
- **Primary**: Indigo `#5E6AD2` (brand-500)
- **Text**: Dark gray `#171717` (gray-900)
- **Borders**: Light gray `#e5e5e5` (gray-200)
- **Background**: Off-white `#fafafa` (gray-50)

### Typography
- **Font**: Inter (from rsms.me/inter)
- **Sizes**: 12px, 14px, 16px, 18px, 20px, 24px, 32px
- **Weights**: 400, 500, 600, 700
- **Tracking**: -0.02em (headings), normal (body)

### Spacing
Base unit: **4px**
- `px-4 py-2` = 16px × 8px padding
- `gap-3` = 12px gap
- `space-y-5` = 20px vertical spacing

### Interactions
- **Hover**: Color darkens 1 shade
- **Focus**: 2px brand-500 ring with 1px offset
- **Active**: Color darkens 2 shades
- **Transition**: 150ms ease-in-out

---

## 🔐 Authentication Flow

### Registration
```
1. User fills form (username, email, password, role)
2. Client validates using regex patterns
3. POST /api/auth/register with Joi validation
4. Server hashes password (bcryptjs, 10 rounds)
5. Server generates JWT (24-hour expiry)
6. Client stores token in Zustand + localStorage
7. Client redirects to /dashboard
8. Toast shows "Registration successful!"
```

### Login
```
1. User enters email and password
2. Client validates
3. POST /api/auth/login
4. Server compares password using bcryptjs
5. Server generates JWT
6. Same storage and redirect as registration
```

### Protected Routes
```
1. User tries to access /dashboard
2. ProtectedRoute checks Zustand.isAuthenticated
3. If false → redirect to /login
4. If true → render Dashboard component
```

---

## 🛠️ Customization

### Change Brand Color

**File**: `adapt-learn-ai/client/tailwind.config.js`

```js
colors: {
  brand: {
    500: '#YOUR_COLOR_HEX',  // Change this
    600: '#DARKER_SHADE',
    700: '#EVEN_DARKER',
    ...
  }
}
```

Then use `class="bg-brand-500"` in components.

### Change Token Expiry

**File**: `adapt-learn-ai/server/routes/auth.js` (or controller)

```js
const token = jwt.sign(payload, process.env.JWT_SECRET, {
  expiresIn: '24h'  // ← Change this (e.g., '7d', '1h')
});
```

### Add New Form Fields

**Example**: Add phone number to registration

```jsx
// 1. Add to state
const [formData, setFormData] = useState({
  ...existing,
  phone: '',
});

// 2. Add Input component
<Input
  label="Phone Number"
  type="tel"
  name="phone"
  value={formData.phone}
  onChange={handleChange}
  error={errors.phone}
/>

// 3. Add server-side validation (Joi)
phone: Joi.string().pattern(/^\d{10}$/)  // 10 digits
```

---

## 📊 File Sizes

| File | Gzipped |
|------|---------|
| Frontend JS | ~84 KB |
| Frontend CSS | ~1.66 KB |
| Backend (node_modules excluded) | ~50 KB |

### Tree Shaking
- Lucide icons: Only used icons are included
- Tailwind: Only used classes are generated
- Zustand: Only actual store code (very small)

---

## ✅ Verification Checklist

- [ ] MongoDB Atlas connection configured
- [ ] JWT_SECRET is strong (min 32 chars, random)
- [ ] Backend runs without errors on 5001
- [ ] Frontend builds with no warnings (npm run build)
- [ ] Can register a new account
- [ ] Can login with registered account
- [ ] Dashboard shows user info correctly
- [ ] Logout clears auth state
- [ ] Toast notifications appear
- [ ] Mobile responsive (test with DevTools)

---

## 🐛 Troubleshooting

### "Cannot GET /api/auth/login"
**Problem**: Backend not running
**Fix**: Start backend in terminal 1: `cd server && npm run dev`

### "Module not found: @tailwindcss/postcss"
**Problem**: Tailwind PostCSS plugin not installed
**Fix**: `cd client && npm install -D @tailwindcss/postcss`

### "ECONNREFUSED http://localhost:5001"
**Problem**: Backend server is down
**Fix**: Kill any process on port 5001: `lsof -ti:5001 | xargs kill -9`

### Page reloads to login after refresh
**Problem**: Zustand store not hydrating
**Fix**: Check browser DevTools > Application > Local Storage > "auth-store"

### Tailwind styles not applying
**Problem**: Tailwind not processing JSX files
**Fix**: Restart dev server: `CTRL+C` then `npm run dev` in client

---

## 🚀 Next Steps

### Phase 1: Foundation (Complete ✓)
- [x] User authentication (register/login/logout)
- [x] Protected routes
- [x] Professional UI components
- [x] Responsive design
- [x] Toast notifications

### Phase 2: Dashboard (Ready to Build)
- [ ] Course browsing UI
- [ ] Progress tracking visualizations
- [ ] Student management (teacher view)
- [ ] Search and filters

### Phase 3: AI Integration (Future)
- [ ] Gemini API for recommendations
- [ ] Adaptive difficulty scaling
- [ ] Smart progress predictions
- [ ] Personalized learning paths

### Phase 4: Advanced Features (Future)
- [ ] Email verification
- [ ] Password reset
- [ ] OAuth (Google, GitHub)
- [ ] Dark mode
- [ ] Progressive Web App (PWA)

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `IMPLEMENTATION_GUIDE.md` | Detailed implementation & design specs |
| `ARCHITECTURE.md` | System diagrams & component APIs |
| `QUICK_START.md` | This file - get started in 5 minutes |

---

## 🎓 Learning Resources

- **Tailwind CSS**: https://tailwindcss.com
- **React Hooks**: https://react.dev/reference/react
- **React Router**: https://reactrouter.com
- **Zustand**: https://github.com/pmndrs/zustand
- **Mongoose**: https://mongoosejs.com
- **Sonner**: https://sonner.emilkowal.ski
- **Linear Design**: https://linear.app

---

## 💡 Pro Tips

1. **Always test in mobile view**: Use DevTools → Toggle device toolbar
2. **Check localStorage**: DevTools → Application → Local Storage
3. **Monitor network requests**: DevTools → Network tab
4. **Use React DevTools**: Install React DevTools extension
5. **Debug Zustand**: Use `console.log(useAuthStore.getState())`

---

## 🆘 Getting Help

If you encounter issues:

1. **Check the error message** - Read it carefully, it usually tells you what's wrong
2. **Check DevTools console** - Look for red error messages
3. **Check server logs** - Look at the terminal where server is running
4. **Google the error** - Copy-paste the exact error message into Google
5. **Check documentation** - Review the files in this repo

---

## 📞 Support

For questions or issues:
1. Review `IMPLEMENTATION_GUIDE.md` for detailed specs
2. Check `ARCHITECTURE.md` for system diagrams
3. Look at example files for component usage

---

**You're all set! Happy coding! 🎉**

Built with ❤️ using Linear design principles.
Professional, minimal, data-dense.
