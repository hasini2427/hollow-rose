# Hollow Rose

A spooky level game that teaches coding and the basics of trading from zero, in the browser.

**[Play the game](https://hasini2427.github.io/hollow-rose/)**

In 1987, Odette Vale vanished from an old mansion called Hollow Rose. Finish a level, win a star, and use it to bring her house back to life, one room at a time. A porcelain doll is watching you do it.

![Title screen with a porcelain doll in candlelight](docs/screenshots/title.png)

## Two sections

| Door | What it teaches | Levels |
|---|---|---|
| **The House** | Python, JavaScript, HTML and CSS | 30 in 6 rooms |
| **The Vault** | Shares, orders, candlestick charts, risk, stop losses and spotting scams | 15 in 3 rooms |

The Vault is for learning only. It uses pretend coins and random prices, and it is not financial advice.

![Two doors: learn to code, or learn trading](docs/screenshots/doors.png)

## How to play

1. **Play a level.** Theory levels explain one idea on short cards, then ask quick questions. Code levels ask you to write real code.
2. **Win a star.**
3. **Repair something** in the room, and choose your own wallpaper.
4. The next level opens. At the end of the House, name the person who locked Odette away.

There is always one big button that shows what to do next.

## Features

- **45 short levels.** Each coding room has three theory levels and two code levels. Each trading room has four theory levels and a practice market.
- **Theory and practice together.** Choose an answer, fill a gap, put lines in order, or write the code yourself.
- **Real code, really run.** Answers are tested by what the code does, so any correct solution works.
- **Beginner-friendly errors.** Every message gives the line number and a plain explanation. Errors never cost a candle.
- **A practice market.** Buy, sell or wait with pretend coins, then compare your result with simply holding. The last one makes you use a stop loss and keep each risk under 2%.
- **Three candles.** A wrong answer blows one out, and when the last one goes, she jumps out. Jump scares can be turned off on the title screen, and the screen never flashes.
- **Case Book.** It keeps your clues, the suspects' statements and all the theory, ready to revise.
- **Original SVG art and generated music.** The music box is made with the Web Audio API and drifts out of tune as candles go out.
- **Works for more people.** Playable by mouse, touch or keyboard, on phones, and with reduced motion.
- **Saves as you go.**

| | |
|---|---|
| ![The nursery with the level path below it](docs/screenshots/house.png) | ![A finished room](docs/screenshots/room-finished.png) |
| ![A theory card](docs/screenshots/theory.png) | ![A question](docs/screenshots/question.png) |
| ![A lesson about candlesticks](docs/screenshots/candlestick.png) | ![The practice market](docs/screenshots/market.png) |
| ![A code level](docs/screenshots/puzzle.png) | ![A CSS level with a live preview](docs/screenshots/css-preview.png) |

![Three screens on a phone](docs/screenshots/phone.png)

## Run it on your computer

The game has no build step and nothing to install. It uses JavaScript modules, so it needs a small local server instead of a double-click on `index.html`:

```
python -m http.server 8000
```

Then open <http://localhost:8000>. An internet connection is needed for the fonts and the first Python level. If the page says the house did not load, press "Try again": this simple server sometimes drops a file.

## How the code runner works

Every code level follows the same path:

1. `js/screens/puzzle.js` takes the text from the editor.
2. `js/runners/run.js` sends it to the runner for that language.
3. The runner answers with an object: a `status` (`ok`, `syntax`, `error`, `timeout` or `offline`), the printed output, and the line number if there was an error.
4. If the status is `ok`, the puzzle's own `check()` function tests the result. It returns an empty string for a correct answer, or a sentence about what is wrong.

| Language | How it runs | How it stays safe |
|---|---|---|
| Python | [Pyodide](https://pyodide.org), which is real Python compiled to WebAssembly, inside a Web Worker | The worker is stopped after 5 seconds |
| JavaScript | The code becomes the script of a new Web Worker | The worker is stopped after 3 seconds |
| HTML and CSS | A live preview in a sandboxed `<iframe>` | Scripts are blocked inside the preview |

**Why a Web Worker?** It is a separate thread. An infinite loop only blocks the worker, so the page stays responsive and can shut the worker down.

**How are functions tested?** A puzzle can list `probes`, such as `inherit(17)` or `reverseText("rose")`. The runner evaluates them after the player's code, and `check()` compares the values.

**How is layout tested?** The CSS puzzles read the finished page. For the attic planks, the test sorts the letters by their position on screen and reads the word they spell.

**Why a custom HTML/CSS checker?** Browsers silently skip broken HTML and CSS. `js/runners/check-html.js` looks for common slips, such as an unclosed tag or a missing semicolon, and reports the line.

## Project structure

```
index.html
css/              one file per screen, plus base.css for shared styles
js/
  main.js         connects the screens and starts the game
  progress.js     which levels are open, and what to do next
  state.js        progress, saved in localStorage
  audio.js        the music box
  data/           sections, levels, lessons, puzzles, repairs, rooms and story
  screens/        title, sections, house, lesson, puzzle, practice market, win, Case Book, accusation, ending
  parts/          code editor, price chart, pop-ups and the jump scare
  runners/        runs and checks the player's code, and explains errors
  art/            SVG drawings
docs/screenshots/
```

To add a theory level, write it in one of the `js/data/lessons-*.js` files and add its id to the plan in `js/data/levels.js`. The kinds of question are explained at the top of that file. Each room expects as many repairs in `js/data/repairs.js` as it has levels.

## Built with

HTML, CSS and JavaScript with no framework. Pyodide runs the Python. The fonts are Pinyon Script, EB Garamond and Courier Prime from Google Fonts.
