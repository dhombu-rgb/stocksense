# Building Native Android & Apple iOS Apps (StockSense)

StockSense is configured with **Capacitor** inside this project for **both Android (`android/`) and Apple iOS (`ios/`)**.
Because `capacitor.config.json` points to **`https://stocksense-hq.vercel.app`**, any future update deployed to Vercel automatically updates inside the native Android and iOS apps without rebuilding the app binaries!

---

## Android App (`.apk` / Google Play Store)

### Option 1 — Build Locally on Windows (Free)
1. Install **Android Studio** (free): https://developer.android.com/studio
2. Open a terminal in `c:\Users\Sriram\Desktop\Stock Sense` and run:
   ```bash
   npm run cap:sync
   npm run cap:android
   ```
3. In Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
4. Copy the generated `app-debug.apk` to any Android phone and install it (or build a signed `.aab` for Google Play Store — $25 one-time developer fee).

### Option 2 — Build Automatically in the Cloud (No Android Studio Needed)
1. Push this project to a GitHub repository.
2. Open the **Actions** tab → run **Build StockSense Mobile Apps** (`.github/workflows/build-mobile.yml`).
3. Download **`StockSense-Android-APK`** (`app-debug.apk`) directly from the workflow artifacts!

---

## Apple iOS App (`.ipa` / App Store / TestFlight)

Apple strictly requires **macOS + Xcode** (and an Apple Developer account for real iPhone signing / App Store / TestFlight — $99/year). iOS `.ipa` files cannot be signed on Windows directly.

### Option 1 — Build on a Mac
1. Copy or clone this project onto a Mac with **Xcode** installed.
2. Run:
   ```bash
   npm install
   npm run cap:sync
   npm run cap:ios
   ```
3. In Xcode, select your Apple Developer **Team** under **Signing & Capabilities**, then click **Run** (on iPhone) or **Product → Archive** (for TestFlight / App Store).

### Option 2 — Unsigned Cloud Build Check (No Mac Needed)
Pushing to GitHub automatically runs the `build-ios` job on `macos-latest` in `.github/workflows/build-mobile.yml` and outputs an unsigned Simulator app artifact (`StockSense-iOS-Simulator`).

---

## Notes
- **App ID:** `com.stocksense.app`
- **App Name:** `StockSense`
- **Live Server URL:** `https://stocksense-hq.vercel.app`
- **App Icons:** Placed in `public/icons/` and synced to Android mipmap folders + iOS `AppIcon.appiconset`.
