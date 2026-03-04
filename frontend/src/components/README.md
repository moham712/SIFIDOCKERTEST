# Components Folder

Reusable UI components used across the application.

## 📚 Available Components

### FormInput (`FormInput.jsx`)
Reusable input field for forms (text, email, password).

**Props:** `label`, `type`, `placeholder`, `value`, `onChange`, `error`, `required`

```jsx
<FormInput
  label="Email"
  type="email"
  placeholder="user@example.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={emailError}
  required
/>
```

### Button (`Button.jsx`)
Multi-variant button component with loading state support.

**Variants:** `primary` | `secondary` | `outline` | `google`

```jsx
<Button variant="primary" isLoading={isLoading}>Submit</Button>
<Button variant="outline">Cancel</Button>
```

## 📋 Guidelines

- **File naming**: Use PascalCase (e.g., `MyComponent.jsx`)
- **Exports**: Default export for single components  
- **Styling**: Use Tailwind CSS (primary color: orange-600)
- **Documentation**: Add JSDoc comment in each file
- **Props**: Keep simple and well-documented

## 🎨 Color Scheme
- Primary: `orange-600` - Main actions
- Secondary: `gray-200/700` - Secondary actions
- Danger: `red-500/600` - Destructive actions
- Neutral: `gray-900` (text), `gray-100` (bg)

## ⚡ Responsive Breakpoints
- `sm:` (640px) - Small devices
- `md:` (768px) - Medium devices  
- `lg:` (1024px) - Large devices
- `xl:` (1280px) - Extra large
