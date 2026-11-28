<div align="center">

![Animated header](https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:0F766E&height=180&section=header&text=Browser%20Page%20Lifecycle%20Lab&fontSize=34&fontColor=FFFFFF&animation=fadeIn)

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=900&color=5EEAD4&center=true&vCenter=true&width=720&lines=Watch+what+happens+when+a+page+hides+and+returns.)](https://git.io/typing-svg)

[![License](https://img.shields.io/github/license/CyberLoop-dev/browser-page-lifecycle-lab)](LICENSE)
[![Top language](https://img.shields.io/github/languages/top/CyberLoop-dev/browser-page-lifecycle-lab)](https://github.com/CyberLoop-dev/browser-page-lifecycle-lab)
[![Stars](https://img.shields.io/github/stars/CyberLoop-dev/browser-page-lifecycle-lab?style=social)](https://github.com/CyberLoop-dev/browser-page-lifecycle-lab/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/CyberLoop-dev/browser-page-lifecycle-lab)](https://github.com/CyberLoop-dev/browser-page-lifecycle-lab/commits/main)

<img src="public/assets/mark.svg" width="96" alt="Page Lifecycle Lab mark">

</div>

## 🧭 Overview

A local two-page browser playground for observing page lifecycle events and back-forward cache signals. Navigate between the pages and inspect the event timeline, including the `persisted` flag on pageshow and pagehide.

## ✨ Features

- 👁️ Tracks visibilitychange and the current document visibility state.
- 🔁 Logs pageshow and pagehide with their persisted values.
- 🧊 Listens for freeze and resume where the browser supports them.
- 🧪 Provides a same-origin navigation flow for trying Back and restoration.

## 🖥️ Demo

Run the local server, open the first page, navigate to the second, and return with Back. Browser event ordering and BFCache decisions vary by browser.

## ⚡ Quick Start

```bash
npm start
```

Open `http://127.0.0.1:4175`.

## 🧰 Tech Stack

- **Node.js 18+** — dependency-free local static server.
- **Browser JavaScript** — Page Visibility and page lifecycle events.
- **License** — MIT

## 🗂️ Folder Structure

```text
browser-page-lifecycle-lab/
├── public/
│   ├── assets/mark.svg
│   ├── app.js
│   ├── index.html
│   ├── second.html
│   ├── second.js
│   └── styles.css
├── .gitignore
├── LICENSE
├── package.json
├── README.md
└── server.js
```

## 🛣️ Roadmap

- [ ] Add a browser compatibility matrix.
- [ ] Add an optional event export to JSON.
- [ ] Add a controlled test for BFCache restoration behavior.

## 🤝 Contributing

Issues and pull requests are welcome. Keep the demo local and describe browser-specific behavior accurately.

## 📄 License

Released under the [MIT License](LICENSE).

<div align="center">

![Animated footer](https://capsule-render.vercel.app/api?type=waving&color=0:0F766E,100:111827&height=110&section=footer&animation=fadeIn)

</div>
