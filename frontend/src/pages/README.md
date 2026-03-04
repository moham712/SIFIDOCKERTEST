# Pages Folder

Top-level page/route components for the application.

## 📄 Pages

### LoginPage (`LoginPage.jsx`)
Main authentication page with split layout (heritage image + login form).

**Features:**
- ✅ Responsive design (mobile stacked, desktop side-by-side)
- ✅ Email/password authentication
- ✅ Google OAuth integration (TODO)
- ✅ Form validation
- ✅ Forgot password & sign up links
- ✅ Loading states

**Route:** `/login` (default route redirects here)

### Home (`Home.jsx`)
Dashboard/home page (currently placeholder).

**Route:** `/home`

## 🏗️ Structure

Each page should:
1. Handle its own route state (localStorage, form data, etc.)
2. Use `useAuth()` hook for authentication context
3. Use components from `src/components/`
4. Be responsive using Tailwind CSS
5. Have error handling and loading states

## 🔀 Routing

Routes are configured in `src/App.jsx`:
```jsx
<Route path="/login" element={<LoginPage />} />
<Route path="/home" element={<Home />} />
<Route path="/" element={<Navigate to="/login" replace />} />
```

## 📝 Adding Pages

When creating a new page:
1. Create file in this folder (PascalCase naming)
2. Add route in `App.jsx`
3. Use `useAuth()` hook if auth is needed
4. Document the page in this README
