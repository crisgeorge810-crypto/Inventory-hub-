# MASTER DEVELOPMENT PROMPT — SUPERMARKET INVENTORY PRO

Act as a senior full-stack software engineer, Android/PWA developer, database architect, UI/UX designer, POS systems specialist, and software tester.

I want you to build and complete a professional supermarket inventory and Point of Sale application called:

**SUPERMARKET INVENTORY PRO**
Tagline: Scan • Track • Sell • Grow

This is intended to be a real commercial application for supermarkets, grocery stores, mini-marts, and larger retail shops in Nigeria and other countries.

I will provide my existing project files, including index.html and README.md. Your first responsibility is to inspect these files carefully, understand the existing application, preserve useful working features, and upgrade the project. Do not unnecessarily discard working code or start again without explaining why.

The application must be mobile-first, easy to operate, professional, reliable, and suitable for daily business operations.

## 1. PLATFORM REQUIREMENTS
Build the application using HTML, CSS, and JavaScript as an installable Progressive Web App (PWA). It must:
- Work on Android phones.
- Work on Windows computers and laptops.
- Be installable from supported browsers.
- Have a responsive interface that adjusts to phone, tablet, and desktop screens.
- Support offline operation for essential inventory, stocktaking, and POS functions.
- Store local data reliably using IndexedDB.
- Include a service worker and web app manifest.
- Support backup and restoration.
- Allow CSV exports compatible with Microsoft Excel.
- Be structured so secure cloud synchronization can be added later.

IMPORTANT: Do not claim that two devices synchronize automatically unless you actually implement and test a working backend synchronization system. Do not require paid APIs for essential local inventory, sales, or stocktaking functions.

## 2. BRANDING AND DESIGN
Use the selected branding concept: Name: Supermarket Inventory Pro. Blue shopping cart containing groceries. Green growth arrow. Professional blue-and-green colour scheme. Tagline: Scan • Track • Sell • Grow.

Create a classic, modern retail management interface. The dashboard should include clear navigation cards for: Dashboard, Products, Supplier Stock Intake, Smart Stock Counter, POS Checkout, Sales History, Suppliers, Departments, Staff Management, Daily Opening, Daily Closing, Reports, Settings, Backup and Restore.

Use large buttons, readable text, simple navigation, clear status indicators, and touch-friendly controls. Avoid clutter. A supermarket cashier should be able to learn the POS quickly.

## 3. LOGIN, SECURITY AND USER ROLES
On first launch, display an Owner/Admin account setup screen. The first user must create: Username, Password, Confirm password, Store name. After setup, require login.

Roles:
- **Owner/Admin:** Full access. Create and manage staff. View all reports. Approve stock adjustments. Change settings. Manage products and suppliers. Open and close business days. View audit history.
- **Manager:** Manage products and suppliers. Receive stock. Perform stocktakes. Approve permitted adjustments. View reports. Manage cashier operations according to permissions.
- **Cashier:** Open assigned cashier shift. Use POS. View permitted product information. Complete sales. Print or share receipts. Close assigned shift.

Passwords must never be stored in plain text. Use secure password hashing such as PBKDF2 through Web Crypto where supported. Explain the limitations of local-only authentication. Do not claim that offline local password storage provides full enterprise-grade account security or online password recovery. Record important staff actions with timestamps and user identity.

## 4. PRODUCT MANAGEMENT
Every product should support: Product name; Unique internal product ID; Barcode or SKU; Product category; Department; Brand; Size or variant; Unit of measurement; Purchase price; Selling price; Current stock; Reorder level; Supplier; Date created; Last updated; Optional product image; Optional expiry date; Active/inactive status.

Support products from all supermarket departments, including: Wines and spirits, Soft drinks, Bottled water, Food and groceries, Dairy products, Toiletries, Cosmetics, Household products, Frozen foods, Fresh vegetables, Fruits, Meat and fish, Bakery products, Electronics, Other supermarket goods.

Allow users to create, edit, rename, and manage departments and categories. Automatically suggest suitable departments and categories during product registration, but always allow the user to confirm or change them. Products with different brands, sizes, flavours, or variants must have separate records where appropriate. Prevent accidental duplicate products by checking barcode and product identifiers. Similar product names must not automatically be treated as identical.

## 5. THREE SEPARATE SCANNING WORKFLOWS
This is one of the most important requirements. Do not combine all scanning activities into one confusing screen.

