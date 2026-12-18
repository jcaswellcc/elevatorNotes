# Field Notes

**Build 022.** An offline notes app for elevator service work. It runs in Chrome on Android and installs to the home screen.

It covers buildings, cars, controllers and procedures, with photos and documents, fault code lookup, inspection due dates, callbacks and parts, a spreadsheet import, and zip backups.

This repository contains only the app itself. Your notes are never stored here. They live in your phone's browser storage, and leave the phone only when you export a backup.

## Android app (build 012 and later)

The same app also builds as a native Android app from `native/` (Capacitor). Notes are kept inside the app (SQLite database, photos and documents as plain files), so clearing Chrome cannot touch them.

- **Getting it:** the Releases page has `FieldNotes_build-NNN.apk`. Download it on the phone and open it. Updates install over the top and keep your notes.
- **Building it:** GitHub builds it automatically (`.github/workflows/android.yml`) when `index.html` or `native/` changes. A signed release needs four repository secrets: `FN_KEYSTORE_BASE64`, `FN_KEYSTORE_PASSWORD`, `FN_KEY_ALIAS` and `FN_KEY_PASSWORD`. Without them, the workflow only checks that the app compiles.
- **Automatic backups:** the app keeps `Documents/FieldNotes` up to date. FolderSync can mirror that folder to Google Drive. See the Backup tab in the app for the steps.
- **Moving notes from the web app:** in the web app, choose Backup > Export full backup. Then, in the Android app, choose Backup > Choose a backup file and select Merge.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole app |
| `manifest.webmanifest` | Lets Android install it like a normal app |
| `sw.js` | Keeps a copy on the phone so it opens with no signal |
| `icon-192.png`, `icon-512.png` | App icons |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |
| `docs/obsidian-templates/` | The original Obsidian templates (build 001), kept for reference |

## Hosting on GitHub Pages

1. Settings > Pages > Build and deployment > Source: **Deploy from a branch**.
2. Branch: **main**, folder **/ (root)**, then Save.
3. After a minute or two the app is at `https://jcaswellcc.github.io/elevatorNotes/`.

On a free GitHub plan, Pages only works on a **public** repository. Making this repository public exposes the app's code, but none of your notes, because they are never stored here.

## Installing on Android

1. Open the Pages address in Chrome on the phone while you have signal.
2. Chrome menu (three dots) > **Install app** (or Add to Home screen).
3. Open it once from the home screen. Then turn on airplane mode and open it again, to confirm it works with no signal.
4. Use only the installed copy. A copy opened anywhere else keeps its own separate notes.

## Check on your phone before entering real notes

- [ ] Take photo opens the camera, and the photo shows on the entry
- [ ] On a car, Add document attaches a PDF, and Open shows it
- [ ] Importing a copy of your building list gives the right buildings and cars
- [ ] Backup > Export full backup saves a .zip to Downloads
- [ ] That .zip can be uploaded from Files to Google Drive
- [ ] Backup > Choose a backup file reads that .zip back (choose Merge)

## Backing up

In the app's **Backup** tab:

- **Export full backup (.zip)** saves everything, including photos and documents. This is the file you restore from.
- **Export for Obsidian (.zip)** saves Markdown notes with links, to read on a computer. It can't be restored into the app.

The app reminds you when your last backup is more than a week old. "Replace everything" on restore saves a safety copy of the phone first.

## Updating to a new build

Commit the new files over the old ones. The next time the installed app opens with signal, it shows "A new version is ready", with a button to reload. Your notes are kept.

## Build history

