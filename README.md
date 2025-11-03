# Tablet Reminder — PWA Prototype

This is a mobile-first, installable web app (PWA) that helps users set medicine reminders.
Features:
- Multiple users
- Medicine name, dosage, type, before/after food, start/end dates
- Quantity and refill threshold
- Alarm (loud WebAudio tone) + vibration while app is foreground
- Snooze and Mark Taken actions
- Offline-ready via service worker
- Installable to Home Screen (Add to Home screen in Chrome)

Important limitations:
- Browsers do not allow reliable background scheduling of local alarms when the app is fully closed; for guaranteed background alarms you need a native app or a server push notification setup.
- This prototype includes service worker push handler scaffolding. To trigger push notifications when app is closed you must implement a server using Web Push (VAPID keys) and send push messages to subscribed clients.

How to use:
1. Put `index.html`, `manifest.json`, `service-worker.js` and an alarm audio file `alarm.mp3` (optional) in the same folder or repo root.
2. Host on HTTPS (GitHub Pages is fine) and open the URL in Chrome on Android for best results.
3. Add to Home Screen (Chrome menu → Add to Home screen).
4. Create a user, add reminders, and keep the app open (or in foreground) to receive alarms and vibration.


Deployment (quick):
- Create a GitHub repo, upload files to root, enable Pages (main branch, root). Visit the published URL and install.

If you want, I can **create the GitHub repo for you** (I will provide instructions and file contents), or provide the ZIP file for direct download.