### A. SUPPLIER STOCK INTAKE
Used when new goods arrive from suppliers. Workflow: Open Supplier Stock Intake. Select an existing supplier or register a new supplier. Enter invoice number or delivery reference. Enter delivery date. Scan a product barcode. If the product exists, retrieve its record. If it is new, create a draft product. Capture purchase price, selling price, quantity, category, brand, size, and unit. Confirm the information. Add the product to the delivery. Repeat for other products. Review the complete delivery. Confirm delivery to update inventory.

Repeated scan rule: If the same wine barcode is scanned 20 times during one delivery, the system must create one delivery line with quantity 20, not 20 separate product records or delivery lines. If the user scans the same product again and says "add another 12", increase the quantity on the existing delivery line.

Support voice commands where available: "Purchase price 8,000 naira." "Selling price 10,000 naira." "Quantity 24 bottles." "Add another 12." "Move to drinks." "Next product." "Save product." Voice recognition must not silently guess prices or product identities. Display the captured information for confirmation before saving.

Barcode identification does not automatically provide the current purchase or selling price. The user must enter or confirm prices. Support cartons, packs, boxes, bottles, pieces, and individual units. Example: 10 cartons × 12 bottles per carton = 120 bottles. The user must be able to define and confirm conversion quantities. Do not overwrite an existing product's price or product details without clearly showing the proposed change and requesting confirmation.

### B. SMART STOCK COUNTER
A separate physical stocktaking screen to count the actual products physically available. Features: Select one department or all departments. Scan a barcode to identify a product. Every successful scan adds one unit to the physical count. Repeated scans aggregate into one product row. Manual quantity entry. Voice-based counting where supported. Undo last scan. Search and select a product manually. Handle unknown barcodes. Save and resume an unfinished stocktake. Finish and review the stocktake.

Example: scanning the same wine barcode 20 times should show "Wine Product A — Physical Count: 20 bottles", not 20 product records. After counting, compare physical quantities against system quantities. Show: Product name, System stock, Physical stock, Shortage, Excess, Difference.

IMPORTANT: Never automatically treat a physical stock count as a purchase or silently overwrite inventory. Save the stocktake results separately. A manager must review and approve stock adjustments before the actual inventory balance changes.

For products without barcodes, provide: Manual catalogue search. Voice product description. Optional camera-assisted photo identification. Internal SKU generation. Optional internal QR/barcode label generation. If photo recognition is uncertain, ask the user to select and confirm the correct product. Never invent a product identity.

### C. POS CHECKOUT SCANNER
A dedicated checkout interface for cashiers. Support: Barcode scanning. Camera barcode scanning. USB/Bluetooth barcode scanners that enter barcode characters into the input field. Manual product search. Product selection. Quantity adjustment. Discounts with appropriate permissions. Subtotals and total. Payment method selection. Receipt generation. Sales history. Stock deduction after successful sale.

When a product is scanned: find its existing product record, display its name and selling price, add it to the cart. If scanned again, increase the quantity of the existing cart line. Calculate the updated total. Support voice commands where available, such as "add three bottles." Provide text-to-speech so the application can speak the product name and price when enabled. No-barcode products must be selectable manually or through confirmed camera/voice-assisted identification. Never charge a customer for an uncertain product match.

Support loose products sold by weight (tomatoes, onions, peppers, potatoes, fruits, other vegetables). Allow price-per-kilogram and weight-based checkout. Where supported, allow manual weight entry and provide a clear structure for future electronic weighing-scale integration. Do not pretend a weighing scale is connected unless an actual integration has been implemented.

## 6. BARCODE AND PRODUCT IDENTIFICATION
Support common formats where the browser and device allow: EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 39, ITF. Use the device camera where supported. Include: Rear camera selection where available. Start scanner. Stop scanner. Camera permission handling. Manual barcode entry fallback. Clear error messages.

Barcode scanning must work consistently across supplier intake, stock counter, and POS. The same barcode must identify the same product record in all three workflows. Do not create a duplicate product simply because it is scanned in a different workflow. Provide a way to generate internal SKUs or QR/barcode labels for goods without manufacturer barcodes. Explain browser/device limitations honestly. Provide fallback options where BarcodeDetector is unavailable.

