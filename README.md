# 🔤 Guess the Word

**A word-guessing puzzle built with pure HTML, CSS & JavaScript, with three word lengths, three difficulty levels and a real dictionary check on every guess.**

Pick 4, 5 or 6 letters, choose how many guesses you get, and find the hidden word. After every guess the tiles change colour to show which letters are right, which are in the wrong spot, and which are not in the word at all.

---

## ✨ Features

- 🔢 **Three word lengths**: play with 4-, 5- or 6-letter words
- 🎚️ **Three difficulty levels**: Easy (7 guesses), Medium (6) and Hard (5)
- 📖 **Real dictionary check**: over 27,000 accepted guesses, so made-up words like `ZZZZZ` are rejected without costing a guess
- 🎯 **Hand-picked answers**: about 3,000 common, everyday secret words, with rare and tricky ones filtered out
- 🔁 **No repeats**: every secret word of a length is played once before any word comes back
- 🟩 **Accurate colour hints**: repeated letters are scored correctly, just like the classic game
- ⌨️ **Two keyboards**: type on your physical keyboard or tap the on-screen one, which colours in as you play
- 🛡️ **No accidental exits**: "Back to menu" asks once more before throwing away a game in progress
- ♿ **Accessible**: screen reader labels on tiles and keys, live messages and visible focus rings
- 📱 **Responsive layout**: the board resizes to fit desktops, tablets and phones
- 🪷 **Animated Lotus logo**: blooms on its own and reveals social links when clicked

---

## 🎯 How to Play

### Objective

Guess the secret word before you run out of tries. Every guess must be a real word of the chosen length.

### 🎨 Tile Colours

| Colour | Meaning |
|--------|---------|
| 🟩 Green | The letter is in the word **and in the right spot** |
| 🟨 Yellow | The letter is in the word but **in a different spot** |
| ⬛ Grey | The letter is **not in the word** (or not as many times) |

The on-screen keyboard keeps the best colour each letter has earned, so you can see at a glance which letters are left to try.

### 🎚️ Difficulty

| Level | Guesses |
|-------|---------|
| 🟢 Easy | 7 |
| 🟡 Medium | 6 |
| 🔴 Hard | 5 |

---

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/KoustabK2006/Guess-the-Word.git
   ```
2. **Open the project folder**
   ```bash
   cd Guess-the-Word
   ```
3. **Run the game**: open `index.html` in any modern browser, or use the VS Code *Live Server* extension.

No installation or build step is needed. An internet connection is required to load the icons.

---

## 🧩 Usage

### 🖱️ Mouse and Touch

| Action | Result |
|--------|--------|
| Pick **Letters** and **Difficulty**, then **Start** | Starts a new game |
| Tap a letter key | Types the letter |
| Tap **ENTER** | Submits the guess |
| Tap **⌫** | Deletes the last letter |
| **Back to menu** (tap twice during a game) | Returns to the setup screen |
| **Play again** | Starts a new round with the same settings |

### ⌨️ Keyboard

| Key | Action |
|-----|--------|
| `A` - `Z` | Type a letter |
| `Enter` | Submit the guess |
| `Backspace` | Delete the last letter |
| `Tab` then `Enter` | Press the focused button |

### 💬 Messages

| Message | Meaning |
|---------|---------|
| Not enough letters | The row is not full yet |
| Not in word list | The guess is not a real word, so it does not count |
| You won in N guesses! | You found the word |
| Game over! The word was ... | You ran out of guesses |

---

## 🧠 How It Works

- **State**: one `gameState` object holds the word length, guesses allowed, secret word, current row and key colours.
- **Two word lists**: `WORDS_n` holds the secret words and `VALID_n` holds every accepted guess, built from the public-domain ENABLE dictionary.
- **Fast word check**: `getValidSet()` turns each valid list into a `Set` the first time it is needed, so checking a guess is instant even with 15,000 words.
- **Scoring**: `scoreGuess()` works in two passes. It marks exact matches green first, then gives yellow only to letters that still have unmatched copies, so repeated letters are never over-counted.
- **No repeats**: `nextSecret()` keeps a shuffled "bag" of answers for each length (Fisher-Yates `shuffle()`) and takes one word at a time.
- **Keyboard colours**: each key only ever upgrades (grey → yellow → green), never downgrades.
- **Separated logic**: `logic.js` holds pure functions with no page access, while `main.js` handles the page, input and game flow.

---

## 🎨 Customization

| What | Where | Example |
|------|-------|---------|
| Tile and key colours | `--green`, `--yellow`, `--key-absent` in `style.css` | `#6aaa64` |
| Page and text colours | `--bg`, `--text` in `style.css` | `#fafafa`, `#111111` |
| Overall UI size | `--ui-scale` in `style.css` | `1.2` (`1` on phones) |
| Logo size | `--logo-scale` in `style.css` | `0.4` (smaller on phones) |
| Secret words | `WORDS_4`, `WORDS_5`, `WORDS_6` in `words.js` | Add or remove uppercase words |
| Accepted guesses | `VALID_4`, `VALID_5`, `VALID_6` in `words.js` | Add any missing real words |
| Difficulty levels | `data-guesses` in `index.html` and `getDifficultyName()` in `main.js` | `data-guesses="8"` |
| "Leave game?" timeout | `LEAVE_CONFIRM_MS` in `main.js` | `3000` |
| Logo bloom timing | `BLOOM_MS`, `UNBLOOM_MS` in `main.js` | `10000`, `4000` |
| Social links | `href` attributes in `.status` in `index.html` | Your own profile URLs |

---

## 📁 Project Structure

```
Guess-the-Word/
├── assets/
│   ├── preview-1.png      # Screenshots used in this README
│   ├── preview-2.png
│   ├── preview-3.png
│   ├── icon.ico           # Favicons and app icons
│   ├── icon-16x16.png
│   ├── icon-32x32.png
│   ├── icon-192x192.png
│   └── icon-512x512.png
├── index.html             # Page layout, setup menu, board and Lotus logo
├── style.css              # Game styling and responsive breakpoints
├── logo-style.css         # Lotus logo styling and animations
├── words.js               # Secret word lists and valid-guess dictionary
├── logic.js               # Pure game logic: word cleanup, shuffle, scoring
├── main.js                # Game state, rendering, input and logo bloom
├── site.webmanifest       # Home screen icon and app settings
├── .gitattributes
├── .gitignore
├── LICENSE
└── README.md
```

---

## 🛠️ Built With

- **HTML5**: structure
- **CSS3**: custom properties, flexbox, `min()` / `calc()` sizing and transitions
- **Vanilla JavaScript (ES6+)**: game logic, no frameworks
- **Font Awesome**: icons
- **[ENABLE word list](https://github.com/dolph/dictionary)**: public-domain dictionary for valid guesses

---

## 📸 Preview

| 🏠 Start Menu | 🔤 5 Letters | 🔠 6 Letters |
|:---:|:---:|:---:|
| <img src="assets/preview-1.png" alt="Start menu with letter and difficulty options" width="260" /> | <img src="assets/preview-2.png" alt="A 5-letter game won in 4 guesses with FLAKE" width="260" /> | <img src="assets/preview-3.png" alt="A 6-letter game won in 4 guesses with VELVET" width="260" /> |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

```
Copyright (c) 2026 Koustab Koley
```

The Lotus logo and name are part of the author's personal brand.

---

## 👤 Author

**Koustab Koley**

- GitHub: [@KoustabK2006](https://github.com/KoustabK2006/)
- LinkedIn: [Koustab Koley](https://www.linkedin.com/in/koustab-koley/)

⭐ If you enjoyed the game, consider giving the repo a star!
