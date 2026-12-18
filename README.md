# AutoGT Pro

Local web application and companion Chrome extension for browser context capture and automated media workflows.

## Development

```bash
npm install
npm run dev
```

Then open `http://127.0.0.1:8788`. Editing `index.html`, `styles.css`, or `app.js` triggers automatic reload via the dev server in `server.js`.

## Chrome Extension

1. Open `chrome://extensions/` in Chrome.
2. Enable **Developer mode**, click **Load unpacked**, and select the `extension/` folder.

The extension captures active tab context, cookies, and storage and posts snapshots to `POST http://127.0.0.1:8788/api/browser-capture` (saved locally to `runtime/browser-capture-latest.json`).