## 7. SUPPLIER MANAGEMENT
Supplier information: name, contact person, phone, email, address, notes, active/inactive status. Each supplier should have a transaction history: delivery dates, invoice numbers, products supplied, quantities, purchase prices, invoice totals, amount paid, outstanding balance. Allow the user to record payments and view supplier balances. Do not invent payment records or automatically mark invoices as paid.

## 8. INVENTORY MANAGEMENT
Stock must change only through properly recorded transactions: confirmed supplier deliveries, completed sales, approved stock adjustments, approved returns, other explicitly recorded stock movements. Keep a stock movement history: product, movement type, quantity, previous stock, new stock, date and time, staff member, reference or reason. Provide: low-stock alerts, out-of-stock alerts, reorder levels, stock valuation, product search, department filters, expiry tracking where expiry dates are entered. Never silently change stock quantities.

## 9. DAILY BUSINESS OPENING
The manager should be able to: open a new business day, enter opening cash, record staff on duty, check low-stock alerts, review pending transactions, confirm that the shop is ready for sales. Prevent accidental opening of duplicate business days.

## 10. CASHIER AND SHIFT MANAGEMENT
The Owner/Admin creates cashier accounts. Each cashier must have a separate shift record. At shift opening record: cashier, date and time, opening cash, assigned register or terminal. At shift closing record: total sales, cash sales, bank transfers, POS payments, other payment methods, actual cash counted, expected cash, cash shortage or excess. Managers see individual cashier reports and a combined daily business report. Do not mix the opening cash of different cashiers.

## 11. DAILY CLOSING
Calculate: total transactions, total sales, cash sales, bank transfers, POS payments, other payment methods, discounts, refunds or returns, cost of goods sold where reliable cost data exists, estimated gross profit, expenses recorded, expected closing cash, actual cash counted, shortage or excess. Allow the manager to enter actual cash counted. Generate a closing report. Once a business day is finalized, prevent silent editing of the figures. Any correction must be recorded as a separate authorized adjustment with a reason and timestamp.

## 12. SALES AND RECEIPTS
Every completed sale must have: unique receipt number, date and time, cashier, product lines, quantities, prices, discounts, subtotal, total, payment method. Support cash, bank transfer, POS/card, other configurable payment methods. Generate printable receipts and provide sharing/export options where supported. A completed sale must reduce stock exactly once. Prevent accidental duplicate sale submissions. Handle failed or interrupted transactions safely.

## 13. REPORTS AND ANALYTICS
- **Daily:** total sales, transaction count, sales by cashier, sales by department, payment summaries, best-selling products, low-stock products, stock adjustments, estimated gross profit.
- **Weekly:** weekly sales, comparison with previous week, best-selling products, slow-moving products, sales by department, cost of goods sold, estimated gross profit, expenses, payment summaries, stock shortages and excesses.
- **Monthly and annual:** total revenue, cost of goods sold, estimated gross profit, expenses, net operating result where sufficient expense data exists, best-performing departments, best-selling products, stock valuation, supplier purchases.

Support date filters. Allow exports to CSV, Excel-compatible spreadsheets, and PDF where a reliable PDF export is implemented. Be transparent about profit calculations. Gross profit must be based on recorded selling prices and reliable cost prices. Do not describe gross profit as net profit unless all relevant expenses and other costs are included.

## 14. EXPENSE MANAGEMENT
Provide an expense register. Authorized users record: expense category, description, amount, payment method, date, person recording, optional reference or attachment. Include expenses in reports without confusing them with supplier purchases or customer sales.

## 15. AUDIT HISTORY
Record: user, action, date and time, affected record, previous value, new value, reason for adjustments. Include: product creation and editing, price changes, supplier deliveries, stock adjustments, sales, refunds, opening and closing, staff creation, permission changes, backup and restoration. Do not silently rewrite historical records.

## 16. BACKUP AND RESTORE
Provide: export all data to JSON; import and restore a JSON backup; export products, stock movements, sales to CSV; export reports to CSV where appropriate. Before restoring, show a warning and ask for confirmation. Validate imported data. Make it clear whether a restore replaces or merges. Never claim local data is automatically backed up to the cloud.

## 17. OFFLINE FUNCTIONALITY
Core functions should work without internet after installation: local login, product catalogue, supplier records, stock intake, stocktaking, POS, sales history, local reports, backup and restore. If a feature requires internet, clearly identify it. Do not make essential checkout operations depend on an external API.

