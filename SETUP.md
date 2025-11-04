# Setup Instructions

Follow these steps to get your Firebase + Vue 3 project up and running.

## Prerequisites

- Node.js 18+ and npm
- Firebase CLI: `npm install -g firebase-tools`
- A Firebase project (create one at https://console.firebase.google.com)

## Step 1: Install Dependencies

```bash
# Install root dependencies
npm install

# Install Firebase Functions dependencies
cd functions
npm install
cd ..
```

## Step 2: Firebase Project Setup

1. **Login to Firebase:**
   ```bash
   firebase login
   ```

2. **Initialize Firebase (Optional - already configured):**
   The project is already configured with `firebase.json` and `.firebaserc`. Update `.firebaserc` with your project ID:
   ```json
   {
     "projects": {
       "default": "your-firebase-project-id"
     }
   }
   ```

3. **Enable Firebase Services:**
   Go to https://console.firebase.google.com and enable:
   - **Authentication** → Sign-in method → Email/Password
   - **Firestore Database** → Create database (start in test mode for development)
   - **Storage** → Get started
   - **Functions** → Get started

## Step 3: Configure Environment Variables

1. **Get your Firebase config:**
   - Go to Firebase Console → Project Settings → General
   - Scroll down to "Your apps" → Web app
   - Copy the config object

2. **Create `.env.local` file:**
   ```bash
   cp .env.template .env.local
   ```

3. **Update `.env.local` with your Firebase credentials:**
   ```env
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
   VITE_FIREBASE_APP_ID=1:123456789012:web:abcdef123456
   VITE_USE_EMULATORS=false
   ```

## Step 4: Development with Emulators (Recommended)

For local development, use Firebase Emulators to avoid using production resources:

1. **Update `.env.local` for emulators:**
   ```env
   VITE_USE_EMULATORS=true
   ```

2. **Start Firebase Emulators (Terminal 1):**
   ```bash
   npm run firebase:serve
   ```
   
   This starts:
   - Auth Emulator: http://localhost:9099
   - Firestore Emulator: http://localhost:8080
   - Storage Emulator: http://localhost:9199
   - Functions Emulator: http://localhost:5001
   - Emulator UI: http://localhost:4000

3. **Start Vite Dev Server (Terminal 2):**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to http://localhost:5173 (or the port Vite assigns)

## Step 5: Development with Production Firebase

To use production Firebase instead of emulators:

1. **Update `.env.local`:**
   ```env
   VITE_USE_EMULATORS=false
   ```

2. **Start dev server:**
   ```bash
   npm run dev
   ```

## Step 6: Build for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

## Step 7: Deploy to Firebase

```bash
# Deploy everything
firebase deploy

# Or deploy specific services:
firebase deploy --only hosting
firebase deploy --only functions
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
```

## Security Rules

Before deploying to production, update your Firestore and Storage security rules:

### Firestore Rules Example:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Storage Rules Example:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /users/{userId}/{allPaths=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

## Troubleshooting

### Port Already in Use
If you get port conflicts with emulators, update ports in `firebase.json`:
```json
{
  "emulators": {
    "auth": { "port": 9099 },
    "firestore": { "port": 8080 },
    "storage": { "port": 9199 },
    "functions": { "port": 5001 },
    "ui": { "port": 4000 }
  }
}
```

### Build Errors
If you encounter TypeScript errors:
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Emulator Connection Issues
Make sure `VITE_USE_EMULATORS=true` in `.env.local` and emulators are running before starting the dev server.

## Next Steps

- Update the app branding in `src/components/AppLayout.vue`
- Customize the PrimeVue theme in `src/styles/primevue-theme.ts`
- Add your business logic and components
- Configure security rules for production
- Set up CI/CD pipeline for automated deployments

## Resources

- [Vue 3 Documentation](https://vuejs.org/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [PrimeVue Documentation](https://primevue.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vite Documentation](https://vitejs.dev/)

