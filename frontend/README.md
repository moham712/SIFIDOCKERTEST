
## 🏗️ Project Structure


```text
src/
├── assets/         # Static files (Images, Global CSS)
├── components/     # "Dumb" UI Library. Reusable, logic-free parts (Buttons, Modals).
├── features/       # THE HEART: Independent modules (Auth, Feed, Profile, Chat).
│   └── [feature]/  # Contains its own local components and logic.
├── pages/          # THE ASSEMBLY: Route-level "wrappers" (Home, Settings).
│                   # NO complex logic here; just concatenate features.
├── store/          # GLOBAL STATE: Shared data (User session, Theme).
├── hooks/          # REUSABLE BEHAVIOR: React logic (useInfiniteScroll, useAuth).
├── services/       # API LAYER: Axios/Fetch instances and endpoint definitions.
└── utils/          # HELPERS: Pure JS functions (date formatting, validation).

```

### 📂 Folder Breakdown & Team Rules

| Folder | What goes inside? | Team Rule |
| --- | --- | --- |
| **`pages/`** | `HomePage.jsx`, `ProfilePage.jsx` | Only handles **Layout** and **Routing**. Max 60 lines of code. |
| **`features/`** | `FeedList.jsx`, `LoginForm.jsx` | **90% of your work happens here.** Own your feature folder! |
| **`store/`** | `useAuthStore.js`, `useChatStore.js` | Use for **Global State** (Context/Zustand) that many pages need. |
| **`hooks/`** | `useDebounce.js`, `useForm.js` | If you use the same `useEffect` in 2 places, move it here. |
| **`utils/`** | `timeAgo.js`, `priceFormatter.js` | Pure Javascript only. No JSX/HTML allowed here. |

### 🛠️ Example Flow (The "Profile" Screen)

1. **The Page:** `pages/ProfilePage.jsx` sets the grid layout.
2. **The Features:** It imports `features/profile/Header.jsx` and `features/posts/PostGrid.jsx`.
3. **The Store:** The header gets the `username` from `store/useUserStore.js`.
4. **The Utils:** The post dates are formatted using `utils/formatDate.js`.

---
