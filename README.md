# Book Cover Reviewer – AI-Powered Cover Analysis

An AI-powered React web app that analyses book cover images using **Google's Gemini API**. Upload your front and back cover images and instantly receive structured feedback on design quality, genre inference, and marketability — all powered by Gemini's multimodal vision capabilities.

---

## Features

- **Front & Back Cover Upload** — Upload both cover images for a complete analysis
- **AI-Powered Review** — Gemini API analyses design, typography, colour, and composition
- **Genre Inference** — AI predicts the likely genre based on visual cues
- **Marketability Feedback** — Actionable suggestions to improve shelf appeal
- **Instant Results** — Structured review rendered immediately after submission
- **Clean UI** — Minimal, distraction-free interface focused on the review output
- **Secure API Key Handling** — Key stored in `.env`, never exposed in the frontend bundle

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| UI Framework | React 18 + Vite |
| AI API | Google Gemini API (multimodal) |
| Styling | Custom CSS |
| Image Handling | Base64 encoding via FileReader API |

---

## Project Structure

```
src/
├── components/         # UI components (uploader, review display, etc.)
├── App.jsx
├── App.css
├── index.css
└── main.jsx
.env                    # Gemini API key (not committed)
API_SETUP.md            # API key setup instructions
```

---

## Getting Started

### Prerequisites

- Node.js v16 or higher
- npm
- A Google Gemini API key

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/usman-7455/Book_Cover_Reviewer.git
cd Book_Cover_Reviewer

# 2. Install dependencies
npm install
```

### Gemini API Setup

1. Go to [Google AI Studio](https://aistudio.google.com)
2. Sign in and generate a free API key
3. Create a `.env` file in the project root:

```env
VITE_GEMINI_API_KEY=your_api_key_here
```

4. The key is accessed in code via:

```javascript
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
```

> ⚠️ Never commit your `.env` file. It is already listed in `.gitignore`.

### Run the App

```bash
npm run dev
```

Open your browser at `http://localhost:5173`

---

## How It Works

```
User uploads front + back cover images
        ↓
Images converted to base64 via FileReader API
        ↓
Base64 data sent to Gemini API with analysis prompt
        ↓
Gemini returns structured multimodal review
        ↓
Review rendered in the UI
```

---

## Example Review Output

The AI review covers:

- **Design & Visual Composition** — Layout, balance, and use of space
- **Typography** — Font choices, readability, and title hierarchy
- **Colour Palette** — Mood, contrast, and genre appropriateness
- **Genre Inference** — What genre the cover signals to a reader
- **Marketability Score** — Overall commercial appeal with improvement tips

---

## Building for Production

```bash
npm run build
npm run preview
```

---

## License

MIT
