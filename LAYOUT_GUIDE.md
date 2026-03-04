# Login Page Layout Guide

## 📱 Responsive Design

### Mobile Layout (< 1024px)
```
┌─────────────────────────────────┐
│  Folktie    New user? Sign up   │  ← Mobile nav bar
├─────────────────────────────────┤
│                                 │
│       Welcome back              │
│  Enter your credentials...      │
│                                 │
│  ┌─────────────────────────┐    │
│  │ Email address           │    │
│  │ name@example.com        │    │
│  └─────────────────────────┘    │
│                                 │
│  ┌─────────────────────────┐    │
│  │ Password                │    │
│  │ ••••••••                │    │
│  └─────────────────────────┘    │
│                                 │
│           Forgot password?      │
│                                 │
│      ┌─────────────────────┐    │
│      │     Log in          │    │
│      └─────────────────────┘    │
│                                 │
│      ─────────  or  ─────────   │
│                                 │
│    ┌────────────────────────┐   │
│    │ 🔵 Continue with Google│   │
│    └────────────────────────┘   │
│                                 │
│   Don't have an account?        │
│        👉 Sign up              │
│                                 │
└─────────────────────────────────┘
```

### Desktop Layout (1024px+)
```
┌──────────────────────────────────────────────────────────┐
│                                                          │
│  ┌──────────────────────┬─────────────────────────────┐  │
│  │   HERITAGE IMAGE     │  New user?  Create account  │  │
│  │                      │                             │  │
│  │                      │  🟠 Folktie                │  │
│  │                      │                             │  │
│  │  [Beautiful stone    │  Welcome back              │  │
│  │   architecture       │  Enter your credentials... │  │
│  │   with overlay]      │                             │  │
│  │                      │  Email address              │  │
│  │  "Preserve the       │  name@example.com          │  │
│  │   stories etched     │                             │  │
│  │   in stone"          │  Password                   │  │
│  │                      │  ••••••••                   │  │
│  │  Jami's Community... │                             │  │
│  │                      │          Forgot password?   │  │
│  │                      │                             │  │
│  │                      │     ┌──────────────────┐   │  │
│  │                      │     │    Log in        │   │  │
│  │                      │     └──────────────────┘   │  │
│  │                      │                             │  │
│  │                      │  ──────  or  ──────        │  │
│  │                      │                             │  │
│  │                      │  ┌──────────────────────┐  │  │
│  │                      │  │ 🔵 Continue w/ Google│  │  │
│  │                      │  └──────────────────────┘  │  │
│  │                      │                             │  │
│  └──────────────────────┴─────────────────────────────┘  │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Breakdown

| Element | Color | Tailwind Class |
|---------|-------|---|
| Primary Buttons | Orange | `bg-orange-600 hover:bg-orange-700` |
| Links | Orange | `text-orange-600 hover:text-orange-700` |
| Input Focus | Orange Ring | `focus:ring-orange-500` |
| Text | Dark Gray | `text-gray-900` |
| Labels | Medium Gray | `text-gray-700` |
| Placeholder | Light Gray | `text-gray-400` |
| Borders | Light Gray | `border-gray-300` |
| Errors | Red | `text-red-600 border-red-500` |
| Background | White/Light | `bg-white / bg-gray-100` |

---

## 🔧 Responsive Breakpoints Used

```jsx
// Only show on mobile (hide lg and above)
<div className="lg:hidden">
  Mobile navigation
</div>

// Only show on desktop (hide below lg)
<div className="hidden lg:flex">
  Desktop image
</div>

// Responsive padding/sizing
<div className="p-6 lg:p-0">
  Padding 24px on mobile, 0 on desktop
</div>

<div className="flex-col lg:flex-row">
  Stack vertically on mobile, horizontal on desktop
</div>
```

---

## 📐 Content Areas

### Mobile Spacing
- Page padding: 24px (`p-6`)
- Form max-width: 100%
- Input height: 40px (10 units)
- Button height: 40px (10 units)

### Desktop Spacing
- Left image: 50% width
- Right form: 50% width
- Form max-width: 448px (`max-w-md`)
- Form center padding: varies

---

## ⌨️ Interactive States

### Input Field States
```
Default:  [email@example.com]          ← Gray border
Focus:    [email@example.com] 🟠      ← Orange ring
Error:    [invalid           ] ❌    ← Red border & bg
Disabled: [placeholder       ] ⊗     ← Gray, no interaction
```

### Button States
```
Idle:     [Log in]              ← Orange, clickable
Hover:    [Log in] ✨          ← Darker orange
Loading:  [⏳ Loading...]       ← Spinner, disabled
Disabled: [Log in]              ← Grayed out, no click
```

---

## 🔗 Form Flow

```
1. User sees form with empty inputs
2. User types email → state updates
3. User types password → state updates
4. User clicks "Log in" button
5. Button shows loading spinner
6. Form prevents re-submission
7. If error → error message appears
8. If success → redirect to /home
```

---

## 🎯 Key Features

✅ **Fully Responsive** - Works on all screen sizes (320px to 4K)
✅ **Accessible** - Labels, proper HTML, keyboard navigation
✅ **User Feedback** - Loading states, error messages, focus indicators
✅ **Mobile First** - Optimized experience on mobile, enhanced on desktop
✅ **Brand Consistent** - Orange color, Folktie logo, heritage messaging
✅ **Team Ready** - Components are reusable and well-documented
