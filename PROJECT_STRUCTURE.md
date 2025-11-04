# Project Structure

This document provides an overview of the project structure and key files.

## Directory Structure

```
fb_template/
├── .vscode/                    # VS Code settings and extensions
│   ├── extensions.json         # Recommended extensions
│   └── settings.json           # Editor settings
│
├── functions/                  # Firebase Cloud Functions
│   ├── src/
│   │   └── index.ts           # Cloud Functions entry point
│   ├── package.json
│   └── tsconfig.json
│
├── src/
│   ├── components/            # Vue components
│   │   ├── AppLayout.vue      # Main layout wrapper
│   │   └── Icon.vue           # MDI icon component
│   │
│   ├── routes/                # Vue Router configuration
│   │   └── index.ts           # Router setup with auth guards
│   │
│   ├── services/              # Firebase service modules
│   │   ├── auth.service.ts    # Authentication service
│   │   ├── firestore.service.ts # Firestore operations
│   │   ├── storage.service.ts  # Storage operations
│   │   ├── firebase.ts        # Firebase initialization
│   │   └── index.ts           # Service exports
│   │
│   ├── stores/                # Pinia state management
│   │   ├── auth.store.ts      # Authentication state
│   │   └── index.ts           # Store exports
│   │
│   ├── styles/                # Global styles
│   │   ├── main.scss          # Global SCSS styles
│   │   └── primevue-theme.ts  # Custom PrimeVue theme
│   │
│   ├── types/                 # TypeScript type definitions
│   │   ├── user.ts            # User-related types
│   │   └── index.ts           # Type exports
│   │
│   ├── views/                 # Page views
│   │   ├── HomeView.vue       # Dashboard/home page
│   │   ├── LoginView.vue      # Login page
│   │   ├── ProfileView.vue    # User profile page
│   │   └── RegisterView.vue   # Registration page
│   │
│   ├── App.vue                # Root Vue component
│   ├── main.ts                # Application entry point
│   └── vite-env.d.ts          # Vite environment types
│
├── .firebaserc                # Firebase project configuration
├── .gitignore                 # Git ignore rules
├── .prettierrc                # Prettier configuration
├── firebase.json              # Firebase services configuration
├── index.html                 # HTML entry point
├── package.json               # Dependencies and scripts
├── PROJECT_STRUCTURE.md       # This file
├── README.md                  # Project overview
├── SETUP.md                   # Setup instructions
├── tsconfig.json              # TypeScript configuration
├── tsconfig.node.json         # TypeScript config for Vite
└── vite.config.ts             # Vite configuration
```

## Key Files Explained

### Configuration Files

- **`firebase.json`**: Configures Firebase Hosting, Functions, and Emulators
- **`.firebaserc`**: Specifies which Firebase project to use
- **`vite.config.ts`**: Vite bundler configuration with path aliases
- **`tsconfig.json`**: TypeScript compiler options for the app
- **`.prettierrc`**: Code formatting rules

### Application Entry Points

- **`index.html`**: HTML template
- **`src/main.ts`**: JavaScript entry point, initializes Vue, Pinia, Router, and PrimeVue
- **`src/App.vue`**: Root Vue component
- **`functions/src/index.ts`**: Cloud Functions entry point

### Services Layer

The services layer provides clean APIs for Firebase operations:

- **`auth.service.ts`**: User authentication (login, register, logout, etc.)
- **`firestore.service.ts`**: Database CRUD operations with real-time listeners
- **`storage.service.ts`**: File upload/download operations
- **`firebase.ts`**: Firebase SDK initialization with emulator support

### State Management

- **`stores/auth.store.ts`**: Pinia store managing authentication state and user profile
  - Automatically syncs with Firebase Auth state changes
  - Loads user profile from Firestore
  - Provides computed properties for auth status

### Routing

- **`routes/index.ts`**: Vue Router configuration
  - Protected routes require authentication
  - Automatic redirect to login for unauthenticated users
  - Redirect authenticated users away from login/register pages

### Views

- **`LoginView.vue`**: Email/password authentication form
- **`RegisterView.vue`**: New user registration with validation
- **`HomeView.vue`**: Dashboard showing user info
- **`ProfileView.vue`**: User profile management (update name, change password, verify email)

### Components

- **`Icon.vue`**: Reusable MDI icon component using `@mdi/js`
- **`AppLayout.vue`**: Layout wrapper with header, navigation, and footer

### Styling

- **`styles/main.scss`**: Global styles, utility classes, and custom scrollbar
- **`styles/primevue-theme.ts`**: Custom PrimeVue Aura preset with blue primary color

## Technology Stack

### Frontend
- **Vue 3**: Progressive JavaScript framework with Composition API
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **Vue Router**: Official routing library
- **Pinia**: Intuitive state management

### UI Framework
- **PrimeVue 4**: Rich UI component library
- **Aura Theme**: Modern design system with blue primary color
- **@mdi/js**: Material Design Icons as SVG paths

### Backend
- **Firebase Auth**: User authentication
- **Cloud Firestore**: NoSQL database
- **Cloud Storage**: File storage
- **Cloud Functions**: Serverless backend

## Development Workflow

1. **Start Firebase Emulators** (recommended for development):
   ```bash
   npm run firebase:serve
   ```

2. **Start Vite Dev Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Deploy to Firebase**:
   ```bash
   firebase deploy
   ```

## Environment Variables

Environment variables are prefixed with `VITE_` to be exposed to the client:

- `VITE_FIREBASE_API_KEY`: Firebase API key
- `VITE_FIREBASE_AUTH_DOMAIN`: Firebase auth domain
- `VITE_FIREBASE_PROJECT_ID`: Firebase project ID
- `VITE_FIREBASE_STORAGE_BUCKET`: Storage bucket name
- `VITE_FIREBASE_MESSAGING_SENDER_ID`: Messaging sender ID
- `VITE_FIREBASE_APP_ID`: Firebase app ID
- `VITE_USE_EMULATORS`: Toggle Firebase emulators (true/false)

## Features Implemented

✅ Email/password authentication  
✅ User registration with validation  
✅ User profile management  
✅ Password reset via email  
✅ Email verification  
✅ Protected routes with auth guards  
✅ Automatic auth state persistence  
✅ Firebase emulator support  
✅ Cloud Functions examples  
✅ Firestore service with CRUD operations  
✅ Storage service with file uploads  
✅ Custom PrimeVue theme (Aura + Blue)  
✅ MDI icon integration  
✅ Toast notifications  
✅ Loading states  
✅ Error handling  
✅ TypeScript throughout  
✅ Responsive design  

## Next Steps

- Add more features (user roles, teams, etc.)
- Implement additional Firebase services (Realtime Database, Analytics, etc.)
- Add unit and integration tests
- Set up CI/CD pipeline
- Configure security rules for production
- Add SEO optimization
- Implement dark mode toggle

