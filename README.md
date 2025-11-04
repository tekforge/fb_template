# Firebase Vue 3 Template

A production-ready template with Firebase, Vue 3, TypeScript, PrimeVue, and Pinia.

## Features

- ⚡️ Vite + Vue 3 + TypeScript
- 🔥 Firebase (Auth, Firestore, Storage, Functions)
- 🍍 Pinia for state management
- 🎨 PrimeVue 4 with Aura theme
- 🎯 Vue Router with authentication guards
- 🔒 Email/Password authentication
- 📦 Service modules for Firebase services
- 🎭 Material Design Icons (@mdi/js)

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   cd functions && npm install && cd ..
   ```

2. **Configure Firebase:**
   - Create a Firebase project at https://console.firebase.google.com
   - Update `.firebaserc` with your project ID
   - Copy `.env.template` to `.env.local` and add your Firebase config

3. **Enable Firebase services:**
   - Authentication (Email/Password)
   - Firestore Database
   - Storage
   - Functions

## Development

### Run with Firebase Emulators (Recommended)
```bash
# Terminal 1 - Start emulators
npm run firebase:serve

# Terminal 2 - Start dev server
npm run dev
```

### Run with Production Firebase
Update `.env.local` with your production config and set `VITE_USE_EMULATORS=false`, then:
```bash
npm run dev
```

## Build

```bash
npm run build
```

## Deploy

```bash
# Deploy everything
firebase deploy

# Deploy only hosting
firebase deploy --only hosting

# Deploy only functions
firebase deploy --only functions
```

## Project Structure

```
fb_template/
├── functions/          # Firebase Cloud Functions
├── src/
│   ├── components/    # Vue components
│   ├── views/         # Page views
│   ├── stores/        # Pinia stores
│   ├── services/      # Firebase service modules
│   ├── routes/        # Vue Router configuration
│   ├── styles/        # Global styles and theme
│   ├── types/         # TypeScript type definitions
│   └── main.ts        # Application entry point
├── .env.template      # Environment variables template
└── firebase.json      # Firebase configuration
```

## Environment Variables

Copy `.env.template` to `.env.local` and configure:

- `VITE_FIREBASE_API_KEY` - Firebase API key
- `VITE_FIREBASE_AUTH_DOMAIN` - Auth domain
- `VITE_FIREBASE_PROJECT_ID` - Project ID
- `VITE_FIREBASE_STORAGE_BUCKET` - Storage bucket
- `VITE_FIREBASE_MESSAGING_SENDER_ID` - Messaging sender ID
- `VITE_FIREBASE_APP_ID` - App ID
- `VITE_USE_EMULATORS` - Use local emulators (true/false)

