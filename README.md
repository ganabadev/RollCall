# RollCall

**RollCall** is an attendance management system for institutions such as schools, colleges, and universities. It has two apps that share one design language:

- **Dashboard**: a web app for administrators and lecturers to manage classes, students, and attendance records.
- **Mobile app**: a mobile app for taking attendance and checking records on the go.

> **Status:** under active development. Features marked as planned are not yet implemented.

---

## Table of Contents

- [RollCall](#rollcall)
  - [Table of Contents](#table-of-contents)
  - [Features](#features)
  - [Tech Stack](#tech-stack)
    - [Dashboard (web)](#dashboard-web)
    - [Mobile app](#mobile-app)
  - [Project Structure](#project-structure)
  - [Getting Started](#getting-started)
    - [Prerequisites](#prerequisites)
    - [1. Clone the repository](#1-clone-the-repository)
    - [2. Run the dashboard](#2-run-the-dashboard)
    - [3. Run the mobile app](#3-run-the-mobile-app)
  - [Design System](#design-system)
    - [Light mode](#light-mode)
    - [Dark mode](#dark-mode)
    - [Attendance status colors](#attendance-status-colors)
  - [Environment Variables](#environment-variables)
  - [Roadmap](#roadmap)
  - [Contributing](#contributing)
  - [License](#license)

---

## Features

**Implemented**

- Light, dark, and system theme support on both web and mobile
- Shared 60-30-10 color palette across both apps
- Inter typeface for consistent typography
- Data fetching layer with TanStack React Query

**Planned**

- Authentication (admin, lecturer, student roles)
- Class and student management
- Take attendance (present, late, absent)
- Attendance reports and analytics
- Export reports (CSV / PDF)
- Notifications

---

## Tech Stack

### Dashboard (web)

| Area          | Technology                                                |
| ------------- | --------------------------------------------------------- |
| Framework     | [Next.js](https://nextjs.org/) (App Router)               |
| Language      | TypeScript                                                |
| Styling       | [Tailwind CSS v4](https://tailwindcss.com/)               |
| Theming       | [next-themes](https://github.com/pacocoursey/next-themes) |
| Data fetching | [TanStack React Query](https://tanstack.com/query)        |
| Font          | Inter (`next/font`)                                       |

### Mobile app

| Area          | Technology                                                     |
| ------------- | -------------------------------------------------------------- |
| Framework     | [Expo](https://expo.dev/) + React Native                       |
| Navigation    | Expo Router                                                    |
| Language      | TypeScript                                                     |
| Styling       | [NativeWind v4](https://www.nativewind.dev/) (Tailwind CSS v3) |
| Data fetching | TanStack React Query                                           |
| Font          | Inter (`@expo-google-fonts/inter`)                             |

---

## Project Structure

```
Rollcall/
├── dashboard/      # Next.js web dashboard
├── mobileApp/      # Expo (React Native) mobile app
└── README.md
```

Each app is independent and has its own `package.json` and `node_modules`. Install and run them separately.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (current LTS recommended)
- npm (comes with Node.js)
- For the mobile app: the **Expo Go** app on your phone, or an Android emulator / iOS simulator

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/rollcall.git
cd rollcall
```

### 2. Run the dashboard

```bash
cd dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Other scripts:

```bash
npm run build   # production build
npm start       # run the production build
npm run lint    # lint the code
```

### 3. Run the mobile app

```bash
cd mobileApp
npm install
npx expo start
```

Then:

- Scan the QR code with **Expo Go** (Android) or the Camera app (iOS), or
- Press `a` for the Android emulator, or `i` for the iOS simulator (macOS only)

If you change Babel, Metro, or Tailwind configuration, restart with a cleared cache:

```bash
npx expo start -c
```

---

## Design System

Both apps follow the **60-30-10 color rule**: 60% dominant neutral, 30% secondary, 10% accent. Tokens use the same names in the dashboard and the mobile app.

### Light mode

| Token        | Color     | Role             |
| ------------ | --------- | ---------------- |
| `background` | `#F8FAFC` | 60% dominant     |
| `surface`    | `#FFFFFF` | Cards and panels |
| `secondary`  | `#1E3A5F` | 30% secondary    |
| `border`     | `#E2E8F0` | Dividers         |
| `accent`     | `#06B6D4` | 10% accent       |
| `foreground` | `#0F172A` | Text             |
| `muted`      | `#64748B` | Secondary text   |

### Dark mode

| Token        | Color     | Role             |
| ------------ | --------- | ---------------- |
| `background` | `#0B1220` | 60% dominant     |
| `surface`    | `#162033` | Cards and panels |
| `secondary`  | `#162033` | 30% secondary    |
| `border`     | `#243049` | Dividers         |
| `accent`     | `#22D3EE` | 10% accent       |
| `foreground` | `#E2E8F0` | Text             |
| `muted`      | `#94A3B8` | Secondary text   |

### Attendance status colors

| Status  | Light     | Dark      |
| ------- | --------- | --------- |
| Present | `#16A34A` | `#4ADE80` |
| Late    | `#D97706` | `#FBBF24` |
| Absent  | `#DC2626` | `#F87171` |

Where the tokens live:

- **Dashboard:** `dashboard/app/globals.css`
- **Mobile app:** `mobileApp/src/global.css`, `tailwind.config.js`, and `constants/theme.ts`

---

## Environment Variables

Create a `.env.local` file in `dashboard/` and a `.env` file in `mobileApp/` when you connect a backend. Never commit these files.

```bash
# dashboard/.env.local
NEXT_PUBLIC_API_URL=

# mobileApp/.env
EXPO_PUBLIC_API_URL=
```

---

## Roadmap

- [x] Project setup (Next.js dashboard and Expo mobile app)
- [x] Shared design system with light and dark modes
- [ ] Authentication and roles
- [ ] Class and student management
- [ ] Attendance taking flow
- [ ] Reports and analytics
- [ ] Export (CSV / PDF)
- [ ] Push notifications

---

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a pull request

---

## License

This project is licensed under the [MIT License](LICENSE). Add a `LICENSE` file to the repository root, or replace this section with the license you prefer.
