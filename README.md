
# 🧠 The Premier AI Quiz Challenge

An interactive and futuristic web-based quiz platform that simulates **AI-driven feedback** for every question.  
Built using **HTML**, **Tailwind CSS**, and **Vanilla JavaScript**, it combines a premium design with simulated intelligence — all running directly in your browser.

---

## 🚀 Features

✅ **AI-Simulated Feedback Engine**  
- Gives instant, human-like analysis after each submission.  
- Displays dynamic *“AI Confidence Score”* based on difficulty and correctness.  

✅ **Dynamic Quiz System**  
- Supports **Single-choice**, **Multiple-choice**, and **Fill-in-the-Blank** questions.  
- Progress bar and animated transitions between questions.  
- Automatic result generation with score percentage.

✅ **Responsive & Animated UI**  
- Built entirely using **Tailwind CSS** with smooth animations and gradients.  
- Clean, dark-themed interface with glowing accent colors.  
- Fully responsive across all devices.

✅ **Scoring & Results Summary**  
- Calculates performance and displays personalized result messages.  
- Color-coded correctness indicators and AI analysis feedback.  
- Option to restart quiz instantly.

---

## 🏗️ Tech Stack

| Component | Technology |
|------------|-------------|
| **Frontend** | HTML5, Tailwind CSS, Vanilla JavaScript |
| **Styling** | Custom Tailwind Config + Custom Animations |
| **Fonts** | [Poppins](https://fonts.google.com/specimen/Poppins), [Space Mono](https://fonts.google.com/specimen/Space+Mono) |
| **AI Simulation** | In-browser logic for dynamic confidence scoring |

---

## 📁 Folder Structure

```

AI-Quiz/
│
├── index.html      # Main structure and UI layout
├── style.css       # Custom CSS and Tailwind configuration
└── script.js       # Quiz logic, feedback engine, and scoring

````

---

## ⚙️ Setup & Usage

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/ai-quiz-challenge.git
cd ai-quiz-challenge
````

### 2️⃣ Open in Browser

Simply open the `index.html` file:

```bash
open index.html
```

or right-click → **Open with Browser**

### 3️⃣ Play the Quiz

* Choose your answers
* Click **Submit Answer** to view AI feedback
* Check your score at the end
* Click **Restart Quiz** to play again

---

## 🌈 Customization Guide

🧩 **To Add or Edit Questions:**
Go to `script.js` and modify the `quizQuestions` array:

```js
{
  id: 1,
  type: 'single',
  question: 'Your new question here...',
  options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
  correctAnswer: 'Option 1',
  feedback: 'Explanation here...',
  difficulty: 'Medium'
}
```

🎨 **To Change Colors or Fonts:**
Edit your `style.css`:

```css
.accent-purple { color: #8B5CF6; }
.accent-teal { color: #2DD4BF; }
```

⚡ **To Adjust Difficulty or Scoring:**
Change logic in the `calculateConfidence()` function inside `script.js`.

---



---


## 🧠 How It Works

1. **Quiz questions** are stored in an array in `script.js`.
2. The app dynamically **renders** each question.
3. When the user submits:

   * Answer is validated
   * “AI Feedback” is generated with confidence simulation
   * Correct/Incorrect options are visually highlighted
4. Final score and AI message are displayed.

---

## 🧩 Future Enhancements

* 🧾 Timer per question
* 🧠 OpenAI API integration for true AI explanations
* 🏆 Leaderboard & scoring history
* 🌙 Dark/Light mode toggle
* 📱 User accounts with progress tracking

---

## 👨‍💻 Author

**Shravan**

