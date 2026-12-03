# Little Genius Kids — Learn • Play • Grow

Offline-first learning app for children aged 1–5 (Hindi + English), with an optional backend and admin panel.

```
mobile/    Expo (React Native, TypeScript, Expo Router) app — works with no server
backend/   Node.js + Express + MongoDB (Mongoose) content API
admin/     Next.js admin panel
docs/      Privacy draft, child safety, asset licensing, testing report, limitations
```

**Read `docs/KNOWN_LIMITATIONS.md` and `docs/TESTING_REPORT.md` first.** This is a working, tested-at-code-level source project, not a store-ready release: it has not been run on a device, and no APK/IPA exists.

## What is in the app
- Learn: ABC (26, with words), स्वर and व्यंजन, numbers 1–100, colors (10), shapes (7), 24 animals, 16 birds, 8 sea animals, 16 fruits, 16 vegetables, 22 everyday things, 7 family members, 14 vehicles, 11 body parts, addition/subtraction practice. Tap an item to see it and hear it (device voice) in Hindi or English.
- 10 games: Match the Animal, Find the Color, Find the Shape, Whose Sound, Memory Cards, Picture Matching, What Is Missing, Count the Objects, Find the Letter, Match the Number. Gentle feedback, no timers.
- Fun: 8 rhymes (4 English public-domain, 4 original Hindi) and 10 original illustrated stories, read aloud on tap.
- Create: free drawing (3 brush sizes, 9 colors, eraser, clear, save locally), coloring book (3 templates), letter/number tracing guide.
- Parent area (parental gate): age group, language, sound, calm animations, daily reminder, history, favorites, privacy info, reset.
- Age groups change which modules/games appear.

## Windows setup (PowerShell)
Install Node.js 20 or 22 LTS from nodejs.org, then:

### 1. Mobile app
```powershell
cd mobile
npm install --legacy-peer-deps
npm run typecheck
npm test
npx expo start
```
Scan the QR code with **Expo Go** (Android/iOS) or press `a` for an Android emulator. (If Expo Go's SDK differs from SDK 53, use a development build.)

### 2. MongoDB
Option A (local): install MongoDB Community Server, which runs on `mongodb://127.0.0.1:27017`.
Option B (free cloud): create a free MongoDB Atlas cluster, add your IP, and copy the connection string.

### 3. Backend
```powershell
cd backend
copy .env.example .env
# Generate secrets and paste into .env:
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"   # JWT_SECRET
node -e "console.log(require('crypto').randomBytes(24).toString('hex'))"   # SETUP_TOKEN
npm install
npm test
npm run dev
```
Check `http://localhost:4000/api/health`.

### 4. Admin panel
```powershell
cd admin
copy .env.example .env.local
npm install
npm run dev
```
Open `http://localhost:3000` → **First time? Create the first admin**, enter email, a 10+ character password and the `SETUP_TOKEN` from `backend/.env`. This works only while no admin exists. Afterwards delete `SETUP_TOKEN` from `.env`.

## Build for Android / iOS (EAS)
```powershell
npm install -g eas-cli
cd mobile
eas login
eas build:configure
eas build --platform android --profile preview      # installable APK
eas build --platform android --profile production   # AAB for Play
eas build --platform ios --profile production       # needs Apple Developer account + a Mac is NOT required for cloud builds
```
Before store submission add `icon`, `splash` and adaptive icon images to `app.json`, set your own bundle ids, and complete the checks in `docs/CHILD_SAFETY.md`.

## Environment variables
`backend/.env.example` and `admin/.env.example`. The mobile app needs none. No secrets are committed.

## Tests
`mobile`: `npm run typecheck`, `npm run lint`, `npm test` · `backend`: `npm run typecheck`, `npm test` · `admin`: `npm run typecheck`, `npm run build`.

## Licensing
See `docs/ASSET_LICENSING.md`. Privacy draft: `docs/PRIVACY_POLICY_DRAFT.md` (needs legal review).
