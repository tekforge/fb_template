# Available Scripts

This document lists all available npm scripts and Firebase CLI commands.

## Root Package Scripts

### Development

```bash
# Start Vite development server
npm run dev
# Runs on http://localhost:5173 (or next available port)
```

### Build & Preview

```bash
# Build for production
npm run build
# Creates optimized bundle in ./dist

# Preview production build locally
npm run preview
# Serves the ./dist folder
```

### Firebase Emulators

```bash
# Start all Firebase emulators with UI
npm run firebase:serve
# Starts: Auth (9099), Firestore (8080), Storage (9199), Functions (5001), UI (4000)
```

### Functions Scripts

```bash
# Build Cloud Functions
npm run functions:build

# Run Functions emulator only
npm run functions:serve

# Deploy Functions to Firebase
npm run functions:deploy
```

## Firebase CLI Commands

### Authentication

```bash
# Login to Firebase
firebase login

# Logout
firebase logout

# Check current user
firebase login:list
```

### Project Management

```bash
# List all Firebase projects
firebase projects:list

# Use a specific project
firebase use <project-id>

# Add a new project alias
firebase use --add
```

### Deployment

```bash
# Deploy everything (hosting + functions + rules)
firebase deploy

# Deploy only hosting
firebase deploy --only hosting

# Deploy only functions
firebase deploy --only functions

# Deploy only Firestore rules
firebase deploy --only firestore:rules

# Deploy only Storage rules
firebase deploy --only storage:rules

# Deploy specific function
firebase deploy --only functions:functionName
```

### Emulators

```bash
# Start all emulators
firebase emulators:start

# Start specific emulators
firebase emulators:start --only auth,firestore

# Export emulator data
firebase emulators:export ./data-backup

# Import emulator data
firebase emulators:start --import ./data-backup

# Start with data import and auto-export on shutdown
firebase emulators:start --import=./data-backup --export-on-exit
```

### Functions

```bash
# View function logs
firebase functions:log

# View logs for specific function
firebase functions:log --only functionName

# Delete a function
firebase functions:delete functionName

# Interactive shell for testing functions locally
firebase functions:shell
```

### Firestore

```bash
# Export Firestore data
firebase firestore:export gs://your-bucket/backup

# Import Firestore data
firebase firestore:import gs://your-bucket/backup

# Delete all documents in a collection
firebase firestore:delete users --recursive
```

### Hosting

```bash
# View hosting releases
firebase hosting:releases

# Rollback to previous release
firebase hosting:rollback

# Disable hosting
firebase hosting:disable

# Add custom domain
firebase hosting:domain:add example.com
```

## Development Workflows

### Local Development with Emulators

**Terminal 1 - Start Emulators:**
```bash
npm run firebase:serve
```

**Terminal 2 - Start Dev Server:**
```bash
npm run dev
```

Access:
- App: http://localhost:5173
- Emulator UI: http://localhost:4000

### Local Development with Production Firebase

1. Update `.env.local`:
   ```env
   VITE_USE_EMULATORS=false
   ```

2. Start dev server:
   ```bash
   npm run dev
   ```

### Building and Testing Production Build

```bash
# Build
npm run build

# Preview locally
npm run preview
# Access: http://localhost:4173
```

### Deploy to Firebase

```bash
# Deploy everything
firebase deploy

# Deploy with specific message
firebase deploy -m "Deploy message"

# Deploy to specific project
firebase deploy --project production
```

## Functions Development

### Local Functions Development

```bash
# Terminal 1 - Watch and build
cd functions
npm run build:watch

# Terminal 2 - Run emulator
cd functions
npm run serve
```

### Testing Functions

```bash
# Interactive shell
cd functions
npm run shell

# In the shell:
> functionName({ param: 'value' })
```

### Deploy Functions

```bash
# From root
npm run functions:deploy

# Or directly
firebase deploy --only functions

# Deploy single function
firebase deploy --only functions:functionName
```

## Debugging

### View Logs

```bash
# Real-time logs (all functions)
firebase functions:log

# Real-time logs (specific function)
firebase functions:log --only functionName

# Filter by severity
firebase functions:log --severity ERROR
```

### Local Debugging

Add to your dev server script in package.json:
```json
"dev:debug": "vite --debug"
```

For Functions debugging:
```bash
cd functions
node --inspect npm run serve
```

## Environment Management

### Multiple Environments

1. **Create environment-specific configs:**
   ```bash
   .env.local          # Local development
   .env.staging        # Staging
   .env.production     # Production
   ```

2. **Use Firebase project aliases:**
   ```bash
   firebase use --add
   # Select project and give it an alias (dev, staging, prod)
   ```

3. **Deploy to specific environment:**
   ```bash
   firebase use dev
   firebase deploy

   firebase use prod
   firebase deploy
   ```

## Useful Tips

### Quick Deploy (Hosting Only)
```bash
npm run build && firebase deploy --only hosting
```

### Emulator Data Persistence
```bash
firebase emulators:start --import=./emulator-data --export-on-exit
```

### View Deployed URLs
```bash
firebase hosting:domain:list
```

### Clean Build
```bash
rm -rf dist node_modules package-lock.json
npm install
npm run build
```

### Update Dependencies
```bash
# Check for updates
npm outdated

# Update all to latest
npm update

# For major version updates, use:
npx npm-check-updates -u
npm install
```

## CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Firebase

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          projectId: your-project-id
```

## Troubleshooting Commands

```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Clear Firebase cache
firebase logout
firebase login

# View Firebase project info
firebase projects:list

# Check Vite config
npx vite --version

# Check Firebase CLI version
firebase --version
```

