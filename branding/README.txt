LOGO
====
The only file you ever replace is:   branding/logo.png

  - square PNG, 1024 x 1024 recommended (at least 512), transparent background
  - then build as usual:  npm run tauri build   (or npm run dev)

Everything else is generated from it automatically (scripts/sync-logo.mjs runs before every build/dev):
  - the app, installer and taskbar icons   (src-tauri/icons/*)
  - the logo shown inside the app          (public/logo.png)
  - the browser tab icon                   (public/favicon.png)

To force a refresh by hand:  npm run logo
