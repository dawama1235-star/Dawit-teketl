# Building the Signed DNS Creative Android APK

This project uses **React + TypeScript + Firebase (Auth & Firestore) + PWA + Capacitor** so you get:
1. Immediate installability on Android phones today via Chrome ("Install App").
2. Complete native Android project scaffolding in `android/` + `capacitor.config.json` ready to compile a signed `.apk` using Android Studio or Gradle.

> **Why no pre-compiled `.apk` binary is bundled here:** The AI Studio cloud container runs Node.js/Vite and does not include the Android SDK, JDK, or Gradle toolchain needed to compile and sign a binary `.apk` with your private keystore.

---

## Step 1 — Update Company Contact Info & Firebase Setup
1. Open `src/config/company.ts` and replace the sample phone number, WhatsApp number, email, and office address with your real DNS Creative contact details.
2. Firebase Auth (Google Sign-In) and Firestore are already provisioned for project **`gen-lang-client-0691454016`** (database **`ai-studio-33a8da08-d547-4e8f-8f8b-174ca81623f9`**) with hardened rules deployed from `firestore.rules`.
3. **Optional Email/Password Login:** To enable the Email/Password form in addition to Google Sign-In, open the [Firebase Console](https://console.firebase.google.com/) → **Authentication** → **Sign-in method** → enable **Email/Password**.
4. **Admin Access:** Sign in with your verified primary admin email (`dawama1235@gmail.com`). You can add more team administrators inside the **Admin → Admins & Setup** tab by entering their Firebase Auth UID and verified email.
5. **Android Google Sign-In Allowlist:** In Firebase Console → **Project Settings** → add an **Android app** with package name `et.dnscreative.app`, add your release/debug **SHA-1** certificate fingerprint, and download `google-services.json` into `android/app/`. For pure WebView Google Sign-In in Capacitor, also consider installing `@capacitor-firebase/authentication` or switching to `signInWithCredential`.

---

## Step 2 — Install Capacitor & Sync the Android Project
On your local machine (with **Node.js 20+**, **JDK 17+**, and **Android Studio** installed):

```bash
npm install
npm install @capacitor/core @capacitor/cli @capacitor/android
npm run build
npx cap add android   # Run once if regenerating full Gradle wrapper files
npx cap sync android
```

---

## Step 3 — Create a Release Keystore (Once)
Keep this keystore safe and **never commit it to Git**.

```bash
keytool -genkey -v -keystore dns-creative-release.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias dns-creative
```

---

## Step 4 — Build the Signed Release APK

### Option A: Android Studio (Recommended)
1. Run `npx cap open android`.
2. Wait for Gradle Sync to finish.
3. Choose **Build → Generate Signed Bundle / APK...**
4. Select **APK** → choose your `dns-creative-release.jks` keystore and passwords.
5. Select build variant **release** → click **Finish**.
6. Your installable APK will be generated at:
   `android/app/release/app-release.apk`

### Option B: Command Line (Gradle)
Configure `android/app/build.gradle` with your `signingConfigs.release` block referencing your keystore via `keystore.properties` (never hardcode passwords), then run:

```bash
cd android
./gradlew assembleRelease
```

---

## Required Services & Costs Summary
- **Firebase Spark Plan (Free Tier):** Covers Google Sign-In, Firestore Enterprise free daily quota (50k reads / 40k writes / day), and security rules. Upgrading to **Blaze (pay-as-you-go)** is only needed if traffic exceeds free tier caps.
- **No paid API keys required** for this app.
- **Google Play Store (optional):** Only if publishing publicly to Play Store (one-time $25 Google Play Developer account fee). Direct APK sharing and PWA installation are completely free.
