# Window Stash

Save a browser window (all its tabs), close it, and restore it later.

## Install (development)
- **Chrome / Edge / Brave / Opera:** open `chrome://extensions`, enable *Developer mode*, click *Load unpacked*, select this folder.
- **Firefox:** open `about:debugging#/runtime/this-firefox`, click *Load Temporary Add-on*, pick `manifest.json`.

## Use
1. Work in one window. Click the extension icon.
2. Under "Other open windows", click **Stash & close** for each window you don't need now.
3. Later, open the popup and click **Restore** on a saved window.

## Ideas / TODO
- Restore pinned tabs and tab groups
- Export/import sessions as JSON
- Search saved sessions
- Sync via `storage.sync`
- Safari build (via `xcrun safari-web-extension-converter`)

MIT licensed. PRs welcome.
