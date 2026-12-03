# Supermarket Inventory Pro

**Scan • Track • Sell • Grow**

This package preserves the original first working version and adds the selected blue shopping-cart/growth-arrow brand logo, installable PWA icons, an updated offline cache, and an Android APK build workflow.

## What is in this package now

The existing app already includes:
- Product catalogue and stock quantities
- Barcode/SKU field and supported camera barcode scanning
- POS basket, checkout, stock deduction and printable receipts
- Supplier stock receiving
- Sales history
- Low-stock dashboard and basic reports
- CSV exports and JSON backup/restore
- IndexedDB local storage and offline PWA shell

New packaging additions:
- `assets/` contains the app logo and install icons
- Updated `manifest.webmanifest` and `sw.js`
- Capacitor configuration and Android build workflow
- GitHub Actions workflow to build a debug Android APK

## Android and Windows: install as a PWA

1. Publish the contents of this folder (not the ZIP itself) to the root of a GitHub repository.
2. In GitHub repository **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
3. Wait for GitHub Pages to publish. The site address appears in Settings → Pages.
4. Open that HTTPS address in Chrome on Android.
5. Open Chrome menu (three dots) and choose **Install app** or **Add to Home screen**.
6. On Windows, open the same address in Chrome or Edge and choose the install icon/menu option.

If the Pages Save button is disabled, the selected branch/folder may already be saved. Check the Pages status and wait for a published URL. Do not guess the URL; copy the one GitHub displays.

## Build an Android APK with GitHub Actions

This project includes `.github/workflows/build-android-apk.yml`.

1. Upload/extract all project files into the repository root. The ZIP itself alone is not enough for GitHub Pages or this workflow.
2. Commit the `.github/workflows/build-android-apk.yml` file and the other project files.
3. Open the repository **Actions** tab.
4. Select **Build Supermarket Inventory Pro APK**.
5. Tap **Run workflow**.
6. Wait for a green successful run.
7. Open the completed run, scroll to **Artifacts**, and download `Supermarket-Inventory-Pro-debug-APK`.
8. Extract the artifact ZIP on the phone and install `app-debug.apk`. Android may ask you to allow installation from that source.

This workflow creates a **debug APK for testing**, not a signed Play Store release. A production release needs a protected signing key and release configuration. Do not share the signing key or passwords in chat or repository files.

## Important existing app limitations

This is an upgraded package of the existing first working version, not yet the full expanded supermarket system. The following features are not implemented just because they appear in the long-term requirements: staff login/roles, separate smart stocktake workflow with approval, advanced supplier balances, cashier shifts, daily opening/closing, expenses, advanced audit controls, cloud synchronization, AI image recognition, weighing-scale integration, and full PDF/Excel workbook reports.

Data is stored locally in the browser/app installation. It does not automatically synchronize between Android and Windows. Back up regularly using the JSON backup feature and store the backup safely.

Camera scanning depends on supported browser/device APIs and camera permissions. Test on the actual phone before using it for live sales. Product appearance recognition is not included.

## Local development

Requires Node.js 20 and Java 17 for the Android build. Run:

```bash
npm install
npm run prepare:web
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

The resulting debug APK is at `android/app/build/outputs/apk/debug/app-debug.apk`.

## Currency and business use

The app defaults to NGN / Nigerian Naira. Test with sample data and verify totals, backup/restore, camera scanning, and receipts before using it for live accounting.
