# 🏛️ Smart Gram Panchayat — Premium Android App

A **production-ready**, **premium**, modern mobile application for digitizing Gram Panchayat administration and citizen services in rural Maharashtra.

---

## ✨ Features

### 🏠 Home Dashboard
- Personalized greeting with time-based salutation
- Village statistics (villagers, complaints, pending requests)
- Pending payment banner with quick pay
- Quick Action grid (8 services)
- Weather widget
- Announcements feed
- Government schemes carousel
- Emergency quick access

### 📋 Citizen Services
- Birth, Death, Marriage, Income, Domicile Certificates
- Property Tax & Water Tax
- Multi-step application form
- Document upload
- Application tracking
- Status timeline

### 🚨 Complaint Management
- 6 complaint categories with icons
- Photo upload (up to 3)
- Location tagging
- Real-time status tracking
- Timeline view
- My Complaints list

### 📢 Notices & Announcements
- Pinned notices
- Category filters (Gram Sabha, Payment, Emergency)
- Emergency alert highlighting
- PDF attachment badges

### 💳 Payments
- Pending dues display
- UPI payment UI
- QR code scanner
- Payment history
- Receipt download

### 🏛️ Gram Sabha
- Meeting schedule with agenda
- Attendance tracking
- Interactive voting/polls
- Meeting minutes

### 🌟 Government Schemes
- Searchable scheme directory
- Eligibility checker
- Bookmark schemes
- Central & State scheme filters
- Apply guidance

### 🤖 AI Assistant
- Marathi/Hindi/English chat
- Typing animation
- Suggested questions
- Voice input UI
- Copy response
- Conversation history

### 🚑 Emergency
- One-tap calling (Ambulance, Police, Fire, Hospital)
- Pulsing animation for critical contacts
- Confirmation dialog before calling

### 📖 Village Directory
- Offices, Hospitals, Schools, Staff
- Search by name or phone
- Collapsible categories
- Direct call integration

### 👤 Profile
- User details with verification badge
- Language switcher (Marathi/Hindi/English)
- Dark/Light mode toggle
- Notification settings
- Document downloads
- Logout with confirmation

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React Native + Expo SDK 52 |
| Navigation | Expo Router v4 (file-based) |
| Language | TypeScript (strict) |
| Styling | NativeWind v4 + Tailwind CSS |
| State | Zustand v5 + AsyncStorage persistence |
| Server State | TanStack Query v5 |
| HTTP | Axios + interceptors + token refresh |
| Forms | React Hook Form + Zod |
| Animations | Reanimated v3 + Moti |
| Internationalization | i18next (Marathi/Hindi/English) |
| Icons | @expo/vector-icons (Ionicons) |
| Gradients | expo-linear-gradient |
| Blur | expo-blur |
| Haptics | expo-haptics |
| Notifications | expo-notifications |
| Storage | expo-secure-store + MMKV |
| QR Code | react-native-qrcode-svg |
| OTP Input | react-native-otp-entry |

---

## 📁 Project Structure

