# Deploying PipToOak to Firebase (Free Spark Plan)

PipToOak is pre-configured for **Firebase Hosting**, **Firebase Authentication (Google & Email/Password)**, and **Cloud Firestore** family cross-device sync—all on the **$0/month Spark plan** (no credit card required).

> **Note:** PipToOak also works 100% locally & offline even if you only deploy **Hosting** and skip Auth/Firestore until later!

---

## Step 1: Create Your Free Firebase Project (~2 minutes)

1. Open [console.firebase.google.com](https://console.firebase.google.com) and click **Create a project**.
2. Name it **`PipToOak`** (check that the Project ID is **`piptooak`** — if taken, update `.firebaserc` to match your Project ID).
3. Disable Google Analytics if you want zero third-party telemetry (recommended for a kids app) and click **Create project**.

---

## Step 2: Deploy Manually Right Away (Fastest First Launch)

Run from your local `PipToOak` folder:

```powershell
npx firebase-tools login
npm run deploy:firebase
```

That builds `dist/` and publishes straight to **`https://piptooak.web.app`**!

*(If you also enabled Firestore below, deploy the privacy rules too: `npm run deploy:rules`.)*

---

## Step 3 (Optional): Turn On Parent Auth & Cross-Device Family Sync

1. **Enable Auth:** In Firebase Console → **Build → Authentication → Get started** → enable **Google** and/or **Email/Password**.
2. **Enable Firestore:** In Firebase Console → **Build → Firestore Database → Create database** → choose **Start in production mode** (our `firestore.rules` locks each family doc strictly to the signed-in parent `uid`).
3. **Register Web App:** Go to **Project Settings (⚙️) → General → Your apps → Web (`</>`)** → register `PipToOak Web` and copy the 6 config values into a new `.env.local` file (see `.env.example`).
4. Deploy Firestore rules + updated app:
   ```powershell
   npm run deploy:all
   ```
5. Inside PipToOak, open **Family & Journal → Parent Cloud Sync** to sign in on your phone, your partner's phone, and your child’s tablet!

---

## Step 4 (Optional): Automatic Deploys on Every `git push`

This repo already includes `.github/workflows/firebase-hosting.yml`. To enable automatic deploys from GitHub:

1. Run `npx firebase-tools init hosting:github` (or generate a Firebase Service Account JSON in **Firebase Console → Project Settings → Service accounts → Generate new private key**).
2. In your GitHub repo (**Settings → Secrets and variables → Actions**), add:
   - `FIREBASE_SERVICE_ACCOUNT` *(the full JSON key)*
   - `FIREBASE_PROJECT_ID` *(e.g. `piptooak`)*
   - *(Optional, if using Auth/Firestore sync)*: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`

Every push to `main` will automatically build and publish to `https://piptooak.web.app`!

---

## Step 5 (Optional): Connect `piptooak.com` Later

In Firebase Console → **Build → Hosting → Add custom domain** → type `piptooak.com` → add the 2 DNS records Firebase gives you at your registrar (e.g., Cloudflare Registrar at ~$11.17/yr). SSL provisions automatically for free.