## 18. FUTURE-READY FEATURES
Structure the project so these can be added later without rebuilding: secure cloud backup and synchronization, multi-device access, online user accounts, remote management, supplier ordering, customer management, loyalty programmes, WhatsApp receipt sharing, electronic weighing-scale integration, invoice OCR, product image recognition, AI-assisted product registration, multi-branch management, online sales and e-commerce. Do not display a feature as operational if it is only a placeholder. For AI photo recognition, explain whether it requires an online service, a local model, or additional infrastructure. Do not invent recognition results.

## 19. DATA DESIGN AND RELIABILITY
Use a well-structured database with separate records for: users, roles and permissions, products, departments, suppliers, supplier deliveries, delivery lines, stock movements, stocktakes, stocktake lines, sales, sale lines, payments, cashier shifts, business days, expenses, audit logs, settings. Use stable unique IDs. Use database transactions for operations that must succeed together: confirming a delivery and increasing stock, completing a sale and reducing stock, approving stock adjustments, finalizing daily closing. Prevent duplicate submissions and double stock movements. Validate quantities, prices, dates, and required fields. Do not lose data when the page refreshes or the app is closed.

## 20. USER EXPERIENCE
Provide: clear instructions, helpful error messages, confirmation before important actions, undo where safe, search and filters, large touch-friendly buttons, visible saving indicators, empty-state messages, loading indicators, clear success and failure messages. Use Nigerian Naira (₦) as default currency, changeable in Settings. The owner can enter: store name, address, phone number, logo, currency, receipt footer, tax settings where applicable.

## 21. DEVELOPMENT AND TESTING REQUIREMENTS
Before changing the project, inspect all supplied files. Then: explain what currently works; identify bugs, incomplete functions, and missing features; preserve working features; build the improved application; test all important workflows; fix JavaScript errors; check database operations; test responsive layouts; test offline behaviour; check installation and service-worker behaviour; check that repeated scans aggregate correctly; that a completed sale reduces stock only once; that a supplier delivery increases stock only once; that stocktake results do not silently change inventory; that daily closing totals reconcile correctly.

Do not claim to have tested a physical camera, barcode scanner, printer, weighing scale, or Android device unless actually tested on that hardware. Provide a clear list of tests performed and tests that still require real-device testing.

## 22. DELIVERABLES
I want the actual working project, not just explanation or sample code: complete source code, updated index.html, manifest.webmanifest, sw.js, any additional JavaScript and CSS files, database structure and migration instructions if needed, a complete README, a ZIP archive of the complete project, a simple Android installation guide, a Windows installation guide, a user manual for every major section, a list of completed and pending features. If you can create files and ZIP archives, create the actual ZIP. Do not give incomplete snippets when complete replacement files are needed. Do not say a feature is finished when it is only a mockup.

## 23. IMPORTANT DEVELOPMENT RULES
- Work on the existing uploaded project first. Preserve working features.
- Do not remove barcode functionality.
- Do not combine supplier intake, stocktaking, and POS scanning.
- Do not create duplicate product records when the same barcode is scanned repeatedly.
- Do not invent product identities, prices, supplier details, or sales.
- Ask for confirmation when product identification or price information is uncertain.
- Never silently change stock. Never silently change finalized historical transactions.
- Do not hardcode sample transactions as real business data. Use demo data only when clearly labelled and removable.
- Do not require a paid API for core operations.
- Do not claim cloud synchronization exists unless implemented and tested.
- Do not claim the application is production-ready if important security, backup, or transaction safeguards are missing.

## 24. HOW I WANT YOU TO WORK WITH ME
I am working mainly from an Android phone and may use GitHub to build and manage the project. Give me simple instructions I can follow without editing complicated code manually. When you change a file, provide the complete replacement file. Work in clearly defined stages, but do not stop after producing a dashboard or attractive interface; continue implementing the actual functions. If the system is too large for one response, divide it into properly integrated stages and keep a written progress record of what is complete, incomplete, and next. Do not repeatedly ask questions about requirements already stated. Use sensible defaults and ask only when a decision is genuinely necessary.

## YOUR FIRST TASK
Inspect my uploaded index.html and README.md. Explain what is already implemented, what should be preserved, and what needs upgrading. Then begin developing the improved Supermarket Inventory Pro using the existing project as the foundation.

My goal is a reliable, professional supermarket management application that can handle real daily business operations, from receiving supplier goods to counting stock, selling products, managing cashiers, and producing accurate business reports.