```
smart-gram-panchayat/
├── app/                          # Expo Router pages
│   ├── _layout.tsx               # Root layout (QueryClient, Toast)
│   ├── index.tsx                 # Auth redirect
│   ├── (auth)/                   # Auth flow
│   │   ├── onboarding.tsx        # Onboarding + language selection
│   │   ├── login.tsx             # Mobile OTP login
│   │   ├── verify-otp.tsx        # OTP verification
│   │   └── setup-profile.tsx     # First-time profile setup
│   ├── (tabs)/                   # Main tab navigation
│   │   ├── _layout.tsx           # Tab bar with blur
│   │   ├── index.tsx             # Home Dashboard
│   │   ├── services.tsx          # Citizen Services
│   │   ├── complaints.tsx        # Complaints
│   │   ├── notices.tsx           # Notices & Announcements
│   │   └── profile.tsx           # Profile & Settings
│   └── (modals)/                 # Modal screens
│       ├── payments.tsx
│       ├── gram-sabha.tsx
│       ├── schemes.tsx
│       ├── ai-assistant.tsx
│       ├── emergency.tsx
│       ├── directory.tsx
│       ├── notifications.tsx
│       ├── new-complaint.tsx
│       └── service/[id].tsx      # Service detail + form
│
├── src/
│   ├── api/                      # API layer
│   │   ├── client.ts             # Axios + interceptors + refresh
│   │   ├── config.ts             # Base URL + endpoints
│   │   └── services/             # Per-resource API modules
│   ├── components/
│   │   ├── ui/                   # Design system components
│   │   │   ├── Button.tsx        # Animated, gradient, haptic
│   │   │   ├── Card.tsx          # Default/elevated/gradient/glass
│   │   │   ├── Input.tsx         # Animated focus, error states
│   │   │   ├── Badge.tsx         # Status badges
│   │   │   ├── Typography.tsx    # Text variants
│   │   │   ├── SkeletonLoader.tsx
│   │   │   └── EmptyState.tsx
│   │   └── shared/
│   │       └── SplashScreenView.tsx
│   ├── constants/
│   │   ├── index.ts              # App constants
│   │   └── mock.ts               # Mock data
│   ├── hooks/
│   │   ├── useTheme.ts           # Theme accessor
│   │   ├── useAppInit.ts         # Font loading + notifications
│   │   └── useComplaints.ts      # React Query hooks
│   ├── store/
│   │   ├── authStore.ts          # Auth state (Zustand persist)
│   │   ├── themeStore.ts         # Theme + language
│   │   └── notificationStore.ts  # Notifications
│   ├── theme/
│   │   ├── colors.ts             # Light/dark color tokens
│   │   ├── typography.ts         # Font families, sizes, styles
│   │   ├── spacing.ts            # Spacing, radius, shadow
│   │   ├── gradients.ts          # Gradient presets
│   │   └── index.ts              # Theme exports
│   ├── translations/
│   │   ├── mr.json               # Marathi (primary)
│   │   ├── hi.json               # Hindi
│   │   ├── en.json               # English
│   │   └── index.ts              # i18n setup
│   └── utils/
│       └── index.ts              # Date, currency, validation utils
│
├── assets/
│   └── images/                   # App icons, splash
├── app.json                      # Expo config
├── package.json
├── tailwind.config.js            # NativeWind/Tailwind config
├── babel.config.js
├── tsconfig.json
└── metro.config.js
```

---

## 🎨 Design System

### Color Palette
| Token | Light | Dark |
|-------|-------|------|
| Primary | `#0F4C35` (Forest Green) | `#1a9f56` |
| Accent  | `#FFB300` (Saffron) | `#ffc228` |
| Background | `#f8fafc` | `#080d15` |
| Surface | `#ffffff` | `#0d1520` |
| Text | `#111827` | `#f0f6ff` |

### Typography
- **Font Family**: Poppins (Regular, Medium, SemiBold, Bold, ExtraBold)
- **Monospace**: Space Mono

### Gradients
- Primary Hero: `#051e15 → #0F4C35 → #1a9f56`
- Saffron: `#e6a000 → #FFB300`
- Dashboard Header: `#0a2a1e → #0F4C35`

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Android Studio (for Android development)
- Expo CLI: `npm install -g expo-cli`

### Installation

```bash
# Clone / navigate to project
cd D:/panchayat

# Install dependencies
npm install

# Start development server
npm run android
```

### Build APK

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build preview APK
eas build --platform android --profile preview

# Build production AAB
eas build --platform android --profile production
```

---

## 🌐 Multilingual Support

The app supports 3 languages with dynamic switching:

| Language | Code | Status |
|----------|------|--------|
| मराठी (Marathi) | `mr` | ✅ Primary |
| हिंदी (Hindi) | `hi` | ✅ Supported |
| English | `en` | ✅ Supported |

To add a new language:
1. Create `src/translations/<code>.json`
2. Add to `LANGUAGES` in `src/translations/index.ts`
3. Register in i18n resources

---

## 🔧 Backend Integration

The app is ready for a **Node.js + Express + MongoDB** backend.

### API Endpoints (Ready)
- `POST /auth/send-otp` — Send OTP
- `POST /auth/verify-otp` — Verify + login
- `GET /services/my-applications` — User's applications
- `POST /services/apply` — New application
- `GET /complaints/my` — User's complaints
- `POST /complaints` — New complaint
- `GET /payments/dues` — Pending dues
- `POST /payments/initiate` — Start payment
- `GET /notices` — Announcements
- `GET /schemes` — Government schemes
- `POST /ai/chat` — AI assistant
- `GET /dashboard/stats` — Dashboard stats

### Authentication
- JWT Bearer token
- Automatic token refresh on 401
- Secure storage via expo-secure-store

---

## 📱 User Roles

| Role | Access |
|------|--------|
| **Citizen** | All citizen-facing features |
| **Staff** | + Admin complaint management |
| **Admin** | + Full dashboard + user management |

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/new-feature`
3. Commit: `git commit -m 'Add new feature'`
4. Push: `git push origin feature/new-feature`
5. Open Pull Request

---

## 📄 License

Government Technology — Maharashtra Gram Panchayat Digital Initiative

---

*Built with ❤️ for rural Maharashtra — making government services accessible to every villager.*
