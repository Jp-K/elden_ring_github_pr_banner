[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC--BY--NC%204.0-blue?style=for-the-badge&logo=creative-commons&logoColor=white)](https://creativecommons.org/licenses/by-nc/4.0/)

# 📜 _PR Achieved_ - Elden Ring Extension
An Elden Ring–inspired Web extension that makes creating Pull Requests more epic.  
When you hit **Create pull request** on GitHub, a dramatic banner appears with sound, just like in the Lands Between. ⚔️

---

## Table of Contents

- [🚀 Features](#-features)
- [🔧 Installation](#-installation)
- [📂 Project Structure](#-project-structure)
- [🌍 Language Support](#-language-support)
- [🖥️ Browser Compatibility & Installation](#️-browser-compatibility--installation)
- [⚠️ Known Issues](#️-known-issues)
- [🛡️ Privacy](#️-privacy)
- [💖 Support the Project](#-support-the-project)
- [✨ Credits & Disclaimer](#-credits--discaimer)

---

## 🚀 Features
- 🐙 Works on **GitHub**
- 📜 Elden Ring–style banner on PR creation  
- 🎵 Sound effect included  
- 🗡 Custom medieval-style icon
- 🎨 Choose the color of your banner
- ✅ Also triggers on merge actions (Merge, Squash and merge, Rebase and merge)

---

## 🔧 Installation

> ⚠️ **Recommended:**  
> You can easily install Elden PR directly from the Chrome Web Store or other browser extension stores. 
> This way, you'll automatically receive updates and bug fixes.

> **Manual installation (not recommended):**  
> If you prefer to install it locally (for development or curiosity), follow these steps:

1. **Download** this project (clone or `.zip` extract).
2. Open your browser and go to: `chrome://extensions/`
3. Enable **Developer Mode** (top right toggle).
4. Click **Load unpacked** and select the project folder.
5. Done! Try creating a Pull Request on GitHub.

> **Note:**  
> Manually installed extensions do not receive automatic updates. For the best experience, use the official store version.

---

## 📂 Project Structure
```
├── manifest_chrome.json     # Manifest MV3 for Chrome/Edge/Brave/Opera/Vivaldi
├── manifest_firefox.json    # Manifest MV2 for Firefox
├── package.json             # Build scripts and package management
├── LICENSE                  # License
├── README.md                # Rules and info
├── src/
│   ├── content.js           # Core script (banner logic)
│   ├── style.css            # Styles for banner
│   ├── popup.html           # Pop up
│   ├── popup.css            # Pop up style
│   ├── popup.js             # Pop up logic
│   ├── privacy_policy.md    # Privacy
│   └── assets/              # Icons and sound
```
---

## 🌍 Language Support
The extension supports the following languages for the "Create pull request" button:

| 🇬🇧 English: `Create pull request` | 🇧🇷 Portuguese: `Criar pull request` |
|:-----------|:-----------|
| 🇪🇸 Spanish: `Crear solicitud de incorporación de cambios` | 🇫🇷 French: `Créer une demande de tirage` |
| 🇩🇪 German: `Pull-Request erstellen` | 🇯🇵 Japanese: `プルリクエストを作成` |
| 🇨🇳 Chinese: `创建拉取请求` / `創建拉取請求` | 🇰🇷 Korean: `풀 리퀘스트 생성` |
| 🇷🇺 Russian: `Создать запрос на включение` | |

If your language isn't listed or it's not the right word in your system, don't hesitate to contact me, I will add it in the next update!

---

## 🖥️ Browser Compatibility & Installation

Elden PR is designed to work not only on Chrome, but also on the most popular browsers thanks to their support for Chrome extensions and the WebExtensions standard.

### 🌐 Chrome
- **Recommended:** Search for "Elden PR" on the Chrome Web Store and install in one click.
- **Manual:** See instructions above, but the official store version is preferred for automatic updates.

### 🌀 Edge
- **Compatibility:** Microsoft Edge supports Chrome extensions almost 100%.
- **How to Install:**  
  - Visit [Microsoft Edge Add-ons](https://microsoftedge.microsoft.com/addons).
  - Search for "Elden PR" and install directly from the store.

### 🦊 Firefox
- **Compatibility:** Firefox uses the WebExtensions standard, compatible with this extension (with a slightly different manifest).
- **How to Install:**  
  - Visit [Firefox Add-ons](https://addons.mozilla.org/).
  - Search for "Elden PR" and install directly from the store.

### 🌍 Brave, Opera, Vivaldi
- **Compatibility:** All Chromium-based browsers support Chrome extensions.
- **How to Install:**  
  - Enable "Install from Chrome Web Store" in your browser settings (if needed).
  - Go to the Chrome Web Store and search for "Elden PR".
  - Click "Add to Chrome" – the extension will work on your browser.

---

## ⚠️ Known Issues

- **GitHub SPA Navigation:** GitHub uses client-side navigation. The extension may need a page refresh on some pages for the button detection to work.
- **Language Variations:** If your GitHub interface uses a language not listed above, the button might not be detected. Please report it!

---

## 🛡️ Privacy

Elden PR does not collect, transmit, or share any personally identifiable information.  
The extension stores only user preferences (banner color and sound setting) locally on the user's browser using Chrome's storage API.  
These preferences are not shared with any third party and are never transmitted over the internet.

See `privacy_policy.md` for more details.

---

## 💖 Support the Project

This is just a remix for github.
If you enjoy this extension, consider supporting the original developer:

[![Github](https://github.com/MettiFire/elden_mail_banner)](https://github.com/MettiFire/elden_mail_banner)
---

## ✨ Credits & Disclaimer

This is a fan-made project inspired by Elden Ring.  
Elden Ring and all related assets, names, and trademarks are property of FromSoftware and Bandai Namco Entertainment.  
This extension is not affiliated with, endorsed by, or connected to FromSoftware or Bandai Namco.

Made with ❤️ for the Tarnished community.
