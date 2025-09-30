# 🔐 Tesseract-Password Analyzer

**A cyberpunk-themed password strength analyzer and generator by Team Cube**

![Tesseract Preview](https://img.shields.io/badge/Status-Complete-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)

## 🌟 Features

### 🔍 Password Analysis
- **Real-time strength assessment** with visual feedback
- **Entropy calculation** showing password complexity in bits
- **Time-to-crack estimation** based on modern attack methods
- **Security score** from 0-100 with detailed breakdown
- **Interactive feedback** with specific improvement suggestions

### 🔐 Password Generator
- **Smart password generation** from memorable base words
- **One-click copying** to clipboard
- **Multiple suggestions** with different combinations
- **Strength validation** of generated passwords

### 🎭 Interactive Elements
- **Password visibility toggle** with eye icon
- **Animated strength bars** with color-coded feedback
- **Shake animations** for invalid inputs
- **Smooth scrolling** and fade-in effects
- **Matrix-style background** with falling characters

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/tesseract-password-analyzer.git
   cd tesseract-password-analyzer
   ```

2. **Open in browser**
   ```bash
   # Simply open password.html in your web browser
   open password.html
   # or
   python -m http.server 8000  
   ```

3. **Start analyzing passwords!**
   - Enter any password to see real-time analysis
   - Use the generator to create strong passwords
   - Copy generated passwords with one click

## 🏗️ Project Structure

```
tesseract-password-analyzer/
│
├── password.html          # Main HTML file with UI structure
├── script.js             # Core JavaScript functionality
├── style.css             # Custom CSS styles and animations
└── README.md             # Project documentation
```

## 🔧 Technical Details

### Password Strength Algorithm
- **Character Pool Analysis**: Calculates entropy based on character diversity
- **Common Password Detection**: Identifies and penalizes weak patterns
- **Sequence Detection**: Detects keyboard patterns and repetitive characters
- **Time Estimation**: Based on 100M guesses/second attack rate

### Generator Algorithm
- **Base Word Enhancement**: Intelligently extends user-provided words
- **Randomization**: Multiple layers of entropy injection
- **Length Optimization**: Ensures 14-18 character output
- **Complexity Guarantee**: Forces mixed case, numbers, and symbols

## 🛠️ Dependencies

### External Libraries
- **Tailwind CSS**: `https://cdn.tailwindcss.com` (UI framework)
- **Google Fonts**: Audiowide and Inter fonts
- **Lucide Icons**: SVG icons for UI elements

## 👥 Team Cube

**Tesseract** is proudly developed by Team Cube, focusing on cybersecurity tools with exceptional user experience.
### Members
**AMAN SAKLANI**
**PRATIK KUMAR**
**ARYAN BAGHEL**

## 🔥 Why Tesseract?

Named after the four-dimensional hypercube, **Tesseract** represents the multi-dimensional nature of password security - combining length, complexity, uniqueness, and unpredictability into a single, powerful analysis tool.

**Stay secure, stay protected! 🛡️**

---

