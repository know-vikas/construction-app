# ConstructPro — Field Management App

A responsive React.js web application for Construction Field Management, implementing Login, Project List, and Daily Progress Report (DPR) screens.

---

## Tech Stack

| Tool | Version |
|------|---------|
| React | 18.2.0 |
| React Router DOM | 6.x |
| Tailwind CSS | 3.4.x |
| Vite | 5.1.x |
| Axios | 1.6.x (available, mock data used) |

**Fonts:** Syne (display), DM Sans (body), JetBrains Mono (code)

---

## Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Clone & Run

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/construction-field-management.git
cd construction-field-management

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for production

```bash
npm run build
npm run preview
```

---

## Demo Credentials

```
Email:    test@test.com
Password: 123456
```

---

## Features Implemented

### ✅ Login Screen
- Email + Password fields with validation
- Mock authentication (test@test.com / 123456)
- Password visibility toggle
- Error message on failed login
- Redirect to Project List on success
- Animated loading state

### ✅ Project List Screen
- 5 hard-coded construction projects
- Project Name, Status badge, Start Date, Location, Budget, Progress
- Click card → opens DPR Form for that project
- Card-based UI with status colour indicators
- **Bonus:** Search by name/location + filter by status
- **Bonus:** Progress bar per project

### ✅ DPR Form Screen
- Dropdown to select project (auto-filled when navigating from card)
- Date picker (limited to today or earlier)
- Weather dropdown (Sunny / Cloudy / Rainy / Windy / Stormy / Foggy)
- Work Description textarea with character counter
- Worker Count number input
- Photo upload: up to 3 images, preview thumbnails, remove individual photos
- Full client-side validation with descriptive messages
- Success toast notification on submission
- Back navigation to Project List

### ✅ Responsive Design
- Mobile-first (375px base)
- Adapts to tablet (768px) and desktop (1280px+)
- No horizontal scroll at any breakpoint

### ✅ Bonus Features
- **Dark mode toggle** in the navbar
- **Project status filter** (All / Active / On Hold / Completed)
- **Animated transitions** (slide-up, fade-in, stagger children)
- **Protected routes** (redirect to login if not authenticated)
- **FAB button** for quick DPR creation from project list

---

## Features Not Implemented

- Backend/API integration (mock data only)
- Persistent DPR storage (resets on page refresh)
- Image compression before upload
- User registration / forgot password

---

## Project Structure

```
src/
├── pages/
│   ├── Login.jsx
│   ├── ProjectList.jsx
│   └── DPRForm.jsx
├── components/
│   ├── Navbar.jsx
│   ├── ProjectCard.jsx
│   ├── ProtectedRoute.jsx
│   └── Toast.jsx
├── context/
│   └── AuthContext.jsx
├── constants/
│   └── index.js
├── utils/
│   └── validation.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## Known Issues / Limitations

- Photos are held in memory only (no upload endpoint)
- Dark mode preference is not persisted across page reloads
- No pagination on the project list (5 projects only)

---

## Deployment

Recommended: [Vercel](https://vercel.com)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```
