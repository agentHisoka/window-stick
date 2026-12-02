# 🪟 Window Stash

**Save a browser window with all its tabs, close it, and bring it back whenever you need it.**

Too many windows open? Keep working in one, stash the others, and restore them later with a single click. No account, no cloud, no tracking: everything stays in your browser.

<!-- Add a screenshot or GIF here: ![Window Stash demo](docs/demo.gif) -->

## ✨ Features

- Stash any other open window (all its tabs) and close it in one click
- Give each stashed window a name, or let it use the first tab's title
- Restore a window and remove it from the list, or open it and keep the saved copy
- Works on Chrome, Edge, Brave, Opera, Vivaldi and Firefox with the same code
- Minimal permissions: only `tabs` and `storage`
- 100% local: your data never leaves your browser

## 📦 Install

**From a store:** coming soon.

**From source (development):**

1. Download or clone this repository.
2. **Chrome / Edge / Brave / Opera:** open `chrome://extensions`, enable *Developer mode*, click *Load unpacked*, and select the project folder.
3. **Firefox:** open `about:debugging#/runtime/this-firefox`, click *Load Temporary Add-on*, and select `manifest.json`.

## 🚀 Usage

1. Work in the window you want to keep, then click the Window Stash icon.
2. Under **Other open windows**, click **Stash & close** on each window you don't need right now (optionally type a name first).
3. Later, open the popup. Under **Saved windows**, click **Restore** to reopen a window with all its tabs.

## 🛠 Project structure

```
manifest.json   Extension manifest (Manifest V3, Chrome + Firefox)
popup.html      Popup UI
popup.js        All the logic (stash, restore, delete)
icons/          Extension icons
```

There is no build step and there are no dependencies. Edit the files, then reload the extension in your browser.

## ⚠️ Known limitations

- `chrome://`, `about:` and other internal pages can't be reopened by extensions, so they are skipped.
- Pinned tabs and tab groups are not restored yet (see issues).

## 🤝 Contributing

Contributions are very welcome! Check the [issues](../../issues), especially those labeled **good first issue**.

1. Fork the repo and create a branch: `git checkout -b my-feature`
2. Make your changes and test them in at least one Chromium browser and Firefox
3. Commit and push, then open a Pull Request describing what you changed

## 🗺 Roadmap

- [ ] Export / import saved windows as JSON
- [ ] Restore pinned tabs and tab groups
- [ ] Search saved windows
- [ ] Optional sync with `storage.sync`
- [ ] Safari build
- [ ] Publish to Chrome Web Store, Firefox Add-ons and Edge Add-ons

## 📄 License

[MIT](LICENSE)
