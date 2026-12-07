# Crimson Ledger Free — Local Fintech Receipt Studio

A completely **free, no-login, no-database (zero Supabase)** standalone version of Crimson Ledger Fintech Receipt Studio. Runs 100% locally in your browser with unlimited PNG & PDF exports and local browser storage history.

## Features

- **Zero Login / Zero Backend Setup**: Opens straight into the studio — no sign-in, no API keys, no `.env` file, no Supabase, and no daily quota limits.
- **All Templates Unlocked**: JazzCash, Easypaisa, Raast P2P, Bank Alfalah, NayaPay, SadaPay, and POS Thermal receipts.
- **Instant Local Exports**: Direct browser-native high-resolution **PNG**, **PDF**, **Clipboard Copy**, **Print Mode**, and WhatsApp text sharing.
- **Local History**: Automatically saves receipts to browser `localStorage` for instant reloading and re-exporting offline.

## Local Setup & Run

### Option 1: Double-Click Launcher (Windows)
Double-click `START_LOCAL.bat` to launch the production server and open `http://localhost:3000`.

### Option 2: Manual Terminal Commands
```bash
npm install
npm run build
npm run start
```
Or for development mode:
```bash
npm run dev
```
Then open [http://localhost:3000](http://localhost:3000) in your browser.
