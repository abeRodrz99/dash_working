# Dash Working (React Native)

This repository has been reworked from a SwiftUI-only prototype into a cross-platform React Native app (via Expo), so it can run on iOS, Android, and web from one codebase.

## What was migrated

- Core running log model (`RunEntry`, `RunType`)
- Local persistence (now using `AsyncStorage`)
- Weekly grouping and summary stats
- Add-run form and run list

## Quick start

```bash
npm install
npm run start
```

Then choose:

- `i` for iOS simulator
- `a` for Android emulator
- `w` for web

## Scripts

- `npm run start` – start Expo dev server
- `npm run android` – launch Android
- `npm run ios` – launch iOS
- `npm run web` – launch web
- `npm run lint` – run ESLint
- `npm run typecheck` – run TypeScript checks

## Project structure

- `App.tsx` – root app shell
- `src/types.ts` – domain models
- `src/storage/runStorage.ts` – persistence helpers
- `src/hooks/useRunStore.ts` – store-style state management
- `src/components/*` – UI components

## Notes

The original SwiftUI reference implementation is still in `contentView` for comparison while migration continues.
