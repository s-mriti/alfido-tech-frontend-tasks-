# JS Quiz Challenge

A mini interactive JavaScript app: a 10-question multiple-choice quiz with live scoring, answer feedback, a progress bar, and a results screen. Built with vanilla HTML/CSS/JS — no frameworks, no dependencies.

## Features

- Start screen, question screen, and results screen (single page, no reload)
- 10 multiple-choice questions with instant right/wrong feedback per answer
- Live score and progress bar that update as you go
- Result screen with score, percentage-based message, and "Play Again"
- Answers lock after selection to prevent changing your pick
- Responsive, dark gradient UI

## Project structure

```
index.html      markup for the three screens
style.css       styling
questions.js    question bank (question, options, correctIndex)
script.js       app logic (state, rendering, scoring)
```

## Run it

Just open `index.html` in a browser — no build step or server required. (A `.claude/launch.json` is included for local preview via `python -m http.server 8080` if you're using Claude Code.)

## How it works

- `questions.js` exports a `QUESTIONS` array; each item has `question`, `options[]`, and `correctIndex`.
- `script.js` tracks `currentIndex` and `score`, and swaps the three `<section>` screens by toggling `hidden`.
- `showQuestion()` renders the current question's options as buttons; `selectAnswer()` locks in the choice, colors the correct answer green and a wrong pick red, and updates the score.
- `nextQuestion()` advances the index or calls `showResult()` once all questions are answered.
- `resultMessage()` picks feedback text based on score percentage.

## Customizing

Add, remove, or edit questions by editing the `QUESTIONS` array in `questions.js` — no other file needs to change.

## Deploying (for the "hosted link" deliverable)

Pick one:

- **GitHub Pages**: push this folder to a GitHub repo, then Settings → Pages → deploy from the `main` branch root. Live at `https://<username>.github.io/<repo>/`.
- **Netlify Drop**: [app.netlify.com/drop](https://app.netlify.com/drop) — drag the folder in, get a live URL instantly, no account needed.
- **Vercel**: import the GitHub repo or use the CLI.

Say the word if you'd like help setting up a GitHub repo and pushing this so you have a real hosted link.

## Screenshots

- Start screen
- Question screen with an answer selected (correct in green, wrong in red)
- Results screen with final score
