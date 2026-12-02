# Supermarket Inventory Pro (Scan • Track • Sell • Grow) — Stage 1

Offline-first PWA. Data lives in IndexedDB on the device. No cloud sync, no paid APIs.

## Install from an Android phone (GitHub Pages)
1. On GitHub, create a repository and upload all 4 files: index.html, manifest.webmanifest, sw.js, icon.svg (plus this README).
2. Repository Settings > Pages > Deploy from branch `main`, folder `/ (root)`.
3. Open the https://USERNAME.github.io/REPO link in Chrome, wait for it to load once, then menu > Install app / Add to Home screen.
4. Windows: open the same link in Chrome or Edge and click the install icon in the address bar.
HTTPS is required (password hashing and camera need it). GitHub Pages provides it.

## First use
Create the Owner account. Add products (or let Supplier Intake create them), receive a delivery, then sell in POS.

## Done in Stage 1
Owner setup and login (PBKDF2), roles Owner/Manager/Cashier, staff creation, products (barcode/SKU, department, unit, prices, reorder, expiry), duplicate-barcode block, internal SKU generator, Supplier Stock Intake (repeat scans add to one line, pack conversion, price-change confirmation, supplier balance from invoice minus amount paid), Smart Stock Counter (separate, save/resume, undo, review, manager approval before stock changes), POS (barcode/camera/USB scanner, name search, kg items by manual weight, discount for manager/owner, cash/transfer/card, receipt print, stock checked and reduced once), Sales History, CSV exports, JSON backup/restore, audit log, stock-movement log, low-stock dashboard, offline service worker.

## Not built yet
Daily opening/closing, cashier shifts, reports and date filters, expenses, supplier payment recording after delivery, voice commands, refunds/returns, department management screen, product photos, audit-log viewer, PDF reports, weighing-scale integration, cloud sync.

## Limits
Camera scanning needs a browser with BarcodeDetector (Chrome on Android; on Windows Chrome/Edge support varies). Otherwise type the barcode or use a USB/Bluetooth scanner. Local-only login cannot recover forgotten passwords; keep backups. Not tested on real phones, cameras, printers or scanners.
