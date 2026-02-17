# 🎯 Quiz Master - Electron Desktop Quiz Application

**Built with love with the help of CipherSchools**

A beautiful, cross-platform desktop quiz application built with ElectronJS featuring multiple categories, timed questions, and an engaging modern UI.

![Quiz Master](https://img.shields.io/badge/Electron-v28.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- 🌍 **Multiple Quiz Categories**
  - General Knowledge
  - Science
  - Technology
  - History

- ⏱️ **Timed Challenges**
  - 30-second countdown per question
  - Visual circular timer with color indicators
  - Auto-submit when time runs out

- 🎨 **Modern UI Design**
  - Glassmorphism effects
  - Smooth animations and transitions
  - Gradient themes
  - Responsive layout

- 📊 **Detailed Results**
  - Score percentage with animated progress circle
  - Correct/incorrect breakdown
  - Total time taken
  - Performance-based messages

- 🎮 **User Experience**
  - 10 questions per category
  - Question shuffling for variety
  - Difficulty indicators (Easy, Medium, Hard)
  - Instant answer feedback
  - Progress tracking

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd CipherSchools
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the application**
   ```bash
   npm start
   ```

The Quiz Master application will launch in a new window!

## 📁 Project Structure

```
CipherSchools/
├── main.js                 # Electron main process
├── preload.js             # Secure preload script
├── package.json           # Project configuration
├── index.html             # Main application UI
├── styles/
│   └── main.css          # Application styles
└── scripts/
    ├── app.js            # Quiz application logic
    └── questions.js      # Question database
```

## 🎮 How to Play

1. **Select a Category**: Choose from General Knowledge, Science, Technology, or History
2. **Answer Questions**: Click on one of the four options for each question
3. **Beat the Timer**: You have 30 seconds per question
4. **View Results**: See your score, stats, and performance message
5. **Play Again**: Retry the same category or choose a different one

## 🎨 Screenshots

The application features:
- **Welcome Screen**: Category selection with animated cards
- **Quiz Screen**: Questions with timer, progress bar, and answer options
- **Results Screen**: Detailed performance breakdown with animated score display

## 🛠️ Technical Details

### Built With
- **Electron**: Cross-platform desktop application framework
- **HTML5/CSS3**: Modern web technologies
- **Vanilla JavaScript**: Pure JS for quiz logic (no frameworks)

### Features Implementation
- **Timer System**: Real-time countdown with SVG circular progress
- **Score Tracking**: Answer validation and performance calculation
- **Animations**: CSS keyframe animations and transitions
- **Responsive Design**: Adaptive layout for different window sizes

## 📚 Question Database

The app includes **40 questions** across 4 categories:
- 10 General Knowledge questions
- 10 Science questions
- 10 Technology questions
- 10 History questions

Each question includes:
- Question text
- 4 multiple-choice options
- Correct answer index
- Difficulty level

## 🎯 Future Enhancements

Potential features to add:
- [ ] Custom question import
- [ ] Leaderboard system
- [ ] Sound effects and music
- [ ] More quiz categories
- [ ] Multiplayer mode
- [ ] Progress saving
- [ ] Achievements system

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Development

### Development Mode
```bash
npm start
```

### Adding New Questions

Edit `scripts/questions.js` to add new questions or categories:

```javascript
newCategory: {
  name: "Category Name",
  icon: "🎯",
  color: "#YOUR_COLOR",
  questions: [
    {
      question: "Your question?",
      options: ["Option 1", "Option 2", "Option 3", "Option 4"],
      correct: 0, // Index of correct answer (0-3)
      difficulty: "easy" // easy, medium, or hard
    }
  ]
}
```

## 🙏 Acknowledgments

Created with ❤️ using Electron and modern web technologies.

---

**Enjoy testing your knowledge with Quiz Master!** 🎓
