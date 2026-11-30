# WallPaperia

Static frontend (HTML + CSS + vanilla JS). Open `index.html` in a browser. No build step.

Admin demo login: `admin` / `admin123` (client-side only, NOT secure - see limitations).

## Testing the admin sales report
1. Log in as Admin -> click **📊 Laporan Penjualan**.
2. Seed data exists for 20-22 Sep 2026. Pick one of the four tabs:
   - **Harian**: choose Day/Month/Year dropdowns or click a calendar day (red dot = has sales). `<` `>` move across months/years.
   - **Bulanan**: choose month + year (or `<` `>`). Month AND year are matched.
   - **Rentang Tanggal**: pick Start/End. Both boundaries are included; start > end shows an error.
   - **Keseluruhan**: all transactions, earliest/latest dates, per-month summary.
3. KPI cards, product performance and transaction history always reflect the selected period.
4. **Ekspor PDF**: each button switches to that report type and downloads a PDF named after the type + period
   (e.g. `Laporan-Penjualan-Bulanan-2026-09.pdf`). Empty periods / invalid ranges are blocked with a message.
5. To create more data: log in as a customer, buy wallpapers (simulated payment). New orders are stamped with the
   LOCAL date and persisted in the browser (localStorage).

## Automated tests (optional, not used by the site)
`tests/run_tests.js` drives headless Chromium (Playwright) in timezone Asia/Jakarta and checks 85 scenarios.
It substitutes `tests/jspdf_stub.js` (a test double implementing the jsPDF calls the app uses) because it runs offline.
`node tests/run_tests.js` (needs `playwright`, plus `pdfinfo`/`pdftotext` from poppler).

## Known limitations
- Authentication, admin authorization, payments (Midtrans) and persistence are all CLIENT-SIDE DEMOS. Admin credentials
  are visible in `script.js`; anyone can edit localStorage. A backend is required before any real use.
- Admin-added wallpapers and deletions are not persisted across reloads (only cart, wishlist, new sales are).
- PDF text uses jsPDF's built-in Helvetica (Latin-1): emoji / non-Latin characters in names are dropped in PDFs.
