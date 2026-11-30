# KRS — POLE OF WONDERS (Mo‘jizalar maydoni)

A classroom game for 3 teams, in Uzbek, Russian and English. Open `index.html` in a browser and play. No installation needed.

## 1. What each file does
- `index.html` — the page structure (buttons, start screens).
- `style.css` — colors, layout, animations.
- `script.js` — all game rules (wheel, turns, scoring, podium). Do not edit unless you know JavaScript.
- `lang.js` — all button/message texts in 3 languages and the 3 keyboards.
- `questions.js` — the questions and hidden answers in 3 languages.
- `config.js` — the game title, the wheel chances and the prize for guessing the whole word.
- `README.md` — this guide.

## 2. Start screens
When the page opens, teams see 4 screens: rules → team names → language → fair play → READY. Team names are typed there (an empty name becomes "Team 1/2/3" in the chosen language).

## 3. Change the title, wheel chances or word prize
Open `config.js` and change only the text in quotes or the numbers. Wheel chances are percents and should add up to 100 (if not, the game scales them). The wheel always keeps 20 equal-size sectors.

## 4. Replace or add questions
Open `questions.js`. Each question is one block with three versions (`uz`, `ru`, `en`), each with a `question` and an `answer`. Copy a whole block to add a question; separate blocks with a comma. Rules for answers:
- Write answers in capital letters. Use only letters of that language's keyboard (Uzbek/English: A–Z; Russian: Cyrillic).
- Two-word answers must contain the space, for example `"POLIAKRIL KISLOTASI"`. Players must type the space in GUESS THE WORD.
- An apostrophe in an answer (bo‘lgan, ma’lum) gets its own box, and an apostrophe key appears on the keyboard only in that round.
- Check the Russian and English versions: they were translated for you and should be reviewed.
- The number of rounds equals the number of questions.

## 5. Test locally
Put all files in one folder and double-click `index.html` (Chrome, Edge or Firefox). Use the FULL SCREEN button on the projector (Esc or the same button exits).

## 6. Create a GitHub repository
Sign in at github.com → **+** (top right) → **New repository** → name it, choose **Public**, do not tick "Add a README" → **Create repository**.

## 7. Upload the files
**Add file → Upload files**, drag in all 7 files (unzip first if you have a ZIP; `index.html` must be at the top level, not in a folder), then **Commit changes**.

## 8. Turn on GitHub Pages and get the link
**Settings → Pages → Source: Deploy from a branch → Branch: main, folder: / (root) → Save.** After 1–2 minutes the public link appears at the top, like `https://YOURNAME.github.io/REPOSITORY/`.

## 9. Update the game later
**Add file → Upload files**, upload the changed files with the same names (for example `questions.js`), **Commit changes**. Wait a minute and press Ctrl+F5 (or use a private window).

## Rules in short
Teams play in a circle, each turn starts with 3 opportunities (one spin + one letter). A round lasts until the word is found (letter by letter or with GUESS THE WORD, +500 by default, only for the active team); the next round starts with the team after the last one. BANKRUPT: the team loses all remaining opportunities. 0: a letter with no points. +1 LETTER: tap an empty box in the word. +1/+2 EXTRA CHANCE: a no-points letter plus extra opportunities. The PENALTY button makes the current team lose all its remaining opportunities. FINISH GAME ignores the unfinished round's scores. For a tie for first place, ask the leader for a live tie-break question.
