# 🎯 Quiz Master

A **free desktop quiz app** for Windows, built with Electron. Test your knowledge across 4 categories with timed questions, instant feedback, and a clean dark UI — all without a browser.

![Electron](https://img.shields.io/badge/Electron-v28.0.0-blue)
![Platform](https://img.shields.io/badge/platform-Windows%20x64-brightgreen)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 📥 Download & Install

1. Go to the [**Releases**](../../releases/latest) page of this repository
2. Under **Assets**, click **`Quiz Master Setup 1.0.0.exe`** to download it
3. Run the downloaded `.exe` file
4. Follow the installer wizard — choose your install folder, click **Install**
5. Once done, launch **Quiz Master** from the Desktop shortcut or Start Menu

> ✅ No Node.js, no command line, no setup — just download and run.

---

## 🖥️ About the App

Quiz Master is a desktop quiz game with the following features:

| Feature | Details |
|---|---|
| 📚 Categories | General Knowledge, Science, Technology, History |
| ❓ Questions | 40 total — 10 per category |
| ⏱️ Timer | 30-second countdown per question |
| 🎯 Difficulty | Easy / Medium / Hard per question |
| 📊 Results | Score %, correct/incorrect count, total time |
| 🔀 Shuffle | Questions are shuffled every game |

### Screenshots

- **Home screen** — pick a category to start
- **Quiz screen** — question + 4 answer options + live circular timer + progress bar
- **Results screen** — animated score circle, stat breakdown, performance message

---

## 🎮 How to Play

1. **Launch** Quiz Master from the Desktop or Start Menu
2. **Choose a category** — General Knowledge, Science, Technology, or History
3. **Answer each question** by clicking one of the 4 options before the timer runs out
4. **See your results** — score percentage, how many you got right/wrong, and how long you took
5. **Play again** with the same category or pick a new one

---

## 🛠️ Build from Source (Developers)

```bash
git clone <your-repo-url>
cd CipherSchools
npm install
npm start          # run in dev mode
npm run dist       # build → dist\Quiz Master Setup 1.0.0.exe
```

Push a version tag to trigger an automated GitHub Actions build:

```bash
git tag v1.0.1
git push --tags
# → .exe is automatically attached to the GitHub Release
```

---

*Made with ❤️ by CipherSchools*
