# Grid Clash — React Native (Android) app

This folder is the **Expo / React Native** version of the Tic-Tac-Toe game in the parent folder. The original web app is untouched.

Same features as the web game: Player vs Player, Player vs CPU (easy / medium / unbeatable hard), scoreboard, turn indicator, winner modal, sound effects, sound toggle (saved on device), and the same dark navy / green / blue design.

## 1. Try it on your phone while developing

Install **Expo Go** from the Play Store, then:

```powershell
cd mobile
npm install
npm start
```

Scan the QR code shown in the terminal with Expo Go (Android) or enter the URL manually.

> Node 22.13+ (or 24 LTS) is recommended. Node 23 works but npm prints engine warnings.

## 2. Build an installable APK

This uses Expo Application Services (EAS), so **no Android Studio, Java, or Android SDK is needed** — the APK is compiled in the cloud.

**One-time setup:**

1. Create a free account at <https://expo.dev/signup>.
2. Install the EAS CLI:

   ```powershell
   npm install -g eas-cli
   ```

3. Log in:

   ```powershell
   cd mobile
   eas login
   ```

**Build:**

```powershell
eas build --platform android --profile preview
```

- On the first run, EAS asks whether to initialise the project — answer **yes**.
- The build takes a few minutes. When it finishes, the terminal shows a **download link and QR code**.
- Open that link **on your Android phone**, download the `.apk`, then tap it to install.
- Android may ask to allow installs from unknown sources — allow it for your browser/file manager.

The `preview` profile in `eas.json` builds a plain **APK**. The `production` profile builds an **AAB** for the Play Store.

## 3. Install updates later

Change the app code, then bump `versionCode` in `app.json` and run the build command again. Installing the new APK over the old one keeps the app data.

## Project layout

- `src/App.js` — screens, game state, sound, persistence, Android back button
- `src/utils/cpuLogic.js` — the CPU logic shared with the web app (unchanged)
- `src/components/` — RN versions of the web components
- `src/assets/` — the three sound effects
- `assets/` — app icon and splash image
- `app.json` — app name, Android package (`com.foladave.gridclash`), splash and plugins
- `eas.json` — build profiles

## Verify locally (optional)

```powershell
npx expo-doctor@1.21.9
npx expo export --platform android
```
