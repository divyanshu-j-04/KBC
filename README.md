# KBC Quiz

A browser-based quiz web app inspired by *Kaun Banega Crorepati* (KBC), built with HTML, CSS, and vanilla JavaScript.

It starts with a 10-second countdown landing page, presents 20 randomly selected multiple-choice questions (drawn from a bank of 64 questions with shuffled options), tracks your score, and displays your final result on an end screen.

## Important: Allow Pop-ups Before Playing

> **⚠️ If the quiz gets stuck after the countdown:**
>
> When the countdown reaches `0`, the app displays the alert `"Redirecting you to the first question..."` and opens `questions.html` in a new tab using `window.open()`. Most browsers block automatic pop-ups by default.
>
> If you see the redirecting message and **stay stuck on the same page**, please:
> 1. **Allow pop-ups** for this site in your browser's address bar / site settings.
> 2. **Rerun the project or refresh the browser**, then continue again.

## Screenshots

### 1. Landing & Countdown Screen (`index.html`)
![KBC Quiz Landing Page](./screenshots/home.png)

### 2. Quiz Screen (`questions.html`)
![KBC Quiz Questions Page](./screenshots/quiz.png)

## Features

- **Countdown Launch Screen:** Displays a 10-second countdown before redirecting to the quiz.
- **Randomized Questions & Options:** Picks 20 unique questions per round from a 64-question pool covering general knowledge, science, geography, history, pop culture, food, ethics, and nature, and shuffles the 4 answer choices each time.
- **Instant Answer Feedback:** After clicking **Continue**, options are locked for 3 seconds and highlighted to reveal the correct answer (`green`), wrong choices (`red`), and an incorrect selection (`yellow`).
- **Score Tracking & Replay:** Tracks the current question number and score live, stores the final score in `localStorage` (`quizScore`), shows it on `end.html`, and provides **Reset** and **Replay** buttons.
- **Responsive Layout:** Includes mobile breakpoint styling for screens up to `768px` wide.

## Project Structure

```text
KBC/
├── index.html        # Landing page with countdown timer
├── style.css         # Styles for the landing page
├── script.js         # Countdown logic and redirect to questions.html
├── questions.html    # Main quiz interface
├── questions.css     # Styles for quiz and end pages (including mobile media query)
├── questions.js      # Question bank (64 questions), quiz state, and scoring logic
├── end.html          # Final score screen
├── end.js            # Reads quizScore from localStorage and handles replay
├── amitabh.png       # Host cutout displayed on the landing page
├── amitabhji.jpg     # Extra image asset (currently unused in code)
├── image.jpg         # Studio background image
└── screenshots/
    ├── home.png      # Screenshot of index.html
    └── quiz.png      # Screenshot of questions.html
```

## How to Run Locally

Because `style.css` and `questions.css` reference the background image as `/image.jpg` (a root-relative path), run the project using a local server with the `KBC` folder as the root rather than opening `index.html` directly via `file://`.

**Option 1 — VS Code Live Server**
1. Open the `KBC` folder in VS Code.
2. Right-click `index.html` and select **Open with Live Server**.
3. If prompted or stuck on the redirect alert, allow pop-ups and refresh.

**Option 2 — Python HTTP Server**
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000/index.html` in your browser.

## Known Quirks / Notes

- **Root-relative background path:** `background-image: url("/image.jpg")` requires serving from the `KBC` directory root (changing it to `./image.jpg` would also support `file://` and subpath hosting such as GitHub Pages).
- **Question bank items:** A couple of entries need cleanup (e.g., `"Who was the first person to climb Mount Everest?"` currently has `"Christopher Columbus"` set as the answer, `"What is the capital of France?"` appears twice, and a few questions contain raw Markdown asterisks like `*The Matrix*` and `**prime number**`).
- **Continue button behavior:** Clicking **Continue** multiple times during the 3-second feedback delay can trigger duplicate question transitions; on question 20, clicking **Continue** without selecting an option does not advance to the end screen.
