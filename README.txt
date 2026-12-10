IZee MBA Graduation Day 2026 - Invitation Landing Page
===================================================

RUN ON LOCALHOST
  Double-click start-localhost.bat  ->  opens http://localhost:5500
  (or open the folder in VS Code and use "Live Server", or just double-click index.html)

FILES
  index.html        page structure + all copy
  css/style.css     design system (colours, type, layouts, desktop + mobile)
  js/main.js        seal opening, tassel reveal, countdown, add-to-calendar, particles

ADD THESE TWO IMAGES (optional, page works without them)
  assets/izee-logo.png    official IZee logo (transparent PNG, ~160px tall). Replaces the text wordmark.
  assets/chief-guest.jpg  approved portrait of the chief guest (portrait 4:5). Replaces the "BB" monogram.

TO CONFIRM WITH CLIENT
  Event start time was not provided. Countdown runs to 17 Dec 2026, 00:00 IST and
  "Add to Calendar" creates an all-day event. Change TARGET in js/main.js once the time is known.

WHATSAPP SHARE
  Button: in the closing section only (above the footer).
  - On phones it opens the share sheet with the HD invitation image + message together -> choose WhatsApp.
  - On desktop it opens WhatsApp Web with the message + page link (the link shows the invitation as preview);
    "Download HD invitation" lets them attach the image too.
  Files: assets/izee-mba-graduation-invite.jpg (HD creative), assets/og-invite.jpg (link preview).
  Message text: edit WA_MESSAGE in js/main.js.
  Live URL: if the site moves to another domain, update SITE_URL in js/main.js and the og:url / og:image tags in index.html.

BACKGROUND MUSIC
  assets/audio/graduation-theme.mp3 - original score composed for this page (no third-party music, no licence needed).
  Starts softly when the seal is tapped; "Music" button in the top bar pauses/plays. Volume: MUSIC_VOL in js/main.js.