| Build | Changes |
|---|---|
| 022 | Send as PDF: much faster with photos (stored JPEGs used as they are, no re-compressing) and a progress panel ("Adding photo 5 of 16") until the share menu opens |
| 021 | Android app: sharing (PDF, backups, attachments) copies the file to the app's cache and shares it from there; if the share menu cannot open, the file opens in a viewer app instead, and any error is shown in full |
| 020 | Open tab: Send as PDF is a small PDF button beside Still open / Include done; its options open in a sheet from the bottom that closes after sending or saving, on a tap outside, or with Back |
| 019 | Send as PDF: photos three per row across the page, up to about 2.5 in tall, still full resolution for zooming |
| 018 | Send as PDF: photos are full size (up to 1600 px) and large on the page, two per row, so they stay useful when zoomed in |
| 017 | **Progress:** a panel with a spinner and a "Converting iPhone photo 3 of 7" counter while photos and files are added. **Speed:** iPhone photos convert faster, decoded straight to the resizer, two at a time, with the converter loaded in the background once iPhone photos have been used |
| 016 | iPhone photos (HEIC/HEIF) are converted to JPEG when added, so they show and shrink like any photo; ones added before are converted automatically on start-up. heic-to (LGPL-3.0, libheif) bundled unmodified in vendor/ |
| 015 | Open tab: Send as PDF. Parts, callbacks or both, grouped by building, with tick boxes and optional photos. Shared to Gmail or any app, or saved. jsPDF (MIT) bundled in vendor/ for offline use |
| 014 | Android Back button goes back inside the app (closes the photo viewer or an open list first; on Capture it puts the app in the background). Back after saving or deleting no longer lands on the form or the deleted record |
| 013 | Android app: page content no longer slides under the header on phones that draw behind the status bar (Android 15 and later) |
| 012 | **Native Android app** (native/), built by GitHub: records in SQLite, photos and documents as plain files, all inside the app instead of Chrome. Automatic backup folder Documents/FieldNotes (JSON, CSV, database copy, daily history, files by building and car, weekly full .zip) for FolderSync to copy to Google Drive. Android's own Google backup also covers the database. **Web app:** no longer deletes other apps' offline copies on the same address |
| 011 | When the address stands in for the building name (Copy to building name, a blank or N/A name, or import), only the street part is used, with a trailing direction shortened: 22 Bay Street North, Hamilton becomes 22 Bay Street N. Import matches older buildings by address so they are not duplicated |
| 010 | Address search as you type on the building form (Photon, OpenStreetMap data; needs signal). Picking a match fills the full address with postal code, fills a blank or N/A building name with the place name, and saves the building's location from the address unless a GPS location was already saved |
| 009 | **Gallery:** swipe between photos with a "3 of 10" counter and arrow buttons. **Zoom:** pinch or double-tap, drag to look around. **Closing:** ×, phone Back or swipe down. Thumbnails on buildings, cars, controllers and procedures open the gallery, with a Details button for rename, share or remove |
| 008 | **Picker:** type-to-search building and car picker (name, address, car, TSSA no.) on Capture, edit and callback cards. **GPS:** Nearby buildings first with distances; Set location to where I am on each building; Capture offers to save the spot for a building with no location; Latitude/Longitude columns in import. **Sites:** search box and Nearest first sort |
| 007 | Unlinked callbacks, parts and notes get a Link to building or car picker right on the card (Open tab and Inbox), with Undo; the File under field is renamed Building or car |
| 006 | Copy to building name button on the Address field; a building with a blank or N/A name is saved, and imported, under its address |
| 005 | Add document buttons ask Android for documents (PDF, Word, Excel, PowerPoint, text, CSV, zip), so they open the file browser instead of only camera options |
| 004 | **Speed:** about 0.7 s to open with three years of notes (was about 10 s); long lists show in pages; stored photo previews. **Entries:** photos and documents can be added after saving. **New:** fault code lookup; import buildings and cars from .xlsx or .csv |
| 003 | Photos and documents on buildings, cars, controllers and procedures |
| 002 | **Backup and restore:** zip backup; safer restore. **Cars:** TSSA device number and inspection due dates; recent cars on Capture. **Editing:** earlier entry times; undo; tap to call. **App:** update notice |
| 001 | First version: buildings, cars, controllers, procedures, entries with photos, search, JSON and Obsidian export |
